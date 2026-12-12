import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright-core'
import { createServer as createViteServer } from 'vite'

import { startStaticClientServer } from './static-client-server.mjs'

import { installGameAudioSmokeProbe } from './game-audio-smoke-probe.mjs'
import { solomonContactContains } from '../src/game/core-kernels/boneyard-encounter.ts'
import { BONEYARD_GATE_INITIAL_SWAY } from '../src/game/core-kernels/boneyard-gate.ts'
import { PLAYER_CHARACTER_RADIUS } from '../src/game/core-kernels/player-character.ts'
import { PLAYER_DEATH_PRESENTATION_MAXIMUM_HELD_TICK } from '../src/game/core-kernels/player-combat.ts'
import { PLAYER_BELT_SLOT_COUNT } from '../src/game/core-kernels/native-belt.ts'
import { createNativeRng } from '../src/game/core-kernels/native-rng.ts'
import { rollNativeStarterEquipmentAppearance } from '../src/game/core-kernels/native-starter-equipment.ts'
import {
  PRIMARY_CAST_ACTION_END_TICK,
  PRIMARY_SPELL_FIRE_COLLISION_RADIUS,
} from '../src/game/core-kernels/primary-spells.ts'
import {
  createBoneyardCollisionWorld,
  firstBoneyardPathBlockProgress,
  resolveBoneyardMovement,
} from '../src/game/core-server/boneyard-collision.ts'
import {
  damagePlayerEntity,
  playerSkillRuntimeAt,
} from '../src/game/core-server/player-entity-store.ts'
import {
  getPlayerBelt,
  getPlayerCharacter,
  getPlayerEconomy,
  getPlayerProgression,
  getPlayerSkillBook,
} from '../src/game/core-server/game-simulation.ts'
import {
  createBoneyardCatalog,
  DEFAULT_BONEYARD_CHOICE,
  materializeBoneyard,
} from '../src/game/host/boneyard-catalog.ts'
import { startGameHost } from '../src/game/host/game-host.ts'

const frontendRoot = fileURLToPath(new URL('../', import.meta.url))
const credential = randomBytes(32).toString('base64url')
const deterministicSeedBytes = Buffer.alloc(16)
const expectedBoneyardSeed = deterministicSeedBytes.toString('hex')
const NATIVE_POINTER_AIM_ANCHOR_Y_PIXELS = 25
const SHIELD_PROOF_CONTACT_HEALTH = 1 / 1024
const boneyards = createBoneyardCatalog()
const loadedBoneyard = materializeBoneyard(
  boneyards,
  DEFAULT_BONEYARD_CHOICE.id,
  Buffer.from(deterministicSeedBytes),
)
assert.ok(loadedBoneyard, 'expected the deterministic default Boneyard to materialize')
assert.equal(loadedBoneyard.seed, expectedBoneyardSeed)
assert.ok(loadedBoneyard.scene.solomonDig, 'expected the loaded Solomon Dig scene')
const combatNavigation = {
  bounds: loadedBoneyard.scene.bounds,
  collision: createBoneyardCollisionWorld(loadedBoneyard.scene),
  scene: loadedBoneyard.scene,
}
const screenshotRoot = process.env.SDR_GAME_MULTIPLAYER_COMBAT_SCREENSHOT_ROOT || '/tmp'
const deathGameOverOnly = process.argv.includes('--death-game-over-only')
const featureOnly = process.argv.includes('--feature-only')
const levelUpOnly = process.argv.includes('--level-up-only')
const playerReportOnly = process.argv.includes('--player-report-only')
const requireAllDeathFrames = process.argv.includes('--require-all-death-frames')
const deathAnimationScreenshotPath = `${screenshotRoot}/solomon-dark-multiplayer-death-animation.png`
const firstDeathScreenshotPath = `${screenshotRoot}/solomon-dark-multiplayer-first-death.png`
const enemyHitScreenshotPath = `${screenshotRoot}/solomon-dark-multiplayer-enemy-hit.png`
const enemyShieldScreenshotPath = `${screenshotRoot}/solomon-dark-multiplayer-enemy-shield.png`
const enemyShieldBreakScreenshotPath = `${screenshotRoot}/solomon-dark-multiplayer-enemy-shield-break.png`
const gameOverScreenshotPath = `${screenshotRoot}/solomon-dark-multiplayer-game-over.png`
const levelUpScreenshotPath = `${screenshotRoot}/solomon-dark-multiplayer-level-up.png`
const guestLevelUpScreenshotPath = `${screenshotRoot}/solomon-dark-multiplayer-level-up-guest.png`
const levelUpWaitingScreenshotPath = `${screenshotRoot}/solomon-dark-multiplayer-level-up-waiting.png`
const pointerTrackingScreenshotPath = `${screenshotRoot}/solomon-dark-player-report-pointer-tracking.png`
const loadoutScreenshotPath = `${screenshotRoot}/solomon-dark-multiplayer-loadout.png`
const returnedHubScreenshotPath = `${screenshotRoot}/solomon-dark-multiplayer-returned-hub.png`
const luthacusBottlesScreenshotPath = `${screenshotRoot}/solomon-dark-luthacus-carried-bottles.png`
const browserOptions = {
  args: [
    '--autoplay-policy=no-user-gesture-required',
    '--disable-background-timer-throttling',
    '--disable-backgrounding-occluded-windows',
    '--disable-renderer-backgrounding',
  ],
  executablePath: process.env.SDR_CHROME_PATH || (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    : '/usr/bin/google-chrome'),
  headless: true,
}
const viewport = { width: 800, height: 450 }
const productionBuild = process.env.SDR_GAME_MULTIPLAYER_COMBAT_PRODUCTION === '1'
let vite = null
let staticServer = null
let baseUrl
if (productionBuild) {
  staticServer = await startStaticClientServer({
    root: fileURLToPath(new URL('../../backend/wwwroot/', import.meta.url)),
  })
  baseUrl = staticServer.origin
} else {
  vite = await createViteServer({
    configFile: fileURLToPath(new URL('../vite.config.ts', import.meta.url)),
    logLevel: 'error',
    root: frontendRoot,
    server: { host: '127.0.0.1', port: 0 },
  })
  await vite.listen()
  const viteAddress = vite.httpServer?.address()
  if (!viteAddress || typeof viteAddress === 'string') {
    await vite.close()
    throw new Error('Vite did not expose its local smoke-test port')
  }
  baseUrl = `http://127.0.0.1:${viteAddress.port}`
}
const host = await startGameHost({
  allowedOrigins: [baseUrl],
  authentication: { kind: 'shared', credential },
  boneyards,
  createBoneyardSeedBytes: () => Buffer.alloc(16),
  initialPlayerExperience: 89,
  resetWhenEmpty: true,
  snapshotRate: 20,
})
const browser = await chromium.launch(browserOptions)
const [hostContext, guestContext] = await Promise.all([
  browser.newContext({ viewport }),
  browser.newContext({ viewport }),
])
const [hostPage, guestPage] = await Promise.all([
  hostContext.newPage(),
  guestContext.newPage(),
])
await Promise.all([hostPage, guestPage].map(async (page) => {
  await page.route('**/deployment.json*', async (route) => {
    const current = new URL(route.request().url()).searchParams.get('current')
    await route.fulfill({
      body: JSON.stringify({ revision: current }),
      contentType: 'application/json',
      status: 200,
    })
  })
  await page.addInitScript(installGameAudioSmokeProbe)
  await page.addInitScript((runtime) => {
    window.solomonDarkRuntime = runtime
  }, {
    gameEndpoint: {
      credential,
      kind: 'localhost',
      url: host.address.url,
    },
  })
}))
const errors = {
  guest: captureErrors(guestPage),
  host: captureErrors(hostPage),
}

try {
  smokeFlow: {
  await enterHub(hostPage, 'Fire')
  await enterHub(guestPage, 'Air')
  await Promise.all([
    waitForPlayers(hostPage, 2),
    waitForPlayers(guestPage, 2),
  ])

  const [hostHub, guestHub] = await Promise.all([
    hubFrame(hostPage),
    hubFrame(guestPage),
  ])
  assert.notEqual(hostHub.localPlayerId, guestHub.localPlayerId)
  assert.equal(hostHub.hostPlayerId, hostHub.localPlayerId)
  assert.equal(guestHub.hostPlayerId, hostHub.localPlayerId)

  await hostPage.getByRole('button', { name: 'Enter the Boneyard' }).click()
  await Promise.all([
    waitForBoneyard(hostPage),
    waitForBoneyard(guestPage),
  ])
  await Promise.all([hostPage, guestPage].map(async page => {
    const initialProgress = page.locator(
      '.gameplay-resume-progress-overlay'
      + '[data-gameplay-resume-grace-reason="game-started"]'
      + '[data-gameplay-resume-grace-phase="progress"]',
    )
    // The multiplayer host starts its two-second countdown after both renderers are ready.
    await initialProgress.waitFor({ state: 'visible', timeout: 15_000 })
    await initialProgress.waitFor({ state: 'detached', timeout: 15_000 })
    assert.equal(await initialProgress.count(), 0)
    assert.equal(await page.getByRole('progressbar', { name: 'Resuming gameplay' }).count(), 0)
  }))
  const [hostInitial, guestInitial] = await Promise.all([
    boneyardFrame(hostPage),
    boneyardFrame(guestPage),
  ])
  assert.equal(hostInitial.runId, guestInitial.runId)
  assert.equal(hostInitial.runPhase, 'active')
  assert.equal(guestInitial.runPhase, 'active')
  assert.equal(hostInitial.playerCount, 2)
  assert.equal(guestInitial.playerCount, 2)

  let pointerTracking = null

  let deathSetup = null
  if (deathGameOverOnly) {
    await pulseMovement(hostPage, ['a'], 750)
    const [hostReady, guestReady] = await Promise.all([
      boneyardFrame(hostPage),
      boneyardFrame(guestPage),
    ])
    const separation = Math.hypot(
      hostReady.playerX - guestReady.playerX,
      hostReady.playerY - guestReady.playerY,
    )
    assert.ok(separation >= PLAYER_CHARACTER_RADIUS * 2)
    deathSetup = {
      guest: { x: guestReady.playerX, y: guestReady.playerY },
      host: { x: hostReady.playerX, y: hostReady.playerY },
      separation,
    }
  }

  let approach = null
  let gateCrossing = null
  let progressionAndEffects = null
  if (!deathGameOverOnly) {
    await pulseMovement(hostPage, ['a'], 750)
    const guestScene = guestPage.locator('.boneyard-scene')
    gateCrossing = await crossEntryGate(
      guestPage,
      hostPage,
      loadedBoneyard.scene,
    )
    approach = await walkToSolomon(guestPage, guestScene, loadedBoneyard.scene)
    assert.notEqual(approach.phase, 'digging')
    let casterOpeningEvasion = startSurvivorEvasion(guestPage, combatNavigation)
    let peerEvasion = startSurvivorEvasion(hostPage, combatNavigation)
    try {
      await Promise.all([
        waitForFirstEnemy(hostPage),
        waitForFirstEnemy(guestPage),
      ])
      if (playerReportOnly) {
        await Promise.all([
          casterOpeningEvasion.stop(),
          peerEvasion.stop(),
        ])
        await Promise.all([
          guestPage.waitForTimeout(250),
          hostPage.waitForTimeout(250),
        ])
        pointerTracking = await proveHeldPointerTracking({
          guestPage,
          guestPlayerId: guestHub.localPlayerId,
          host,
          hostPage,
          hostPlayerId: hostHub.localPlayerId,
        })
        casterOpeningEvasion = startSurvivorEvasion(guestPage, combatNavigation)
        peerEvasion = startSurvivorEvasion(hostPage, combatNavigation)
      }
      progressionAndEffects = await proveSharedLevelUpAndEnemyEffects({
        casterOpeningEvasion,
        guestPage,
        guestPlayerId: guestHub.localPlayerId,
        host,
        hostPage,
        hostPlayerId: hostHub.localPlayerId,
        levelUpOnly: levelUpOnly || playerReportOnly,
        peerEvasion,
      })
    } finally {
      await Promise.all([
        casterOpeningEvasion.stop(),
        peerEvasion.stop(),
      ])
    }
  }

  if (featureOnly || levelUpOnly || playerReportOnly) {
    assert.deepEqual(errors, {
      guest: { console: [], page: [] },
      host: { console: [], page: [] },
    })
    process.stdout.write(`${JSON.stringify({
      approach,
      browserVersion: browser.version(),
      enemyHitScreenshotPath,
      enemyShieldBreakScreenshotPath,
      enemyShieldScreenshotPath,
      errors,
      gateCrossing,
      guestLevelUpScreenshotPath,
      levelUpScreenshotPath,
      levelUpWaitingScreenshotPath,
      participants: {
        guestPlayerId: guestHub.localPlayerId,
        hostPlayerId: hostHub.localPlayerId,
        runId: hostInitial.runId,
      },
      progressionAndEffects,
      pointerTracking,
      pointerTrackingScreenshotPath,
      scope: playerReportOnly
        ? 'player-report'
        : levelUpOnly
          ? 'multiplayer-level-up'
          : 'enemy-hit-death-xp',
      status: 'ok',
    })}\n`)
    break smokeFlow
  }

  const firstDeathDamage = applyDeterministicLethalDamage(host, hostHub.localPlayerId)
  const firstDeath = await driveDesignatedHostToSpectating({
    guest: { label: 'guest', page: guestPage },
    host: { label: 'host', page: hostPage },
    navigation: combatNavigation,
  })
  const survivorEvasion = startSurvivorEvasion(
    firstDeath.survivor.page,
    combatNavigation,
    { allowTerminal: true },
  )
  let firstSpectatorCamera
  let spectatorHud
  let inputLock
  try {
    assert.equal(firstDeath.fallen.label, 'host')
    assert.equal(firstDeath.survivor.label, 'guest')
    assert.equal(firstDeath.fallenFrame.localPlayerLifeState, 'spectating')
    assert.equal(
      firstDeath.fallenFrame.localPlayerDeathTick,
      PLAYER_DEATH_PRESENTATION_MAXIMUM_HELD_TICK,
    )
    assert.equal(firstDeath.fallenFrame.playerDeathWeaponCount, 1)
    assert.equal(firstDeath.fallenFrame.runPhase, 'active')
    assert.equal(firstDeath.survivorFrame.localPlayerLifeState, 'alive')
    assert.ok(firstDeath.survivorFrame.localPlayerHealth > 0)
    assert.equal(firstDeath.survivorFrame.runPhase, 'active')
    assert.equal(await firstDeath.fallen.page.locator('.boneyard-game-over').count(), 0)
    assert.equal(await firstDeath.survivor.page.locator('.boneyard-game-over').count(), 0)
    firstSpectatorCamera = assertSpectatorCameraFrame(
      firstDeath.fallenFrame,
      guestHub.localPlayerId,
    )
    spectatorHud = await spectatorStatusReceipt(
      firstDeath.fallen.page,
      firstDeath.fallenFrame,
      guestHub.localPlayerId,
    )
    await firstDeath.fallen.page.screenshot({ path: firstDeathScreenshotPath })

    inputLock = await proveSpectatorInputLock(
      firstDeath.fallen.page,
      guestHub.localPlayerId,
    )
  } finally {
    await survivorEvasion.stop()
  }
  const waveRespawn = await forceCompletedWaveRespawn({
    host,
    observerPage: firstDeath.survivor.page,
    ownerPage: firstDeath.fallen.page,
    playerId: hostHub.localPlayerId,
  })
  const terminalDamage = {
    guest: applyDeterministicLethalDamage(host, guestHub.localPlayerId),
    host: applyDeterministicLethalDamage(host, hostHub.localPlayerId),
  }
  const terminal = await driveSurvivorToGameOver(firstDeath.survivor.page)
  await Promise.all([
    waitForGameOver(firstDeath.fallen.page),
    waitForGameOver(firstDeath.survivor.page),
  ])
  const terminalDeathRender = await waitForRenderedDeathSequence(firstDeath.survivor.page)
  const [fallenTerminalFrame, survivorTerminalFrame] = await Promise.all([
    boneyardFrame(firstDeath.fallen.page),
    boneyardFrame(firstDeath.survivor.page),
  ])
  assert.notEqual(fallenTerminalFrame.localPlayerLifeState, 'alive')
  assert.equal(fallenTerminalFrame.runPhase, 'game-over')
  assert.notEqual(survivorTerminalFrame.localPlayerLifeState, 'alive')
  assert.equal(survivorTerminalFrame.runPhase, 'game-over')
  assert.equal(fallenTerminalFrame.runId, survivorTerminalFrame.runId)
  assert.equal(
    getPlayerProgression(host.state(), hostHub.localPlayerId).deathEpoch,
    waveRespawn.authority.deathEpoch + 1,
  )
  assert.ok(survivorTerminalFrame.runGameOverTicks >= 0)
  assert.equal(fallenTerminalFrame.runGameOverExitTicks, null)
  assert.equal(survivorTerminalFrame.runGameOverExitTicks, null)
  assert.equal(fallenTerminalFrame.playerDeathWeaponCount, 2)
  assert.equal(survivorTerminalFrame.playerDeathWeaponCount, 2)
  assert.equal(fallenTerminalFrame.spectatorTargetPlayerId, null)
  await firstDeath.fallen.page.locator('.boneyard-spectator-status').waitFor({
    state: 'detached',
    timeout: 30_000,
  })
  assert.equal(await firstDeath.survivor.page.locator('.boneyard-spectator-status').count(), 0)
  await firstDeath.survivor.page.screenshot({ path: gameOverScreenshotPath })
  const returnToHub = await returnBothPlayersToHub(hostPage, guestPage)
  const returnedState = host.state()
  const returnedResets = {
    guest: postGameOverResetReceipt(returnedState, guestHub.localPlayerId),
    host: postGameOverResetReceipt(returnedState, hostHub.localPlayerId),
  }
  assert.equal(
    returnToHub.hostMaterialTint,
    getPlayerEconomy(returnedState, hostHub.localPlayerId).equipment.robe?.iconTints?.[0],
  )
  assert.equal(
    returnToHub.guestMaterialTint,
    getPlayerEconomy(returnedState, guestHub.localPlayerId).equipment.robe?.iconTints?.[0],
  )
  assert.deepEqual(returnedResets.host, {
    backpack: ['Health Potion', 'Mana Potion'],
    clothingMatchesSelectedElement: true,
    concentrations: [null, null],
    equipment: ['Hat', 'Robe', 'Staff'],
    experience: 0,
    learnedSkillIds: [0, 1, 2, 3, 4, 5, 6, 7, 32, 35],
    level: 1,
    primarySkillId: 32,
    belt: [
      { kind: 'skill', skillId: 35 }, null, null,
      { kind: 'health-potion' }, { kind: 'mana-potion' },
      ...Array(PLAYER_BELT_SLOT_COUNT - 5).fill(null),
    ],
    secondarySkillId: 35,
    storageContents: [['Hat', 'Health Potion', 'Mana Potion', 'Robe', 'Staff']],
    storageCount: 1,
  })
  assert.deepEqual(returnedResets.guest, {
    backpack: ['Health Potion', 'Mana Potion'],
    clothingMatchesSelectedElement: true,
    concentrations: [null, null],
    equipment: ['Hat', 'Robe', 'Staff'],
    experience: 0,
    learnedSkillIds: [0, 1, 2, 3, 4, 5, 6, 7, 40, 45],
    level: 1,
    primarySkillId: 40,
    belt: [
      { kind: 'skill', skillId: 45 }, null, null,
      { kind: 'health-potion' }, { kind: 'mana-potion' },
      ...Array(PLAYER_BELT_SLOT_COUNT - 5).fill(null),
    ],
    secondarySkillId: 45,
    storageContents: [['Hat', 'Health Potion', 'Mana Potion', 'Robe', 'Staff']],
    storageCount: 1,
  })

  const luthacusArchive = await proveLuthacusCompletedRunBottles(hostPage)

  assert.deepEqual(errors, {
    guest: { console: [], page: [] },
    host: { console: [], page: [] },
  })
  process.stdout.write(`${JSON.stringify({
    approach,
    browserVersion: browser.version(),
    deathSetup,
    errors,
    firstDeath: {
      deathRender: firstDeath.deathRender,
      deathPresentationFrame: firstDeath.deathPresentationFrame,
      fallen: firstDeath.fallen.label,
      fallenFrame: firstDeath.fallenFrame,
      healthSamples: firstDeath.healthSamples,
      stimulus: firstDeathDamage,
      survivor: firstDeath.survivor.label,
      survivorFrame: firstDeath.survivorFrame,
    },
    deathAnimationScreenshotPath,
    firstDeathScreenshotPath,
    enemyHitScreenshotPath,
    enemyShieldBreakScreenshotPath,
    enemyShieldScreenshotPath,
    firstSpectatorCamera,
    gameOverExitScreenshotPath: null,
    gameOverScreenshotPath,
    gateCrossing,
    inputLock,
    levelUpScreenshotPath,
    levelUpWaitingScreenshotPath,
    loadoutScreenshotPath,
    luthacusArchive,
    participants: {
      guestPlayerId: guestHub.localPlayerId,
      hostPlayerId: hostHub.localPlayerId,
      runId: hostInitial.runId,
    },
    spectatorHud,
    waveRespawn,
    returnToHub,
    returnedResets,
    returnedHubScreenshotPath,
    scope: deathGameOverOnly ? 'player-death-game-over' : 'multiplayer-combat-lifecycle',
    status: 'ok',
    progressionAndEffects,
    terminal: {
      deathRender: terminalDeathRender,
      fallenFrame: fallenTerminalFrame,
      survivorFrame: survivorTerminalFrame,
      stimulus: terminalDamage,
      ...terminal,
    },
  })}\n`)
  }
} catch (error) {
  process.stderr.write(`${JSON.stringify({
    error: error instanceof Error
      ? { message: error.message, stack: error.stack }
      : { message: String(error) },
    errors,
    guest: await pageDiagnostics(guestPage),
    host: await pageDiagnostics(hostPage),
  })}\n`)
  throw error
} finally {
  await Promise.all([
    hostContext.close(),
    guestContext.close(),
  ])
  await Promise.all([
    host.close(),
    vite?.close(),
    staticServer?.close(),
  ])
  await browser.close()
}

function postGameOverResetReceipt(state, playerId) {
  const character = getPlayerCharacter(state, playerId)
  const economy = getPlayerEconomy(state, playerId)
  const progression = getPlayerProgression(state, playerId)
  const skillBook = getPlayerSkillBook(state, playerId)
  const runtime = playerSkillRuntimeAt(state.playerEntities, playerId)
  assert.ok(runtime)
  const appearance = rollNativeStarterEquipmentAppearance(
    createNativeRng(progression.offerSeed),
    character.config.element,
  )
  const expectedTints = [appearance.primaryTint, appearance.secondaryTint]
  assert.deepEqual(economy.equipment.hat?.iconTints, expectedTints)
  assert.deepEqual(economy.equipment.robe?.iconTints, expectedTints)
  return {
    backpack: economy.backpack.map(item => item.name),
    clothingMatchesSelectedElement: true,
    concentrations: [runtime.concentrationSkillIdA, runtime.concentrationSkillIdB],
    equipment: [
      economy.equipment.hat?.name,
      economy.equipment.robe?.name,
      economy.equipment.weapon?.name,
    ],
    experience: progression.experience,
    learnedSkillIds: skillBook.permanentRanks.flatMap((rank, skillId) => (
      rank === 0 ? [] : [skillId]
    )),
    level: progression.level,
    primarySkillId: skillBook.primarySkillId,
    belt: getPlayerBelt(state, playerId),
    secondarySkillId: getPlayerBelt(state, playerId)[0]?.kind === 'skill'
      ? getPlayerBelt(state, playerId)[0].skillId
      : null,
    storageCount: economy.storage.length,
    storageContents: economy.storage.map(({ contents }) => (
      (contents ?? []).map(item => item.name).sort()
    )),
  }
}

async function proveLuthacusCompletedRunBottles(page) {
  await page.locator('[data-hub-shortcut="luthacus"]').click()
  const storage = page.getByRole('dialog', { name: "LUTHACUS' SCAVENGED GOODS" })
  await storage.waitFor({ timeout: 10_000 })
  await storage.locator('.hub-inventory-native-canvas[data-native-reveal="settled"]').waitFor()
  const backpack = storage.getByLabel('Backpack')
  await backpack.getByRole('button', { exact: true, name: 'Health Potion, quantity 1' }).waitFor()
  await backpack.getByRole('button', { exact: true, name: 'Mana Potion, quantity 1' }).waitFor()

  const archivedRoot = storage.getByLabel('Scavenged Goods')
    .locator('[data-inventory-owner="storage"]')
  assert.equal(await archivedRoot.count(), 1)
  const archivedRootId = await archivedRoot.getAttribute('data-inventory-item-id')
  assert.ok(archivedRootId)
  const archivedRootLabel = await archivedRoot.getAttribute('aria-label')
  assert.match(archivedRootLabel ?? '', /, quantity 1$/)

  await archivedRoot.dblclick()
  await archivedRoot.waitFor({ state: 'detached' })
  const backpackArchive = backpack.locator(
    `[data-inventory-owner="backpack"][data-inventory-item-id="${archivedRootId}"]`,
  )
  await backpackArchive.waitFor()
  await backpackArchive.dblclick()
  await storage.locator(`xpath=self::*[@data-native-sack-path="${archivedRootId}"]`).waitFor()
  await storage.locator('xpath=self::*[@data-native-sack-transition=""]').waitFor()

  const archivedNames = await backpack.locator('[data-inventory-owner="backpack"]')
    .evaluateAll((nodes) => nodes.map(node => (
      node.getAttribute('aria-label')?.replace(/, quantity \d+$/, '') ?? ''
    )).sort())
  assert.deepEqual(archivedNames, ['Hat', 'Health Potion', 'Mana Potion', 'Robe', 'Staff'])
  await page.screenshot({ path: luthacusBottlesScreenshotPath })
  await storage.locator('[data-inventory-parent-holder="true"]').click()
  await storage.locator('xpath=self::*[@data-native-sack-path=""]').waitFor()
  await storage.locator('xpath=self::*[@data-native-sack-transition=""]').waitFor()
  await page.keyboard.press('Escape')
  await storage.waitFor({ state: 'detached' })
  return {
    archivedNames,
    archivedRootId: Number(archivedRootId),
    archivedRootLabel,
    freshBackpackBottles: ['Health Potion', 'Mana Potion'],
    screenshotPath: luthacusBottlesScreenshotPath,
  }
}

async function proveHeldPointerTracking({
  guestPage,
  guestPlayerId,
  host,
  hostPage,
  hostPlayerId,
}) {
  const hostCanvas = hostPage.locator('.boneyard-world-canvas[data-game-renderer="pixi-webgl"]')
  await hostPage.bringToFront()
  await installNativePointerRayProbe(hostPage)
  const hostPoints = await horizontalAimPoints(hostCanvas)
  let fireRetargetPoint = null
  const fireBaseline = primaryCastReceipt(host, hostPlayerId)
  const fireProjectileBaselineId = latestOwnedPrimaryActorId(host, hostPlayerId, 'fire')
  await hostPage.mouse.move(hostPoints.left.x, hostPoints.left.y)
  const fireInitialPoint = await nativePointerRayReceipt(hostPage)
  await hostPage.mouse.down({ button: 'left' })
  let fireFirstEmission
  let fireFirstProjectile
  let fireSecondAcceptance
  let fireSecondEmission
  let fireSecondProjectile
  try {
    fireFirstEmission = await waitForPrimaryCast(
      host,
      hostPlayerId,
      (cast) => cast.emissionSequence > fireBaseline.emissionSequence,
      'Fire did not emit toward the initial held pointer',
    )
    assertNativeAimDirection(
      fireFirstEmission.aimDirection,
      fireInitialPoint.expectedDirection,
      'initial Fire character aim',
    )
    fireFirstProjectile = await waitForOwnedPrimaryActor(
      host,
      hostPlayerId,
      'fire',
      fireProjectileBaselineId,
      'Fire did not create its initial cursor-directed projectile',
    )
    assertNativeAimDirection(
      fireFirstProjectile.direction,
      fireInitialPoint.expectedDirection,
      'initial Fire projectile direction',
    )
    const requestedRetargetPoint = (await horizontalAimPoints(hostCanvas)).right
    await hostPage.mouse.move(requestedRetargetPoint.x, requestedRetargetPoint.y)
    fireRetargetPoint = await nativePointerRayReceipt(hostPage)
    fireSecondAcceptance = await waitForPrimaryCast(
      host,
      hostPlayerId,
      (cast) => (
        cast.castSequence >= fireBaseline.castSequence + 2
        && cast.aimDirection.x > 0
      ),
      'held Fire did not capture the moved pointer for its next cast',
    )
    assertNativeAimDirection(
      fireSecondAcceptance.aimDirection,
      fireRetargetPoint.expectedDirection,
      'retargeted Fire character aim',
    )
    fireSecondEmission = await waitForPrimaryCast(
      host,
      hostPlayerId,
      (cast) => cast.emissionSequence >= fireBaseline.emissionSequence + 2,
      'held Fire did not emit its retargeted successor',
    )
    assertNativeAimDirection(
      fireSecondEmission.aimDirection,
      fireRetargetPoint.expectedDirection,
      'retargeted Fire emission aim',
    )
    fireSecondProjectile = await waitForOwnedPrimaryActor(
      host,
      hostPlayerId,
      'fire',
      fireFirstProjectile.id,
      'held Fire did not create its retargeted successor projectile',
    )
    assertNativeAimDirection(
      fireSecondProjectile.direction,
      fireRetargetPoint.expectedDirection,
      'retargeted Fire projectile direction',
    )
  } finally {
    await hostPage.mouse.up({ button: 'left' })
  }
  const fireReleased = await waitForPrimaryCast(
    host,
    hostPlayerId,
    (cast) => !cast.held,
    'Fire primary remained held after mouse release',
  )

  const guestCanvas = guestPage.locator('.boneyard-world-canvas[data-game-renderer="pixi-webgl"]')
  await guestPage.bringToFront()
  await installNativePointerRayProbe(guestPage)
  const guestPoints = await horizontalAimPoints(guestCanvas)
  let airRetargetPoint = null
  const airTransientBaselineId = latestOwnedPrimaryActorId(host, guestPlayerId, 'air')
  await guestPage.mouse.move(guestPoints.left.x, guestPoints.left.y)
  const airInitialPoint = await nativePointerRayReceipt(guestPage)
  await guestPage.mouse.down({ button: 'left' })
  let airLeft
  let airLeftEmission
  let airRight
  let airRightEmission
  try {
    airLeft = await waitForPrimaryCast(
      host,
      guestPlayerId,
      (cast) => cast.channelActive && cast.aimDirection.x < 0,
      'Air did not acquire the initial held pointer',
    )
    assertNativeAimDirection(
      airLeft.aimDirection,
      airInitialPoint.expectedDirection,
      'initial Air character aim',
    )
    airLeftEmission = await waitForOwnedPrimaryActor(
      host,
      guestPlayerId,
      'air',
      airTransientBaselineId,
      'Air did not create its initial cursor-directed channel actor',
    )
    assertNativeAimDirection(
      airLeftEmission.direction,
      airInitialPoint.expectedDirection,
      'initial Air channel direction',
    )
    const requestedRetargetPoint = (await horizontalAimPoints(guestCanvas)).right
    await guestPage.mouse.move(requestedRetargetPoint.x, requestedRetargetPoint.y)
    airRetargetPoint = await nativePointerRayReceipt(guestPage)
    airRight = await waitForPrimaryCast(
      host,
      guestPlayerId,
      (cast) => cast.channelActive && cast.aimDirection.x > 0,
      'held Air did not follow the moved pointer',
    )
    assertNativeAimDirection(
      airRight.aimDirection,
      airRetargetPoint.expectedDirection,
      'retargeted Air character aim',
    )
    airRightEmission = await waitForOwnedPrimaryActor(
      host,
      guestPlayerId,
      'air',
      airLeftEmission.id,
      'held Air did not create its retargeted channel actor',
    )
    assertNativeAimDirection(
      airRightEmission.direction,
      airRetargetPoint.expectedDirection,
      'retargeted Air channel direction',
    )
    await guestPage.screenshot({ path: pointerTrackingScreenshotPath })
  } finally {
    await guestPage.mouse.up({ button: 'left' })
  }
  const airReleased = await waitForPrimaryCast(
    host,
    guestPlayerId,
    (cast) => !cast.held && !cast.channelActive,
    'Air primary remained active after mouse release',
  )

  return {
    air: {
      left: airLeft,
      leftEmission: airLeftEmission,
      points: { left: airInitialPoint, right: airRetargetPoint },
      released: airReleased,
      right: airRight,
      rightEmission: airRightEmission,
    },
    fire: {
      baseline: fireBaseline,
      firstEmission: fireFirstEmission,
      firstProjectile: fireFirstProjectile,
      points: { left: fireInitialPoint, right: fireRetargetPoint },
      released: fireReleased,
      secondAcceptance: fireSecondAcceptance,
      secondEmission: fireSecondEmission,
      secondProjectile: fireSecondProjectile,
    },
  }
}

async function horizontalAimPoints(canvas) {
  const [bounds, frame] = await Promise.all([
    canvas.boundingBox(),
    canvas.evaluate((node) => structuredClone(node.__sdrBoneyardFrame)),
  ])
  assert.ok(bounds, 'expected a Boneyard canvas for held-pointer tracking')
  const point = (requestedLogicalX, requestedLogicalY) => {
    const logicalX = Math.max(40, Math.min(1_560, requestedLogicalX))
    const logicalY = Math.max(40, Math.min(860, requestedLogicalY))
    const delta = {
      x: logicalX - frame.playerScreenX,
      y: logicalY - frame.playerScreenY + NATIVE_POINTER_AIM_ANCHOR_Y_PIXELS,
    }
    const length = Math.hypot(delta.x, delta.y)
    assert.ok(length > 0)
    return {
      expectedDirection: {
        x: delta.x / length,
        y: delta.y / length,
      },
      logical: { x: logicalX, y: logicalY },
      worldAim: {
        x: frame.cameraX - 800 / frame.cameraZoom + logicalX / frame.cameraZoom,
        y: frame.cameraY - 450 / frame.cameraZoom + logicalY / frame.cameraZoom,
      },
      x: bounds.x + logicalX / 1_600 * bounds.width,
      y: bounds.y + logicalY / 900 * bounds.height,
    }
  }
  return {
    left: point(frame.playerScreenX - 280, frame.playerScreenY - 160),
    right: point(frame.playerScreenX + 240, frame.playerScreenY + 125),
  }
}

async function installNativePointerRayProbe(page) {
  await page.evaluate((anchorY) => {
    window.__sdrPlayerReportPointerRay = null
    window.addEventListener('mousemove', (event) => {
      const canvas = document.querySelector(
        '.boneyard-world-canvas[data-game-renderer="pixi-webgl"]',
      )
      const frame = canvas?.__sdrBoneyardFrame
      if (!(canvas instanceof HTMLCanvasElement) || !frame) return
      const bounds = canvas.getBoundingClientRect()
      const logical = {
        x: (event.clientX - bounds.left) * 1_600 / bounds.width,
        y: (event.clientY - bounds.top) * 900 / bounds.height,
      }
      const delta = {
        x: logical.x - frame.playerScreenX,
        y: logical.y - frame.playerScreenY + anchorY,
      }
      const length = Math.hypot(delta.x, delta.y)
      if (!(length > 0)) return
      window.__sdrPlayerReportPointerRay = {
        camera: { x: frame.cameraX, y: frame.cameraY, zoom: frame.cameraZoom },
        client: { x: event.clientX, y: event.clientY },
        expectedDirection: { x: delta.x / length, y: delta.y / length },
        logical,
        player: { x: frame.playerX, y: frame.playerY },
        playerScreen: { x: frame.playerScreenX, y: frame.playerScreenY },
        worldAim: {
          x: frame.cameraX - 800 / frame.cameraZoom + logical.x / frame.cameraZoom,
          y: frame.cameraY - 450 / frame.cameraZoom + logical.y / frame.cameraZoom,
        },
      }
    }, true)
  }, NATIVE_POINTER_AIM_ANCHOR_Y_PIXELS)
}

async function nativePointerRayReceipt(page) {
  const receipt = await page.evaluate(() => structuredClone(
    window.__sdrPlayerReportPointerRay,
  ))
  assert.ok(receipt, 'browser did not capture the live pointer ray')
  return receipt
}

function assertNativeAimDirection(actual, expected, label) {
  const error = Math.max(
    Math.abs(actual.x - expected.x),
    Math.abs(actual.y - expected.y),
  )
  assert.ok(
    error <= 0.001,
    `${label} missed the cursor ray by ${error}: ${JSON.stringify({ actual, expected })}`,
  )
}

function latestOwnedPrimaryActorId(host, ownerId, kind) {
  return Math.max(0, ...[
    ...host.state().primarySpells.projectiles,
    ...host.state().primarySpells.transients,
  ].filter((actor) => actor.ownerId === ownerId && actor.kind === kind)
    .map(({ id }) => id))
}

async function waitForOwnedPrimaryActor(host, ownerId, kind, afterId, message) {
  const deadline = Date.now() + 10_000
  while (Date.now() < deadline) {
    const actor = [...host.state().primarySpells.projectiles,
      ...host.state().primarySpells.transients]
      .filter((candidate) => (
        candidate.ownerId === ownerId
        && candidate.kind === kind
        && candidate.id > afterId
      ))
      .sort((left, right) => right.id - left.id)[0]
    if (actor && 'direction' in actor) {
      return { direction: { ...actor.direction }, id: actor.id }
    }
    await new Promise((resolve) => setTimeout(resolve, 10))
  }
  throw new Error(message)
}

function primaryCastReceipt(host, playerId) {
  const player = getPlayerCharacter(host.state(), playerId)
  return {
    aimDirection: { ...player.primaryCast.aimDirection },
    castSequence: player.primaryCast.castSequence,
    channelActive: player.primaryCast.channelActive,
    emissionSequence: player.primaryCast.emissionSequence,
    headingIndex: player.headingIndex,
    held: player.primaryCast.held,
    tick: host.state().tick,
  }
}

async function waitForPrimaryCast(host, playerId, predicate, message, timeoutMs = 10_000) {
  const deadline = Date.now() + timeoutMs
  let receipt = primaryCastReceipt(host, playerId)
  while (Date.now() < deadline) {
    receipt = primaryCastReceipt(host, playerId)
    if (predicate(receipt)) return receipt
    await new Promise((resolve) => setTimeout(resolve, 10))
  }
  throw new Error(`${message}: ${JSON.stringify(receipt)}`)
}

function captureErrors(page) {
  const errors = { console: [], page: [] }
  const failedResources = new Set()
  page.on('console', (message) => {
    if (message.type() !== 'error') return
    const location = message.location().url
    errors.console.push(location ? `${message.text()} [${location}]` : message.text())
  })
  page.on('pageerror', (error) => errors.page.push(error.message))
  page.on('response', (response) => {
    if (response.status() < 400) return
    const failure = `HTTP ${response.status()} ${response.url()}`
    if (failedResources.has(failure)) return
    failedResources.add(failure)
    errors.console.push(failure)
  })
  return errors
}

async function enterHub(page, element) {
  await page.bringToFront()
  await page.goto(`${baseUrl}/game`, { waitUntil: 'domcontentloaded' })
  await page.getByRole('button', { name: 'Play' }).waitFor({ timeout: 360_000 })
  const tutorialOffer = page.getByRole('dialog', { name: 'Play the Tutorial?' })
  if (await tutorialOffer.isVisible()) {
    await tutorialOffer.getByRole('button', { exact: true, name: 'NO' }).click()
  }
  await page.getByRole('button', { name: 'Play' }).click()
  await page.getByRole('button', { name: 'New Game' }).click()
  await page.locator('.create-menu-scene[data-motion-settled="true"]').waitFor({
    timeout: 45_000,
  })
  await page.getByRole('button', { name: new RegExp(element, 'i') }).click()
  await page.locator('.create-menu-disciplines[data-visible="true"]').waitFor({
    timeout: 15_000,
  })
  await page.locator('.create-menu-discipline-arcane').click()
  await page.locator('.hub-scene[data-renderer-state="ready"]').waitFor({ timeout: 60_000 })
}

async function waitForPlayers(page, expected) {
  await page.waitForFunction((count) => (
    document.querySelector('.hub-world-canvas')?.__sdrHubFrame?.playerCount === count
  ), expected, { timeout: 30_000 })
}

async function waitForBoneyard(page) {
  await page.locator('.boneyard-scene[data-renderer-state="ready"]').waitFor({
    timeout: 90_000,
  })
  await page.waitForFunction(() => (
    document.querySelector('.boneyard-world-canvas')?.__sdrBoneyardFrame?.playerCount === 2
  ), undefined, { timeout: 30_000 })
}

async function waitForFirstEnemy(page) {
  await page.waitForFunction(() => {
    const scene = document.querySelector('.boneyard-scene')
    const frame = document.querySelector('.boneyard-world-canvas')?.__sdrBoneyardFrame
    return Number(scene?.getAttribute('data-wave-live-enemy-count')) >= 1
      && frame?.enemyCount >= 1
      && frame?.runPhase === 'active'
  }, undefined, { timeout: 90_000 })
}

async function hubFrame(page) {
  return page.locator('.hub-world-canvas').evaluate((node) => (
    structuredClone(node.__sdrHubFrame)
  ))
}

async function boneyardFrame(page) {
  return page.locator('.boneyard-world-canvas').evaluate((node) => (
    structuredClone(node.__sdrBoneyardFrame)
  ))
}

async function quickbarLabelsUnderPicker(page) {
  return page.locator('.hub-hud-quickbar-slot[data-populated="true"]').evaluateAll((slots) => (
    slots.map((slot) => slot.getAttribute('aria-label') ?? '')
  ))
}

async function proveSharedLevelUpAndEnemyEffects({
  casterOpeningEvasion,
  guestPage,
  guestPlayerId,
  host,
  hostPage,
  hostPlayerId,
  levelUpOnly,
  peerEvasion,
}) {
  const initialProgress = {
    guest: getPlayerProgression(host.state(), guestPlayerId).experience,
    host: getPlayerProgression(host.state(), hostPlayerId).experience,
  }
  assert.deepEqual(initialProgress, { guest: 89, host: 89 })
  const initialMeters = {
    guest: await experienceMeterReceipt(guestPage),
    host: await experienceMeterReceipt(hostPage),
  }
  assert.ok(Math.abs(initialMeters.guest.value - 89 / 90 * 100) < 1e-9)
  assert.ok(Math.abs(initialMeters.host.value - 89 / 90 * 100) < 1e-9)

  await peerEvasion.stop()
  const levelUpPresentationPromise = Promise.all([
    waitForLevelUpPresentation(hostPage, 120_000),
    waitForLevelUpPresentation(guestPage, 120_000),
  ])
  const terminalContact = await castFireUntilEnemyDies(hostPage)
  await casterOpeningEvasion.stop()
  assert.ok(terminalContact, 'ordinary Fire combat did not create a terminal enemy edge')
  const hostPicker = hostPage.getByRole('dialog', { name: 'Level 2. Select a skill.' })
  const guestPicker = guestPage.getByRole('dialog', { name: 'Level 2. Select a skill.' })
  await Promise.all([
    hostPicker.waitFor({ timeout: 30_000 }),
    guestPicker.waitFor({ timeout: 30_000 }),
  ])
  const [hostLevelUpPresentation, guestLevelUpPresentation] = await levelUpPresentationPromise
  const ownedPickerAudioState = {
    guest: await nonMusicMuteState(guestPage),
    host: await nonMusicMuteState(hostPage),
  }
  assert.deepEqual(ownedPickerAudioState, { guest: false, host: false })
  const barrier = host.state().levelUpBarrier
  assert.ok(barrier)
  assert.deepEqual(barrier.participantIds, [hostPlayerId, guestPlayerId].toSorted())
  assert.deepEqual(barrier.pendingPlayerIds, barrier.participantIds)
  assert.equal(barrier.sourcePlayerId, hostPlayerId)
  // The opening Skeleton's evaluated reward includes the arena's health scaling.
  const defeated = terminalContact.actorsBeforeCast.find(actor => actor.id === terminalContact.id)
  assert.equal(defeated?.config.enemyToken, 'SKELETON')
  const expectedExperience = initialProgress.host + 2 * defeated.config.experience
  assert.equal(barrier.milestoneExperience, expectedExperience)
  assert.equal(barrier.milestoneLevel, 2)
  assert.equal(barrier.runId, terminalContact.frame.runId)

  const progressions = {
    guest: getPlayerProgression(host.state(), guestPlayerId),
    host: getPlayerProgression(host.state(), hostPlayerId),
  }
  assert.equal(progressions.guest.experience, expectedExperience)
  assert.equal(progressions.host.experience, expectedExperience)
  assert.equal(progressions.guest.level, 2)
  assert.equal(progressions.host.level, 2)
  const leveledMeters = {
    guest: await experienceMeterReceipt(guestPage),
    host: await experienceMeterReceipt(hostPage),
  }
  const expectedLeveledPercent = (expectedExperience - 90) / (160 - 90) * 100
  assert.ok(Math.abs(leveledMeters.guest.value - expectedLeveledPercent) < 1e-9)
  assert.ok(Math.abs(leveledMeters.host.value - expectedLeveledPercent) < 1e-9)
  await Promise.all([guestPage, hostPage].map((page) => page.waitForFunction(() => (
    document.querySelector('.skill-picker-stage')?.getAttribute('data-picker-phase') === 'settled'
  ), undefined, { timeout: 15_000 })))

  // The killing cast is still down. Releasing it over a card must leave both choices pending.
  const firstCard = hostPicker.locator('button[data-choice-index="0"]')
  await firstCard.hover()
  await hostPage.mouse.up({ button: 'left' })
  await hostPage.waitForTimeout(250)
  assert.equal(await hostPicker.locator('.skill-picker-stage').getAttribute('data-picker-phase'), 'settled')
  assert.deepEqual(host.state().levelUpBarrier?.pendingPlayerIds, barrier.participantIds)

  const optionSets = {
    guest: await pickerSkillIds(guestPicker),
    host: await pickerSkillIds(hostPicker),
  }
  const wireOptionSets = {
    guest: progressions.guest.pendingOffer?.options.map(({ skillId }) => skillId) ?? [],
    host: progressions.host.pendingOffer?.options.map(({ skillId }) => skillId) ?? [],
  }
  assert.equal(optionSets.guest.length, 3)
  assert.equal(optionSets.host.length, 3)
  assert.deepEqual(optionSets, wireOptionSets)
  assert.notDeepEqual(optionSets.guest, optionSets.host)
  assert.equal(optionSets.guest.includes(10), false)
  assert.equal(optionSets.host.includes(10), false)
  const quickbarLabels = {
    guest: await quickbarLabelsUnderPicker(guestPage),
    host: await quickbarLabelsUnderPicker(hostPage),
  }
  assert.deepEqual(
    quickbarLabels.guest.map((label) => label.split(',')[0]),
    ['Magic Storm', 'Health Potion', 'Mana Potion'],
  )
  assert.deepEqual(
    quickbarLabels.host.map((label) => label.split(',')[0]),
    ['Ring of Fire', 'Health Potion', 'Mana Potion'],
  )

  const [hostTerminalFrame, guestTerminalFrame] = await Promise.all([
    boneyardFrame(hostPage),
    boneyardFrame(guestPage),
  ])
  const ownerActorId = terminalContact.id
  assert.equal(enemyById(hostTerminalFrame, ownerActorId), null)
  assert.equal(enemyById(guestTerminalFrame, ownerActorId), null)
  const hostEffects = deathEffectsForOwner(hostTerminalFrame, ownerActorId)
  const guestEffects = deathEffectsForOwner(guestTerminalFrame, ownerActorId)
  assert.ok(hostEffects.length >= 20, 'enhanced Skeleton death must retain independent debris')
  assert.deepEqual(guestEffects, hostEffects)
  assert.ok(hostEffects.some(({ entry }) => entry === 86), 'expected the native Unbind star')
  assert.ok(hostEffects.some(({ entry }) => entry >= 1819 && entry <= 1822))
  assert.equal(new Set(hostEffects.map(({ id }) => id)).size, hostEffects.length)
  await Promise.all([
    guestPage.screenshot({ path: guestLevelUpScreenshotPath }),
    hostPage.screenshot({ path: levelUpScreenshotPath }),
  ])

  const frozenTick = host.state().tick
  const frozenWorld = host.state().world
  await firstCard.click()
  const waiting = hostPage.locator('.skill-picker-waiting')
  await waiting.waitFor({ timeout: 15_000 })
  assert.equal(
    (await levelUpPresentationReceipt(hostPage)).dynamicSuppressed,
    false,
    'the shared waiting barrier must retain the frozen Boneyard background',
  )
  assert.equal(await guestPicker.count(), 1)
  const waitingAudioState = {
    guest: await nonMusicMuteState(guestPage),
    host: await nonMusicMuteState(hostPage),
  }
  assert.deepEqual(waitingAudioState, { guest: false, host: true })
  assert.deepEqual(host.state().levelUpBarrier?.pendingPlayerIds, [guestPlayerId])
  assert.equal(host.state().tick, frozenTick)
  assert.equal(host.state().world, frozenWorld)
  const frozenReceipt = authoritativeGameplayReceipt(host.state())

  await hostPage.bringToFront()
  await hostPage.keyboard.down('d')
  const hostCanvas = hostPage.locator('.boneyard-world-canvas')
  const canvasBounds = await hostCanvas.boundingBox()
  assert.ok(canvasBounds)
  await hostPage.mouse.click(
    canvasBounds.x + canvasBounds.width * 0.75,
    canvasBounds.y + canvasBounds.height * 0.5,
  )
  await hostPage.waitForTimeout(650)
  await hostPage.keyboard.up('d')
  assert.equal(host.state().tick, frozenTick)
  assert.equal(host.state().world, frozenWorld)
  assert.deepEqual(authoritativeGameplayReceipt(host.state()), frozenReceipt)
  const frozenFrame = await boneyardFrame(hostPage)
  assert.deepEqual(deathEffectsForOwner(frozenFrame, ownerActorId), hostEffects)
  await hostPage.screenshot({ path: levelUpWaitingScreenshotPath })

  const barrierRelease = observeBarrierRelease(host, frozenTick)
  await guestPicker.locator('button[data-choice-index="0"]').click()
  await Promise.all([
    waiting.waitFor({ state: 'detached', timeout: 15_000 }),
    guestPicker.waitFor({ state: 'detached', timeout: 15_000 }),
  ])
  assert.equal(host.state().levelUpBarrier, null)
  await Promise.all([hostPage, guestPage].map(page => page.locator(
    '.main-menu-page[data-gameplay-resume-grace="none"]',
  ).waitFor({ timeout: 1_000 })))
  for (const page of [hostPage, guestPage]) {
    assert.equal(await page.locator(
      '.gameplay-resume-progress-overlay[data-gameplay-resume-grace-reason="skill-picker-closed"]',
    ).count(), 0)
    assert.equal(
      await page.locator('.main-menu-page').getAttribute('data-gameplay-resume-grace'),
      'none',
    )
  }
  await Promise.all([hostPage, guestPage].map((page) => page.waitForFunction(() => (
    document.querySelector('.boneyard-world-canvas')?.dataset.levelUpDynamicSuppressed
      === 'false'
  ), undefined, { timeout: 15_000 })))
  const { firstResumedTick, releaseTick } = await barrierRelease
  assert.equal(releaseTick, frozenTick)
  if (levelUpOnly) assert.ok(firstResumedTick > frozenTick)
  else assert.equal(firstResumedTick, frozenTick + 1)

  const audio = {
    guest: await levelUpAudioReceipt(guestPage),
    host: await levelUpAudioReceipt(hostPage),
  }
  assert.deepEqual(audio.guest.levelUpRates, [1])
  assert.deepEqual(audio.host.levelUpRates, [1])
  assert.ok(audio.guest.openPanelMasterVolumes.length > 0)
  assert.ok(audio.host.openPanelMasterVolumes.length > 0)
  assert.equal(audio.guest.levelUpMasterVolumes.every(volume => volume > 0), true)
  assert.equal(audio.host.levelUpMasterVolumes.every(volume => volume > 0), true)
  assert.equal(audio.guest.openPanelMasterVolumes.every(volume => volume > 0), true)
  assert.equal(audio.host.openPanelMasterVolumes.every(volume => volume > 0), true)

  if (levelUpOnly) {
    return {
      audio,
      audioState: {
        ownedPicker: ownedPickerAudioState,
        waiting: waitingAudioState,
      },
      barrier,
      firstResumedTick,
      frozenTick,
      initialMeters,
      levelUpPresentations: {
        guest: guestLevelUpPresentation,
        host: hostLevelUpPresentation,
      },
      leveledMeters,
      optionSets,
      quickbarLabels,
      ownerActorId,
      retainedEffectCount: hostEffects.length,
    }
  }

  const guestEvasion = startSurvivorEvasion(guestPage, combatNavigation)
  const hostEvasion = startSurvivorEvasion(hostPage, combatNavigation)
  let resumedFrame
  let retirement
  let firstContact
  let hitSamples
  let shieldBreak
  try {
    resumedFrame = await waitForEffectAgeAdvance(hostPage, ownerActorId, hostEffects[0].ageTicks)
    retirement = await waitForDeathEffectsToRetire(
      hostPage,
      guestPage,
      ownerActorId,
    )
    await guestEvasion.stop()
    shieldBreak = await proveShieldBreak({
      casterPlayerId: guestPlayerId,
      guestPage,
      host,
      hostPage,
    })
    firstContact = await castAirForContact(guestPage)
    assert.ok(firstContact.current, 'the first Air contact must remain a live enemy')
    assert.ok(firstContact.current.currentHealth > 0, 'the first Air hit must be nonterminal')
    assert.ok(firstContact.current.currentHealth < firstContact.previous.currentHealth)
    assert.equal(host.state().levelUpBarrier, null, 'the Air hit must not open a second level barrier')
    hitSamples = [{
      action: firstContact.current.action,
      hitFlash: firstContact.current.hitFlash,
      tick: firstContact.frame.tick,
    }]
    const positiveHitSamples = hitSamples.filter(({ hitFlash }) => hitFlash > 0)
    assert.ok(positiveHitSamples.length >= 1, `missing the replicated hit overlay: ${JSON.stringify(hitSamples)}`)
    await guestPage.screenshot({ path: enemyHitScreenshotPath })
  } finally {
    await Promise.all([
      guestEvasion.stop(),
      hostEvasion.stop(),
    ])
  }
  assert.ok(audio.guest.sources.some((source) => source.includes('skeleton-die')))
  assert.ok(audio.guest.sources.some((source) => source.includes('bone-crack')))
  assert.ok(audio.host.sources.some((source) => source.includes('bone-crack')))

  return {
    audio,
    audioState: {
      ownedPicker: ownedPickerAudioState,
      waiting: waitingAudioState,
    },
    barrier,
    firstContact: {
      acceptedTick: firstContact.acceptedTick,
      actorId: firstContact.id,
      healthAfter: firstContact.current.currentHealth,
      healthBefore: firstContact.previous.currentHealth,
      hitSamples,
    },
    firstResumedTick,
    frozenTick,
    initialMeters,
    levelUpPresentations: {
      guest: guestLevelUpPresentation,
      host: hostLevelUpPresentation,
    },
    leveledMeters,
    optionSets,
    ownerActorId,
    retainedEffectCount: hostEffects.length,
    resumedEffectAge: deathEffectsForOwner(resumedFrame, ownerActorId)[0]?.ageTicks ?? null,
    retirement,
    shieldBreak,
  }
}

async function proveShieldBreak({ casterPlayerId, guestPage, host, hostPage }) {
  fortifyShieldProofCaster(host, casterPlayerId)
  const armed = await armAirTargetShield(guestPage, host)
  await guestPage.screenshot({ path: enemyShieldScreenshotPath })
  const audioStarts = {
    guest: await audioEventCount(guestPage),
    host: await audioEventCount(hostPage),
  }
  const [contact, peerFrame] = await Promise.all([
    castAirForShieldBreak(guestPage, host, armed),
    waitForShieldBreakEffectFrame(hostPage, armed.actorId),
  ])
  await guestPage.screenshot({ path: enemyShieldBreakScreenshotPath })
  const [guestAudio, hostAudio] = await Promise.all([
    waitForShieldBreakAudio(guestPage, audioStarts.guest),
    waitForShieldBreakAudio(hostPage, audioStarts.host),
  ])
  const peerEffects = shieldBreakEffectsForOwner(peerFrame, armed.actorId)
  assert.equal(peerEffects.length, 20)
  assert.deepEqual(
    peerEffects.map(({ id }) => id),
    contact.effects.map(({ id }) => id),
  )
  return {
    actorId: armed.actorId,
    armedTick: armed.armedTick,
    audio: { guest: guestAudio, host: hostAudio },
    breakTick: contact.frame.tick,
    effectAlphaMaximum: Math.max(...contact.effects.map(({ alpha }) => alpha)),
    effectAlphaMinimum: Math.min(...contact.effects.map(({ alpha }) => alpha)),
    effectCount: contact.effects.length,
    effectIds: contact.effects.map(({ id }) => id),
    healthAfter: contact.current.currentHealth,
    healthBefore: armed.healthBefore,
  }
}

function fortifyShieldProofCaster(host, playerId) {
  const state = host.state()
  const index = state.playerEntities.identities.findIndex((identity) => (
    identity.playerId === playerId
  ))
  assert.ok(index >= 0, `shield-proof caster ${playerId} was absent`)
  const progression = state.playerEntities.progressions[index]
  assert.ok(progression)
  state.playerEntities.progressions[index] = {
    ...progression,
    currentHealth: 500,
    maximumHealth: 500,
  }
}

function applyDeterministicLethalDamage(host, playerId) {
  const state = host.state()
  const before = getPlayerProgression(state, playerId)
  const damage = before.currentHealth + 10
  state.playerEntities = damagePlayerEntity(
    state.playerEntities,
    playerId,
    damage,
    state.tick,
  )
  const after = getPlayerProgression(state, playerId)
  assert.equal(after.currentHealth, -10)
  assert.equal(after.lifeState, 'lethal-pending')
  return {
    damage,
    healthAfter: after.currentHealth,
    healthBefore: before.currentHealth,
    playerId,
  }
}

async function forceCompletedWaveRespawn({ host, observerPage, ownerPage, playerId }) {
  const state = host.state()
  assert.equal(state.world.kind, 'boneyard')
  assert.ok(state.world.waves, 'wave respawn proof requires native wave authority')
  const runId = state.world.runId
  const deathEpoch = getPlayerProgression(state, playerId).deathEpoch
  const spawn = { x: state.world.spawn.x, y: state.world.spawn.y }
  state.world = {
    ...state.world,
    waves: {
      ...state.world.waves,
      phase: 'wave-threshold',
      populationThreshold: Number.MAX_SAFE_INTEGER,
      waveOrdinal: Math.max(1, state.world.waves.waveOrdinal),
    },
  }

  const deadline = Date.now() + 30_000
  let authorityReceipt = null
  while (Date.now() < deadline) {
    const current = host.state()
    if (
      current.world.kind === 'boneyard'
      && current.world.runId === runId
      && current.world.waves?.phase === 'wave-lull-delay'
      && getPlayerProgression(current, playerId).lifeState === 'alive'
    ) {
      const player = getPlayerCharacter(current, playerId)
      authorityReceipt = {
        deathEpoch: getPlayerProgression(current, playerId).deathEpoch,
        health: getPlayerProgression(current, playerId).currentHealth,
        mana: getPlayerProgression(current, playerId).currentMana,
        shieldTicks: getPlayerProgression(current, playerId).respawnShieldTicksRemaining,
        position: { ...player.position },
        runId,
        spawn,
        tick: current.tick,
        waveOrdinal: current.world.waves.waveOrdinal,
      }
      break
    }
    await new Promise((resolve) => setImmediate(resolve))
  }
  assert.ok(authorityReceipt, 'completed wave did not respawn the dead owner')
  assert.equal(authorityReceipt.deathEpoch, deathEpoch)
  assert.deepEqual(authorityReceipt.position, spawn)
  assert.ok(authorityReceipt.shieldTicks > 0 && authorityReceipt.shieldTicks <= 500)
  const protectedState = host.state()
  const blocked = damagePlayerEntity(protectedState.playerEntities, playerId, 1000, protectedState.tick)
  assert.equal(blocked, protectedState.playerEntities, 'the respawn shield must block a lethal hit')

  await Promise.all([ownerPage, observerPage].map((page) => page.waitForFunction((id) => {
    const frame = document.querySelector('.boneyard-world-canvas')?.__sdrBoneyardFrame
    const sample = frame?.playerSamples?.find((player) => player.id === id)
    return sample?.lifeState === 'alive' && sample.magicShieldVisible && sample.respawnShieldTicksRemaining > 0
  }, playerId, { timeout: 30_000 })))
  await ownerPage.screenshot({ path: `${screenshotRoot}/solomon-dark-multiplayer-respawn.png` })
  const [ownerFrame, observerFrame] = await Promise.all([
    boneyardFrame(ownerPage),
    boneyardFrame(observerPage),
  ])
  assert.equal(ownerFrame.localPlayerLifeState, 'alive')
  assert.equal(ownerFrame.spectatorTargetPlayerId, null)
  assert.equal(ownerFrame.cameraSubjectPlayerId, playerId)
  assert.equal(ownerFrame.playerDeathWeaponCount, 0)
  assert.equal(
    await ownerPage.locator('.boneyard-spectator-status').count(),
    0,
  )
  assert.equal(
    observerFrame.playerSamples.find((player) => player.id === playerId)?.lifeState,
    'alive',
  )
  const expiry = authorityReceipt.tick + authorityReceipt.shieldTicks
  await Promise.all([ownerPage, observerPage].map((page) => page.waitForFunction(({ id, expiry }) => {
    const frame = document.querySelector('.boneyard-world-canvas')?.__sdrBoneyardFrame
    const sample = frame?.playerSamples?.find((player) => player.id === id)
    return frame?.tick >= expiry && sample?.respawnShieldTicksRemaining === 0 && !sample.magicShieldVisible
  }, { id: playerId, expiry }, { timeout: 30_000 })))
  return { authority: authorityReceipt, expiry, observerTick: observerFrame.tick, ownerTick: ownerFrame.tick }
}

async function armAirTargetShield(page, host, deadline = Date.now() + 30_000) {
  while (Date.now() < deadline) {
    const frame = await boneyardFrame(page)
    const target = nearestAirTarget(frame)
    if (!target) {
      await approachNearestAirTarget(page, frame, combatNavigation, 180)
      continue
    }
    const state = host.state()
    if (state.world.kind !== 'boneyard') throw new Error('expected a Boneyard shield proof')
    const index = state.world.enemies.actors.findIndex(({ id }) => id === target.id)
    const actor = state.world.enemies.actors[index]
    if (!actor || actor.lifeState !== 'alive') continue
    const armedTick = state.tick
    state.world.enemies.actors[index] = {
      ...actor,
      shieldHealth: SHIELD_PROOF_CONTACT_HEALTH,
      shieldMaximumHealth: SHIELD_PROOF_CONTACT_HEALTH,
      shieldPulse: 3,
      shieldSoundCooldownTicks: 0,
    }
    await page.waitForFunction(({ actorId, armedTick }) => {
      const rendered = document.querySelector('.boneyard-world-canvas')?.__sdrBoneyardFrame
      return rendered?.tick > armedTick
        && rendered.enemySamples.some(({ id }) => id === actorId)
    }, { actorId: actor.id, armedTick }, { timeout: 5_000 })
    return {
      actorId: actor.id,
      armedTick,
      healthBefore: actor.currentHealth,
      lastDamagedByPlayerIdBefore: actor.lastDamagedByPlayerId,
      lastDamageTickBefore: actor.lastDamageTick,
    }
  }
  throw new Error('no reachable enemy was available for the shield proof')
}

async function castAirForShieldBreak(page, host, armed, deadline = Date.now() + 30_000) {
  const canvas = page.locator('.boneyard-world-canvas[data-game-renderer="pixi-webgl"]')
  while (Date.now() < deadline) {
    const before = await boneyardFrame(page)
    if (before.localPlayerLifeState !== 'alive') {
      throw new Error(`Air caster died before the shield proof: ${JSON.stringify(before)}`)
    }
    const target = enemyById(before, armed.actorId)
    if (!target || target.lifeState === 'death') {
      throw new Error(`shield target ${armed.actorId} left living play before contact`)
    }
    if (!visibleEnemy(before, target) || !airPathReachesTarget(before, target)) {
      await approachAirTarget(page, before, target, combatNavigation, 180)
      continue
    }
    const point = await enemyScreenPoint(
      canvas,
      before,
      target,
      -NATIVE_POINTER_AIM_ANCHOR_Y_PIXELS,
    )
    assert.ok(point, 'expected the Boneyard canvas before the shield-breaking Air cast')
    await page.bringToFront()
    await canvas.evaluate((node, pointer) => {
      node.dispatchEvent(new MouseEvent('mousedown', {
        bubbles: true,
        button: 0,
        buttons: 1,
        cancelable: true,
        clientX: pointer.x,
        clientY: pointer.y,
        view: window,
      }))
      window.dispatchEvent(new MouseEvent('mouseup', {
        bubbles: true,
        button: 0,
        buttons: 0,
        cancelable: true,
        clientX: pointer.x,
        clientY: pointer.y,
        view: window,
      }))
    }, point)
    // Both transitions publish in one browser task and are queued on adjacent
    // host ticks, producing exactly one Air emission for one shield contact.
    const frame = await waitForShieldBreakEffectFrame(page, armed.actorId)
    const effects = shieldBreakEffectsForOwner(frame, armed.actorId)
    const current = enemyById(frame, armed.actorId)
    assert.ok(current, 'shield break removed the living body')
    assert.equal(current.currentHealth, armed.healthBefore)
    const state = host.state()
    assert.equal(state.world.kind, 'boneyard')
    if (state.world.kind !== 'boneyard') throw new Error('expected Boneyard state')
    const authoritative = state.world.enemies.actors.find(({ id }) => id === armed.actorId)
    assert.ok(authoritative)
    assert.equal(authoritative.currentHealth, armed.healthBefore)
    assert.equal(
      authoritative.lastDamagedByPlayerId,
      armed.lastDamagedByPlayerIdBefore,
    )
    assert.equal(authoritative.lastDamageTick, armed.lastDamageTickBefore)
    assert.equal(authoritative.shieldHealth, 0)
    assert.equal(authoritative.shieldMaximumHealth, 0)
    assert.ok(effects.every(({ alpha, entry, kind }) => (
      alpha >= 0
      && alpha <= 1.25
      && entry === 69
      && kind === 'fade'
    )))
    return { current, effects, frame }
  }
  throw new Error(`Air combat could not reach shielded actor ${armed.actorId}`)
}

async function waitForShieldBreakEffectFrame(page, actorId) {
  const deadline = Date.now() + 10_000
  while (Date.now() < deadline) {
    const frame = await boneyardFrame(page)
    if (shieldBreakEffectsForOwner(frame, actorId).length === 20) return frame
    await page.waitForTimeout(10)
  }
  throw new Error(`peer did not render the 20 shield-break particles for actor ${actorId}`)
}

function shieldBreakEffectsForOwner(frame, ownerActorId) {
  return deathEffectsForOwner(frame, ownerActorId).filter(({ entry, kind }) => (
    entry === 69 && kind === 'fade'
  ))
}

async function audioEventCount(page) {
  return page.evaluate(() => window.__sdrAudioEvents.length)
}

async function waitForShieldBreakAudio(page, eventStart) {
  await page.waitForFunction((start) => {
    const events = window.__sdrAudioEvents.slice(start)
    return ['hit-shield', 'pop-shield'].every((cue) => events.some(({ src, type }) => (
      type === 'buffer-start' && src.includes(cue)
    )))
  }, eventStart, { timeout: 10_000 })
  const events = await page.evaluate((start) => window.__sdrAudioEvents
    .slice(start)
    .filter(({ src, type }) => (
      type === 'buffer-start'
      && (src.includes('hit-shield') || src.includes('pop-shield'))
    ))
    .map(({ playbackRate, src }) => ({ playbackRate, src })), eventStart)
  const hit = events.find(({ src }) => src.includes('hit-shield'))
  const pop = events.find(({ src }) => src.includes('pop-shield'))
  assert.ok(hit)
  assert.ok(pop)
  assert.ok(hit.playbackRate >= 0.8 && hit.playbackRate < 0.85)
  assert.equal(pop.playbackRate, Math.fround(0.8))
  return {
    hitShieldRate: hit.playbackRate,
    popShieldRate: pop.playbackRate,
  }
}

async function castAirForContact(page, deadline = Date.now() + 60_000) {
  const canvas = page.locator('.boneyard-world-canvas[data-game-renderer="pixi-webgl"]')
  while (Date.now() < deadline) {
    const before = await boneyardFrame(page)
    if (before.localPlayerLifeState !== 'alive') {
      throw new Error(`Air caster died before the hit proof: ${JSON.stringify({
        enemySamples: before.enemySamples,
        health: before.localPlayerHealth,
        lifeState: before.localPlayerLifeState,
        playerX: before.playerX,
        playerY: before.playerY,
        tick: before.tick,
      })}`)
    }
    const target = nearestAirTarget(before)
    if (!target) {
      await approachNearestAirTarget(page, before, combatNavigation, 180)
      continue
    }
    const previousById = new Map(before.enemySamples
      .filter((enemy) => enemy.lifeState !== 'death' && enemy.currentHealth > 0)
      .map((enemy) => [enemy.id, {
        currentHealth: enemy.currentHealth,
        lifeState: enemy.lifeState,
      }]))
    const manaBefore = before.localPlayerMana
    const point = await enemyScreenPoint(
      canvas,
      before,
      target,
      -NATIVE_POINTER_AIM_ANCHOR_Y_PIXELS,
    )
    assert.ok(point, 'expected the Boneyard canvas before the Air cast')
    await page.bringToFront()
    await page.mouse.move(point.x, point.y)
    await page.mouse.down({ button: 'left' })
    try {
      let acceptedTick = null
      const contactDeadline = Math.min(deadline, Date.now() + 3_000)
      while (Date.now() < contactDeadline) {
        const frame = await boneyardFrame(page)
        if (frame.localPlayerMana < manaBefore) acceptedTick ??= frame.tick
        const damaged = firstDamagedEnemy(frame, previousById)
        if (damaged) {
          return {
            acceptedTick: acceptedTick ?? frame.tick,
            ...damaged,
            deadline,
            frame,
          }
        }
        await page.waitForTimeout(20)
      }
    } finally {
      await page.mouse.up({ button: 'left' })
    }
  }
  throw new Error('Air combat did not produce an authoritative enemy hit')
}

async function castFireUntilEnemyDies(page, deadline = Date.now() + 90_000) {
  const canvas = page.locator('.boneyard-world-canvas[data-game-renderer="pixi-webgl"]')
  let nextReadyTick = 0
  while (Date.now() < deadline) {
    const before = await boneyardFrame(page)
    if (before.localPlayerLifeState !== 'alive') {
      throw new Error(`Fire caster died before the XP proof: ${JSON.stringify({
        enemySamples: before.enemySamples,
        health: before.localPlayerHealth,
        lifeState: before.localPlayerLifeState,
        playerX: before.playerX,
        playerY: before.playerY,
        tick: before.tick,
      })}`)
    }
    if (before.tick < nextReadyTick) {
      await evadeEnemyPack(page, before, combatNavigation, 140)
      continue
    }
    const target = nearestFireTarget(before)
    if (!target) {
      await approachNearestFireTarget(page, before, combatNavigation, 180)
      continue
    }
    const previousById = new Map(before.enemySamples
      .filter((enemy) => enemy.lifeState !== 'death' && enemy.currentHealth > 0)
      .map((enemy) => [enemy.id, {
        currentHealth: enemy.currentHealth,
        lifeState: enemy.lifeState,
      }]))
    const actorsBeforeCast = host.state().world.enemies.actors
    const knownDeathEffectIds = new Set(
      host.state().world.kind === 'boneyard'
        ? host.state().world.enemies.deathEffects.map(({ id }) => id)
        : [],
    )
    const manaBefore = before.localPlayerMana
    const point = await enemyScreenPoint(canvas, before, target)
    assert.ok(point, 'expected the Boneyard canvas before the Fire cast')
    await page.bringToFront()
    await page.mouse.move(point.x, point.y)
    await page.mouse.down({ button: 'left' })
    await page.waitForTimeout(35)

    let acceptedTick = null
    const contactDeadline = Math.min(deadline, Date.now() + 5_000)
    while (Date.now() < contactDeadline) {
      const frame = await boneyardFrame(page)
      if (frame.localPlayerMana < manaBefore) acceptedTick ??= frame.tick
      const damaged = firstDamagedEnemy(frame, previousById)
      if (host.state().levelUpBarrier !== null) {
        const terminalEffect = host.state().world.kind === 'boneyard'
          ? host.state().world.enemies.deathEffects.find(({ id }) => (
              !knownDeathEffectIds.has(id)
            ))
          : undefined
        const id = terminalEffect?.ownerActorId ?? damaged?.id ?? target.id
        return {
          acceptedTick: acceptedTick ?? frame.tick,
          actorsBeforeCast,
          current: null,
          deadline,
          frame,
          id,
          previous: previousById.get(id) ?? damaged?.previous,
        }
      }
      if (damaged) {
        if (!damaged.current || damaged.current.currentHealth <= 0) {
          return {
            acceptedTick: acceptedTick ?? frame.tick,
            actorsBeforeCast,
            ...damaged,
            deadline,
            frame,
          }
        }
        nextReadyTick = (acceptedTick ?? frame.tick) + PRIMARY_CAST_ACTION_END_TICK
        break
      }
      await evadeEnemyPack(page, frame, combatNavigation, 100)
    }
    await page.mouse.up({ button: 'left' })
    if (acceptedTick !== null) {
      nextReadyTick = acceptedTick + PRIMARY_CAST_ACTION_END_TICK
    }
  }
  throw new Error('Fire combat did not produce an authoritative enemy death')
}

function nearestAirTarget(frame) {
  return frame.enemySamples
    .filter((enemy) => visibleEnemy(frame, enemy) && airPathReachesTarget(frame, enemy))
    .toSorted((left, right) => (
      left.currentHealth - right.currentHealth
      || enemyDistance(frame, left) - enemyDistance(frame, right)
      || left.id - right.id
    ))[0] ?? null
}

function nearestFireTarget(frame) {
  return frame.enemySamples
    .filter((enemy) => (
      visibleEnemy(frame, enemy)
      && enemyDistance(frame, enemy) <= 135
      && firePathReachesTarget(frame, enemy)
    ))
    .toSorted((left, right) => (
      enemyDistance(frame, left) - enemyDistance(frame, right)
      || left.id - right.id
    ))[0] ?? null
}

function visibleEnemy(frame, enemy) {
  if (enemy.lifeState === 'death' || enemy.currentHealth <= 0) return false
  const x = frame.playerScreenX + (enemy.x - frame.playerX) * 1.35
  const y = frame.playerScreenY + (enemy.y - frame.playerY) * 1.35
  return x >= 30 && x <= 1_570 && y >= 30 && y <= 870
}

function airPathReachesTarget(origin, target) {
  const start = {
    x: origin.playerX ?? origin.x,
    y: origin.playerY ?? origin.y,
  }
  const end = { x: target.x, y: target.y }
  const distance = Math.hypot(end.x - start.x, end.y - start.y)
  if (distance === 0) return true
  const worldProgress = firstBoneyardPathBlockProgress(
    start,
    end,
    combatNavigation.bounds,
    combatNavigation.collision,
    0,
  )
  const conservativeActorEntry = Math.max(0, 1 - 12 / distance)
  return worldProgress === null || worldProgress - conservativeActorEntry > 1e-9
}

function firePathReachesTarget(origin, target) {
  const start = {
    x: origin.playerX ?? origin.x,
    y: origin.playerY ?? origin.y,
  }
  const end = { x: target.x, y: target.y }
  const distance = Math.hypot(end.x - start.x, end.y - start.y)
  if (distance === 0) return true
  const worldProgress = firstBoneyardPathBlockProgress(
    start,
    end,
    combatNavigation.bounds,
    combatNavigation.collision,
    PRIMARY_SPELL_FIRE_COLLISION_RADIUS,
  )
  const actorEntry = Math.max(
    0,
    1 - (PRIMARY_SPELL_FIRE_COLLISION_RADIUS + 12) / distance,
  )
  return worldProgress === null || worldProgress - actorEntry > 1e-9
}

async function enemyScreenPoint(canvas, frame, enemy, logicalYOffset = 0) {
  const bounds = await canvas.boundingBox()
  if (!bounds) return null
  const logicalX = frame.playerScreenX + (enemy.x - frame.playerX) * 1.35
  const logicalY = frame.playerScreenY + (enemy.y - frame.playerY) * 1.35
    + logicalYOffset
  return {
    x: bounds.x + logicalX / 1_600 * bounds.width,
    y: bounds.y + logicalY / 900 * bounds.height,
  }
}

function enemyById(frame, actorId) {
  return frame.enemySamples.find(({ id }) => id === actorId) ?? null
}

function enemyDistance(frame, enemy) {
  return Math.hypot(enemy.x - frame.playerX, enemy.y - frame.playerY)
}

function firstDamagedEnemy(frame, previousById) {
  for (const [id, previous] of previousById) {
    const current = enemyById(frame, id)
    if (
      !current
      || current.currentHealth < previous.currentHealth
      || (current.lifeState === 'death' && previous.lifeState !== 'death')
    ) return { current, id, previous }
  }
  return null
}

function deathEffectsForOwner(frame, ownerActorId) {
  return frame.enemyDeathEffectSamples
    .filter((effect) => effect.ownerActorId === ownerActorId)
    .toSorted((left, right) => left.id - right.id)
}

function authoritativeGameplayReceipt(state) {
  if (state.world.kind !== 'boneyard') throw new Error('expected a Boneyard pause receipt')
  return {
    characters: state.playerEntities.identities.map(({ playerId }, index) => ({
      combat: {
        coldSlowTicks: state.playerEntities.progressions[index].coldSlowTicks,
        currentHealth: state.playerEntities.progressions[index].currentHealth,
        currentMana: state.playerEntities.progressions[index].currentMana,
        dazzleTicks: state.playerEntities.progressions[index].dazzleTicks,
        deathTick: state.playerEntities.progressions[index].deathTick,
        lifeState: state.playerEntities.progressions[index].lifeState,
        poisonTicksRemaining: state.playerEntities.progressions[index].poisonTicksRemaining,
      },
      locomotion: state.playerEntities.locomotions[index],
      playerId,
      primaryCast: state.playerEntities.primaryCasts[index],
    })),
    primarySpells: state.primarySpells,
    run: state.run,
    tick: state.tick,
    world: state.world,
  }
}

async function experienceMeterReceipt(page) {
  const meter = page.getByRole('progressbar', { name: 'Experience' })
  const value = Number(await meter.getAttribute('aria-valuenow'))
  const clipPath = await meter.locator('.hub-hud-xp-fill').evaluate((node) => node.style.clipPath)
  assert.equal(Number.isFinite(value), true)
  return { clipPath, value }
}

async function pickerSkillIds(picker) {
  return picker.locator('button[data-choice-index]').evaluateAll((buttons) => (
    buttons.map((button) => Number(button.getAttribute('data-skill-id')))
  ))
}

async function observeBarrierRelease(host, frozenTick) {
  const deadline = Date.now() + 30_000
  while (Date.now() < deadline) {
    const state = host.state()
    if (state.levelUpBarrier === null) {
      const releaseTick = state.tick
      while (Date.now() < deadline) {
        const firstResumedTick = host.state().tick
        if (firstResumedTick > releaseTick) {
          return { firstResumedTick, releaseTick }
        }
        await new Promise((resolve) => setImmediate(resolve))
      }
      break
    }
    assert.equal(state.tick, frozenTick)
    await new Promise((resolve) => setImmediate(resolve))
  }
  throw new Error(`level-up barrier did not release after tick ${frozenTick}`)
}

async function waitForEffectAgeAdvance(page, ownerActorId, initialAge) {
  const deadline = Date.now() + 5_000
  while (Date.now() < deadline) {
    const frame = await boneyardFrame(page)
    const effects = deathEffectsForOwner(frame, ownerActorId)
    if (effects.some(({ ageTicks }) => ageTicks > initialAge)) return frame
    await page.waitForTimeout(20)
  }
  throw new Error(`death effects for actor ${ownerActorId} did not resume`)
}

async function waitForDeathEffectsToRetire(hostPage, guestPage, ownerActorId) {
  const observedIds = new Set()
  const deadline = Date.now() + 15_000
  while (Date.now() < deadline) {
    const [hostFrame, guestFrame] = await Promise.all([
      boneyardFrame(hostPage),
      boneyardFrame(guestPage),
    ])
    const hostEffects = deathEffectsForOwner(hostFrame, ownerActorId)
    const guestEffects = deathEffectsForOwner(guestFrame, ownerActorId)
    for (const { id } of hostEffects) observedIds.add(id)
    for (const { id } of guestEffects) observedIds.add(id)
    if (hostEffects.length === 0 && guestEffects.length === 0) {
      return { observedEffectIds: [...observedIds].toSorted((a, b) => a - b), tick: hostFrame.tick }
    }
    await hostPage.waitForTimeout(50)
  }
  throw new Error(`death effects for actor ${ownerActorId} did not retire`)
}

async function levelUpAudioReceipt(page) {
  const receipt = await page.evaluate(() => ({
    events: window.__sdrAudioEvents.map((event) => ({ ...event })),
    sources: [...window.__sdrAudioPlaySources],
  }))
  const levelUp = receipt.events.filter(({ src, type }) => (
    type === 'buffer-start' && src.includes('level-up')
  ))
  const openPanel = receipt.events.filter(({ src, type }) => (
    type === 'buffer-start' && src.includes('openpanel')
  ))
  return {
    levelUpMasterVolumes: levelUp.map(({ masterVolume }) => masterVolume),
    levelUpRates: levelUp.map(({ playbackRate }) => playbackRate),
    openPanelMasterVolumes: openPanel.map(({ masterVolume }) => masterVolume),
    sources: receipt.sources,
  }
}

async function nonMusicMuteState(page) {
  return page.locator('.main-menu-page').evaluate((root) => (
    root.getAttribute('data-game-sounds-muted') === 'true'
  ))
}

async function waitForLevelUpPresentation(page, timeout = 15_000) {
  await page.waitForFunction(() => {
    const canvas = document.querySelector('.boneyard-world-canvas')
    return canvas?.dataset.levelUpDynamicSuppressed === 'false'
      && Number(canvas.__sdrBoneyardFrame?.levelUpParticleCount) > 0
  }, undefined, { polling: 20, timeout })
  return levelUpPresentationReceipt(page)
}

async function levelUpPresentationReceipt(page) {
  return page.locator('.boneyard-world-canvas').evaluate((canvas) => ({
    dynamicSuppressed: canvas.dataset.levelUpDynamicSuppressed === 'true',
    particleCount: Number(canvas.__sdrBoneyardFrame?.levelUpParticleCount),
    presentationId: Number(canvas.dataset.levelUpPresentationId),
  }))
}

async function boneyardFrameWithSpectatorStatus(page) {
  return page.locator('.boneyard-scene').evaluate((scene) => ({
    frame: structuredClone(
      scene.querySelector('.boneyard-world-canvas')?.__sdrBoneyardFrame,
    ),
    spectatorStatusCount: scene.querySelectorAll('.boneyard-spectator-status').length,
  }))
}

async function driveDesignatedHostToSpectating({ guest, host, navigation }) {
  const healthSamples = []
  let deathPresentationFrame = null
  let sawDeathPresentation = false
  const deadline = Date.now() + 300_000

  while (Date.now() < deadline) {
    const [hostReceipt, guestFrame] = await Promise.all([
      boneyardFrameWithSpectatorStatus(host.page),
      boneyardFrame(guest.page),
    ])
    const hostFrame = hostReceipt.frame
    healthSamples.push({
      guest: guestFrame.localPlayerHealth,
      host: hostFrame.localPlayerHealth,
      tick: hostFrame.tick,
    })

    if (guestFrame.localPlayerLifeState !== 'alive') {
      throw new Error(`designated guest died before host spectator proof: ${JSON.stringify({
        guestFrame,
        hostFrame,
      })}`)
    }

    if (hostFrame.localPlayerLifeState !== 'alive') {
      if (hostFrame.localPlayerLifeState !== 'spectating') {
        assert.equal(
          hostReceipt.spectatorStatusCount,
          0,
          'spectator status appeared during host death presentation',
        )
        if (hostFrame.localPlayerLifeState === 'dying') {
          if (deathPresentationFrame === null) {
            assert.equal(hostFrame.playerDeathWeaponCount, 1)
            deathPresentationFrame = hostFrame
            await host.page.screenshot({ path: deathAnimationScreenshotPath })
          }
          sawDeathPresentation = true
        }
      }
      if (hostFrame.localPlayerLifeState === 'spectating') {
        assert.equal(sawDeathPresentation, true)
        return {
          deathRender: assertRenderedDeathSequence(hostFrame),
          deathPresentationFrame,
          fallen: host,
          fallenFrame: hostFrame,
          healthSamples: compactHealthSamples(healthSamples),
          sawDeathPresentation,
          survivor: guest,
          survivorFrame: guestFrame,
        }
      }
      await evadeEnemyPack(guest.page, guestFrame, navigation, 240)
      continue
    }

    await Promise.all([
      pulseTowardNearestEnemy(host.page, hostFrame, 220),
      evadeEnemyPack(guest.page, guestFrame, navigation, 280),
    ])
  }
  throw new Error('designated host did not reach the native spectator state')
}

function startSurvivorEvasion(page, navigation, { allowTerminal = false } = {}) {
  let failure = null
  let stopRequested = false
  const completed = (async () => {
    while (!stopRequested) {
      const frame = await boneyardFrame(page)
      if (stopRequested) break
      if (frame.runPhase !== 'active' || frame.localPlayerLifeState !== 'alive') {
        if (allowTerminal) return
        throw new Error(`designated survivor left active play during spectator proof: ${JSON.stringify({
          health: frame.localPlayerHealth,
          lifeState: frame.localPlayerLifeState,
          runPhase: frame.runPhase,
          tick: frame.tick,
        })}`)
      }
      await evadeEnemyPack(page, frame, navigation, 220)
    }
  })().catch((error) => {
    failure = error
  })

  return {
    async stop() {
      stopRequested = true
      await completed
      if (failure !== null) throw failure
    },
  }
}

async function proveSpectatorInputLock(page, targetPlayerId) {
  const before = await boneyardFrame(page)
  const cameraBefore = assertSpectatorCameraFrame(before, targetPlayerId)
  const canvas = page.locator('.boneyard-world-canvas')
  const bounds = await canvas.boundingBox()
  assert.ok(bounds, 'expected the spectator Boneyard canvas to have bounds')
  await page.bringToFront()
  await page.keyboard.down('d')
  await page.keyboard.down('s')
  await page.mouse.click(
    bounds.x + bounds.width * 0.75,
    bounds.y + bounds.height * 0.5,
  )
  await page.mouse.click(
    bounds.x + bounds.width * 0.25,
    bounds.y + bounds.height * 0.5,
    { button: 'right' },
  )
  await page.waitForTimeout(500)
  await page.keyboard.up('s')
  await page.keyboard.up('d')
  await page.waitForFunction((tick) => (
    document.querySelector('.boneyard-world-canvas')?.__sdrBoneyardFrame?.tick >= tick + 25
  ), before.tick, { timeout: 30_000 })
  const after = await boneyardFrame(page)
  const cameraAfter = assertSpectatorCameraFrame(after, targetPlayerId)
  const displacement = Math.hypot(after.playerX - before.playerX, after.playerY - before.playerY)
  assert.ok(displacement < 0.1, `spectator movement changed position by ${displacement}`)
  assert.equal(after.localPlayerMana, before.localPlayerMana)
  assert.equal(after.localPlayerLifeState, 'spectating')
  const hud = await spectatorStatusReceipt(page, after, targetPlayerId)
  return {
    cameraAfter,
    cameraBefore,
    displacement,
    hud,
    manaAfter: after.localPlayerMana,
    manaBefore: before.localPlayerMana,
    tickAfter: after.tick,
    tickBefore: before.tick,
  }
}

function assertSpectatorCameraFrame(frame, targetPlayerId) {
  const target = frame.playerSamples.find((player) => player.id === targetPlayerId)
  assert.ok(target, `spectator target ${targetPlayerId} was absent from the rendered player sample`)
  assert.equal(frame.spectatorTargetPlayerId, targetPlayerId)
  assert.equal(frame.cameraSubjectPlayerId, targetPlayerId)
  assert.equal(frame.cameraFocusX, target.x)
  assert.equal(frame.cameraFocusY, target.y)
  assert.equal(Number.isFinite(frame.cameraX), true)
  assert.equal(Number.isFinite(frame.cameraY), true)
  return {
    cameraFocusX: frame.cameraFocusX,
    cameraFocusY: frame.cameraFocusY,
    cameraX: frame.cameraX,
    cameraY: frame.cameraY,
    targetDisplayName: target.displayName,
    targetPlayerId,
  }
}

async function spectatorStatusReceipt(page, frame, targetPlayerId) {
  const target = frame.playerSamples.find((player) => player.id === targetPlayerId)
  assert.ok(target, `spectator target ${targetPlayerId} was absent from the rendered player sample`)
  const status = page.locator('.boneyard-spectator-status')
  await status.waitFor({ timeout: 30_000 })
  assert.equal(await status.getAttribute('data-target-player-id'), targetPlayerId)
  const text = await status.getAttribute('data-display-text')
  assert.equal(
    text,
    `Spectating ${target.displayName}  |  Left / Right click: next player`,
  )
  const respawn = status.locator('.boneyard-spectator-respawn-status')
  const activeEnemyCount = Number(await respawn.getAttribute('data-active-enemy-count'))
  const incomingEnemyCount = Number(await respawn.getAttribute('data-incoming-enemy-count'))
  const respawnText = await respawn.getAttribute('data-respawn-text')
  const waveOrdinalValue = await respawn.getAttribute('data-wave-ordinal')
  assert.ok(Number.isSafeInteger(activeEnemyCount) && activeEnemyCount >= 0)
  assert.ok(Number.isSafeInteger(incomingEnemyCount) && incomingEnemyCount >= 0)
  assert.match(respawnText ?? '', /^RESPAWN(?: NEXT WAVE|: WAITING FOR NEXT WAVE)/)
  const accessibleLabel = await status.getAttribute('aria-label')
  const enemyLabel = (count, state) => (
    `${count} ${state} ${count === 1 ? 'enemy' : 'enemies'}`
  )
  const respawnLabel = waveOrdinalValue === ''
    ? `Respawn is waiting for the next wave. ${enemyLabel(activeEnemyCount, 'active')}.`
    : `Respawn at the next wave. ${Number(waveOrdinalValue) === 0 ? 'The opening wave' : `Wave ${waveOrdinalValue}`} has ${enemyLabel(activeEnemyCount, 'active')} and ${enemyLabel(incomingEnemyCount, 'incoming')}.`
  assert.equal(
    accessibleLabel,
    `Spectating ${target.displayName}. Left or right click to select the next player. ${respawnLabel}`,
  )
  assert.equal(await status.getAttribute('data-native-font'), 'Fonts.93-184')
  assert.equal(
    await status.getAttribute('data-native-ui-records'),
    '10,79,107,108,109,110',
  )
  const records = await status.locator('[data-native-ui-record]').evaluateAll((nodes) => (
    [...new Set(nodes.map((node) => Number(node.getAttribute('data-native-ui-record'))))]
      .sort((left, right) => left - right)
  ))
  assert.deepEqual(records, [10, 79, 107, 108, 109, 110])
  const [bounds, canvasBounds] = await Promise.all([
    status.boundingBox(),
    page.locator('.boneyard-world-canvas').boundingBox(),
  ])
  assert.ok(bounds)
  assert.ok(canvasBounds)
  assert.ok(Math.abs((bounds.x - canvasBounds.x) / canvasBounds.width - 0.20) < 0.002)
  assert.ok(Math.abs((bounds.y - canvasBounds.y) / canvasBounds.height - 0.055) < 0.002)
  assert.ok(Math.abs(bounds.width / canvasBounds.width - 0.60) < 0.002)
  assert.ok(Math.abs(bounds.height / canvasBounds.height - 0.075) < 0.002)
  return {
    accessibleLabel,
    activeEnemyCount,
    bounds,
    incomingEnemyCount,
    records,
    respawnText,
    targetPlayerId,
    text,
    waveOrdinal: waveOrdinalValue === '' ? null : Number(waveOrdinalValue),
  }
}

async function driveSurvivorToGameOver(page) {
  const healthSamples = []
  const started = await boneyardFrame(page)
  const deadline = Date.now() + 300_000

  while (Date.now() < deadline) {
    const frame = await boneyardFrame(page)
    healthSamples.push({ health: frame.localPlayerHealth, tick: frame.tick })
    if (frame.runPhase === 'game-over') {
      assert.notEqual(frame.localPlayerLifeState, 'alive')
      return {
        finalHealth: frame.localPlayerHealth,
        healthSamples: compactSingleHealthSamples(healthSamples),
        lifeState: frame.localPlayerLifeState,
        startHealth: started.localPlayerHealth,
        startTick: started.tick,
        terminalTick: frame.tick,
      }
    }
    assert.equal(frame.localPlayerLifeState, 'alive')
    await pulseTowardNearestEnemy(page, frame, 260)
  }
  throw new Error(`survivor did not trigger Game Over: ${JSON.stringify(await boneyardFrame(page))}`)
}

async function waitForGameOver(page) {
  await page.locator('.boneyard-game-over').waitFor({ timeout: 30_000 })
  await page.waitForFunction(() => (
    document.querySelector('.boneyard-world-canvas')?.__sdrBoneyardFrame?.runPhase
      === 'game-over'
  ), undefined, { timeout: 30_000 })
}

async function waitForRenderedDeathSequence(page) {
  await page.waitForFunction(() => {
    const frame = document.querySelector('.boneyard-world-canvas')?.__sdrBoneyardFrame
    return frame?.playerDeathFrame === 3
      && frame.playerDeathFrameSamples?.[0]?.frame === 0
  }, undefined, { timeout: 30_000 })
  return assertRenderedDeathSequence(await boneyardFrame(page))
}

function assertRenderedDeathSequence(frame) {
  const samples = frame.playerDeathFrameSamples
  const renderedFrames = samples.map((sample) => sample.frame)
  assert.equal(renderedFrames[0], 0)
  assert.equal(renderedFrames.at(-1), 3)
  assert.ok(renderedFrames.every((value, index) => (
    index === 0 || value > renderedFrames[index - 1]
  )))
  if (requireAllDeathFrames) assert.deepEqual(renderedFrames, [0, 1, 2, 3])
  for (const sample of samples) {
    assert.equal(sample.colorLayerCount, 9)
    assert.equal(sample.shadowLayerCount, sample.frame === 3 ? 9 : 0)
    if (sample.frame === 0) assert.ok(sample.deathTick >= 0 && sample.deathTick <= 152)
    if (sample.frame === 1) assert.ok(sample.deathTick >= 153 && sample.deathTick <= 155)
    if (sample.frame === 2) assert.ok(sample.deathTick >= 156 && sample.deathTick <= 158)
    if (sample.frame === 3) assert.ok(sample.deathTick >= 159)
  }
  assert.equal(frame.playerDeathFrame, 3)
  assert.equal(frame.playerDeathColorLayerCount, 9)
  assert.equal(frame.playerDeathShadowLayerCount, 9)
  return {
    currentColorLayerCount: frame.playerDeathColorLayerCount,
    currentFrame: frame.playerDeathFrame,
    currentShadowLayerCount: frame.playerDeathShadowLayerCount,
    requiredAllFrames: requireAllDeathFrames,
    samples,
  }
}

async function returnBothPlayersToHub(hostPage, guestPage) {
  const hostGameOver = hostPage.locator('.boneyard-game-over')
  const guestGameOver = guestPage.locator('.boneyard-game-over')
  await Promise.all([
    hostGameOver.waitFor({ timeout: 30_000 }),
    guestGameOver.waitFor({ timeout: 30_000 }),
  ])
  assert.equal(await hostGameOver.getAttribute('aria-label'), 'Game over.')
  assert.equal(await guestGameOver.getAttribute('aria-label'), 'Game over.')
  assert.equal(await hostGameOver.evaluate((element) => element.tagName), 'BUTTON')
  assert.equal(await guestGameOver.evaluate((element) => element.tagName), 'BUTTON')

  const readyFrame = await boneyardFrame(hostPage)
  assert.equal(readyFrame.runGameOverExitTicks, null)
  assert.equal(readyFrame.playerDeathWeaponCount, 2)
  await Promise.all([
    hostPage.waitForFunction(() => (
      document.querySelector('.boneyard-game-over')?.getAttribute('data-input-ready') === 'true'
    ), undefined, { timeout: 30_000 }),
    guestPage.waitForFunction(() => (
      document.querySelector('.boneyard-game-over')?.getAttribute('data-input-ready') === 'true'
    ), undefined, { timeout: 30_000 }),
  ])
  const gameOverPresentation = await hostPage.evaluate(() => {
    const overlay = document.querySelector('.boneyard-game-over')
    const game = document.querySelector('.game-over-word-game')
    const over = document.querySelector('.game-over-word-over')
    const prompt = document.querySelector('.game-over-prompt')
    const riff = document.querySelector('.game-over-solomon-riff')
    const canvas = document.querySelector('.boneyard-world-canvas')
    if (!(overlay instanceof HTMLButtonElement)) throw new Error('Game Over button is missing')
    if (!(game instanceof HTMLImageElement) || !(over instanceof HTMLImageElement)) {
      throw new Error('Game Over title rows are missing')
    }
    if (!(prompt instanceof HTMLElement) || !(riff instanceof HTMLElement)) {
      throw new Error('Game Over prompt or Solomon Riff is missing')
    }
    if (!(canvas instanceof HTMLCanvasElement)) throw new Error('Boneyard canvas is missing')
    const webgl = canvas.getContext('webgl2')
    if (!(webgl instanceof WebGL2RenderingContext)) {
      throw new Error('Boneyard Game Over did not retain its WebGL2 context')
    }
    const rendererInfo = webgl.getExtension('WEBGL_debug_renderer_info')
    return {
      gameSize: [game.offsetWidth, game.offsetHeight],
      overSize: [over.offsetWidth, over.offsetHeight],
      promptAlpha: Number(getComputedStyle(prompt).opacity),
      renderer: rendererInfo
        ? webgl.getParameter(rendererInfo.UNMASKED_RENDERER_WEBGL)
        : webgl.getParameter(webgl.RENDERER),
      rendererVersion: webgl.getParameter(webgl.VERSION),
      riffRecord: Number(overlay.getAttribute('data-riff-record')),
      ticks: Number(overlay.getAttribute('data-game-over-ticks')),
      titleAlpha: Number(getComputedStyle(game).opacity),
    }
  })
  assert.deepEqual(gameOverPresentation.gameSize, [307, 119])
  assert.deepEqual(gameOverPresentation.overSize, [306, 120])
  assert.ok(gameOverPresentation.riffRecord >= 1 && gameOverPresentation.riffRecord <= 12)
  assert.ok(gameOverPresentation.titleAlpha > 0)
  assert.ok(gameOverPresentation.promptAlpha > 0)
  assert.ok(gameOverPresentation.ticks >= 500)
  assert.equal(await hostPage.locator('.hub-hud').count(), 0)
  assert.equal(await hostPage.locator('.game-chat').count(), 0)
  await hostPage.screenshot({ path: gameOverScreenshotPath })

  await hostGameOver.click()
  await hostPage.waitForFunction(() => {
    const overlay = document.querySelector('.boneyard-game-over')
    const exitTicks = Number(overlay?.getAttribute('data-game-over-exit-ticks'))
    return overlay?.getAttribute('data-game-over-exit-kind') === 'input'
      && exitTicks >= 1
      && exitTicks < 20
  }, undefined, { timeout: 30_000 })
  const exitReceipt = await hostPage.evaluate(() => {
    const overlay = document.querySelector('.boneyard-game-over')
    const exitBlack = document.querySelector('.game-over-exit-black')
    const canvas = document.querySelector('.boneyard-world-canvas')
    if (!(overlay instanceof HTMLElement)) throw new Error('Game Over overlay is missing')
    if (!(exitBlack instanceof HTMLElement)) throw new Error('Game Over exit fade is missing')
    if (!(canvas instanceof HTMLCanvasElement)) throw new Error('Boneyard canvas is missing')
    return {
      alpha: Number(getComputedStyle(exitBlack).opacity),
      frame: structuredClone(canvas.__sdrBoneyardFrame),
      ticks: Number(overlay.getAttribute('data-game-over-exit-ticks')),
    }
  })
  const exitFrame = exitReceipt.frame
  const exitTicks = exitReceipt.ticks
  const exitAlpha = exitReceipt.alpha
  assert.equal(exitFrame.runPhase, 'game-over')
  assert.ok(exitFrame.runGameOverTicks >= 499 + exitTicks)
  assert.equal(exitFrame.runGameOverExitTicks, exitTicks)
  assert.ok(exitTicks >= 1 && exitTicks < 20)
  assert.ok(Math.abs(exitAlpha - exitTicks / 20) < 1e-9)
  assert.equal(exitFrame.playerDeathWeaponCount, 2)
  const hostLoadout = hostPage.locator(
    '.create-menu-scene[data-retained-loadout="true"][data-motion-settled="true"]',
  )
  const guestLoadout = guestPage.locator(
    '.create-menu-scene[data-retained-loadout="true"][data-motion-settled="true"]',
  )
  await Promise.all([
    hostLoadout.waitFor({ timeout: 90_000 }),
    guestLoadout.waitFor({ timeout: 90_000 }),
  ])
  assert.equal(await hostLoadout.getAttribute('data-retained-loadout-can-confirm'), 'true')
  assert.equal(await guestLoadout.getAttribute('data-retained-loadout-can-confirm'), 'true')
  await Promise.all([
    hostPage.locator('.create-menu-element-water').click(),
    guestPage.locator('.create-menu-element-earth').click(),
  ])
  await Promise.all([
    hostPage.locator('.create-menu-scene[data-element="water"][data-motion-settled="true"]')
      .waitFor({ timeout: 30_000 }),
    guestPage.locator('.create-menu-scene[data-element="earth"][data-motion-settled="true"]')
      .waitFor({ timeout: 30_000 }),
  ])
  const hostConfirm = hostPage.locator('.create-menu-discipline-mind')
  const guestConfirm = guestPage.locator('.create-menu-discipline-body')
  assert.equal(await hostConfirm.isEnabled(), true)
  assert.equal(await guestConfirm.isEnabled(), true)
  await hostPage.screenshot({ path: loadoutScreenshotPath })

  await Promise.all([hostConfirm.click(), guestConfirm.click()])
  await Promise.all([
    hostPage.locator('.hub-scene[data-renderer-state="ready"]').waitFor({ timeout: 90_000 }),
    guestPage.locator('.hub-scene[data-renderer-state="ready"]').waitFor({ timeout: 90_000 }),
    waitForPlayers(hostPage, 2),
    waitForPlayers(guestPage, 2),
  ])
  const [hostHub, guestHub] = await Promise.all([
    hubFrame(hostPage),
    hubFrame(guestPage),
  ])
  assert.equal(hostHub.hostPlayerId, hostHub.localPlayerId)
  assert.equal(guestHub.hostPlayerId, hostHub.localPlayerId)
  assert.notEqual(guestHub.localPlayerId, hostHub.localPlayerId)
  assert.equal(await hostPage.locator('.hub-scene').getAttribute('data-element'), 'water')
  assert.equal(await hostPage.locator('.hub-scene').getAttribute('data-discipline'), 'mind')
  assert.equal(await guestPage.locator('.hub-scene').getAttribute('data-element'), 'earth')
  assert.equal(await guestPage.locator('.hub-scene').getAttribute('data-discipline'), 'body')
  assert.match(
    await hostPage.locator('.hub-hud-quickbar-slot[data-slot="0"]').getAttribute('aria-label'),
    /^Ring of Ice, /,
  )
  assert.match(
    await guestPage.locator('.hub-hud-quickbar-slot[data-slot="0"]').getAttribute('aria-label'),
    /^Raise Golem, /,
  )
  await Promise.all([
    hostPage.getByRole('button', { name: 'Open skills' }).click(),
    guestPage.getByRole('button', { name: 'Open skills' }).click(),
  ])
  const hostSkills = hostPage.getByRole('dialog', { name: 'Skills' })
  const guestSkills = guestPage.getByRole('dialog', { name: 'Skills' })
  await Promise.all([hostSkills.waitFor(), guestSkills.waitFor()])
  await Promise.all([
    hostSkills.getByRole('button', { name: /Frost Jet, rank 1/ }).waitFor(),
    hostSkills.getByRole('button', { name: /Ring of Ice, rank 1/ }).waitFor(),
    guestSkills.getByRole('button', { name: /Boulder, rank 1/ }).waitFor(),
    guestSkills.getByRole('button', { name: /Raise Golem, rank 1/ }).waitFor(),
  ])
  assert.equal(await hostSkills.getByRole('button', { name: /Fireball, rank/ }).count(), 0)
  assert.equal(await hostSkills.getByRole('button', { name: /Ring of Fire, rank/ }).count(), 0)
  assert.equal(await guestSkills.getByRole('button', { name: /Lightning, rank/ }).count(), 0)
  assert.equal(await guestSkills.getByRole('button', { name: /Magic Storm, rank/ }).count(), 0)
  await Promise.all([
    hostSkills.getByRole('button', { name: 'Close skills' }).click(),
    guestSkills.getByRole('button', { name: 'Close skills' }).click(),
  ])
  await Promise.all([
    hostSkills.waitFor({ state: 'detached' }),
    guestSkills.waitFor({ state: 'detached' }),
  ])
  await hostPage.screenshot({ path: returnedHubScreenshotPath })
  return {
    exitFade: {
      alpha: exitAlpha,
      screenshotPath: null,
      ticks: exitTicks,
    },
    gameOverPresentation,
    guestLoadoutCanConfirm: true,
    guestMaterialTint: guestHub.playerMaterialTint,
    guestPlayerId: guestHub.localPlayerId,
    hostLoadoutCanConfirm: true,
    hostMaterialTint: hostHub.playerMaterialTint,
    hostPlayerId: hostHub.localPlayerId,
    playerCount: hostHub.playerCount,
  }
}

async function pulseTowardNearestEnemy(page, frame, durationMs) {
  const target = nearestLivingEnemy(frame)
  if (!target) {
    await page.waitForTimeout(100)
    return
  }
  await pulseMovement(page, movementKeys({
    x: target.x - frame.playerX,
    y: target.y - frame.playerY,
  }), durationMs)
}

async function approachNearestAirTarget(page, frame, navigation, durationMs) {
  const target = nearestLivingEnemy(frame)
  if (!target) {
    await page.waitForTimeout(100)
    return false
  }
  const start = { x: frame.playerX, y: frame.playerY }
  const route = planAirApproachPath(
    navigation,
    start,
    { x: target.x, y: target.y },
  )
  const waypoint = route[1]
  if (!waypoint) return false
  await pulseMovement(page, movementKeys({
    x: waypoint.x - start.x,
    y: waypoint.y - start.y,
  }), durationMs)
  return true
}

async function approachAirTarget(page, frame, target, navigation, durationMs) {
  const start = { x: frame.playerX, y: frame.playerY }
  const route = planAirApproachPath(
    navigation,
    start,
    { x: target.x, y: target.y },
  )
  const waypoint = route[1]
  if (!waypoint) return false
  await pulseMovement(page, movementKeys({
    x: waypoint.x - start.x,
    y: waypoint.y - start.y,
  }), durationMs)
  return true
}

async function approachNearestFireTarget(page, frame, navigation, durationMs) {
  const target = nearestLivingEnemy(frame)
  if (!target) {
    await page.waitForTimeout(100)
    return false
  }
  const start = { x: frame.playerX, y: frame.playerY }
  const route = planFireApproachPath(
    navigation,
    start,
    { x: target.x, y: target.y },
  )
  const waypoint = route[1]
  if (!waypoint) return false
  await pulseMovement(page, movementKeys({
    x: waypoint.x - start.x,
    y: waypoint.y - start.y,
  }), durationMs)
  return true
}

async function evadeEnemyPack(page, frame, navigation, durationMs) {
  const direction = safestCombatDirection(frame, navigation)
  if (!direction) {
    await page.waitForTimeout(100)
    return false
  }
  await pulseMovement(page, movementKeys(direction), durationMs)
  return true
}

function safestCombatDirection(frame, navigation) {
  const enemies = frame.enemySamples.filter((enemy) => enemy.lifeState !== 'death')
  if (enemies.length === 0) return null
  const start = { x: frame.playerX, y: frame.playerY }
  const directions = [
    { x: -1, y: -1 }, { x: 0, y: -1 }, { x: 1, y: -1 },
    { x: -1, y: 0 }, { x: 1, y: 0 },
    { x: -1, y: 1 }, { x: 0, y: 1 }, { x: 1, y: 1 },
  ]

  for (const probeDistance of [70, 45, 25]) {
    let best = null
    for (const direction of directions) {
      const length = Math.hypot(direction.x, direction.y)
      const unit = { x: direction.x / length, y: direction.y / length }
      const end = {
        x: start.x + unit.x * probeDistance,
        y: start.y + unit.y * probeDistance,
      }
      if (!traversesBoneyard(
        start,
        end,
        navigation.bounds,
        navigation.collision,
      )) continue

      const corridorDistances = enemies.map((enemy) => Math.min(
        ...[0.35, 0.7, 1].map((progress) => Math.hypot(
          enemy.x - (start.x + (end.x - start.x) * progress),
          enemy.y - (start.y + (end.y - start.y) * progress),
        )),
      )).toSorted((left, right) => left - right)
      const nearestClearance = corridorDistances[0] ?? Number.POSITIVE_INFINITY
      const crowdClearance = corridorDistances
        .slice(0, 8)
        .reduce((total, distance) => total + Math.min(distance, 250), 0)
      const edgeClearance = Math.min(
        end.x - navigation.bounds.x,
        navigation.bounds.x + navigation.bounds.w - end.x,
        end.y - navigation.bounds.y,
        navigation.bounds.y + navigation.bounds.h - end.y,
      )
      const score = nearestClearance * 100
        + crowdClearance
        + Math.min(edgeClearance, 150) * 2
      if (!best || score > best.score) best = { direction, score }
    }
    if (best) return best.direction
  }

  const nearest = nearestLivingEnemy(frame)
  return nearest
    ? { x: frame.playerX - nearest.x, y: frame.playerY - nearest.y }
    : null
}

function nearestLivingEnemy(frame) {
  return frame.enemySamples
    .filter((enemy) => enemy.lifeState !== 'death')
    .toSorted((left, right) => (
      Math.hypot(left.x - frame.playerX, left.y - frame.playerY)
      - Math.hypot(right.x - frame.playerX, right.y - frame.playerY)
      || left.id - right.id
    ))[0] ?? null
}

async function pulseMovement(page, keys, durationMs) {
  if (keys.length === 0) {
    await page.waitForTimeout(durationMs)
    return
  }
  await page.bringToFront()
  for (const key of keys) await page.keyboard.down(key)
  try {
    await Promise.all([
      page.waitForTimeout(durationMs),
      page.evaluate(() => new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      })),
    ])
  } finally {
    for (const key of keys.reverse()) await page.keyboard.up(key)
  }
}

function movementKeys({ x, y }) {
  const keys = []
  const scale = Math.max(Math.abs(x), Math.abs(y), 1)
  if (Math.abs(x) / scale >= 0.25) keys.push(x > 0 ? 'd' : 'a')
  if (Math.abs(y) / scale >= 0.25) keys.push(y > 0 ? 's' : 'w')
  return keys
}

async function crossEntryGate(hostPage, guestPage, boneyardScene) {
  const scene = hostPage.locator('.boneyard-scene')
  const guestScene = guestPage.locator('.boneyard-scene')
  const initialX = Number(await scene.getAttribute('data-local-player-x'))
  const initialY = Number(await scene.getAttribute('data-local-player-y'))
  const initialGateState = await scene.getAttribute('data-gate-state')
  const initialGuestGateState = await guestScene.getAttribute('data-gate-state')
  const target = nearestAuthoredGateCenter(boneyardScene, initialX, initialY)
  const initialDirection = Math.sign(target.y - initialY)
  assert.notEqual(initialDirection, 0, 'expected the entry gate to be beyond the player')
  const approachTarget = {
    x: target.x,
    y: target.y - initialDirection * (
      PLAYER_CHARACTER_RADIUS + BONEYARD_GATE_INITIAL_SWAY + 15
    ),
  }
  const aligned = await walkToPoint(
    hostPage,
    scene,
    boneyardScene,
    approachTarget,
    90_000,
    30,
  )
  const direction = Math.sign(target.y - aligned.y)
  assert.notEqual(direction, 0, 'expected the entry gate to be beyond the player')
  const crossingDistance = Math.abs(target.y - aligned.y)
    + PLAYER_CHARACTER_RADIUS
    + 10
  await driveThroughEntryGate(
    hostPage,
    scene,
    aligned,
    direction,
    crossingDistance,
  )
  const finalY = Number(await scene.getAttribute('data-local-player-y'))
  const finalGateState = await scene.getAttribute('data-gate-state')
  assert.equal(
    (finalY - aligned.y) * direction > crossingDistance,
    true,
    'physical gate contact did not open a player-width route',
  )
  assert.notEqual(finalGateState, initialGateState)
  await guestPage.bringToFront()
  await guestPage.waitForFunction((initial) => (
    document.querySelector('.boneyard-scene')?.getAttribute('data-gate-state') !== initial
  ), initialGuestGateState, { timeout: 10_000 })
  return {
    aligned,
    direction,
    finalGateState,
    finalY,
    initialGateState,
    initialX,
    initialY,
    targetX: target.x,
    targetY: target.y,
  }
}

async function driveThroughEntryGate(
  page,
  scene,
  aligned,
  direction,
  crossingDistance,
) {
  await holdUntil(page, direction < 0 ? 'w' : 's', () => (
    scene.getAttribute('data-local-player-y').then((value) => (
      (Number(value) - aligned.y) * direction > crossingDistance
    ))
  ), 15_000)
}

async function holdUntil(page, key, predicate, timeoutMs) {
  await page.bringToFront()
  await page.keyboard.down(key)
  const deadline = Date.now() + timeoutMs
  try {
    while (Date.now() < deadline) {
      if (await predicate()) return
      await page.waitForTimeout(50)
    }
    throw new Error(`movement ${key} did not reach its target`)
  } finally {
    await page.keyboard.up(key)
    await publishStoppedMovement(page)
  }
}

function nearestAuthoredGateCenter(boneyardScene, playerX, playerY) {
  const centers = boneyardScene.fences
    .filter((fence) => (fence.segmentCode ?? fence.style ?? 0) === 2)
    .flatMap((fence) => {
      const [start, end] = fence.points
      return start && end
        ? [{ x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 }]
        : []
    })
  assert.ok(centers.length > 0, 'expected an authored entry gate')
  return centers.reduce((nearest, center) => (
    Math.hypot(center.x - playerX, center.y - playerY)
      < Math.hypot(nearest.x - playerX, nearest.y - playerY)
      ? center
      : nearest
  ))
}

async function walkToPoint(page, scene, boneyardScene, target, timeoutMs, tolerance = 10) {
  await page.bringToFront()
  await scene.focus()
  const startedAt = Date.now()
  let route = planPointPath(
    boneyardScene,
    await playerPointReceipt(scene, target),
    target,
  )
  let routeIndex = 1
  let stalledSteps = 0
  while (Date.now() - startedAt < timeoutMs) {
    const before = await playerPointReceipt(scene, target)
    if (before.distance <= tolerance) return { x: before.x, y: before.y }
    while (
      routeIndex < route.length
      && Math.hypot(
        route[routeIndex].x - before.x,
        route[routeIndex].y - before.y,
      ) <= 10
    ) {
      routeIndex += 1
    }
    if (routeIndex >= route.length) {
      route = planPointPath(boneyardScene, before, target)
      routeIndex = 1
      continue
    }
    const waypoint = route[routeIndex]
    const waypointDistance = Math.hypot(
      waypoint.x - before.x,
      waypoint.y - before.y,
    )
    await pulseSettledMovement(page, movementKeys({
      x: waypoint.x - before.x,
      y: waypoint.y - before.y,
    }), movementPulseDuration(waypointDistance))
    const after = await playerPointReceipt(scene, target)
    const nextWaypointDistance = Math.hypot(
      waypoint.x - after.x,
      waypoint.y - after.y,
    )
    if (nextWaypointDistance < waypointDistance - 1) {
      stalledSteps = 0
    } else {
      stalledSteps += 1
      if (stalledSteps >= 6) {
        route = planPointPath(boneyardScene, after, target)
        routeIndex = 1
        stalledSteps = 0
      }
    }
  }
  const final = await playerPointReceipt(scene, target)
  throw new Error(`could not walk to ${JSON.stringify(target)} from ${JSON.stringify(final)}`)
}

async function playerPointReceipt(scene, target) {
  const position = await scene.evaluate((node) => ({
    x: Number(node.getAttribute('data-local-player-x')),
    y: Number(node.getAttribute('data-local-player-y')),
  }))
  return {
    ...position,
    distance: Math.hypot(target.x - position.x, target.y - position.y),
  }
}

async function walkToSolomon(page, scene, boneyardScene) {
  await page.bringToFront()
  await scene.focus()
  const startedAt = Date.now()
  const samples = []
  const initial = await solomonApproachReceipt(scene)
  const solomon = { x: initial.solomonX, y: initial.solomonY }
  let route = planSolomonPath(
    boneyardScene,
    { x: initial.playerX, y: initial.playerY },
    solomon,
  )
  const routeNodes = route.length

  while (Date.now() - startedAt < 240_000) {
    const before = await solomonApproachReceipt(scene)
    samples.push(before)
    if (before.phase !== 'digging') {
      return {
        contactPosition: { x: before.playerX, y: before.playerY },
        phase: before.phase,
        routeNodes,
        samples: samples.length,
        startPosition: { x: samples[0].playerX, y: samples[0].playerY },
      }
    }
    const playerPosition = { x: before.playerX, y: before.playerY }
    if (solomonContactContains(solomon, playerPosition)) {
      const contactDeadline = Date.now() + 2_000
      while (Date.now() < contactDeadline) {
        await page.waitForTimeout(50)
        const held = await solomonApproachReceipt(scene)
        samples.push(held)
        if (held.phase !== 'digging') {
          return {
            contactPosition: { x: held.playerX, y: held.playerY },
            phase: held.phase,
            routeNodes,
            samples: samples.length,
            startPosition: { x: samples[0].playerX, y: samples[0].playerY },
          }
        }
      }
    }
    route = planSolomonPath(boneyardScene, playerPosition, solomon)
    const waypoint = route[1]
    assert.ok(waypoint, 'expected a collision-safe waypoint toward Solomon')
    await driveToSolomonWaypoint(page, scene, waypoint)
  }
  throw new Error(`could not walk to Solomon: ${JSON.stringify(samples.at(-1))}`)
}

async function driveToSolomonWaypoint(page, scene, waypoint) {
  const initial = await solomonApproachReceipt(scene)
  const keys = movementKeys({
    x: waypoint.x - initial.playerX,
    y: waypoint.y - initial.playerY,
  })
  assert.ok(keys.length > 0, 'expected movement keys for the Solomon waypoint')
  let closestDistance = Math.hypot(
    waypoint.x - initial.playerX,
    waypoint.y - initial.playerY,
  )
  const deadline = Date.now() + 1_500
  await page.bringToFront()
  for (const key of keys) await page.keyboard.down(key)
  try {
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)))
    while (Date.now() < deadline) {
      const current = await solomonApproachReceipt(scene)
      if (current.phase !== 'digging') break
      const distance = Math.hypot(
        waypoint.x - current.playerX,
        waypoint.y - current.playerY,
      )
      if (distance <= 16) break
      if (distance > closestDistance + 2 && closestDistance < 40) break
      closestDistance = Math.min(closestDistance, distance)
      await page.waitForTimeout(25)
    }
  } finally {
    for (const key of keys.reverse()) await page.keyboard.up(key)
    await publishStoppedMovement(page)
  }
  // Zero input damps retained native velocity by 0.9 each 10 ms tick. At the
  // 118.75 lane cap, 650 ms leaves less than 0.02 world units of coast.
  await page.waitForTimeout(650)
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)))
}

function planSolomonPath(scene, start, solomon) {
  return planBoneyardPath(
    scene,
    start,
    solomon,
    (point) => solomonContactContains(solomon, point) ? [] : null,
    'Solomon',
  )
}

function planPointPath(
  scene,
  start,
  target,
  collision = createBoneyardCollisionWorld(scene),
) {
  return simplifyBoneyardPath(
    planBoneyardPath(
      scene,
      start,
      target,
      (point) => (
        Math.hypot(target.x - point.x, target.y - point.y) <= 40
        && traversesBoneyard(point, target, scene.bounds, collision)
          ? [target]
          : null
      ),
      JSON.stringify(target),
      collision,
    ),
    scene.bounds,
    collision,
  )
}

function planAirApproachPath(navigation, start, target) {
  return simplifyBoneyardPath(
    planBoneyardPath(
      navigation.scene,
      start,
      target,
      (point) => (
        Math.hypot(target.x - point.x, target.y - point.y) <= 500
        && airPathReachesTarget(point, target)
          ? []
          : null
      ),
      `Air engagement with ${JSON.stringify(target)}`,
      navigation.collision,
    ),
    navigation.bounds,
    navigation.collision,
  )
}

function planFireApproachPath(navigation, start, target) {
  return simplifyBoneyardPath(
    planBoneyardPath(
      navigation.scene,
      start,
      target,
      (point) => (
        Math.hypot(target.x - point.x, target.y - point.y) <= 125
        && firePathReachesTarget(point, target)
          ? []
          : null
      ),
      `Fire engagement with ${JSON.stringify(target)}`,
      navigation.collision,
    ),
    navigation.bounds,
    navigation.collision,
  )
}

function planBoneyardPath(
  scene,
  start,
  target,
  finish,
  targetLabel,
  collision = createBoneyardCollisionWorld(scene),
) {
  const gridStep = 40
  const directions = [
    { x: -1, y: -1 }, { x: 0, y: -1 }, { x: 1, y: -1 },
    { x: -1, y: 0 }, { x: 1, y: 0 },
    { x: -1, y: 1 }, { x: 0, y: 1 }, { x: 1, y: 1 },
  ]
  const startKey = '0,0'
  const parents = new Map([[startKey, null]])
  const points = new Map([[startKey, { ...start }]])
  const queue = [startKey]

  for (let cursor = 0; cursor < queue.length && cursor < 25_000; cursor += 1) {
    const key = queue[cursor]
    const point = points.get(key)
    const tail = finish(point)
    if (tail !== null) {
      return [...reconstructGridPath(key, parents, points), ...tail]
    }
    const [gridX, gridY] = key.split(',').map(Number)
    const orderedDirections = directions.toSorted((first, second) => {
      const firstDistance = Math.hypot(
        start.x + (gridX + first.x) * gridStep - target.x,
        start.y + (gridY + first.y) * gridStep - target.y,
      )
      const secondDistance = Math.hypot(
        start.x + (gridX + second.x) * gridStep - target.x,
        start.y + (gridY + second.y) * gridStep - target.y,
      )
      return firstDistance - secondDistance
    })
    for (const direction of orderedDirections) {
      const nextGridX = gridX + direction.x
      const nextGridY = gridY + direction.y
      const nextKey = `${nextGridX},${nextGridY}`
      if (parents.has(nextKey)) continue
      const next = {
        x: start.x + nextGridX * gridStep,
        y: start.y + nextGridY * gridStep,
      }
      if (!traversesBoneyard(point, next, scene.bounds, collision)) continue
      parents.set(nextKey, key)
      points.set(nextKey, next)
      queue.push(nextKey)
    }
  }
  throw new Error(`no collision-safe route to ${targetLabel} from ${JSON.stringify(start)}`)
}

function traversesBoneyard(start, target, bounds, collision) {
  const distance = Math.hypot(target.x - start.x, target.y - start.y)
  const steps = Math.ceil(distance / 8)
  let current = { ...start }
  for (let step = 1; step <= steps; step += 1) {
    const requested = {
      x: start.x + (target.x - start.x) * step / steps,
      y: start.y + (target.y - start.y) * step / steps,
    }
    const resolved = resolveBoneyardMovement(
      current,
      requested,
      bounds,
      collision,
      PLAYER_CHARACTER_RADIUS,
    )
    if (Math.hypot(resolved.x - requested.x, resolved.y - requested.y) > 0.25) {
      return false
    }
    current = resolved
  }
  return true
}

function reconstructGridPath(goalKey, parents, points) {
  const reversed = []
  let key = goalKey
  while (key !== null) {
    reversed.push(points.get(key))
    key = parents.get(key)
  }
  return reversed.reverse()
}

function simplifyBoneyardPath(path, bounds, collision) {
  const simplified = [path[0]]
  let currentIndex = 0
  while (currentIndex < path.length - 1) {
    let nextIndex = path.length - 1
    while (
      nextIndex > currentIndex + 1
      && !traversesBoneyard(path[currentIndex], path[nextIndex], bounds, collision)
    ) {
      nextIndex -= 1
    }
    simplified.push(path[nextIndex])
    currentIndex = nextIndex
  }
  return simplified
}

function movementPulseDuration(distance) {
  return Math.min(1_000, Math.max(250, Math.round(distance * 8)))
}

async function pulseSettledMovement(page, keys, durationMs) {
  await pulseMovement(page, keys, durationMs)
  await publishStoppedMovement(page)
  // Zero input damps the native 0.9-per-tick velocity tail below 0.02 units.
  await page.waitForTimeout(650)
}

async function publishStoppedMovement(page) {
  await page.evaluate(() => {
    window.dispatchEvent(new Event('blur'))
    return new Promise((resolve) => requestAnimationFrame(resolve))
  })
}

async function solomonApproachReceipt(scene) {
  return scene.evaluate((node) => {
    const playerX = Number(node.getAttribute('data-local-player-x'))
    const playerY = Number(node.getAttribute('data-local-player-y'))
    const solomonX = Number(node.getAttribute('data-solomon-x'))
    const solomonY = Number(node.getAttribute('data-solomon-y'))
    return {
      distance: Math.hypot(solomonX - playerX, solomonY - playerY),
      phase: node.getAttribute('data-solomon-phase'),
      playerX,
      playerY,
      solomonX,
      solomonY,
    }
  })
}

function compactHealthSamples(samples) {
  if (samples.length <= 12) return samples
  const stride = Math.ceil(samples.length / 10)
  return samples.filter((_sample, index) => index % stride === 0 || index === samples.length - 1)
}

function compactSingleHealthSamples(samples) {
  if (samples.length <= 12) return samples
  const stride = Math.ceil(samples.length / 10)
  return samples.filter((_sample, index) => index % stride === 0 || index === samples.length - 1)
}

async function pageDiagnostics(page) {
  if (page.isClosed()) return { closed: true }
  const url = page.url()
  let body
  try {
    body = (await page.locator('body').innerText({ timeout: 5_000 })).slice(0, 1_500)
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : String(error),
      unresponsive: true,
      url,
    }
  }
  return {
    body,
    frame: await page.locator('.boneyard-world-canvas').count() > 0
      ? await boneyardFrame(page)
      : null,
    url,
  }
}

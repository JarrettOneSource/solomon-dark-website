import { actorHeadingFromVector } from '../core-kernels/actor-heading.ts'
import { PLAYER_BELT_SLOT_COUNT, NATIVE_BELT_SLOT_COUNT } from '../core-kernels/native-belt.ts'
import { nativeScreenFlashes } from '../protocol/codecs/screen-flash.ts'
import { playerHandCast1, validatePlayerHandCast1Owner } from '../protocol/codecs/player-hand-cast.ts'
import { nativeSecondaryCameraDisplacements } from '../protocol/codecs/secondary.ts'
import { createNativeScreenFlashes } from '../core-kernels/native-screen-flash.ts'
import { hubActionFeedback } from '../protocol/codecs/economy.ts'
import { primarySpellTransient } from '../protocol/codecs/primary-transients.ts'
import { createNativeStoneskinWarp } from '../core-kernels/native-stoneskin.ts'
import { nativeWeldMeteorRootPosition } from '../core-kernels/native-weld-meteor.ts'
import { NATIVE_MAGE_LIGHTNING_MAX_PULSE_AGES } from '../core-kernels/boneyard-mage-lightning.ts'
import { boneyardMouthWorldTargets } from '../core-server/boneyard-world-targets.ts'
import { normalizeSavedDiscorporeal } from './discorporeal-save.ts'
import { createNativePuppetHit, nativePuppetHitAlpha, receiveNativePuppetHit } from '../core-kernels/native-puppet-hit.ts'
import { nativePlayerRescueProtection, nativePuppetHit, nativeWorldPainterRegistrations, nativeWorldPuppetHits, vector } from '../protocol/codecs/native-state.ts'
import { createNativePlayerRescueProtection } from '../core-kernels/native-player-rescue.ts'
import type { BoastSelection, ModBoastSelection } from '../core-kernels/boast.ts'
import type { NativeDemonArticulationState } from '../core-kernels/boneyard-demon-articulation.ts'
import { assertNativeDemonArticulationState, createNativeDemonArticulationState } from '../core-kernels/boneyard-demon-articulation.ts'
import { DEFAULT_BONEYARD_ENEMY_LOOT_POLICIES } from '../core-kernels/boneyard-enemy-config.ts'
import { nextBoneyardWaveRandom, randomBoneyardWaveInteger } from '../core-kernels/boneyard-wave-timeline.ts'
import type { LoadedBoneyard } from '../core-kernels/boneyard.ts'
import { createNativeHallOfFameRun } from '../core-kernels/hall-of-fame-score.ts'
import type { HubEconomyState } from '../core-kernels/hub-economy.ts'
import { archiveCompletedRunEconomy, createNativeUnforgeBonuses, hubEconomyInventoryIsValid, nativeHagathaBundleStateIsValid, nativeHagathaOutcomeStateIsValid, normalizeHubEconomyInventorySlots } from '../core-kernels/hub-economy.ts'
import type { HubParticipantState, HubParticipantTransition, HubRegionId, HubTransitionPhase } from '../core-kernels/hub-regions.ts'
import { createHubCollegeIntroParticipantState, isHubRegionId, isHubTransitionEdge } from '../core-kernels/hub-regions.ts'
import type { NativeBeltEntry, NativeBeltItemTypeId, PlayerBeltComponent } from '../core-kernels/native-belt.ts'
import { autofillNewlyLearnedNativeBeltSkills, freezeNativeBelt, migrateSkillQuickbarToNativeBelt, nativeBeltOwnedItem, nativeInventoryItemCanBindToBelt } from '../core-kernels/native-belt.ts'
import { createNativeBossNarration } from '../core-kernels/native-boss-audio.ts'
import { createNativeDampenedSpell } from '../core-kernels/native-dampened-spell.ts'
import { createNativeDemonSkullEncounter } from '../core-kernels/native-demon-skull.ts'
import { nativeEnemyProjectileVelocity } from '../core-kernels/native-enemy-targeting.ts'
import { NATIVE_ETHER_BLAST_PARTICLE_COUNT } from '../core-kernels/native-ether-blast.ts'
import type { NativeHagathaRuntimeState } from '../core-kernels/native-hagatha-effects.ts'
import { applyNativeHagathaPurchaseRuntime, createNativeHagathaRuntimeState, removeNativeHagathaRuntime } from '../core-kernels/native-hagatha-effects.ts'
import type { NativeHubNpcState } from '../core-kernels/native-hub-npc.ts'
import { NATIVE_HUB_HELP_ROW_COUNT, NATIVE_HUB_NPC_CATALOG, createNativeHubNpcState, nativeBoastDefinition } from '../core-kernels/native-hub-npc.ts'
import type { NativeRngState } from '../core-kernels/native-rng.ts'
import { NATIVE_FLOAT_DIVISOR, createNativeRng, drawNativeFloat, drawNativeInteger, drawNativeSign } from '../core-kernels/native-rng.ts'
import { NATIVE_BANISH_RING_ALPHA_LOSS, NATIVE_FADE_ALPHA_LOSS, NATIVE_TRAGIC_CONTACT_ALPHA_LOSS } from '../core-server/boneyard-transient-effects.ts'
import type { NativeSecondaryActorKind } from '../core-kernels/native-secondary-abilities.ts'
import { nativeSecondaryPainterManagerLane, retainNativeSecondaryTargetEffects } from '../core-kernels/native-secondary-abilities.ts'
import { createNativeEtherDrainState, nativeEtherDrainCapturesFamily } from '../core-kernels/native-ether-drain.ts'
import { nativeEtherDrainState, nativeStormBurst } from '../protocol/codecs/secondary-actors.ts'
import { NATIVE_GOLEM_DEATH_FRAGMENT_COUNT, NATIVE_GOLEM_DEATH_MAX_AGE, NATIVE_GOLEM_DEATH_PAINTER_COUNT } from '../core-kernels/native-death-animations.ts'
import { playerDeathEquipmentAppearance } from '../core-kernels/player-equipment-appearance.ts'
import { nativeDeathWeapons, nativeGolemDeathAnimation } from '../protocol/codecs/death-animations.ts'
import { legacyDeathWeaponActor, legacyGolemDeathAnimation } from './legacy-death-animations.ts'
import { nativeSpiderWaveDefinitions } from '../core-kernels/native-spider-wave-data.ts'
import { createNativeSpiderWaveState } from '../core-kernels/native-spider-wave-program.ts'
import { NATIVE_TUTORIAL_CAMERA_CLEANUP_TICKS, NATIVE_TUTORIAL_CAMERA_LOCK_SETTLE_TICKS, STOCK_TUTORIAL_BONEYARD_ID } from '../core-kernels/native-tutorial.ts'
import type { NativeWorldManagerOrderState, NativeWorldManagerRegistration } from '../core-kernels/native-world-manager-order.ts'
import { createNativeWorldManagerOrder } from '../core-kernels/native-world-manager-order.ts'
import { createNativeWraithFlightState } from '../core-kernels/native-wraith-flight.ts'
import type { PlayerCharacterConfig, PlayerPrimaryCastState } from '../core-kernels/player-character.ts'
import { createIdlePlayerPrimaryCast, createPlayerCharacter, playerCharacterFacing } from '../core-kernels/player-character.ts'
import { RESPAWN_SHIELD_TICKS } from '../core-kernels/player-combat.ts'
import type { PlayerSkillBookComponent, PlayerStatBookComponent } from '../core-kernels/player-progression.ts'
import { buildPlayerSkillOffer, createPlayerSkillBook, isNativeBeltSkill, nativeSecondaryAbilityRankStats, nativeWeldBuild, nativeWeldComponentRanksForBuild } from '../core-kernels/player-progression.ts'
import type { PlayerSkillRuntimeComponent } from '../core-kernels/player-skill-runtime.ts'
import { createPlayerSkillRuntime, playerSkillDerivedStats, refreshPlayerCombatFromSkillStats, refreshPlayerSkillRuntime } from '../core-kernels/player-skill-runtime.ts'
import { earthImpactFragmentCount } from '../core-kernels/primary-spell-earth.ts'
import { createBoneyardWorld } from '../core-server/boneyard-world-construction.ts'
import { createNativeSecondaryTargetMembership } from '../core-server/native-secondary-world.ts'
import type { BoneyardWorldState } from '../core-server/boneyard-world-state.ts'
import type { BoneyardProjectileKnockback } from '../core-server/enemies/model.ts'
import type { GameSimulationState } from '../core-server/game-simulation.ts'
import { closeGameSimulationInventoryDyeSession, gameSimulationDurableProfileEconomy, gameSimulationRetiredWizardEconomy, removePlayerCharacter } from '../core-server/game-simulation.ts'
import type { HubSkorchaState } from '../core-server/hub-skorcha.ts'
import type { HubStudentPopulationOptions } from '../core-server/hub-students.ts'
import type { HubWorldState } from '../core-server/hub-world.ts'
import { createHubWorld } from '../core-server/hub-world.ts'
import { autofillPlayerEntitySkillSelections, migratePlayerStarterEquipmentAppearance, playerCharacterAt, refreshPlayerEntityHagathaSkillEffects, replacePlayerCharacter, replacePlayerEconomy, unlockPlayerEntityAdvancedSkill } from '../core-server/player-entity-store.ts'
import { createGameSnapshot } from '../host/game-snapshot.ts'
import { NATIVE_HUB_FIXED_ACTOR_PAINTER_IDS } from '../hub-painter-order.ts'
import type { LuaConsoleValue } from '../protocol/codecs/lua.ts'
import type { GameContentIdentity } from '../protocol/game-protocol-contract.ts'
import type { GameSaveIntegrity, ParsedGameSaveContinuation } from './game-save-contract.ts'
import { MAX_WEB_GAME_SAVE_JSON_DEPTH, MAX_WEB_GAME_SAVE_JSON_NODES, WEB_GAME_SAVE_SCHEMA_VERSION, gameSaveDocumentFitsByteLimit, onlyKeys, parseGameSaveDocument, record } from './game-save-contract.ts'
import { nativeDesaturateColor } from '../core-kernels/native-color.ts'
import { NATIVE_SURVIVAL_BOSS_RECIPE_SOURCES, NATIVE_SURVIVAL_BOSS_SOURCES } from '../core-kernels/native-survival-boss-catalog.ts'
import { NATIVE_PORTAL_ACTOR_PROGRAM } from '../core-kernels/native-survival-portal.ts'
import type { NativeGameSaveSource } from './portable-game-profile.ts'
export interface CreateGameSaveDocumentOptions {
  readonly integrity: GameSaveIntegrity
  readonly loadedBoneyard: LoadedBoneyard | null
  readonly mods: readonly GameContentIdentity[]
  readonly modState: Readonly<Record<string, Readonly<Record<string, LuaConsoleValue>>>>
  readonly nativeSource?: NativeGameSaveSource | null
  readonly partyRejoinToken?: string | null
  readonly playerId: string
  readonly state: GameSimulationState
}

// The value constructor stays local: a signer can only receive this view from
// the creator that paired the unsigned bytes with their authoritative owner.
class CreatedRecoverySave {
  private readonly unsigned: string
  private readonly playerId: string
  private readonly runId: string
  private readonly integrity: GameSaveIntegrity

  constructor(document: string, playerId: string, runId: string, integrity: GameSaveIntegrity) {
    this.unsigned = document
    this.playerId = playerId
    this.runId = runId
    this.integrity = integrity
  }

  get document(): string { return this.unsigned }

  matchesOwner(playerId: string, runId: string, integrity: GameSaveIntegrity): boolean {
    return this.playerId === playerId && this.runId === runId && this.integrity === integrity
  }
}

export type { CreatedRecoverySave }

export interface CreateGameProfileSaveDocumentOptions {
  readonly integrity: GameSaveIntegrity
  readonly mods: readonly GameContentIdentity[]
  readonly modState: Readonly<Record<string, Readonly<Record<string, LuaConsoleValue>>>>
  readonly nativeSource?: NativeGameSaveSource | null
  readonly playerId: string
  readonly state: GameSimulationState
}

export interface RestoredGameSaveProfile {
  readonly advancedUnlocks: readonly boolean[]
  readonly continuation: ParsedGameSaveContinuation | null
  readonly economy: HubEconomyState
  readonly hagathaRuntime: NativeHagathaRuntimeState
  readonly integrity: GameSaveIntegrity
  readonly mods: readonly GameContentIdentity[]
  readonly modState: Readonly<Record<string, Readonly<Record<string, LuaConsoleValue>>>>
  readonly nativeSource: NativeGameSaveSource | null
}

export interface RestoredGameSaveDocument {
  readonly integrity: GameSaveIntegrity
  readonly loadedBoneyard: LoadedBoneyard | null
  readonly mods: readonly GameContentIdentity[]
  readonly modState: Readonly<Record<string, Readonly<Record<string, LuaConsoleValue>>>>
  readonly nativeSource: NativeGameSaveSource | null
  readonly playerId: string
  readonly state: GameSimulationState
}

const SIMULATION_KEYS = [
  'accumulatorSeconds',
  'combatRng',
  'enhancedEffects',
  'gameRng',
  'hallOfFameClockStartedAtTick',
  'levelUpBarrier',
  'worldManagerOrder',
  'modEffects',
  'nextLevelUpBarrierId',
  'nextModConsumableUseId',
  'playerEntities',
  'primarySpells',
  'run',
  'secondaryAbilities',
  'screenFlashes',
  'tick',
  'world',
] as const
const PLAYER_STORE_KEYS = [
  'belts',
  'configs',
  'economies',
  'entityIds',
  'identities',
  'lightings',
  'locomotions',
  'nextEntityId',
  'primaryCasts',
  'progressions',
  'skillBooks',
  'skillRuntimes',
  'statBooks',
] as const
const LEGACY_PLAYER_STORE_KEYS = [
  'configs',
  'economies',
  'entityIds',
  'identities',
  'lightings',
  'locomotions',
  'nextEntityId',
  'primaryCasts',
  'progressions',
  'skillBooks',
  'skillRuntimes',
  'statBooks',
] as const
const ECONOMY_KEYS = [
  'actionFeedback',
  'backpack',
  'charmCapacity',
  'collegeIntroPending',
  'dowsingFee',
  'dowsingOffers',
  'dowsingRolled',
  'equipment',
  'firstMixedSelectors',
  'fomentiusStock',
  'gold',
  'hagathaBundleSelectors',
  'nextItemId',
  'nextOfferId',
  'npc',
  'ownedPerkSelectors',
  'revision',
  'rng',
  'storage',
  'tonicPurchases',
  'tutorialPending',
  'unforgeBonuses',
] as const
const HUB_WORLD_KEYS = [
  'ambient',
  'collisionRngState',
  'kind',
  'participants',
  'skorcha',
  'studentPopulation',
  'traderAnimationSeed',
] as const
const HUB_STUDENT_POPULATION_KEYS = [
  'nextId',
  'rarePathDenominator',
  'rngState',
  'routeEndBehavior',
  'spawningEnabled',
  'spawnRequestPending',
  'spawnTickerCounter',
  'students',
] as const

export function createGameSaveDocument(
  options: CreateGameSaveDocumentOptions,
): string {
  return encodeDocument(prepareGameSaveDocument(options))
}

export function createGameSaveDocumentWithPartyRecovery(
  options: CreateGameSaveDocumentOptions,
  createToken: (created: CreatedRecoverySave) => string,
): { readonly document: string, readonly token: string } {
  if (
    options.partyRejoinToken != null
    || options.state.world.kind !== 'boneyard'
    || options.state.run.phase !== 'active'
    || options.loadedBoneyard === null
  ) throw new Error('party recovery creation requires an unsigned active Boneyard')
  const prepared = prepareGameSaveDocument(options)
  const unsigned = encodeDocument(prepared)
  const token = createToken(new CreatedRecoverySave(
    unsigned, options.playerId, options.loadedBoneyard.runId, options.integrity,
  ))
  if (!validPartyRejoinToken(token)) {
    throw new Error('game save party rejoin token requires an active Boneyard')
  }
  prepared.continuation.summary.partyRejoinToken = token
  return { document: encodeDocument(prepared), token }
}

function prepareGameSaveDocument(options: CreateGameSaveDocumentOptions) {
  const { ownerIndex, ownerState } = ownerProjection(options.state, options.playerId)
  if (ownerState.run.phase === 'game-over' || ownerState.run.phase === 'loadout') {
    throw new Error(`game save cannot checkpoint ${ownerState.run.phase}`)
  }
  assertLoadedBoneyardOwnership(ownerState, options.loadedBoneyard)
  const partyRejoinToken = options.partyRejoinToken ?? null
  if (
    partyRejoinToken !== null
    && (
      !validPartyRejoinToken(partyRejoinToken)
      || ownerState.world.kind !== 'boneyard'
      || ownerState.run.phase !== 'active'
    )
  ) throw new Error('game save party rejoin token requires an active Boneyard')
  const character = ownerState.playerEntities.configs[ownerIndex]!
  const playerEntities = diskPlayerStoreProjection(ownerState.playerEntities)
  const simulation = {
    ...diskSimulationState(ownerState),
    accumulatorSeconds: 0,
    modEffects: [],
    nextModConsumableUseId: 1,
    playerEntities,
    secondaryAbilities: diskSecondaryProjection(ownerState.secondaryAbilities),
    world: ownerState.world.kind === 'hub'
      ? serializeHubWorld(ownerState.world)
      : {
          ...ownerState.world,
          // The loss cue has no durable state; retain the flags and event counter.
          enemyEvents: ownerState.world.enemyEvents.filter(event => event.type !== 'player-charm-lost'),
        },
  }
  return {
    continuation: {
      loadedBoneyard: options.loadedBoneyard,
      simulation,
      summary: {
        activeRun: ownerState.world.kind === 'boneyard' && ownerState.run.phase === 'active',
        character,
        partyRejoinToken,
        phase: ownerState.run.phase,
        playerId: options.playerId,
        savedAtTick: ownerState.tick,
        worldKind: ownerState.world.kind,
      },
    },
    integrity: options.integrity,
    mods: options.mods,
    modState: options.modState,
    nativeSource: options.nativeSource ?? null,
    profile: savedOwnerProfile(
      ownerState,
      ownerIndex,
      normalizeHubEconomyInventorySlots(
        gameSimulationRetiredWizardEconomy(ownerState, options.playerId),
      ),
    ),
  }
}

function validPartyRejoinToken(token: string): boolean {
  return token.length <= 8_192 && /^sdrpr2\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]{43}$/.test(token)
}

function diskSimulationState({
  inventoryDyeSessions: _sessions,
  ...state
}: GameSimulationState): Omit<GameSimulationState, 'inventoryDyeSessions'> {
  // Painting authorization belongs to the open live menu, never a checkpoint.
  return state
}

export function createGameSaveSupportDocument(document: string): string {
  const restored = restoreGameSaveDocument(document)
  return createGameSaveDocument({
    integrity: 'local-only',
    loadedBoneyard: restored.loadedBoneyard,
    mods: restored.mods,
    modState: restored.modState,
    nativeSource: null,
    partyRejoinToken: null,
    playerId: restored.playerId,
    state: restored.state,
  })
}

export function createGameProfileSaveDocument(
  options: CreateGameProfileSaveDocumentOptions,
): string {
  const { ownerIndex, ownerState } = ownerProjection(options.state, options.playerId)
  return encodeDocument({
    continuation: null,
    integrity: options.integrity,
    mods: options.mods,
    modState: options.modState,
    nativeSource: options.nativeSource ?? null,
    profile: savedOwnerProfile(
      ownerState, ownerIndex, gameSimulationDurableProfileEconomy(ownerState, options.playerId),
    ),
  })
}

export function retireGameSaveWizard(document: string): string {
  const restored = restoreGameSaveDocument(document)
  const ownerIndex = restored.state.playerEntities.identities.findIndex(
    identity => identity.playerId === restored.playerId,
  )
  if (ownerIndex < 0) throw new Error('game save profile owner is absent')
  const retiredEconomy = gameSimulationRetiredWizardEconomy(
    restored.state,
    restored.playerId,
  )
  return encodeDocument({
    continuation: null,
    integrity: restored.integrity,
    mods: restored.mods,
    modState: restored.modState,
    nativeSource: restored.nativeSource,
    profile: savedOwnerProfile(
      restored.state,
      ownerIndex,
      restored.state.world.kind === 'boneyard'
        && restored.state.world.tutorial !== null
        ? { ...retiredEconomy, tutorialPending: false }
        : retiredEconomy,
    ),
  })
}

function savedOwnerProfile(
  state: GameSimulationState,
  ownerIndex: number,
  economy: HubEconomyState,
) {
  return {
    advancedUnlocks: [...state.playerEntities.skillBooks[ownerIndex]!.advancedUnlocks],
    economy: diskEconomy(economy),
    hagathaRuntime: state.playerEntities.progressions[ownerIndex]!.hagathaRuntime,
  }
}

function encodeDocument(document: Omit<Record<string, unknown>, 'schemaVersion'>): string {
  const encoded = JSON.stringify({ ...document, schemaVersion: WEB_GAME_SAVE_SCHEMA_VERSION })
  if (!gameSaveDocumentFitsByteLimit(encoded)) {
    throw new Error('game save exceeds its size limit')
  }
  return encoded
}

function assertLoadedBoneyardOwnership(
  state: GameSimulationState,
  loadedBoneyard: LoadedBoneyard | null,
): void {
  if (state.world.kind === 'hub') {
    if (loadedBoneyard !== null) throw new Error('Hub game save carries a Boneyard')
    return
  }
  if (loadedBoneyard === null) {
    throw new Error('Boneyard game save is missing its loaded content')
  }
  if (
    state.run.phase !== 'active'
    || state.run.runId !== loadedBoneyard.runId
    || state.world.runId !== loadedBoneyard.runId
  ) throw new Error('Boneyard run ownership is inconsistent')
}

function isCompletedTutorialHubAttachment(
  value: unknown,
  playerEntities: GameSimulationState['playerEntities'],
  playerId: string,
  runPhase: unknown,
): boolean {
  if (runPhase !== 'hub') return false
  const ownerIndex = playerEntities.identities.findIndex(identity => (
    identity.playerId === playerId
  ))
  if (ownerIndex < 0 || playerEntities.economies[ownerIndex]?.tutorialPending !== false) {
    return false
  }
  try {
    const loadedBoneyard = parseLoadedBoneyard(value)
    return loadedBoneyard.choice.id === STOCK_TUTORIAL_BONEYARD_ID
      && loadedBoneyard.choice.name === 'Tutorial'
      && loadedBoneyard.choice.source === 'default'
      && loadedBoneyard.scene.name === 'Tutorial'
  } catch {
    return false
  }
}

function ownerProjection(
  state: GameSimulationState,
  playerId: string,
): { readonly ownerIndex: number; readonly ownerState: GameSimulationState } {
  let ownerState = state
  for (const identity of state.playerEntities.identities) {
    if (identity.playerId !== playerId) {
      ownerState = removePlayerCharacter(ownerState, identity.playerId)
    }
  }
  const ownerIndex = ownerState.playerEntities.identities.findIndex(
    identity => identity.playerId === playerId,
  )
  if (ownerIndex < 0 || ownerState.playerEntities.identities.length !== 1) {
    throw new Error('game save owner is absent from authoritative state')
  }
  if (!hubEconomyInventoryIsValid(ownerState.playerEntities.economies[ownerIndex]!)) {
    throw new Error('game save owner inventory is invalid')
  }
  return { ownerIndex, ownerState }
}

function diskPlayerStoreProjection(
  source: GameSimulationState['playerEntities'],
): GameSimulationState['playerEntities'] {
  const economies = source.economies.map(diskEconomy)
  const progressions = source.progressions.map(progression => Object.freeze({
    ...progression,
    damageX4TicksRemaining: 0,
    mindChugTicksRemaining: 0,
  }))
  const skillBooks: PlayerSkillBookComponent[] = []
  const skillRuntimes: PlayerSkillRuntimeComponent[] = []
  for (let index = 0; index < source.skillBooks.length; index += 1) {
    const refreshed = refreshPlayerSkillRuntime(
      {
        ...source.skillRuntimes[index]!,
        meditationActivityRampTicks: 0,
        meditationIdleElapsedTicks: 0,
        mindstarActive: false,
      },
      source.skillBooks[index]!,
      source.statBooks[index]!,
      economies[index]!,
    )
    skillBooks.push(refreshed.skillBook)
    skillRuntimes.push(refreshed.runtime)
  }
  return {
    ...source,
    economies: Object.freeze(economies),
    progressions: Object.freeze(progressions),
    skillBooks: Object.freeze(skillBooks),
    skillRuntimes: Object.freeze(skillRuntimes),
  }
}

function diskEconomy(source: HubEconomyState): HubEconomyState {
  const economy = normalizeHubEconomyInventorySlots(source)
  // A completed rename receipt, like an open dye session, belongs only to the live UI.
  return economy.actionFeedback?.dyeSessionId !== undefined || economy.actionFeedback?.action === 'rename-sack'
    ? { ...economy, actionFeedback: null }
    : economy
}

function diskSecondaryProjection(
  source: GameSimulationState['secondaryAbilities'],
): GameSimulationState['secondaryAbilities'] {
  return {
    ...source,
    players: Object.freeze(Object.fromEntries(
      Object.entries(source.players).map(([playerId, player]) => [playerId, Object.freeze({
        ...player,
        castSpinTicksRemaining: 0,
        heldSlot: null,
        lastSkillId: null,
        mindstar: false,
        planeOrbHeld: false,
        regenerate: false,
        reservedMana: player.firewalker ? 50 : 0,
        castAction: null,
      })]),
    )),
  }
}

function restorePendingLevelUpOffers(
  source: GameSimulationState,
  sourceSchemaVersion: number,
): GameSimulationState {
  const barrier = source.levelUpBarrier
  if (barrier === null) return source
  const progressions = [...source.playerEntities.progressions]
  let gameRng = source.gameRng
  let changed = false
  for (const playerId of barrier.pendingPlayerIds) {
    const index = source.playerEntities.identities.findIndex(
      identity => identity.playerId === playerId,
    )
    const progression = progressions[index]
    const skillBook = source.playerEntities.skillBooks[index]
    if (index < 0 || progression === undefined || skillBook === undefined) {
      throw new Error('game save level-up barrier pending player is absent')
    }
    if (progression.pendingOffer !== null) continue
    if (
      sourceSchemaVersion >= 28
      || progression.pendingLevels.length === 0
    ) {
      throw new Error('game save level-up barrier pending player has no skill offer')
    }
    const rebuilt = buildPlayerSkillOffer(
      progression,
      skillBook,
      progression.revision,
      gameRng,
    )
    progressions[index] = Object.freeze({
      ...progression,
      pendingOffer: rebuilt.offer,
    })
    gameRng = rebuilt.rng
    changed = true
  }
  return changed
    ? {
        ...source,
        gameRng,
        playerEntities: {
          ...source.playerEntities,
          progressions: Object.freeze(progressions),
        },
      }
    : source
}

export function restoreGameSaveDocument(document: string): RestoredGameSaveDocument {
  const parsed = parseGameSaveDocument(document)
  assertBoundedJsonTree(JSON.parse(document))
  const continuation = parsed.continuation
  if (continuation === null) throw new Error('game save has no resumable continuation')
  const rawState = normalizeSimulation(
    continuation.simulation,
    continuation.loadedBoneyard,
    continuation.summary.playerId,
    parsed.sourceSchemaVersion,
  )
  const modIds = new Set(parsed.mods.map(mod => mod.id.toLowerCase()))
  if (Object.keys(parsed.modState).some(modId => !modIds.has(modId.toLowerCase()))) {
    throw new Error('game save state belongs to an inactive mod')
  }
  onlyKeys(rawState, 'game save simulation', SIMULATION_KEYS)
  if (typeof rawState.enhancedEffects !== 'boolean') {
    throw new Error('game save simulation enhancedEffects must be boolean')
  }
  let playerEntities = validatePlayerStore(rawState.playerEntities, continuation.summary.playerId)
  for (const { playerId } of playerEntities.identities) {
    playerEntities = migratePlayerStarterEquipmentAppearance(playerEntities, playerId)
  }
  const rawRun = record(rawState.run, 'game save run')
  if (rawRun.phase !== continuation.summary.phase) throw new Error('game save phase summary drifted')
  if (!Number.isSafeInteger(rawState.tick) || Number(rawState.tick) < 0) {
    throw new Error('game save simulation tick is invalid')
  }
  if (
    !Number.isSafeInteger(rawState.hallOfFameClockStartedAtTick)
    || Number(rawState.hallOfFameClockStartedAtTick) < 0
    || Number(rawState.hallOfFameClockStartedAtTick) > Number(rawState.tick)
  ) throw new Error('game save Hall clock is invalid')
  if (rawState.tick !== continuation.summary.savedAtTick) {
    throw new Error('game save tick summary drifted')
  }
  if (!Array.isArray(rawState.modEffects) || rawState.modEffects.length !== 0) {
    throw new Error('game save may not persist active mod effects')
  }
  if (rawState.nextModConsumableUseId !== 1) {
    throw new Error('game save mod consumable sequence is invalid')
  }
  const rawWorld = record(rawState.world, 'game save world')
  if (rawWorld.kind !== continuation.summary.worldKind) {
    throw new Error('game save world summary drifted')
  }
  const activeRun = rawWorld.kind === 'boneyard' && rawRun.phase === 'active'
  if (continuation.summary.activeRun !== activeRun) {
    throw new Error('game save active run summary drifted')
  }

  let world: GameSimulationState['world']
  let loadedBoneyard: LoadedBoneyard | null
  if (rawWorld.kind === 'hub') {
    if (
      continuation.loadedBoneyard !== null
      && !isCompletedTutorialHubAttachment(
        continuation.loadedBoneyard,
        playerEntities,
        continuation.summary.playerId,
        rawRun.phase,
      )
    ) throw new Error('Hub game save carries a Boneyard')
    onlyKeys(
      rawWorld,
      'game save Hub world',
      parsed.sourceSchemaVersion >= 8
        ? HUB_WORLD_KEYS
        : HUB_WORLD_KEYS.filter(key => key !== 'skorcha'),
    )
    const participants = record(rawWorld.participants, 'game save Hub participants')
    if (
      Object.keys(participants).length !== 1
      || !(continuation.summary.playerId in participants)
    ) throw new Error('game save owner is not the sole Hub participant')
    let participant = parseHubParticipant(
      participants[continuation.summary.playerId],
      parsed.sourceSchemaVersion,
    )
    const legacyCollegeIntro = parsed.sourceSchemaVersion < 15
      && participant.transition?.phase === 'college-intro'
    if (legacyCollegeIntro) participant = createHubCollegeIntroParticipantState()
    parseHubStudentPopulation(rawWorld.studentPopulation)
    if (rawWorld.skorcha !== undefined) parseHubSkorcha(rawWorld.skorcha)
    const hubSeed = drawNativeInteger(
      parseNativeRng(rawState.gameRng, 'game save game RNG'),
      0x40000000,
    )
    rawState.gameRng = hubSeed.state
    const worldManagerOrder = createNativeWorldManagerOrder(
      rawState.worldManagerOrder as NativeWorldManagerOrderState,
    )
    world = createHubWorld([continuation.summary.playerId], {
      registerWorldPainter: worldManagerOrder.register,
      traderAnimationSeed: hubSeed.value,
    })
    rawState.worldManagerOrder = worldManagerOrder.state()
    world = {
      ...world,
      participants: { [continuation.summary.playerId]: participant },
    }
    if (legacyCollegeIntro) {
      const config = playerEntities.configs[0]!
      playerEntities = replacePlayerCharacter(
        playerEntities,
        continuation.summary.playerId,
        createPlayerCharacter(config, { x: 972, y: 1_044 }),
      )
    }
    loadedBoneyard = null
  } else if (rawWorld.kind === 'boneyard') {
    loadedBoneyard = parseLoadedBoneyard(continuation.loadedBoneyard)
    if (
      rawWorld.runId !== loadedBoneyard.runId
      || rawRun.runId !== loadedBoneyard.runId
      || rawRun.phase !== 'active'
    ) throw new Error('game save Boneyard run ownership is inconsistent')
    world = rawWorld as unknown as GameSimulationState['world']
  } else {
    throw new Error('game save world kind is invalid')
  }

  let state = {
    ...rawState,
    accumulatorSeconds: 0,
    inventoryDyeSessions: {},
    playerEntities,
    run: rawRun,
    tick: Number(rawState.tick),
    world,
  } as unknown as GameSimulationState
  let selectionRng = state.gameRng
  for (const { playerId } of state.playerEntities.identities) {
    const autofilled = autofillPlayerEntitySkillSelections(
      state.playerEntities,
      playerId,
      selectionRng,
    )
    state = { ...state, playerEntities: autofilled.store }
    selectionRng = autofilled.rng
  }
  state = {
    ...state,
    gameRng: selectionRng,
  }
  state = restorePendingLevelUpOffers(state, parsed.sourceSchemaVersion)
  const config = state.playerEntities.configs[0]
  if (!sameCharacter(config, continuation.summary.character)) {
    throw new Error('game save owner character summary drifted')
  }
  if (parsed.sourceSchemaVersion < 48 && state.world.kind === 'boneyard') {
    const world = state.world
    let nextId = 1
    const deathWeapons = state.playerEntities.identities.flatMap(({ playerId }, index) => {
      const progression = state.playerEntities.progressions[index]!
      const registration = state.playerEntities.lightings[index]!.deathWeaponPainterRegistration
      const player = playerCharacterAt(state.playerEntities, playerId)!
      if (registration === null || progression.deathEpoch < 1
        || progression.lifeState !== 'dying' && progression.lifeState !== 'spectating') return []
      const weapon = playerDeathEquipmentAppearance(state.playerEntities.configs[index]!.element,
        state.playerEntities.economies[index]!.equipment).weapon
      return [legacyDeathWeaponActor({ deathEpoch: progression.deathEpoch, headingIndex: player.headingIndex,
        playerId, runId: world.runId, weapon }, progression.deathTick, player.position,
        state.tick, nextId++, registration)]
    })
    state = { ...state, world: { ...world, deathWeapons, nextDeathWeaponId: nextId } }
  }
  state = { ...state, secondaryAbilities: retainNativeSecondaryTargetEffects(
    state.secondaryAbilities, createNativeSecondaryTargetMembership(state.world),
  ) }
  createGameSnapshot(state, continuation.summary.playerId)
  if (state.world.kind === 'boneyard' && state.world.enemies.puppetHits.length > 0) {
    const owners = new Map(boneyardMouthWorldTargets(state.world, state).map(target => [target.id, target.hitKind]))
    for (const projectile of state.world.enemies.projectiles) {
      if (projectile.kind === 'arrow' || projectile.kind === 'firebolt') {
        owners.set(`projectile:${projectile.id}`, projectile.kind)
      }
    }
    if (state.world.enemies.puppetHits.some(hit => owners.get(hit.targetId) !== hit.kind)) {
      throw new Error('saved Puppet hit owner is missing or has a different kind')
    }
  }
  return {
    integrity: parsed.integrity,
    loadedBoneyard,
    mods: parsed.mods,
    modState: parsed.modState,
    nativeSource: parsed.nativeSource,
    playerId: continuation.summary.playerId,
    state,
  }
}

export function restoreGameSaveProfile(document: string): RestoredGameSaveProfile {
  const parsed = parseGameSaveDocument(document)
  assertBoundedJsonTree(JSON.parse(document))
  let economy = normalizeEconomy(parsed.profile.economy, parsed.sourceSchemaVersion)
  if (parsed.sourceSchemaVersion < 6) {
    economy = archiveCompletedRunEconomy(economy, {
      displayName: parsed.continuation?.summary.character.displayName ?? 'Wizard',
      groundGold: 0,
      groundItems: [],
      starterElement: parsed.continuation?.summary.character.element ?? 'ether',
      transferCarriedItems: false,
    })
  }
  const parsedHagathaRuntime = parsed.profile.hagathaRuntime === undefined
    ? applyNativeHagathaPurchaseRuntime(
        createNativeHagathaRuntimeState(),
        economy.ownedPerkSelectors,
      )
    : parseHagathaRuntime(parsed.profile.hagathaRuntime, 0)
  const hagathaRuntime = normalizeHagathaRuntimeForOwnership(
    parsedHagathaRuntime,
    economy.ownedPerkSelectors,
    parsed.sourceSchemaVersion,
    0,
  )
  return {
    advancedUnlocks: Object.freeze(parsed.profile.advancedUnlocks ?? new Array<boolean>(8).fill(false)),
    continuation: parsed.continuation,
    economy,
    hagathaRuntime,
    integrity: parsed.integrity,
    mods: parsed.mods,
    modState: parsed.modState,
    nativeSource: parsed.nativeSource,
  }
}

export function hydrateGameSaveProfile(
  state: GameSimulationState,
  playerId: string,
  profile: RestoredGameSaveProfile,
): GameSimulationState {
  const economyStore = replacePlayerEconomy(state.playerEntities, playerId, profile.economy)
  if (economyStore === state.playerEntities) {
    throw new Error('game save profile owner is absent from the fresh game')
  }
  let playerEntities = migratePlayerStarterEquipmentAppearance(economyStore, playerId)
  for (let offset = 0; offset < profile.advancedUnlocks.length; offset += 1) {
    if (!profile.advancedUnlocks[offset]) continue
    const unlocked = unlockPlayerEntityAdvancedSkill(playerEntities, playerId, 72 + offset)
    if (unlocked === null) throw new Error('game save advanced unlock could not hydrate')
    playerEntities = unlocked
  }
  const ownerIndex = playerEntities.identities.findIndex(identity => identity.playerId === playerId)
  const progressions = [...playerEntities.progressions]
  progressions[ownerIndex] = {
    ...progressions[ownerIndex]!,
    hagathaRuntime: profile.hagathaRuntime,
  }
  const refreshed = refreshPlayerEntityHagathaSkillEffects(
    { ...playerEntities, progressions: Object.freeze(progressions) },
    playerId,
    state.gameRng,
  )
  const hydrated = {
    ...state,
    inventoryDyeSessions: closeGameSimulationInventoryDyeSession(state, playerId).inventoryDyeSessions,
    gameRng: refreshed.rng,
    playerEntities: refreshed.store,
  }
  createGameSnapshot(hydrated, playerId)
  return hydrated
}

function normalizeSimulation(
  value: unknown,
  loadedBoneyardValue: unknown,
  playerId: string,
  sourceSchemaVersion: number,
): Record<string, unknown> {
  const source = record(value, 'game save simulation')
  const savedTick = integerWithin(source.tick, 'game save simulation tick', 0, Number.MAX_SAFE_INTEGER)
  rejectUnexpectedKeys(source, 'game save simulation', [
    ...SIMULATION_KEYS.filter(key => (key !== 'enhancedEffects' || sourceSchemaVersion >= 46)
      && (key !== 'screenFlashes' || sourceSchemaVersion >= 47)),
    ...(sourceSchemaVersion < 21 ? ['lightProviderOrder'] : []),
    'playerOfferRng',
  ])
  const gameRng = source.gameRng ?? source.playerOfferRng
  if (gameRng === undefined) throw new Error('game save simulation is missing its game RNG')
  const normalized = {
    accumulatorSeconds: source.accumulatorSeconds,
    combatRng: source.combatRng ?? createNativeRng(0),
    enhancedEffects: sourceSchemaVersion < 46 ? true : source.enhancedEffects,
    screenFlashes: sourceSchemaVersion < 47 ? createNativeScreenFlashes() : nativeScreenFlashes(source.screenFlashes, 'game save screenFlashes', savedTick),
    gameRng,
    hallOfFameClockStartedAtTick: source.hallOfFameClockStartedAtTick ?? 0,
    levelUpBarrier: source.levelUpBarrier,
    worldManagerOrder: source.worldManagerOrder ?? source.lightProviderOrder,
    modEffects: source.modEffects ?? [],
    nextLevelUpBarrierId: source.nextLevelUpBarrierId,
    nextModConsumableUseId: source.nextModConsumableUseId ?? 1,
    playerEntities: normalizePlayerStore(source.playerEntities, sourceSchemaVersion, savedTick),
    primarySpells: normalizePrimarySpells(source.primarySpells, sourceSchemaVersion),
    run: normalizeRun(source.run),
    secondaryAbilities: normalizeDiskSecondary(source.secondaryAbilities, sourceSchemaVersion, savedTick),
    tick: source.tick,
    world: normalizeWorld(source.world, loadedBoneyardValue, playerId, sourceSchemaVersion, savedTick),
  }
  const migrated = sourceSchemaVersion < 21
    ? migrateLegacyWorldPainterState(normalized, loadedBoneyardValue)
    : sourceSchemaVersion === 21
      ? migrateSchema21HubPainterState(normalized)
      : normalized
  return normalizeWorldPainterOwnership(migrated, sourceSchemaVersion)
}

const SCHEMA_21_HUB_FIXED_ACTOR_PAINTER_COUNT = 11

function migrateSchema21HubPainterState(
  input: Record<string, unknown>,
): Record<string, unknown> {
  const world = record(input.world, 'schema 21 game save world')
  if (world.kind !== 'hub') return input
  const fixedOffset = NATIVE_HUB_FIXED_ACTOR_PAINTER_IDS.length
    - SCHEMA_21_HUB_FIXED_ACTOR_PAINTER_COUNT
  const shifted = shiftNativeActorRegistrations(input, fixedOffset) as Record<string, unknown>
  const shiftedPlayers = record(shifted.playerEntities, 'schema 21 Hub players')
  const playerOrdinals = array(shiftedPlayers.lightings, 'schema 21 Hub player lightings')
    .map((value, index) => registrationOrdinal(
      record(value, `schema 21 Hub player lighting ${index}`).lightRegistration,
      `schema 21 Hub player lighting ${index}`,
    ))
  const firstPlayerOrdinal = Math.min(...playerOrdinals)
  const initialPlayerOrdinals: number[] = []
  for (const ordinal of [...playerOrdinals].sort((left, right) => left - right)) {
    if (ordinal !== firstPlayerOrdinal + initialPlayerOrdinals.length) break
    initialPlayerOrdinals.push(ordinal)
  }
  const shiftedWorld = record(shifted.world, 'schema 21 Hub world')
  const population = record(
    shiftedWorld.studentPopulation,
    'schema 21 Hub student population',
  )
  const initialStudentOrdinals = array(population.students, 'schema 21 Hub Students')
    .map((value, index) => registrationOrdinal(
      record(value, `schema 21 Hub Student ${index}`).painterRegistration,
      `schema 21 Hub Student ${index}`,
    ))
    .filter(ordinal => ordinal < firstPlayerOrdinal)
    .sort((left, right) => left - right)
  const remap = new Map<number, number>()
  for (const [index, ordinal] of initialPlayerOrdinals.entries()) {
    remap.set(ordinal, NATIVE_HUB_FIXED_ACTOR_PAINTER_IDS.length + index)
  }
  for (const [index, ordinal] of initialStudentOrdinals.entries()) {
    remap.set(
      ordinal,
      NATIVE_HUB_FIXED_ACTOR_PAINTER_IDS.length + initialPlayerOrdinals.length + index,
    )
  }
  const migrated = remapNativeActorRegistrations(shifted, remap) as Record<string, unknown>
  const order = record(migrated.worldManagerOrder, 'schema 21 Hub world manager order')
  const next = record(
    order.nextRegistrationOrdinal,
    'schema 21 Hub world manager registration ordinals',
  )
  return {
    ...migrated,
    worldManagerOrder: {
      nextRegistrationOrdinal: {
        actor: finiteNumber(next.actor, 'schema 21 Hub actor registration ordinal')
          + fixedOffset,
        transient: next.transient,
      },
    },
  }
}

function registrationOrdinal(value: unknown, field: string): number {
  const registration = record(value, `${field} registration`)
  if (registration.managerLane !== 'actor') {
    throw new Error(`${field} must use the actor manager`)
  }
  return finiteNumber(registration.registrationOrdinal, `${field} registration ordinal`)
}

function migrateLegacyWorldPainterState(
  input: Record<string, unknown>,
  loadedBoneyardValue: unknown,
): Record<string, unknown> {
  const originalWorld = record(input.world, 'legacy game save world')
  const hubActorOffset = originalWorld.kind === 'hub'
    ? NATIVE_HUB_FIXED_ACTOR_PAINTER_IDS.length
    : 0
  const shifted = shiftNativeActorRegistrations(input, hubActorOffset) as Record<string, unknown>
  const order = record(shifted.worldManagerOrder, 'legacy world manager order')
  const next = record(
    order.nextRegistrationOrdinal,
    'legacy world manager registration ordinals',
  )
  const nextOrdinal = {
    actor: finiteNumber(next.actor, 'legacy actor registration ordinal'),
    transient: finiteNumber(next.transient, 'legacy transient registration ordinal'),
  }
  nextOrdinal.actor += hubActorOffset
  const register = (managerLane: 'actor' | 'transient') => ({
    managerLane,
    registrationOrdinal: nextOrdinal[managerLane]++,
  })

  const playerEntities = record(shifted.playerEntities, 'legacy game save players')
  const progressions = array(playerEntities.progressions, 'legacy player progressions')
  const lightings = array(playerEntities.lightings, 'legacy player lightings').map(
    (value, index) => {
      const lighting = record(value, `legacy player lighting ${index}`)
      return {
        ...lighting,
        deathWeaponPainterRegistration:
          record(progressions[index], `legacy player progression ${index}`).lifeState === 'dying'
            ? register('actor')
            : null,
      }
    },
  )

  const primarySpells = record(shifted.primarySpells, 'legacy primary spells')
  const projectiles = array(primarySpells.projectiles, 'legacy primary projectiles').map(
    (value) => withLegacyPainterRegistrations(record(value, 'legacy primary projectile'), {
      count: 1,
      managerLane: 'actor',
    }, register),
  )
  const transients = array(primarySpells.transients, 'legacy primary transients').map(
    (value) => {
      const transient = record(value, 'legacy primary transient')
      return withLegacyPainterRegistrations(
        transient,
        legacyPrimaryPainterContract(transient),
        register,
      )
    },
  )

  const secondaryAbilities = record(
    shifted.secondaryAbilities,
    'legacy secondary abilities',
  )
  const secondaryActors = array(
    secondaryAbilities.actors,
    'legacy secondary actors',
  ).map((value) => {
    const actor = record(value, 'legacy secondary actor')
    return actor.painterRegistrations === undefined
      ? {
          ...actor,
          painterRegistrations: [register(nativeSecondaryPainterManagerLane(
            actor.kind as NativeSecondaryActorKind,
          ))],
        }
      : actor
  })

  const world = record(shifted.world, 'legacy game save world')
  const normalizedWorld = world.kind === 'hub'
    ? migrateLegacyHubPainterState(world, register)
    : migrateLegacyBoneyardPainterState(world, loadedBoneyardValue, register)
  return {
    ...shifted,
    playerEntities: { ...playerEntities, lightings },
    primarySpells: { ...primarySpells, projectiles, transients },
    secondaryAbilities: { ...secondaryAbilities, actors: secondaryActors },
    world: normalizedWorld,
    worldManagerOrder: {
      nextRegistrationOrdinal: nextOrdinal,
    },
  }
}

function withLegacyPainterRegistrations(
  source: Record<string, unknown>,
  contract: Readonly<{ count: number; managerLane: 'actor' | 'transient' }>,
  register: (lane: 'actor' | 'transient') => Readonly<{
    managerLane: 'actor' | 'transient'
    registrationOrdinal: number
  }>,
): Record<string, unknown> {
  if (source.painterRegistrations !== undefined) return source
  const light = source.lightRegistration
  const registrations = contract.count === 1
    && isManagerRegistration(light, contract.managerLane)
    ? [light]
    : Array.from({ length: contract.count }, () => register(contract.managerLane))
  return { ...source, painterRegistrations: registrations }
}

function normalizeWorldPainterOwnership(
  input: Record<string, unknown>,
  sourceSchemaVersion: number,
): Record<string, unknown> {
  const migrateMissing = sourceSchemaVersion < 23
  const order = record(input.worldManagerOrder, 'game save world manager order')
  const next = record(
    order.nextRegistrationOrdinal,
    'game save world manager registration ordinals',
  )
  const nextRegistrationOrdinal = {
    actor: finiteNumber(next.actor, 'game save actor registration ordinal'),
    transient: finiteNumber(next.transient, 'game save transient registration ordinal'),
  }
  const register = (managerLane: 'actor' | 'transient') => ({
    managerLane,
    registrationOrdinal: nextRegistrationOrdinal[managerLane]++,
  })

  const primarySpells = record(input.primarySpells, 'game save primary spells')
  const projectiles = array(primarySpells.projectiles, 'game save primary projectiles').map(
    (value, index) => normalizePrimaryPainterOwnership(
      record(value, `game save primary projectile ${index}`),
      { count: 1, managerLane: 'actor' },
      register,
      migrateMissing,
      `game save primary projectile ${index}`,
    ),
  )
  const transients = array(primarySpells.transients, 'game save primary transients').map(
    (value, index) => {
      const transient = record(value, `game save primary transient ${index}`)
      const normalized = normalizePrimaryPainterOwnership(
        transient,
        legacyPrimaryPainterContract(transient),
        register,
        migrateMissing,
        `game save primary transient ${index}`,
      )
      // Snapshot construction is a projection, not a decoder. Validate retained
      // Flame and Boulder state here after all legacy migrations compose.
      return normalized.kind === 'weld-channel' || normalized.kind === 'weld-flame-lash-fade'
        || normalized.flameVisual !== undefined
        || (normalized.kind === 'weld-persistent' && normalized.buildId === 1006)
        ? primarySpellTransient(normalized, `game save primary transient ${index}`)
        : normalized
    },
  )

  const world = record(input.world, 'game save world')
  const normalizedWorld = world.kind === 'boneyard'
    ? normalizeBoneyardPainterOwnership(
        world,
        register,
        migrateMissing,
        sourceSchemaVersion < 32,
        sourceSchemaVersion < 34,
        sourceSchemaVersion,
      )
    : world
  const secondary = record(input.secondaryAbilities, 'game save secondary abilities')
  const actors = array(secondary.actors, 'game save secondary actors').map(value => {
    const actor = record(value, 'game save secondary actor')
    if (sourceSchemaVersion >= 48 || actor.kind !== 'golem-death') return actor
    const old = actor.painterRegistrations === undefined && migrateMissing ? [register('actor')]
      : array(actor.painterRegistrations, 'legacy Golem death painter registrations')
    if (old.length !== 1 || !isManagerRegistration(old[0], 'actor')) {
      throw new Error('legacy Golem death must have one replay painter root')
    }
    return { ...actor, painterRegistrations: [old[0], ...Array.from({ length: NATIVE_GOLEM_DEATH_FRAGMENT_COUNT }, () => register('actor'))] }
  })
  return {
    ...input,
    primarySpells: { ...primarySpells, projectiles, transients },
    secondaryAbilities: { ...secondary, actors },
    world: normalizedWorld,
    worldManagerOrder: { nextRegistrationOrdinal },
  }
}

function normalizePrimaryPainterOwnership(
  source: Record<string, unknown>,
  contract: Readonly<{ count: number; managerLane: 'actor' | 'transient' }>,
  register: (lane: 'actor' | 'transient') => Readonly<{
    managerLane: 'actor' | 'transient'
    registrationOrdinal: number
  }>,
  migrateMissing: boolean,
  field: string,
): Record<string, unknown> {
  const existing = source.painterRegistrations
  if (existing !== undefined) {
    if (
      !Array.isArray(existing)
      || existing.length !== contract.count
      || existing.some(registration => (
        !isManagerRegistration(registration, contract.managerLane)
      ))
    ) throw new Error(`${field} painter registrations are invalid`)
    return source
  }
  if (!migrateMissing) throw new Error(`${field} painter registrations are missing`)
  const light = source.lightRegistration
  const painterRegistrations = contract.count === 1
    && isManagerRegistration(light, contract.managerLane)
    ? [light]
    : Array.from({ length: contract.count }, () => register(contract.managerLane))
  return { ...source, painterRegistrations }
}

function normalizeBoneyardPainterOwnership(
  source: Record<string, unknown>,
  register: (lane: 'actor' | 'transient') => Readonly<{
    managerLane: 'actor' | 'transient'
    registrationOrdinal: number
  }>,
  migrateMissing: boolean,
  migrateProjectiles: boolean,
  migrateParticleManagers: boolean,
  sourceSchemaVersion: number,
): Record<string, unknown> {
  const enemies = record(source.enemies, 'game save Boneyard enemies')
  const mageLightningPulses = normalizeSavedMageLightningPulses(
    enemies,
    sourceSchemaVersion,
  )
  const projectiles = array(enemies.projectiles, 'game save enemy projectiles').map(value => (
    normalizeEnemyProjectilePainter(record(value, 'game save enemy projectile'), register, migrateProjectiles)
  ))
  const deathEffects = array(enemies.deathEffects, 'game save enemy death effects').map(
    (value, index) => normalizeDeathEffectOwnership(
      record(value, `game save enemy death effect ${index}`),
      register,
      migrateMissing,
      `game save enemy death effect ${index}`,
      migrateParticleManagers,
    ),
  )
  const loot = record(source.loot, 'game save Boneyard loot')
  const lootEffects = array(loot.effects, 'game save loot effects').map(
    (value, index) => normalizeDeathEffectOwnership(
      record(value, `game save loot effect ${index}`),
      register,
      migrateMissing,
      `game save loot effect ${index}`,
      migrateParticleManagers,
    ),
  )
  return {
    ...source,
    enemies: { ...enemies, deathEffects, mageLightningPulses, projectiles,
      projectileEffects: migrateParticleManagers ? array(enemies.projectileEffects, 'saved projectile effects').flatMap(value => {
        const effect = record(value, 'saved projectile effect')
        if (effect.kind !== 'firebolt-trail') return [effect]
        const parent = projectiles.find(parent => parent.id === effect.ownerProjectileId && parent.kind === 'firebolt')
        return parent ? [{ ...effect, blendMode: 'add', painterRegistration: parent.painterRegistration }] : []
      }) : enemies.projectileEffects,
    },
    loot: { ...loot, effects: lootEffects },
  }
}

function normalizeSavedMageLightningPulses(
  enemies: Record<string, unknown>,
  sourceSchemaVersion: number,
): Record<string, unknown>[] {
  const actors = array(enemies.actors, 'game save Boneyard enemy actors').map(
    (value, index) => record(value, `game save Boneyard enemy actor ${index}`),
  )
  const actorById = new Map(actors.map((actor, index) => [
    integerWithin(
      actor.id,
      `game save Boneyard enemy actor ${index} id`,
      1,
      Number.MAX_SAFE_INTEGER,
    ),
    actor,
  ]))
  const lastStepTick = integerWithin(
    enemies.lastStepTick,
    'game save Boneyard enemy tick',
    // A newly entered world has not run its enemy manager yet. Its canonical
    // sentinel is -1, and the nonnegative pulse-tick check below still rejects
    // any pulse in that not-yet-stepped world.
    -1,
    Number.MAX_SAFE_INTEGER,
  )
  let previousId = 0
  let previousTick = -1
  return array(
    enemies.mageLightningPulses,
    'game save Mage lightning pulses',
  ).map((value, index) => {
    const field = `game save Mage lightning pulse ${index}`
    const pulse = record(value, field)
    const id = integerWithin(pulse.id, `${field} id`, 1, Number.MAX_SAFE_INTEGER)
    const ownerActorId = integerWithin(
      pulse.ownerActorId,
      `${field} owner`,
      1,
      Number.MAX_SAFE_INTEGER,
    )
    const tick = integerWithin(pulse.tick, `${field} tick`, 0, lastStepTick)
    if (id <= previousId || tick < previousTick) {
      throw new Error('game save Mage lightning pulse order is invalid')
    }
    if (lastStepTick - tick >= NATIVE_MAGE_LIGHTNING_MAX_PULSE_AGES) {
      throw new Error(`${field} exceeds the live pulse age limit`)
    }
    previousId = id
    previousTick = tick

    const contact = record(pulse.contact, `${field} contact`)
    const painterCount = contact.kind === 'world'
      ? 3
      : contact.kind === 'target-attached'
        ? 2
        : 0
    if (painterCount === 0) throw new Error(`${field} contact kind is invalid`)
    const painterRegistrations = array(
      pulse.painterRegistrations,
      `${field} painter registrations`,
    )
    if (
      painterRegistrations.length !== painterCount
      || painterRegistrations.some(registration => !isManagerRegistration(
        registration,
        'actor',
      ))
      || new Set(painterRegistrations.map(registration => (
        (registration as NativeWorldManagerRegistration).registrationOrdinal
      ))).size !== painterRegistrations.length
    ) throw new Error(`${field} painter registrations are invalid`)

    const owner = actorById.get(ownerActorId)
    const savedRegistration = pulse.lightRegistration
    const lightRegistration = sourceSchemaVersion < 37
      ? owner?.lightRegistration
      : savedRegistration
    if (!isManagerRegistration(lightRegistration, 'actor')) {
      throw new Error(sourceSchemaVersion < 37 && owner === undefined
        ? `${field} cannot recover its creator registration from an absent legacy owner`
        : `${field} creator registration is invalid`)
    }
    if (painterRegistrations.some(registration => (
      (registration as NativeWorldManagerRegistration).registrationOrdinal
        === lightRegistration.registrationOrdinal
    ))) {
      throw new Error(`${field} creator and painter registrations must be distinct`)
    }
    if (
      owner !== undefined
      && (
        !isManagerRegistration(owner.lightRegistration, 'actor')
        || owner.lightRegistration.registrationOrdinal
          !== lightRegistration.registrationOrdinal
      )
    ) throw new Error(`${field} creator registration does not match its owner`)

    return {
      ...pulse,
      enhancedEffects: sourceSchemaVersion < 46 ? true : pulse.enhancedEffects,
      lightRegistration: { ...lightRegistration },
      painterRegistrations: painterRegistrations.map(registration => ({
        ...(registration as NativeWorldManagerRegistration),
      })),
    }
  })
}

function normalizeEnemyProjectilePainter(
  source: Record<string, unknown>,
  register: (lane: 'actor' | 'transient') => NativeWorldManagerRegistration,
  migrate: boolean,
): Record<string, unknown> {
  const lane = source.kind === 'arrow' || source.kind === 'firebolt' ? 'transient' : 'actor'
  const lit = source.kind === 'firebolt' || source.kind === 'guided-missile'
    || source.kind === 'demon-bomb' || (source.kind === 'arrow' && source.payload === 'fire')
  let painter = source.painterRegistration
  if (migrate) {
    painter = isManagerRegistration(source.lightRegistration, lane) ? source.lightRegistration
      : isManagerRegistration(painter, lane) ? painter : register(lane)
    return { ...source, painterRegistration: painter, lightRegistration: lit ? painter : null }
  }
  if (!isManagerRegistration(painter, lane)) throw new Error('saved projectile painter registration is invalid')
  const light = source.lightRegistration
  if (lit ? !isManagerRegistration(light, lane) || light.registrationOrdinal !== painter.registrationOrdinal : light !== null) {
    throw new Error('saved projectile light registration is invalid')
  }
  return source
}

function normalizeDeathEffectOwnership(
  source: Record<string, unknown>,
  register: (lane: 'actor' | 'transient') => Readonly<{
    managerLane: 'actor' | 'transient'
    registrationOrdinal: number
  }>,
  migrateMissing: boolean,
  field: string,
  migrateManager = false,
): Record<string, unknown> {
  const expectedOwner = nativeDeathEffectPresentationOwner(source)
  const presentationOwner = source.presentationOwner === undefined && migrateMissing
    ? expectedOwner
    : source.presentationOwner
  // These Faculty particles choose either owner when they are constructed.
  const mixedSmokeOwner = source.kind === 'move-fade'
    && ['dampen-caster-smoke', 'tragic-circle-smoke', 'skull-trail', 'dark-trail', 'skull-impact', 'dark-impact', 'dark-ring-impact',
      'faculty-living-smoke', 'faculty-start-smoke', 'faculty-dying-smoke', 'faculty-terminal-smoke'].includes(String(source.role))
    && presentationOwner === 'pre-world-queue'
  if (presentationOwner !== expectedOwner && !mixedSmokeOwner) {
    throw new Error(`${field} presentation owner is invalid`)
  }
  if (presentationOwner === 'world-sorted') {
    const painterRegistration = source.painterRegistration
    if (isManagerRegistration(painterRegistration, 'transient')) {
      return { ...source, presentationOwner }
    }
    if (!migrateMissing && !migrateManager) throw new Error(`${field} painter registration is invalid`)
    return {
      ...source,
      painterRegistration: register('transient'),
      presentationOwner,
    }
  }
  if (source.painterRegistration !== null && !migrateMissing) {
    throw new Error(`${field} direct presentation must not retain a painter registration`)
  }
  return { ...source, painterRegistration: null, presentationOwner }
}

function nativeDeathEffectPresentationOwner(
  source: Record<string, unknown>,
): 'direct-post-world' | 'pre-world-queue' | 'world-sorted' | 'late-world-overlay' | 'background' {
  const kind = String(source.kind)
  const role = String(source.role)
  if (kind === 'unbind' || ['dampen-caster-flash', 'mouth-beam-wall-contact',
    'discorporeal-eyes-warmup', 'discorporeal-mouth-warmup'].includes(role)) return 'late-world-overlay'
  if (role === 'ultra-banish-bone' || kind === 'fade-perspective-clipped') return 'background'
  if (role === 'eye-impact-flash' || role.startsWith('demon-death-fire-burst-')) {
    return 'direct-post-world'
  }
  if (kind === 'fire-array' || kind === 'late-splat' || kind === 'sprite-array'
    || kind === 'move-fade-perspective' || kind === 'fade-scale-perspective'
    || (kind === 'move-fade-sin' && role === 'zombie-rotten-particle')
    || (kind === 'fade-additive' && role === 'wraith-soul-wisp')
    || ['blightning-source-smoke', 'blightning-path-smoke', 'discorporeal-death-branch'].includes(role)) {
    return 'pre-world-queue'
  }
  return 'world-sorted'
}

function legacyPrimaryPainterContract(
  source: Record<string, unknown>,
): Readonly<{ count: number; managerLane: 'actor' | 'transient' }> {
  switch (source.kind) {
    case 'weld-flame-lash-fade': return {
      count: 1,
      managerLane: source.flameVisual && typeof source.flameVisual === 'object'
        && !Array.isArray(source.flameVisual)
        && (source.flameVisual as Record<string, unknown>).kind === 'native-birth-v1'
        ? 'transient' : 'actor',
    }
    case 'air': return { count: 3, managerLane: 'actor' }
    case 'earth-impact': return {
      count: earthImpactFragmentCount(finiteNumber(source.charge, 'legacy Earth impact charge')),
      managerLane: 'actor',
    }
    case 'ether-blast': return {
      count: NATIVE_ETHER_BLAST_PARTICLE_COUNT,
      managerLane: 'transient',
    }
    case 'ether-impact':
    case 'ether-pierce-streak':
    case 'fire-explosion':
    case 'fire-impact':
    case 'water':
      return { count: 1, managerLane: 'transient' }
    case 'player-staff-contact':
    case 'player-staff-contact-knockback':
    case 'player-staff-knockback':
    case 'player-staff-melee':
    case 'player-staff-spin':
      return { count: 0, managerLane: 'actor' }
    default:
      return { count: 1, managerLane: 'actor' }
  }
}

function migrateLegacyHubPainterState(
  source: Record<string, unknown>,
  register: (lane: 'actor' | 'transient') => Readonly<{
    managerLane: 'actor' | 'transient'
    registrationOrdinal: number
  }>,
): Record<string, unknown> {
  const studentPopulation = record(
    source.studentPopulation,
    'legacy Hub student population',
  )
  const students = array(studentPopulation.students, 'legacy Hub Students').map(
    (value) => {
      const student = record(value, 'legacy Hub Student')
      return student.painterRegistration === undefined
        ? { ...student, painterRegistration: register('actor') }
        : student
    },
  )
  return {
    ...source,
    studentPopulation: { ...studentPopulation, students },
  }
}

function migrateLegacyBoneyardPainterState(
  source: Record<string, unknown>,
  loadedBoneyardValue: unknown,
  register: (lane: 'actor' | 'transient') => Readonly<{
    managerLane: 'actor' | 'transient'
    registrationOrdinal: number
  }>,
): Record<string, unknown> {
  const enemies = record(source.enemies, 'legacy Boneyard enemies')
  const projectiles = array(enemies.projectiles, 'legacy enemy projectiles').map(
    (value) => {
      const projectile = record(value, 'legacy enemy projectile')
      return projectile.painterRegistration === undefined
        ? { ...projectile, painterRegistration: register('actor') }
        : projectile
    },
  )
  const projectileEffects = array(
    enemies.projectileEffects,
    'legacy enemy projectile effects',
  ).map((value) => {
    const effect = record(value, 'legacy enemy projectile effect')
    if (effect.painterRegistration !== undefined) return effect
    const kind = String(effect.kind)
    return {
      ...effect,
      painterRegistration: register(kind.startsWith('fire-burst-')
        ? 'transient'
        : 'actor'),
    }
  })
  const deathEffects = array(enemies.deathEffects, 'legacy enemy death effects').map(
    (value) => {
      const effect = record(value, 'legacy enemy death effect')
      if (effect.painterRegistration !== undefined) return effect
      return {
        ...effect,
        painterRegistration: String(effect.role).startsWith('demon-death-fire-burst-')
          ? null
          : register('actor'),
      }
    },
  )
  const mageLightningPulses = array(
    enemies.mageLightningPulses,
    'legacy Mage lightning pulses',
  ).map((value) => {
    const pulse = record(value, 'legacy Mage lightning pulse')
    if (pulse.painterRegistrations !== undefined) return pulse
    const contact = record(pulse.contact, 'legacy Mage lightning contact')
    return {
      ...pulse,
      painterRegistrations: Array.from(
        { length: contact.kind === 'world' ? 3 : 2 },
        () => register('actor'),
      ),
    }
  })
  const loot = record(source.loot, 'legacy Boneyard loot')
  const lootActors = array(loot.actors, 'legacy loot actors').map((value) => {
    const actor = record(value, 'legacy loot actor')
    return actor.painterRegistration === undefined
      ? { ...actor, painterRegistration: register('actor') }
      : actor
  })
  const lootEffects = array(loot.effects, 'legacy loot effects').map((value) => {
    const effect = record(value, 'legacy loot effect')
    return effect.painterRegistration === undefined
      ? { ...effect, painterRegistration: register('actor') }
      : effect
  })
  const loaded = parseLoadedBoneyard(loadedBoneyardValue)
  const sceneryOrder = new Map(loaded.scene.objects.map((object, index) => [
    object.eid,
    index,
  ]))
  const goodies = array(loot.goodies, 'legacy Goodies').map((value) => {
    const goodie = record(value, 'legacy Goodie')
    if (goodie.sceneryRegistrationOrdinal !== undefined) return goodie
    const sceneryRegistrationOrdinal = sceneryOrder.get(String(goodie.eid))
    if (sceneryRegistrationOrdinal === undefined) {
      throw new Error(`legacy Goodie ${String(goodie.eid)} is absent from its Boneyard scene`)
    }
    return { ...goodie, sceneryRegistrationOrdinal }
  })
  return {
    ...source,
    enemies: {
      ...enemies,
      deathEffects,
      mageLightningPulses,
      projectileEffects,
      projectiles,
    },
    loot: {
      ...loot,
      actors: lootActors,
      effects: lootEffects,
      goodies,
    },
    solomonPainterRegistration: source.encounter === null ? null : register('actor'),
  }
}

function shiftNativeActorRegistrations(value: unknown, offset: number): unknown {
  if (offset === 0) return value
  if (Array.isArray(value)) {
    return value.map((entry) => shiftNativeActorRegistrations(entry, offset))
  }
  if (value === null || typeof value !== 'object') return value
  const source = value as Record<string, unknown>
  if (
    source.managerLane === 'actor'
    && Number.isSafeInteger(source.registrationOrdinal)
  ) {
    return {
      ...source,
      registrationOrdinal: Number(source.registrationOrdinal) + offset,
    }
  }
  return Object.fromEntries(Object.entries(source).map(([key, entry]) => [
    key,
    shiftNativeActorRegistrations(entry, offset),
  ]))
}

function remapNativeActorRegistrations(
  value: unknown,
  ordinals: ReadonlyMap<number, number>,
): unknown {
  if (ordinals.size === 0) return value
  if (Array.isArray(value)) {
    return value.map(entry => remapNativeActorRegistrations(entry, ordinals))
  }
  if (value === null || typeof value !== 'object') return value
  const source = value as Record<string, unknown>
  if (
    source.managerLane === 'actor'
    && Number.isSafeInteger(source.registrationOrdinal)
  ) {
    const registrationOrdinal = Number(source.registrationOrdinal)
    return {
      ...source,
      registrationOrdinal: ordinals.get(registrationOrdinal) ?? registrationOrdinal,
    }
  }
  return Object.fromEntries(Object.entries(source).map(([key, entry]) => [
    key,
    remapNativeActorRegistrations(entry, ordinals),
  ]))
}

function isManagerRegistration(
  value: unknown,
  managerLane: 'actor' | 'transient',
): value is NativeWorldManagerRegistration {
  if (value === null || typeof value !== 'object') return false
  const source = value as Record<string, unknown>
  return source.managerLane === managerLane
    && Number.isSafeInteger(source.registrationOrdinal)
    && Number(source.registrationOrdinal) >= 0
}

function normalizePlayerStore(
  value: unknown,
  sourceSchemaVersion: number,
  savedTick: number,
): GameSimulationState['playerEntities'] {
  const source = record(value, 'game save players')
  rejectUnexpectedKeys(
    source,
    'game save players',
    sourceSchemaVersion >= 18 ? PLAYER_STORE_KEYS : LEGACY_PLAYER_STORE_KEYS,
  )
  if (
    !Array.isArray(source.configs)
    || !Array.isArray(source.economies)
    || !Array.isArray(source.primaryCasts)
    || !Array.isArray(source.skillBooks)
    || !Array.isArray(source.statBooks)
    || (sourceSchemaVersion >= 18 && !Array.isArray(source.belts))
  ) throw new Error('game save player components are invalid')
  const count = source.configs.length
  if (
    source.economies.length !== count
    || source.primaryCasts.length !== count
    || source.skillBooks.length !== count
    || source.statBooks.length !== count
    || (sourceSchemaVersion >= 18 && (source.belts as unknown[]).length !== count)
  ) throw new Error('game save player component cardinality drifted')

  const removedHagathaSelectors: number[][] = []
  const economies = source.economies.map((value, index) => normalizeEconomy(
    value,
    sourceSchemaVersion,
    (removed) => { removedHagathaSelectors[index] = removed },
  ))
  const primaryCasts: PlayerPrimaryCastState[] = []
  const belts: PlayerBeltComponent[] = []
  const skillBooks: PlayerSkillBookComponent[] = []
  const skillRuntimes: PlayerSkillRuntimeComponent[] = []
  const statBooks = source.statBooks as PlayerStatBookComponent[]
  const persistedRuntimes = Array.isArray(source.skillRuntimes) ? source.skillRuntimes : null
  if (persistedRuntimes && persistedRuntimes.length !== count) {
    throw new Error('game save skill runtime cardinality drifted')
  }
  for (let index = 0; index < count; index += 1) {
    const legacyBook = record(source.skillBooks[index], `game save skill book ${index}`)
    const legacyQuickbar = sourceSchemaVersion >= 18
      ? null
      : Array.isArray(legacyBook.skillQuickbar)
        ? legacyBook.skillQuickbar
        : array(legacyBook.secondaryBelt, 'game save secondary belt')
    let skillBook = normalizeSkillBook(legacyBook, index)
    const savedSkillBook = skillBook
    const statBook = statBooks[index]!
    const economy = economies[index]!
    const created = createPlayerSkillRuntime(skillBook, statBook, economy)
    skillBook = created.skillBook
    let runtime: PlayerSkillRuntimeComponent
    if (persistedRuntimes) {
      const persisted = record(persistedRuntimes[index], `game save skill runtime ${index}`)
      const harden = sourceSchemaVersion < 30
        ? { armor: 0, coating: 0 }
        : record(persisted.harden, 'game save Harden state')
      const armor = finiteNumber(harden.armor, 'game save Harden armor')
      const coating = finiteNumber(harden.coating, 'game save Harden coating')
      if (armor < 0 || coating < 0 || coating > 1 || (coating === 0 && armor !== 0)) {
        throw new Error('game save Harden state is out of range')
      }
      const replacementSlot = persisted.nextConcentrationReplacementSlot
      if (replacementSlot !== 'a' && replacementSlot !== 'b') {
        throw new Error('game save concentration replacement slot is invalid')
      }
      runtime = {
        ...created.runtime,
        concentrationSkillIdA: numericOrNull(persisted.concentrationSkillIdA),
        concentrationSkillIdB: numericOrNull(persisted.concentrationSkillIdB),
        harden: { armor, coating },
        hurricaneCharge: finiteNumber(persisted.hurricaneCharge, 'game save Hurricane charge'),
        hurricaneRefreshed: persisted.hurricaneRefreshed === true,
        nextConcentrationReplacementSlot: replacementSlot,
        staffMeleeAlternate: persisted.staffMeleeAlternate === true,
      }
    } else {
      const concentrations = Array.isArray(legacyBook.concentrationSkillIds)
        ? legacyBook.concentrationSkillIds
        : []
      runtime = {
        ...created.runtime,
        concentrationSkillIdA: numericOrNull(concentrations[0]),
        concentrationSkillIdB: numericOrNull(concentrations[1]),
        nextConcentrationReplacementSlot: legacyBook.nextConcentrationSlot === 1 ? 'b' : 'a',
      }
    }
    const refreshed = refreshPlayerSkillRuntime(runtime, skillBook, statBook, economy)
    const restoredBelt = sourceSchemaVersion >= 18
      ? normalizeSavedBelt(
          (source.belts as unknown[])[index],
          index,
          refreshed.skillBook,
          economy,
          sourceSchemaVersion,
        )
      : migrateSkillQuickbarToNativeBelt(legacyQuickbar!.map((entry) => (
          entry === null ? null : finiteNumber(entry, 'game save skill quickbar entry')
        )))
    belts.push(autofillNewlyLearnedNativeBeltSkills(
      restoredBelt, savedSkillBook, refreshed.skillBook,
    ))
    primaryCasts.push(normalizePrimaryCast(source.primaryCasts[index], refreshed.skillBook))
    skillBooks.push(refreshed.skillBook)
    skillRuntimes.push(refreshed.runtime)
  }

  const progressions = array(source.progressions, 'game save player progressions').map(
    (value, index) => {
      const progression = record(value, `game save player progression ${index}`)
      if (sourceSchemaVersion >= 48 && (typeof progression.corpseConsumed !== 'boolean'
        || progression.corpseConsumed && progression.lifeState !== 'dying' && progression.lifeState !== 'spectating')) {
        throw new Error(`game save player progression ${index} corpseConsumed requires a dead player and a boolean`)
      }
      if (sourceSchemaVersion >= 31 && typeof progression.poisonBeforeCold !== 'boolean') {
        throw new Error(`game save player progression ${index} poison/cold order is invalid`)
      }
      const economy = economies[index]!
      const parsedRuntime = progression.hagathaRuntime === undefined
        ? applyNativeHagathaPurchaseRuntime(
            createNativeHagathaRuntimeState(),
            economy.ownedPerkSelectors,
          )
        : parseHagathaRuntime(progression.hagathaRuntime, index)
      const hagathaRuntime = normalizeHagathaRuntimeForOwnership(
        parsedRuntime,
        economy.ownedPerkSelectors,
        sourceSchemaVersion,
        index,
      )
      const normalized = {
        ...progression,
        corpseConsumed: sourceSchemaVersion < 48 ? false : progression.corpseConsumed,
        hitFeedback: normalizeSavedPuppetHit(progression.hitFeedback, progression.lastDamageTick,
          savedTick, sourceSchemaVersion, `game save player ${index} hit feedback`),
        circleSlowTicksRemaining: sourceSchemaVersion < 34 ? 0 : progression.circleSlowTicksRemaining,
        respawnShieldTicksRemaining: progression.respawnShieldTicksRemaining === undefined ? 0
          : integerWithin(progression.respawnShieldTicksRemaining, `game save player ${index} respawn shield ticks`,
              0, RESPAWN_SHIELD_TICKS),
        poisonBeforeCold: sourceSchemaVersion < 31 ? false : progression.poisonBeforeCold,
        disciplineOfferBias: economy.ownedPerkSelectors.includes(14),
        hagathaRuntime,
        rescueProtection: progression.rescueProtection === undefined ? createNativePlayerRescueProtection()
          : nativePlayerRescueProtection(progression.rescueProtection, `game save player ${index} rescue protection`),
      } as unknown as GameSimulationState['playerEntities']['progressions'][number]
      if ((removedHagathaSelectors[index]?.length ?? 0) === 0) return normalized
      const derived = playerSkillDerivedStats(
        skillRuntimes[index]!,
        skillBooks[index]!,
        statBooks[index]!,
        normalized,
        economy,
      )
      return refreshPlayerCombatFromSkillStats(normalized, derived)
    },
  )

  const locomotions = array(source.locomotions, 'game save player locomotions').map((value, index) => {
    const locomotion = record(value, `game save player locomotion ${index}`)
    const headingIndex = integerWithin(locomotion.headingIndex, `game save player locomotion ${index} headingIndex`, 0, 23)
    const headingDegrees = sourceSchemaVersion < 49
      ? headingIndex * 15
      : finiteNumber(locomotion.headingDegrees, `game save player locomotion ${index} headingDegrees`)
    const facing = playerCharacterFacing(headingDegrees)
    if (facing.headingIndex !== headingIndex) throw new Error(`game save player locomotion ${index} heading invariant is invalid`)
    return { ...locomotion, ...facing }
  })
  return {
    ...source,
    locomotions,
    belts,
    economies,
    lightings: sourceSchemaVersion < 34 ? array(source.lightings, 'game save player lightings').map((value, index) => ({
      ...record(value, `game save player lighting ${index}`), blindnessTicksRemaining: 0,
    })) : source.lightings,
    primaryCasts,
    progressions,
    skillBooks,
    skillRuntimes,
  } as unknown as GameSimulationState['playerEntities']
}

function normalizePrimarySpells(value: unknown, sourceSchemaVersion: number): unknown {
  const source = record(value, 'game save primary spells')
  const transients = array(source.transients, 'game save primary spell transients').map(
    (value, index) => {
      const saved = record(value, `game save primary spell transient ${index}`)
      if (sourceSchemaVersion < 52 && saved.kind === 'weld-persistent' && saved.buildId === 1006) {
        if (['flightSpeed', 'headingDegrees', 'reacquiresTarget', 'targetId',
          'trackingTicksRemaining', 'turnAccumulator', 'turnInput'].some(field => Object.hasOwn(saved, field))) {
          throw new Error('saved Boulder mixes legacy and guidance fields')
        }
        const { lifetimeTicksRemaining, speedFactor, ...rest } = saved
        const direction = record(saved.direction, 'saved Boulder direction')
        const velocity = record(saved.velocity, 'saved Boulder velocity')
        const turnInput = finiteNumber(speedFactor, 'saved Boulder turn input')
        const oldClock = integerWithin(lifetimeTicksRemaining, 'saved Boulder guidance clock', 0, Number.MAX_SAFE_INTEGER)
        return { ...rest,
          flightSpeed: saved.phase === 'held' ? 2.25 : Math.hypot(
            finiteNumber(velocity.x, 'saved Boulder velocity X'), finiteNumber(velocity.y, 'saved Boulder velocity Y')),
          headingDegrees: Math.fround(actorHeadingFromVector(
            finiteNumber(direction.x, 'saved Boulder direction X'), finiteNumber(direction.y, 'saved Boulder direction Y'))),
          targetId: null, reacquiresTarget: saved.phase === 'held' && turnInput > 1,
          trackingTicksRemaining: saved.phase === 'held'
            ? turnInput > 1 ? Math.trunc(turnInput * 1000 + 250) : 250 : oldClock,
          turnAccumulator: Math.fround(.01), turnInput,
        }
      }
      // Old Flame actors keep their IDs, registration, clocks, geometry and ML row.
      // Missing birth samples cannot be recovered from the saved gameplay RNG.
      const transient = sourceSchemaVersion <= 50 && saved.buildId === 1003
        && (saved.kind === 'weld-channel' || saved.kind === 'weld-flame-lash-fade')
        && saved.flameVisual === undefined
        ? { ...saved, flameVisual: { kind: 'legacy-suppressed' } } : saved
      if (sourceSchemaVersion < 46 && (transient.kind === 'harden-shard' || transient.kind === 'player-staff-pike-break')) {
        return { ...transient, enhancedShadow: true }
      }
      if (sourceSchemaVersion < 46 && transient.kind === 'air') {
        return { ...transient, enhancedEffects: true, chained: false }
      }
      if (sourceSchemaVersion < 46 && transient.kind === 'weld-channel') {
        return { ...transient, enhancedEffects: true }
      }
      if (sourceSchemaVersion < 46 && (transient.kind === 'fire' || transient.kind === 'earth-impact')) {
        return { ...transient, enhancedEffects: true }
      }
      if (sourceSchemaVersion < 32 && transient.kind === 'fire-patch') {
        const fire = { ...transient }
        fire.horizontalSign = 1
        delete fire.shapeSample
        return fire
      }
      if (sourceSchemaVersion < 34 && transient.kind === 'weld-meteor') {
        const point = record(transient.position, 'saved Meteor landing position')
        const landingPosition = { x: finiteNumber(point.x, 'saved Meteor landing X'), y: finiteNumber(point.y, 'saved Meteor landing Y') }
        const height = Math.fround(finiteNumber(transient.fallHeight, 'saved Meteor height')
          + finiteNumber(transient.fallStep, 'saved Meteor fall step'))
        return { ...transient, landingPosition, position: transient.ageTicks === 0 ? { x: 0, y: 0 }
          : nativeWeldMeteorRootPosition(landingPosition, finiteNumber(transient.fallHeadingDegrees, 'saved Meteor heading'), height) }
      }
      if (transient.kind !== 'water') return transient
      const speed = sourceSchemaVersion < 19 && transient.speed === undefined
        ? 4
        : finiteNumber(transient.speed, `game save Water transient ${index} speed`)
      if (speed < 4 || speed > 10) {
        throw new Error(`game save Water transient ${index} speed is invalid`)
      }
      return { ...transient, speed }
    },
  )
  return {
    ...source,
    // Obsolete cosmetic actors lack native constructor/RNG state. Do not
    // redraw them or alter the saved gameplay RNG/progression during recovery.
    transients: transients.filter(transient => (
      (sourceSchemaVersion >= 29 || transient.kind !== 'water-hail')
      && (sourceSchemaVersion >= 40 || transient.kind !== 'water-aura')
    )),
  }
}

function normalizeDemonSkullEncounter(value: unknown) {
  const source = record(value, 'saved DemonSkull encounter')
  if (typeof source.healthTriggersEnabled !== 'boolean') throw new Error('saved DemonSkull health trigger activation must be boolean')
  return {
    deathStreamTicksRemaining: integerWithin(source.deathStreamTicksRemaining, 'saved DemonSkull death stream', 0, 600),
    screamStreamTicksRemaining: integerWithin(source.screamStreamTicksRemaining, 'saved DemonSkull scream stream', 0, 275),
    healthTriggersEnabled: source.healthTriggersEnabled,
    healthTriggersFiredMask: integerWithin(source.healthTriggersFiredMask, 'saved DemonSkull fired health triggers', 0, 15),
    pendingCapabilities: integerWithin(source.pendingCapabilities, 'saved DemonSkull pending health triggers', 0, 15),
  }
}

function normalizeDiskSecondary(value: unknown, sourceSchemaVersion: number, savedTick: number): GameSimulationState['secondaryAbilities'] {
  const source = record(value, 'game save secondary abilities')
  const cameraDisplacements = source.cameraDisplacements === undefined ? []
    : nativeSecondaryCameraDisplacements(source.cameraDisplacements, 'game save secondary camera displacements')
  const players = record(source.players, 'game save secondary players')
  let rng = parseNativeRng(source.rng, 'game save secondary RNG')
  const savedActors = array(source.actors, 'game save secondary actors')
  const legacyDebris = sourceSchemaVersion < 48 ? savedActors.map((value, index) => record(value, `game save secondary actor ${index}`))
    .filter(actor => actor.kind === 'ether-drain-debris') : []
  const actors = savedActors.filter(value => {
    const kind = record(value, 'saved secondary actor').kind
    return (sourceSchemaVersion >= 48 || kind !== 'ether-drain-debris')
      && (sourceSchemaVersion >= 53 || kind !== 'storm-strike')
  }).map((value, index) => {
    const actor = record(value, `game save secondary actor ${index}`)
    if (actor.stormBurst !== undefined) {
      if (actor.kind !== 'storm-cloud') throw new Error('only a Storm cloud owns pending births')
      return { ...actor, stormBurst: nativeStormBurst(actor.stormBurst, `game save secondary actor ${index}.stormBurst`) }
    }
    if (sourceSchemaVersion < 48 && actor.kind === 'ether-drain') {
      const animations = legacyDebris.filter(child => child.worldKey === actor.worldKey
        && array(child.hitTargetIds, 'legacy field parent')[0] === actor.id).map(child => ({
          kind: 'debris', position: child.position, direction: child.velocity, remainingDistance: child.quantity,
          speed: child.slowFactor, oscillationDegrees: child.phase, rotationDegrees: finiteNumber(child.rotationRadians, 'legacy debris rotation') * 180 / Math.PI, variant: child.variant,
        }))
      return { ...actor, etherDrain: nativeEtherDrainState({ ...createNativeEtherDrainState(), animations }, `game save secondary actor ${index}.etherDrain`), hitTargetIds: [], quantity: 0 }
    }
    if (actor.kind === 'ether-drain') return { ...actor, etherDrain: actor.etherDrain === null ? null
      : nativeEtherDrainState(actor.etherDrain, `game save secondary actor ${index}.etherDrain`) }
    if (actor.kind === 'golem-death') {
      const enhanced = sourceSchemaVersion < 46 ? true : actor.enhanced
      if (typeof enhanced !== 'boolean') throw new Error('saved Golem death quality is invalid')
      const lifetimeTicks = enhanced ? NATIVE_GOLEM_DEATH_MAX_AGE.on : NATIVE_GOLEM_DEATH_MAX_AGE.off
      if (sourceSchemaVersion >= 48 && (actor.presentationRng !== null || actor.lifetimeTicks !== lifetimeTicks)) {
        throw new Error('saved Golem death must retain its mutable owner and native lifetime envelope')
      }
      const golemDeath = sourceSchemaVersion < 48
        ? legacyGolemDeathAnimation(parseNativeRng(actor.presentationRng, 'saved Golem death constructor RNG'), enhanced,
          integerWithin(actor.ageTicks, 'saved Golem death age', 0, 133),
          vector(actor.position, 'saved Golem death position'), savedTick)
        : nativeGolemDeathAnimation(actor.golemDeath, `game save secondary actor ${index}.golemDeath`, enhanced)
      const painterRegistrations = sourceSchemaVersion < 48 ? actor.painterRegistrations
        : nativeWorldPainterRegistrations(actor.painterRegistrations, `game save secondary actor ${index}.painterRegistrations`,
          'actor', NATIVE_GOLEM_DEATH_PAINTER_COUNT)
      return { ...actor, enhanced, golemDeath, painterRegistrations, presentationRng: null,
        lifetimeTicks }
    }
    if (actor.kind === 'leviathan' || actor.kind === 'leviathan-appendage') {
      // Older saves stored equipment-resolved damage; bolts now resolve the live caster once.
      const rank = finiteNumber(actor.rank, 'saved Leviathan rank')
      return { ...actor, damage: nativeSecondaryAbilityRankStats(11, rank).values.mDamage }
    }
    if (actor.kind === 'golem') {
      const golem = record(actor.golem, 'saved Golem')
      const circleSlowTicks = sourceSchemaVersion < 34 ? 0
        : finiteNumber(golem.circleSlowTicks, 'saved Golem CircleSlow timer')
      if (!Number.isInteger(circleSlowTicks) || circleSlowTicks < 0 || circleSlowTicks > 20) {
        throw new Error('saved Golem CircleSlow timer is invalid')
      }
      return { ...actor, golem: { ...golem, circleSlowTicks } }
    }
    if (sourceSchemaVersion >= 33 || actor.kind !== 'dampened-projectile') return actor
    const savedPosition = record(actor.position, 'saved Dampen position')
    const savedVelocity = record(actor.velocity, 'saved Dampen velocity')
    const position = { x: finiteNumber(savedPosition.x, 'saved Dampen X'), y: finiteNumber(savedPosition.y, 'saved Dampen Y') }
    const origin = { x: position.x - finiteNumber(savedVelocity.x, 'saved Dampen velocity X'),
      y: position.y - finiteNumber(savedVelocity.y, 'saved Dampen velocity Y') }
    const flyout = createNativeDampenedSpell(origin, position, rng)
    rng = flyout.rng
    return { ...actor, ageTicks: 0, frame: 0, lifetimeTicks: Number.MAX_SAFE_INTEGER,
      phase: flyout.state.phaseDeg, rotationRadians: -Math.PI / 180, scale: 1, velocity: flyout.state.velocity }
  })
  return {
    ...source, actors, rng, cameraDisplacements,
    stoneskinWarp: sourceSchemaVersion < 46
      ? Object.values(players).some(value => Number(record(value, 'saved secondary player').stoneskinTicksRemaining) > 0)
        ? createNativeStoneskinWarp(rng).positions : null
      : source.stoneskinWarp,
    events: sourceSchemaVersion < 30
      ? array(source.events, 'game save secondary events').map(event => ({
          ...record(event, 'game save secondary event'), gain: 1,
        }))
      : source.events,
    players: Object.fromEntries(Object.entries(players).map(([playerId, value]) => {
      const player = { ...record(value, `game save secondary player ${playerId}`) }
      // Saved action clocks are transient, including the former Staff countdown.
      delete player.staffCastTicksRemaining
      return [playerId, {
        ...player,
        castSpinTicksRemaining: 0,
        heldSlot: null,
        lastSkillId: null,
        mindstar: false,
        planeOrbHeld: false,
        regenerate: false,
        reservedMana: player.firewalker === true ? 50 : 0,
        castAction: null,
      }]
    })),
  } as unknown as GameSimulationState['secondaryAbilities']
}

function repairLegacyHagathaOutcomes(
  outcomes: readonly unknown[],
  tonicPurchases: number,
  charmCapacity: number,
): Readonly<{ outcomes: readonly unknown[]; removed: readonly number[] }> {
  if (
    outcomes.length <= charmCapacity
    || !Number.isSafeInteger(tonicPurchases)
    || !Number.isSafeInteger(charmCapacity)
    || charmCapacity !== 3 + tonicPurchases * 3
    || !outcomes.every(selector => Number.isSafeInteger(selector))
    || outcomes.filter(selector => selector === 27).length !== tonicPurchases
  ) return { outcomes, removed: [] }

  const retained: number[] = []
  const removed: number[] = []
  let remainingTonics = tonicPurchases
  for (const selector of outcomes as readonly number[]) {
    if (selector === 27) {
      remainingTonics -= 1
      retained.push(selector)
    } else if (retained.length < charmCapacity - remainingTonics) {
      retained.push(selector)
    } else {
      removed.push(selector)
    }
  }
  return { outcomes: retained, removed }
}

function normalizeSavedItemRarity(value: unknown): unknown {
  if (value === null) return null
  const item = record(value, 'game save inventory item')
  // Earlier Rust schema-51 exports used lowercase enum names. Keep the wire
  // contract canonical without changing item identity or discarding old saves.
  return {
    ...item,
    rarity: item.rarity === 'rare' ? 'Rare' : item.rarity === 'epic' ? 'Epic' : item.rarity,
    ...(item.contents === undefined ? {} : {
      contents: array(item.contents, 'game save Sack contents').map(normalizeSavedItemRarity),
    }),
  }
}

function normalizeEconomy(
  value: unknown,
  sourceSchemaVersion: number,
  onHagathaRepair: (removed: number[]) => void = () => undefined,
): HubEconomyState {
  const source = record(value, 'game save player economy')
  rejectUnexpectedKeys(source, 'game save player economy', ECONOMY_KEYS)
  const dowsingRolled = sourceSchemaVersion < 43
    ? Array.isArray(source.dowsingOffers) && source.dowsingOffers.length > 0
    : source.dowsingRolled
  if (typeof dowsingRolled !== 'boolean'
    || (!dowsingRolled && Array.isArray(source.dowsingOffers) && source.dowsingOffers.length > 0)) {
    throw new Error('game save player economy Dowsing phase is invalid')
  }
  if (sourceSchemaVersion >= 13 && typeof source.collegeIntroPending !== 'boolean') {
    throw new Error('game save player economy College intro state is invalid')
  }
  const priorFeedback = source.actionFeedback && typeof source.actionFeedback === 'object'
    && !('unforgeOutcome' in source.actionFeedback)
    ? { ...source.actionFeedback, unforgeOutcome: null }
    : source.actionFeedback
  // Pre-session saves recorded one-shot dye results without a correlation ID.
  // Validate those historical fields, then retire presentation rather than a grant.
  const feedbackSource = priorFeedback && typeof priorFeedback === 'object'
    && 'action' in priorFeedback && priorFeedback.action === 'dye'
    && !('dyeSessionId' in priorFeedback)
    ? { ...priorFeedback, dyeSessionId: 'historical-dye-result' }
    : priorFeedback
  // Old book receipts cannot reconstruct a historical random result. Retire
  // their presentation only; do not alter ranks, inventory or gameplay RNG.
  const feedback = sourceSchemaVersion < 42 && feedbackSource && typeof feedbackSource === 'object'
    ? ('action' in feedbackSource && feedbackSource.action === 'read-skill-book'
        ? null
        : { ...feedbackSource, skillBookOutcome: null })
    : sourceSchemaVersion >= 42 && feedbackSource !== null
      ? hubActionFeedback(feedbackSource, 'game save player economy.actionFeedback')
      : feedbackSource
  const paintingFeedback = feedback && typeof feedback === 'object'
    && 'action' in feedback
    && (feedback.action === 'dye' || feedback.action === 'open-dye' || feedback.action === 'close-dye')
  if (paintingFeedback) hubActionFeedback(feedback, 'game save player economy.actionFeedback')
  const tonicPurchases = Number(source.tonicPurchases)
  const sourceOutcomes = Array.isArray(source.ownedPerkSelectors)
    ? [...source.ownedPerkSelectors]
    : []
  const tonicEntries = sourceOutcomes.filter(selector => selector === 27).length
  const materializedOutcomes = sourceSchemaVersion < 17
    && Number.isSafeInteger(tonicPurchases)
    && tonicPurchases > tonicEntries
    ? [...sourceOutcomes, ...Array(tonicPurchases - tonicEntries).fill(27)]
    : sourceOutcomes
  const outcomeRepair = sourceSchemaVersion < 24
    ? repairLegacyHagathaOutcomes(
        materializedOutcomes,
        tonicPurchases,
        Number(source.charmCapacity),
      )
    : { outcomes: materializedOutcomes, removed: [] }
  const sourceBundle = Array.isArray(source.hagathaBundleSelectors)
    ? [...source.hagathaBundleSelectors]
    : source.hagathaBundleSelectors
  const bundleTonics = Array.isArray(sourceBundle)
    ? sourceBundle.filter(selector => selector === 27).length
    : 0
  const bundleRepair = sourceSchemaVersion < 24 && Array.isArray(sourceBundle)
    ? repairLegacyHagathaOutcomes(sourceBundle, bundleTonics, 3 + bundleTonics * 3)
    : { outcomes: sourceBundle, removed: [] }
  const equipment = record(source.equipment, 'game save equipment')
  const restored = normalizeHubEconomyInventorySlots({
    ...source,
    backpack: array(source.backpack, 'game save backpack').map(normalizeSavedItemRarity),
    storage: array(source.storage, 'game save storage').map(normalizeSavedItemRarity),
    fomentiusStock: array(source.fomentiusStock, 'game save Fomentius stock').map(normalizeSavedItemRarity),
    equipment: {
      ...equipment,
      amulet: normalizeSavedItemRarity(equipment.amulet),
      hat: normalizeSavedItemRarity(equipment.hat),
      robe: normalizeSavedItemRarity(equipment.robe),
      weapon: normalizeSavedItemRarity(equipment.weapon),
      rings: array(equipment.rings, 'game save rings').map(normalizeSavedItemRarity),
    },
    actionFeedback: paintingFeedback ? null : feedback,
    collegeIntroPending: sourceSchemaVersion >= 13 && source.collegeIntroPending === true,
    dowsingRolled,
    hagathaBundleSelectors: bundleRepair.outcomes,
    npc: normalizeNativeHubNpcState(source.npc, sourceSchemaVersion >= 11),
    ownedPerkSelectors: outcomeRepair.outcomes,
    tutorialPending: source.tutorialPending === true,
    unforgeBonuses: source.unforgeBonuses ?? createNativeUnforgeBonuses(),
  } as unknown as HubEconomyState)
  if (
    !hubEconomyInventoryIsValid(restored)
    || !nativeHagathaBundleStateIsValid(restored.hagathaBundleSelectors)
    || !nativeHagathaOutcomeStateIsValid(
      restored.ownedPerkSelectors,
      restored.tonicPurchases,
      restored.charmCapacity,
    )
  ) {
    throw new Error('game save player economy inventory is invalid or Hagatha state is invalid')
  }
  onHagathaRepair([...outcomeRepair.removed])
  return restored
}

function normalizeSkillBook(
  source: Record<string, unknown>,
  index: number,
): PlayerSkillBookComponent {
  const permanentRanks = array(source.permanentRanks, 'game save permanent skill ranks')
  const effectiveRanks = array(source.effectiveRanks, 'game save effective skill ranks') as number[]
  const learnedSkillOrder = Array.isArray(source.learnedSkillOrder)
    ? source.learnedSkillOrder
    : permanentRanks.flatMap((rank, skillId) => (
        Number(rank) > 0 && skillId >= 8 && skillId <= 79 ? [skillId] : []
      ))
  const weldBuildId = numericOrNull(source.weldBuildId ?? source.activeWeldBuildId)
  const build = weldBuildId === null ? null : nativeWeldBuild(weldBuildId)
  const weldComponentRanks = source.weldComponentRanks === undefined
    ? build === null
      ? null
      : nativeWeldComponentRanksForBuild(effectiveRanks.map(Number), build)
    : source.weldComponentRanks === null
      ? null
      : parseWeldComponentRanks(source.weldComponentRanks, index)
  if ((build === null) !== (weldComponentRanks === null)) {
    throw new Error(`game save player skill book ${index} Weld cache is invalid`)
  }
  const advancedUnlocks = source.advancedUnlocks === undefined
    ? Array.from({ length: 8 }, () => false)
    : array(source.advancedUnlocks, 'game save advanced unlocks')
  if (advancedUnlocks.length !== 8 || advancedUnlocks.some(value => typeof value !== 'boolean')) {
    throw new Error('game save advanced unlocks are invalid')
  }
  return {
    advancedUnlocks: advancedUnlocks as boolean[],
    disciplineRoot: integerWithin(source.disciplineRoot, 'game save discipline root', 0, 7),
    effectiveRanks,
    elementRoot: integerWithin(source.elementRoot, 'game save element root', 0, 4),
    learnedSkillOrder: learnedSkillOrder as number[],
    permanentRanks: permanentRanks as number[],
    primarySkillId: finiteNumber(
      source.primarySkillId,
      'game save primary skill',
    ) as PlayerSkillBookComponent['primarySkillId'],
    weldBuildId,
    weldComponentRanks,
  }
}

function normalizeSavedBelt(
  value: unknown,
  playerIndex: number,
  skillBook: PlayerSkillBookComponent,
  economy: HubEconomyState,
  sourceSchemaVersion: number,
): PlayerBeltComponent {
  const entries = array(value, `game save player belt ${playerIndex}`)
  if (entries.length !== PLAYER_BELT_SLOT_COUNT
    && !(sourceSchemaVersion < 50 && entries.length === NATIVE_BELT_SLOT_COUNT)) {
    throw new Error(`game save player belt ${playerIndex} is invalid`)
  }
  return freezeNativeBelt(entries.map((value, slot): NativeBeltEntry | null => {
    if (value === null) return null
    const field = `game save player belt ${playerIndex} slot ${slot}`
    const source = record(value, field)
    if (source.kind === 'skill') {
      rejectUnexpectedKeys(source, field, ['kind', 'skillId'])
      const skillId = finiteNumber(source.skillId, `${field} skill`)
      if (!isNativeBeltSkill(skillId) || (skillBook.effectiveRanks[skillId] ?? 0) < 1) {
        throw new Error(`${field} skill is invalid`)
      }
      return Object.freeze({ kind: 'skill', skillId })
    }
    if (source.kind === 'health-potion' || source.kind === 'mana-potion') {
      rejectUnexpectedKeys(source, field, ['kind'])
      return Object.freeze({ kind: source.kind })
    }
    if (source.kind === 'item') {
      rejectUnexpectedKeys(source, field, ['itemId', 'kind', 'nativeTypeId'])
      const itemId = finiteNumber(source.itemId, `${field} item id`)
      const nativeTypeId = finiteNumber(
        source.nativeTypeId,
        `${field} item type`,
      ) as NativeBeltItemTypeId
      const item = nativeBeltOwnedItem(economy, itemId)
      if (!item || item.nativeTypeId !== nativeTypeId
        || !nativeInventoryItemCanBindToBelt(item)) {
        throw new Error(`${field} item is invalid`)
      }
      return Object.freeze({ itemId, kind: 'item', nativeTypeId })
    }
    throw new Error(`${field} kind is invalid`)
  }))
}

function normalizePrimaryCast(
  value: unknown,
  skillBook: PlayerSkillBookComponent,
): PlayerPrimaryCastState {
  const source = record(value, 'game save primary cast')
  const state = {
    ...createIdlePlayerPrimaryCast(),
    ...source,
    handCast1: playerHandCast1(source.handCast1 ?? null, 'game save primary handCast1'),
    oneShotAttackPoseHeld: source.oneShotAttackPoseHeld === true,
    selectedPrimaryId: typeof source.selectedPrimaryId === 'number'
      ? source.selectedPrimaryId
      : skillBook.primarySkillId === 52
        ? skillBook.weldBuildId ?? -1
        : skillBook.primarySkillId,
  } as PlayerPrimaryCastState
  validatePlayerHandCast1Owner(state.handCast1, state, 'game save primary handCast1')
  return state
}

function normalizeRun(value: unknown): Record<string, unknown> {
  const source = record(value, 'game save run')
  return {
    ...source,
    gameOverExitKind: source.gameOverExitKind ?? null,
    loadoutReadyPlayerIds: source.loadoutReadyPlayerIds ?? [],
  }
}

function migrateSavedFacultyColor(config: Record<string, unknown>, sourceSha256: string): Record<string, unknown> {
  const family = record(config.family, 'saved Faculty appearance')
  const name = config.recipeName
  const source = NATIVE_SURVIVAL_BOSS_SOURCES.find(row => row.sourceSha256 === sourceSha256)
  if ((name === 'Dire Sirmin' || name === 'Dire Lucritius' || name === 'Dire Aliss')
    && source !== undefined && source.recipeUids[name] === config.recipeUid) {
    const recipe = NATIVE_SURVIVAL_BOSS_RECIPE_SOURCES[name]
    return { ...family,
      bodyColor: savedColorMatches(family.bodyColor, nativeDesaturateColor(recipe.bodyTint, 1 - Math.fround(.7)))
        ? nativeDesaturateColor(recipe.bodyTint, Math.fround(.7)) : family.bodyColor,
      headColor: savedColorMatches(family.headColor, nativeDesaturateColor(recipe.headTint, 1 - Math.fround(.7)))
        ? nativeDesaturateColor(recipe.headTint, Math.fround(.7)) : family.headColor,
    }
  }
  const previousOrange = nativeDesaturateColor([1, .5, 0, 1], 1 - Math.fround(.6))
  if (savedColorMatches(family.bodyColor, previousOrange)) {
    return { ...family, bodyColor: nativeDesaturateColor([1, .5, 0, 1], Math.fround(.6)) }
  }
  return family
}

function savedColorMatches(value: unknown, color: readonly number[]): boolean {
  return Array.isArray(value) && value.length === 4 && value.every((channel, index) => channel === color[index])
}

function normalizeWorld(
  value: unknown,
  loadedBoneyardValue: unknown,
  playerId: string,
  sourceSchemaVersion: number,
  savedTick: number,
): unknown {
  const source = record(value, 'game save world')
  if (source.kind === 'hub') {
    if (sourceSchemaVersion >= 22) return source
    const ambient = record(source.ambient, 'legacy game save Hub ambient state')
    return {
      ...source,
      ambient: {
        ...ambient,
        teacherTick: 0,
        teacherWorldRelease: null,
      },
    }
  }
  if (source.kind !== 'boneyard') return source
  const loadedBoneyard = parseLoadedBoneyard(loadedBoneyardValue)
  const defaults = createBoneyardWorld(loadedBoneyard)
  const deathWeapons = sourceSchemaVersion < 48 ? [] : nativeDeathWeapons(source.deathWeapons, 'game save deathWeapons', savedTick)
  const nextDeathWeaponId = sourceSchemaVersion < 48 ? 1
    : integerWithin(source.nextDeathWeaponId, 'game save nextDeathWeaponId', 1, Number.MAX_SAFE_INTEGER)
  if (deathWeapons.some(actor => actor.id >= nextDeathWeaponId)) throw new Error('game save death weapon allocator is behind its actors')
  const previousSceneryIds = sourceSchemaVersion < 34 ? new Set(array(
    source.primarySceneryTargets ?? defaults.primarySceneryTargets, 'legacy saved scenery targets',
  ).map(value => record(value, 'legacy saved scenery target').id)) : null
  const enemies = record(source.enemies, 'game save Boneyard enemies')
  let enemyRngState = finiteNumber(enemies.rngState, 'game save Boneyard enemy RNG')
  let enemyNativeRng = parseNativeRng(enemies.steeringRngState ?? defaults.enemies.steeringRngState, 'game save enemy native RNG')
  const enemyActors: (Record<string, unknown> & { config: Record<string, unknown> })[] = array(enemies.actors, 'game save Boneyard enemy actors').map(
    (value, index) => {
      const actor = record(value, `game save Boneyard enemy actor ${index}`)
      const lethalMagicDamage = sourceSchemaVersion < 34 ? false : actor.lethalMagicDamage
      if (typeof lethalMagicDamage !== 'boolean') throw new Error('saved enemy lethal magic provenance is invalid')
      const config = record(actor.config, `game save Boneyard enemy config ${index}`)
      if ('etherDrainCaptured' in actor && (actor.etherDrainCaptured !== true || actor.lifeState !== 'dying'
        || !nativeEtherDrainCapturesFamily(String(config.enemyToken)))) {
        throw new Error(`game save Boneyard enemy actor ${index} has an invalid Ether Drain capture`)
      }
      let brain = actor.brain
      if (sourceSchemaVersion < 26 && config.enemyToken === 'WRAITH') {
        const visualPhase = nextBoneyardWaveRandom(enemyRngState)
        const restingSpeed = nextBoneyardWaveRandom(visualPhase.state)
        const flyby = randomBoneyardWaveInteger(restingSpeed.state, 601)
        const initialSpeed = nextBoneyardWaveRandom(flyby.state)
        enemyRngState = initialSpeed.state
        brain = {
          ...createNativeWraithFlightState(
            finiteNumber(config.chaseSpeed, `game save Wraith ${index} chase speed`),
            restingSpeed.value,
            initialSpeed.value,
            flyby.value,
          ),
          family: 'wraith',
          phase: actor.lifeState === 'alive' ? 'flight' : 'death',
        }
      }
      const savedBrain = record(brain, `game save Boneyard enemy brain ${index}`)
      if (savedBrain.family === 'wraith') {
        if (savedBrain.collisionRecipient === undefined) {
          // Legacy saves did not persist +0x36. Preserve a saved birth boundary;
          // an older selectively paused birth cannot recover its missing history.
          const spawnTick = integerWithin(actor.spawnTick, 'saved Wraith spawn tick', 0, Number.MAX_SAFE_INTEGER)
          const lastTick = integerWithin(enemies.lastStepTick, 'saved enemy tick', -1, Number.MAX_SAFE_INTEGER)
          savedBrain.collisionRecipient = spawnTick >= lastTick
        } else if (typeof savedBrain.collisionRecipient !== 'boolean') {
          throw new Error('saved Wraith collision recipient is invalid')
        }
      }
      if (sourceSchemaVersion >= 26 && sourceSchemaVersion < 44 && savedBrain.family === 'wraith') {
        const baseSpeed = finiteNumber(savedBrain.baseFlybySpeed, 'legacy Wraith base speed')
        if (baseSpeed <= 0) throw new Error('legacy Wraith base speed must be positive')
        const oldCruise = finiteNumber(savedBrain.restingSpeed, 'legacy Wraith cruise speed')
        if (oldCruise < 0) throw new Error('legacy Wraith cruise speed must be non-negative')
        const restingSpeed = finiteNumber(Math.fround(baseSpeed * Math.fround(20 + oldCruise / baseSpeed)),
          'repaired Wraith cruise speed')
        savedBrain.restingSpeed = restingSpeed
        savedBrain.currentSpeed = Math.max(restingSpeed,
          finiteNumber(savedBrain.currentSpeed, 'legacy Wraith current speed'))
        // The old +2 recurrence cannot recover the correct past turn history.
        savedBrain.currentTurnGain = 1.5
        savedBrain.targetTurnGain = 3
      }
      let normalizedBrain: Record<string, unknown> = savedBrain.family === 'demon'
        ? {
            ...savedBrain,
            articulation: normalizeSavedDemonArticulation(
              savedBrain.articulation,
              actor,
              config,
              index,
              sourceSchemaVersion,
            ),
          }
        : savedBrain
      if (savedBrain.family === 'portal' || savedBrain.family === 'coffin') {
        const materializing = savedBrain.family === 'portal'
          && finiteNumber(savedBrain.ageTicks, 'saved Portal age') < NATIVE_PORTAL_ACTOR_PROGRAM.materializationTicks
        const savedAnchor = sourceSchemaVersion < 38
          ? materializing ? null : actor.position
          : savedBrain.anchorPosition
        if (materializing) {
          if (savedAnchor !== null) throw new Error('saved Portal anchor must be null before materialization')
          normalizedBrain = { ...normalizedBrain, anchorPosition: null }
        } else {
          const anchor = record(savedAnchor, 'saved stationary enemy anchor')
          normalizedBrain = { ...normalizedBrain, anchorPosition: {
            x: finiteNumber(anchor.x, 'saved stationary enemy anchor X'),
            y: finiteNumber(anchor.y, 'saved stationary enemy anchor Y'),
          } }
        }
      }
      if (savedBrain.family === 'mage') {
        const disabledPrimaryTicks = sourceSchemaVersion < 34 ? 0
          : finiteNumber(savedBrain.disabledPrimaryTicks, `game save Mage ${index} casting delay`)
        if (!Number.isInteger(disabledPrimaryTicks) || disabledPrimaryTicks < 0 || disabledPrimaryTicks > 600) {
          throw new Error(`game save Mage ${index} casting delay is invalid`)
        }
        normalizedBrain = { ...normalizedBrain, disabledPrimaryTicks }
      }
      if (savedBrain.family === 'skeleton' || savedBrain.family === 'archer' || savedBrain.family === 'mage') {
        const verticalOffset = sourceSchemaVersion < 35 ? 0
          : finiteNumber(savedBrain.verticalOffset, 'saved Skeleton recoil offset')
        const verticalVelocity = sourceSchemaVersion < 35 ? 0
          : finiteNumber(savedBrain.verticalVelocity, 'saved Skeleton recoil velocity')
        if (verticalOffset > 0) throw new Error('saved Skeleton recoil offset is invalid')
        normalizedBrain = { ...normalizedBrain, verticalOffset, verticalVelocity }
      }
      if (savedBrain.family === 'skeleton') {
        let pike = null
        if (sourceSchemaVersion >= 35 && savedBrain.pike !== null) {
          const retained = record(savedBrain.pike, 'saved Skeleton Pike')
          const position = record(retained.position, 'saved Skeleton Pike position')
          const distance = finiteNumber(retained.distance, 'saved Skeleton Pike distance')
          const family = record(config.family, 'saved Skeleton equipment')
          if (typeof retained.playerId !== 'string' || retained.playerId.length === 0
            || distance <= 0 || actor.lifeState !== 'alive' || family.weapon !== 'pike'
            || savedBrain.action !== 'pike' || savedBrain.phase !== 'attack') {
            throw new Error('saved Skeleton Pike target is invalid')
          }
          pike = { distance, playerId: retained.playerId, position: {
            x: finiteNumber(position.x, 'saved Skeleton Pike X'),
            y: finiteNumber(position.y, 'saved Skeleton Pike Y'),
          } }
        }
        normalizedBrain = { ...normalizedBrain, pike }
      }
      if (savedBrain.family === 'demon-skull') {
        normalizedBrain = { ...normalizeSavedDiscorporeal(savedBrain) }
      }
      if (sourceSchemaVersion < 34 && savedBrain.family === 'archer') {
        const direction = drawNativeSign(enemyNativeRng, 1)
        enemyNativeRng = direction.state
        normalizedBrain = { ...normalizedBrain, strafe: { direction: direction.value,
          limbHeadingDeg: finiteNumber(actor.headingDeg, `game save Archer ${index} heading`), movementRamp: 0, turnBlend: 0 } }
      }
      const hitReactionTimer = sourceSchemaVersion < 41 ? 0
        : finiteNumber(actor.hitReactionTimer, `game save enemy ${index} hit reaction`)
      if (hitReactionTimer < 0 || hitReactionTimer > 1) {
        throw new Error(`game save enemy ${index} hit reaction must be within [0,1]`)
      }
      return {
        ...actor,
        hitFeedback: normalizeSavedPuppetHit(actor.hitFeedback, actor.lastDamageTick,
          savedTick, sourceSchemaVersion, `game save enemy ${index} hit feedback`),
        // Older continuations did not retain native contact flag 8. Retire only
        // this unrecoverable transient reaction; visual feedback and RNG stay intact.
        hitReactionTimer,
        brain: normalizedBrain,
        lethalMagicDamage,
        shadowLateralOffset: sourceSchemaVersion < 34 ? 0
          : finiteNumber(actor.shadowLateralOffset, 'saved enemy shadow gait offset'),
        config: {
          ...config,
          ...(sourceSchemaVersion < 35 && config.enemyToken === 'DIREFACULTY' ? {
            family: migrateSavedFacultyColor(config, loadedBoneyard.sourceSha256),
          } : {}),
          ...(sourceSchemaVersion < 34 && config.enemyToken === 'SKELETONARCHER' ? {
            family: { ...record(config.family, `game save Archer ${index} config`), strafing: false },
          } : {}),
          classification: config.classification ?? 'normal',
          lootPolicies: config.lootPolicies ?? DEFAULT_BONEYARD_ENEMY_LOOT_POLICIES,
          onDeathProgram: config.onDeathProgram ?? null,
          recipeName: config.recipeName ?? null,
          recipeUid: config.recipeUid ?? null,
        },
      }
    },
  )
  const enemyProjectiles: Record<string, unknown>[] = array(
    enemies.projectiles,
    'game save Boneyard enemy projectiles',
  ).map((value, index) => {
    const projectile = record(value, `game save Boneyard enemy projectile ${index}`)
    const chillTumbleAccumulator = sourceSchemaVersion < 19
      && projectile.chillTumbleAccumulator === undefined
      ? 0
      : finiteNumber(
          projectile.chillTumbleAccumulator,
          `game save Boneyard enemy projectile ${index} Chill accumulator`,
        )
    if (chillTumbleAccumulator < 0 || chillTumbleAccumulator > 1) {
      throw new Error(`game save Boneyard enemy projectile ${index} Chill accumulator is invalid`)
    }
    const secondaryDamage = sourceSchemaVersion < 31
      ? 0
      : finiteNumber(projectile.secondaryDamage, `game save Boneyard enemy projectile ${index} magic damage`)
    if (secondaryDamage < 0) {
      throw new Error(`game save Boneyard enemy projectile ${index} magic damage is invalid`)
    }
    let turnSpeed = 0
    if (sourceSchemaVersion < 32) {
      if (projectile.kind === 'guided-missile') {
        const draw = drawNativeFloat(enemyNativeRng, 0.75)
        enemyNativeRng = draw.state
        turnSpeed = Math.fround(0.5 + draw.value)
      }
    } else {
      turnSpeed = finiteNumber(projectile.turnSpeed, `game save enemy projectile ${index} turn speed`)
      if (projectile.kind === 'guided-missile' ? turnSpeed < 0.5 || turnSpeed > 1.25 : turnSpeed !== 0) {
        throw new Error(`game save enemy projectile ${index} turn speed is invalid`)
      }
    }
    const velocity = projectile.kind === 'arrow'
      ? sourceSchemaVersion < 32
        ? nativeEnemyProjectileVelocity(
            finiteNumber(projectile.headingDeg, 'saved Arrow heading'), finiteNumber(projectile.speed, 'saved Arrow speed'),
          )
        : record(projectile.velocity, 'saved Arrow velocity')
      : null
    return { ...projectile, chillTumbleAccumulator, secondaryDamage, turnSpeed,
      ...(velocity === null ? {} : { velocity: {
        x: finiteNumber(velocity.x, 'saved Arrow velocity X'), y: finiteNumber(velocity.y, 'saved Arrow velocity Y'),
      } }),
      ...(sourceSchemaVersion < 32 && projectile.kind === 'guided-missile' ? { lifetimeTicks: 1300 } : {}),
      ...(sourceSchemaVersion < 32 && projectile.kind === 'poison-pool' ? { lifetimeTicks: 3200 } : {}),
    }
  })
  const encounter = source.encounter === null
    ? null
    : record(source.encounter, 'game save Boneyard Solomon encounter')
  const normalizedEncounter = encounter === null
    ? null
    : (() => {
        const legacyDigEventId = encounter.digAudioEventId
        const current = { ...encounter }
        delete current.digAudioEventId
        delete current.digAudioEvents
        return {
          ...current,
          digBodyBobAmplitude: encounter.digBodyBobAmplitude
            ?? defaults.encounter?.digBodyBobAmplitude
            ?? 5,
          digBodyOffsetY: encounter.digBodyOffsetY ?? 0,
          digEventId: encounter.digEventId ?? legacyDigEventId ?? 0,
          digEvents: encounter.digEvents ?? [],
          dialogueMode: encounter.dialogueMode ?? 'ordinary',
          escapeCollisionSourceIds: encounter.escapeCollisionSourceIds ?? [],
          escapeTarget: encounter.escapeTarget ?? null,
          tutorialDialogueTicks: encounter.tutorialDialogueTicks ?? 0,
        }
      })()
  const tutorialValue = 'tutorial' in source ? source.tutorial : defaults.tutorial
  const tutorial = tutorialValue === null
    ? null
    : (() => {
        const state = record(tutorialValue, 'game save Tutorial')
        const legacyCameraAge = state.cameraLockTriggered === true
          && typeof state.cameraLockTicksRemaining === 'number'
          && Number.isSafeInteger(state.cameraLockTicksRemaining)
          && state.cameraLockTicksRemaining > 0
          ? NATIVE_TUTORIAL_CAMERA_CLEANUP_TICKS - state.cameraLockTicksRemaining
          : state.cameraLockTriggered === true
            ? NATIVE_TUTORIAL_CAMERA_LOCK_SETTLE_TICKS
            : 0
        if (
          sourceSchemaVersion >= 16
          && typeof state.movementInstructionAcknowledged !== 'boolean'
        ) {
          throw new Error(
            'game save Tutorial movementInstructionAcknowledged must be boolean',
          )
        }
        return {
          ...state,
          cameraLockAgeTicks: 'cameraLockAgeTicks' in state
            ? state.cameraLockAgeTicks
            : legacyCameraAge,
          movementInstructionAcknowledged: sourceSchemaVersion < 16
            ? state.movementInstructionAcknowledged === true
            : state.movementInstructionAcknowledged,
          selectedSkillHudAcknowledged: state.selectedSkillHudAcknowledged === true,
        }
      })()
  const tutorialProfileEconomy = source.tutorialProfileEconomy == null
    ? null
    : normalizeEconomy(source.tutorialProfileEconomy, sourceSchemaVersion)
  if ((tutorial === null) !== (tutorialProfileEconomy === null)) {
    throw new Error('game save Tutorial profile baseline ownership is inconsistent')
  }
  let featuredBossId: number | null = sourceSchemaVersion < 34 || enemies.featuredBossId === null
    ? null : integerWithin(enemies.featuredBossId, 'game save featuredBossId', 1, Number.MAX_SAFE_INTEGER)
  if (sourceSchemaVersion < 34) {
    const candidates = enemyActors.filter(actor => actor.lifeState === 'alive'
      && (actor.config.classification === 'boss' || actor.config.classification === 'multiple-boss'))
    if (candidates.length > 0) {
      const selected = drawNativeInteger(enemyNativeRng, candidates.length)
      enemyNativeRng = selected.state
      featuredBossId = integerWithin(candidates[selected.value]!.id, 'game save featuredBossId', 1, Number.MAX_SAFE_INTEGER)
    }
  }
  if (featuredBossId !== null && !enemyActors.some(actor => actor.id === featuredBossId
    && actor.lifeState === 'alive' && actor.config.classification !== 'normal')) {
    throw new Error('game save featuredBossId must refer to a living boss or miniboss')
  }
  const waves = source.waves === null
    ? null
    : record(source.waves, 'game save Boneyard waves')
  return {
    ...source,
    primarySceneryTargets: previousSceneryIds === null ? source.primarySceneryTargets
      : defaults.primarySceneryTargets.filter(target => target.id.startsWith('fencepost:') || previousSceneryIds.has(target.id)),
    deathWeapons,
    nextDeathWeaponId,
    enemies: {
      ...enemies,
      featuredBossId,
      deathEffects: sourceSchemaVersion < 48 ? array(enemies.deathEffects, 'saved enemy death effects').flatMap(value => {
        const saved = record(value, 'saved enemy death effect')
        const effect = sourceSchemaVersion < 39 ? normalizeLegacyGrowingEffect(saved, sourceSchemaVersion) : saved
        if (effect === null) return []
        const migrated = {
          ...effect,
          ...(sourceSchemaVersion < 33 ? { scaleY: effect.scale } : {}),
          ...(sourceSchemaVersion < 34 && effect.kind === 'unbind' ? { presentationOwner: 'late-world-overlay', painterRegistration: null } : {}),
          ...(sourceSchemaVersion < 36 && effect.kind === 'fade-perspective-clipped' ? { presentationOwner: 'background', painterRegistration: null } : {}),
        }
        if ((effect.kind === 'bouncer' || effect.kind === 'smoky-bouncer' || effect.kind === 'black-smoky-bouncer')
          && effect.height === 0 && effect.verticalVelocity === 0 && effect.angularVelocityDeg === 0) {
          const velocity = record(effect.velocity, 'saved settled Bouncer velocity')
          // Shipped <=47 stopped motion but left the pre-settle bounce value.
          if (velocity.x === 0 && velocity.y === 0) return [{ ...migrated, bounceVelocity: 0 }]
        }
        return [migrated]
      }) : enemies.deathEffects,
      demonSkullEncounter: sourceSchemaVersion < 34 ? createNativeDemonSkullEncounter() : normalizeDemonSkullEncounter(enemies.demonSkullEncounter),
      bossNarration: sourceSchemaVersion < 34 ? createNativeBossNarration() : enemies.bossNarration,
      facultyVoiceController: sourceSchemaVersion < 34 ? null : enemies.facultyVoiceController,
      bossSpells: sourceSchemaVersion < 34 ? [] : sourceSchemaVersion < 46
        ? array(enemies.bossSpells, 'saved boss spells').map(value => {
            const spell = record(value, 'saved boss spell')
            return spell.kind === 'blightning' ? { ...spell, enhancedEffects: true } : spell
          })
        : enemies.bossSpells,
      puppetHits: sourceSchemaVersion < 34 ? [] : nativeWorldPuppetHits(enemies.puppetHits, 'saved Puppet hits', savedTick),
      detachedCrows: sourceSchemaVersion < 34 ? [] : enemies.detachedCrows,
      actors: enemyActors,
      maggots: array(enemies.maggots, 'game save Maggots').map((value, index) => {
        const maggot = record(value, `game save Maggot ${index}`)
        if ('etherDrainCaptured' in maggot && (maggot.etherDrainCaptured !== true || maggot.lifeState !== 'dying')) {
          throw new Error(`game save Maggot ${index} has an invalid Ether Drain capture`)
        }
        // Native Maggot serialization omits spatial admission. Restored actors
        // start unbound and re-enter the grid on their first free movement.
        return { ...maggot, nativeTreeQueryMember: false,
          hitFeedback: normalizeSavedPuppetHit(maggot.hitFeedback, maggot.lastDamageTick,
          savedTick, sourceSchemaVersion, `game save Maggot ${index} hit feedback`) }
      }),
      ...(sourceSchemaVersion < 33 ? {
        silks: [], silkFragments: [], spiderRemains: [], webbedPlayers: {}, spiderSpitTicksRemaining: 0,
      } : {}),
      locomotionRngState: enemies.locomotionRngState ?? defaults.enemies.locomotionRngState,
      projectiles: enemyProjectiles,
      projectileKnockbacks: sourceSchemaVersion < 32 ? [] : parseProjectileKnockbacks(
        enemies.projectileKnockbacks, finiteNumber(enemies.lastStepTick, 'game save enemy tick'),
      ),
      targetCellBindings: sourceSchemaVersion < 32 ? {} : Object.fromEntries(Object.entries(
        record(enemies.targetCellBindings, 'game save target cell bindings'),
      ).map(([id, value]) => {
        const binding = record(value, 'game save target cell binding')
        return [id, {
          cellX: integerWithin(binding.cellX, 'target cell X', Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER),
          cellY: integerWithin(binding.cellY, 'target cell Y', Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER),
          order: integerWithin(binding.order, 'target cell order', 0, Number.MAX_SAFE_INTEGER),
        }]
      })),
      projectileEffects: array(enemies.projectileEffects, 'game save enemy projectile effects').flatMap(value => {
        const effect = record(value, 'game save enemy projectile effect')
        if (sourceSchemaVersion < 32 && (effect.kind === 'demon-fire' || effect.kind === 'poison-pool-normal'
          || effect.kind === 'poison-pool-additive' || effect.kind === 'fire-burst-frame' || effect.kind === 'fire-burst-glow'
          || effect.kind === 'guided-impact-main' || effect.kind === 'guided-impact-aura-one'
          || effect.kind === 'guided-impact-aura-two')) return []
        if (effect.kind !== 'firebolt-trail') return [effect]
        const parent = enemyProjectiles.find(parent => parent.id === effect.ownerProjectileId && parent.kind === 'firebolt')
        if (sourceSchemaVersion < 34) return parent ? [{ ...effect, painterRegistration: parent.painterRegistration }] : []
        if (!parent) throw new Error('saved Firebolt trail has no live parent')
        const painter = record(effect.painterRegistration, 'saved Firebolt trail painter')
        const parentPainter = record(parent.painterRegistration, 'saved Firebolt painter')
        if (painter.managerLane !== parentPainter.managerLane || painter.registrationOrdinal !== parentPainter.registrationOrdinal) {
          throw new Error('saved Firebolt trail must inherit its parent painter')
        }
        return [effect]
      }),
      rngState: enemyRngState,
      steeringRngState: enemyNativeRng,
    },
    encounter: normalizedEncounter,
    enemyWorldFeedback: source.enemyWorldFeedback ?? defaults.enemyWorldFeedback,
    hallOfFameRuns: source.hallOfFameRuns ?? {
      [playerId]: createNativeHallOfFameRun(0),
    },
    lanternPosition: source.lanternPosition ?? defaults.lanternPosition,
    tutorial,
    tutorialProfileEconomy,
    waves: waves === null
      ? null
      : {
          ...waves,
          ...(sourceSchemaVersion < 33 ? legacySpiderWaveProgram(loadedBoneyard, waves) : {}),
          bossEncounters: sourceSchemaVersion < 34 ? defaults.waves?.bossEncounters ?? [] : waves.bossEncounters,
          // Earlier upgrades could re-save the omitted field under a current schema.
          skeletonBosses: waves.skeletonBosses === undefined
            ? defaults.waves?.skeletonBosses ?? null
            : waves.skeletonBosses,
          openingBursts: waves.openingBursts ?? [],
          openingReleaseThreshold: waves.openingReleaseThreshold ?? 0,
          portalPhaseIndex: waves.portalPhaseIndex ?? 0,
          portalProgram: waves.portalProgram ?? defaults.waves?.portalProgram ?? null,
          portalScriptPhase: waves.portalScriptPhase
            ?? defaults.waves?.portalScriptPhase
            ?? 'retired',
          portalSpawnRemaining: waves.portalSpawnRemaining ?? 0,
          portalTicksRemaining: waves.portalTicksRemaining ?? 0,
          portalTimelinePaused: waves.portalTimelinePaused ?? false,
          slumpgutPhase: waves.slumpgutPhase ?? defaults.waves?.slumpgutPhase ?? 'eligible',
          slumpgutPollCursor: waves.slumpgutPollCursor ?? 0,
          slumpgutRecipeUid: waves.slumpgutRecipeUid ?? defaults.waves?.slumpgutRecipeUid ?? null,
          slumpgutTicksRemaining: waves.slumpgutTicksRemaining ?? 0,
        },
  } as unknown as BoneyardWorldState
}

function parseProjectileKnockbacks(value: unknown, lastStepTick: number): readonly BoneyardProjectileKnockback[] {
  return array(value, 'game save projectile knockbacks').map((value, index) => {
    const field = `game save projectile knockback ${index}`
    const source = record(value, field)
    onlyKeys(source, field, ['actorId', 'delta', 'eventId', 'lastStepTick', 'playerId', 'remainingTicks'])
    const delta = record(source.delta, `${field} displacement`)
    onlyKeys(delta, `${field} displacement`, ['x', 'y'])
    const x = finiteNumber(delta.x, `${field} displacement X`)
    const y = finiteNumber(delta.y, `${field} displacement Y`)
    if (Math.abs(x) > 4.5 || Math.abs(y) > 4.5) throw new Error(`${field} displacement is invalid`)
    if (typeof source.playerId !== 'string' || source.playerId.length === 0 || source.playerId.length > 128) {
      throw new Error(`${field} player identity is invalid`)
    }
    return {
      actorId: integerWithin(source.actorId, `${field} actor`, 1, Number.MAX_SAFE_INTEGER),
      delta: { x, y },
      eventId: integerWithin(source.eventId, `${field} event`, 1, Number.MAX_SAFE_INTEGER),
      lastStepTick: integerWithin(source.lastStepTick, `${field} clock`, 0, lastStepTick),
      playerId: source.playerId,
      remainingTicks: integerWithin(source.remainingTicks, `${field} remaining ticks`, 1, 10),
    }
  })
}

function normalizeSavedDemonArticulation(
  value: unknown,
  actor: Record<string, unknown>,
  config: Record<string, unknown>,
  index: number,
  sourceSchemaVersion: number,
): NativeDemonArticulationState {
  if (value !== undefined) {
    assertNativeDemonArticulationState(value as NativeDemonArticulationState)
    return value as NativeDemonArticulationState
  }
  if (sourceSchemaVersion >= 27) {
    throw new Error(`game save Boneyard Demon ${index} articulation is missing`)
  }
  const position = record(actor.position, `game save Boneyard Demon ${index} position`)
  const actorId = finiteNumber(actor.id, `game save Boneyard Demon ${index} id`)
  const spawnTick = finiteNumber(
    actor.spawnTick,
    `game save Boneyard Demon ${index} spawn tick`,
  )
  if (!Number.isSafeInteger(actorId) || actorId < 1) {
    throw new Error(`game save Boneyard Demon ${index} id is invalid`)
  }
  if (!Number.isSafeInteger(spawnTick) || spawnTick < 0) {
    throw new Error(`game save Boneyard Demon ${index} spawn tick is invalid`)
  }
  return createNativeDemonArticulationState(
    actorId,
    spawnTick,
    {
      x: finiteNumber(position.x, `game save Boneyard Demon ${index} x`),
      y: finiteNumber(position.y, `game save Boneyard Demon ${index} y`),
    },
    finiteNumber(actor.headingDeg, `game save Boneyard Demon ${index} heading`),
    finiteNumber(config.scale, `game save Boneyard Demon ${index} scale`),
  )
}

function rejectUnexpectedKeys(
  source: Record<string, unknown>,
  field: string,
  allowed: readonly string[],
): void {
  const members = new Set(allowed)
  for (const key of Object.keys(source)) {
    if (!members.has(key)) throw new Error(`${field} has unexpected field ${key}`)
  }
}

function array(value: unknown, field: string): unknown[] {
  if (!Array.isArray(value)) throw new Error(`${field} is invalid`)
  return value
}

function normalizeLegacyGrowingEffect(source: Record<string, unknown>, schemaVersion: number): Record<string, unknown> | null {
  if (source.kind !== 'fade-scale' && source.kind !== 'fade-scale-perspective') return source
  const scale = finiteNumber(source.scale, 'saved scale-fade X scale')
  const scaleY = finiteNumber(schemaVersion < 33 ? source.scale : source.scaleY, 'saved scale-fade Y scale')
  const effect: Record<string, unknown> = { ...source, scale: Math.fround(scale), scaleY: Math.fround(scaleY) }
  const ring = source.role === 'ultra-banish-ring' || source.role === 'discorporeal-death-ring'
  const wraith = source.role === 'wraith-dissolve-core'
  const tragic = source.role === 'tragic-circle-contact'
  if (!ring && !wraith && !tragic) return effect
  const lastTick = integerWithin(source.lastStepTick, 'saved scale-fade last tick', -1, Number.MAX_SAFE_INTEGER)
  const spawnTick = integerWithin(source.spawnTick, 'saved scale-fade birth', 0, Number.MAX_SAFE_INTEGER)
  const updates = Math.max(0, lastTick - spawnTick + Number(ring))
  let multiplier = Math.fround(finiteNumber(source.scaleMultiplier, 'saved scale-fade multiplier'))
  let opacity = ring ? 3 : 2
  let initialScale = ring ? 2 : 1
  const loss = ring ? NATIVE_BANISH_RING_ALPHA_LOSS : wraith ? NATIVE_FADE_ALPHA_LOSS : NATIVE_TRAGIC_CONTACT_ALPHA_LOSS
  if (source.role === 'ultra-banish-ring' && source.alphaLossPerTick === Math.fround(.005)) {
    // Recover the stored Float(.025) magnitude; never consume or rewind world RNG.
    const index = Math.round((multiplier - 1.045) / Math.fround(.025) * NATIVE_FLOAT_DIVISOR)
    const magnitude = Math.fround(Math.fround(index / NATIVE_FLOAT_DIVISOR) * Math.fround(.025))
    if (index < 0 || index > NATIVE_FLOAT_DIVISOR || Math.fround(1.045 + magnitude) !== multiplier) {
      throw new Error('saved UltraBanish multiplier is invalid')
    }
    multiplier = Math.fround(Math.fround(1.045) + magnitude)
  }
  if (wraith) {
    const position = record(source.position, 'saved Wraith core position')
    effect.position = { x: Math.fround(finiteNumber(position.x, 'saved Wraith core X') - 1),
      y: Math.fround(finiteNumber(position.y, 'saved Wraith core Y')) }
    multiplier = Math.fround(1.02)
  }
  if (tragic) {
    // Even the maximum native birth opacity (.75) has retired by update 16.
    if (updates >= 16) return null
    const previousLoss = finiteNumber(source.alphaLossPerTick, 'saved Tragic Circle loss')
    opacity = finiteNumber(source.opacityTimer, 'saved Tragic Circle opacity')
    const currentOpacity = opacity
    for (let step = 0; step < updates; step++) opacity = Math.fround(opacity + previousLoss)
    let check = opacity
    for (let step = 0; step < updates; step++) check = Math.fround(check - previousLoss)
    if (opacity < .5 || opacity > .75 || check !== currentOpacity) throw new Error('saved Tragic Circle opacity is invalid')
    const previousInitialScale = Math.fround(scale / multiplier ** updates)
    const index = Math.round(Math.abs(previousInitialScale - 1) / Math.fround(.65) * NATIVE_FLOAT_DIVISOR)
    const magnitude = Math.fround(index / NATIVE_FLOAT_DIVISOR)
    const signed = previousInitialScale < 1 ? -magnitude : magnitude
    if (index < 0 || index > NATIVE_FLOAT_DIVISOR
      || Math.fround(1 + signed * Math.fround(.65)) !== previousInitialScale) {
      throw new Error('saved Tragic Circle scale is invalid')
    }
    initialScale = Math.fround(1 + magnitude * Math.fround(.65))
    multiplier = Math.fround(1.1)
    effect.blendMode = 'add'
  }
  let grownScale = initialScale
  for (let step = 0; step < updates; step++) {
    opacity = Math.fround(opacity - loss)
    if (opacity <= 0) return null
    grownScale = Math.fround(grownScale * multiplier)
  }
  return { ...effect, alphaLossPerTick: loss, opacityTimer: opacity,
    alpha: Math.min(1, opacity) * finiteNumber(source.alphaMultiplier, 'saved scale-fade alpha multiplier'),
    scale: grownScale, scaleY: grownScale, scaleMultiplier: multiplier }
}

function finiteNumber(value: unknown, field: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error(`${field} is invalid`)
  return value
}

function integerWithin(value: unknown, field: string, minimum: number, maximum: number): number {
  if (!Number.isSafeInteger(value) || Number(value) < minimum || Number(value) > maximum) {
    throw new Error(`${field} is invalid`)
  }
  return Number(value)
}

function numericOrNull(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null
}

function serializeHubWorld(world: HubWorldState): Omit<
  HubWorldState,
  | 'memorial'
  | 'runtime'
  | 'skorchaHiddenTicks'
  | 'skorchaPopulationRng'
  | 'skorchaTransitionTicksRemaining'
  | 'skorchaVisibleTicks'
  | 'studentPopulation'
> & {
  studentPopulation: HubStudentPopulationOptions
} {
  return {
    ambient: world.ambient,
    collisionRngState: world.collisionRngState,
    kind: 'hub',
    participants: world.participants,
    skorcha: world.skorcha === null ? null : {
      ...world.skorcha,
      position: { ...world.skorcha.position },
      rng: { ...world.skorcha.rng, words: [...world.skorcha.rng.words] },
    },
    studentPopulation: {
      nextId: world.studentPopulation.nextId,
      rarePathDenominator: world.studentPopulation.rarePathDenominator,
      rngState: world.studentPopulation.rngState,
      routeEndBehavior: world.studentPopulation.routeEndBehavior,
      spawningEnabled: world.studentPopulation.spawningEnabled,
      spawnRequestPending: world.studentPopulation.spawnRequestPending,
      spawnTickerCounter: world.studentPopulation.spawnTickerCounter,
      students: world.studentPopulation.students,
    },
    traderAnimationSeed: world.traderAnimationSeed,
  }
}

function parseHubStudentPopulation(value: unknown): HubStudentPopulationOptions {
  const population = record(value, 'game save Hub students')
  onlyKeys(population, 'game save Hub students', HUB_STUDENT_POPULATION_KEYS)
  if (!Array.isArray(population.students)) throw new Error('game save Hub students are invalid')
  return population as unknown as HubStudentPopulationOptions
}

function parseHubParticipant(
  value: unknown,
  sourceSchemaVersion: number,
): HubParticipantState {
  const source = record(value, 'game save Hub participant')
  onlyKeys(
    source,
    'game save Hub participant',
    sourceSchemaVersion >= 15
      ? ['collegeIntro', 'region', 'transition']
      : ['region', 'transition'],
  )
  const region = parseHubRegion(source.region, 'game save Hub participant region')
  const transition = source.transition === null
    ? null
    : parseHubTransition(source.transition, region)
  return {
    collegeIntro: sourceSchemaVersion >= 15
      ? parseHubCollegeIntro(source.collegeIntro, region)
      : null,
    region,
    transition,
  }
}

function parseHubCollegeIntro(
  value: unknown,
  region: HubRegionId,
): HubParticipantState['collegeIntro'] {
  if (value === null) return null
  const source = record(value, 'game save College intro')
  onlyKeys(source, 'game save College intro', [
    'contactCounter',
    'coverAlpha',
    'dialogueSequence',
    'officeSpeed',
    'pathCursor',
    'phase',
    'titleCursor',
  ])
  if (
    source.phase !== 'courtyard-walk'
    && source.phase !== 'office-walk'
    && source.phase !== 'arch-dialogue'
  ) throw new Error('game save College intro phase is invalid')
  if (
    (source.phase === 'courtyard-walk' && region !== 'courtyard')
    || (source.phase !== 'courtyard-walk' && region !== 'office')
  ) throw new Error('game save College intro region is invalid')
  const pathCursor = finiteNumber(source.pathCursor, 'game save College path cursor')
  if (pathCursor < 0 || pathCursor > (source.phase === 'courtyard-walk' ? 9 : 6)) {
    throw new Error('game save College path cursor is invalid')
  }
  const titleCursor = finiteNumber(source.titleCursor, 'game save College title cursor')
  const coverAlpha = finiteNumber(source.coverAlpha, 'game save College cover alpha')
  const officeSpeed = finiteNumber(source.officeSpeed, 'game save College Office speed')
  const contactCounter = integerWithin(
    source.contactCounter,
    'game save College contact counter',
    0,
    10,
  )
  if (
    titleCursor < 0
    || titleCursor > 5
    || coverAlpha < 0
    || coverAlpha > 1
    || officeSpeed < 0.5
    || officeSpeed > 1
    || contactCounter % 2 !== 0
  ) throw new Error('game save College intro state is invalid')
  return {
    contactCounter,
    coverAlpha,
    dialogueSequence: integerWithin(
      source.dialogueSequence,
      'game save College dialogue sequence',
      0,
      Number.MAX_SAFE_INTEGER,
    ),
    officeSpeed,
    pathCursor,
    phase: source.phase,
    titleCursor,
  }
}

function parseHubTransition(
  value: unknown,
  region: HubRegionId,
): HubParticipantTransition {
  const source = record(value, 'game save Hub transition')
  onlyKeys(source, 'game save Hub transition', [
    'alpha',
    'destination',
    'phase',
    'scriptedSpeed',
    'scriptedTarget',
    'sourceRegion',
  ])
  if (
    source.phase !== 'college-intro'
    && source.phase !== 'college-loadout'
    && source.phase !== 'outgoing'
    && source.phase !== 'incoming'
  ) throw new Error('game save Hub transition phase is invalid')
  const destination = parseHubRegion(source.destination, 'game save Hub destination')
  const sourceRegion = parseHubRegion(source.sourceRegion, 'game save Hub source')
  const alpha = finiteNumber(source.alpha, 'game save Hub transition alpha')
  const scriptedSpeed = finiteNumber(source.scriptedSpeed, 'game save Hub transition speed')
  const target = record(source.scriptedTarget, 'game save Hub transition target')
  onlyKeys(target, 'game save Hub transition target', ['x', 'y'])
  if (
    alpha < 0
    || alpha > 1
    || scriptedSpeed <= 0
    || !isHubTransitionEdge(sourceRegion, destination)
    || ((source.phase === 'college-intro' || source.phase === 'outgoing')
      && region !== sourceRegion)
    || ((source.phase === 'college-loadout' || source.phase === 'incoming')
      && region !== destination)
  ) throw new Error('game save Hub transition is invalid')
  return {
    alpha,
    destination,
    phase: source.phase as HubTransitionPhase,
    scriptedSpeed,
    scriptedTarget: {
      x: finiteNumber(target.x, 'game save Hub transition x'),
      y: finiteNumber(target.y, 'game save Hub transition y'),
    },
    sourceRegion,
  }
}

function parseHubRegion(value: unknown, field: string): HubRegionId {
  if (typeof value !== 'string' || !isHubRegionId(value)) throw new Error(`${field} is invalid`)
  return value
}

function parseHubSkorcha(value: unknown): HubSkorchaState | null {
  if (value === null) return null
  const source = record(value, 'game save Skorcha')
  onlyKeys(source, 'game save Skorcha', [
    'dismissalIndex',
    'gesture',
    'gestureTicksRemaining',
    'hatActive',
    'hatPhaseDegrees',
    'hatRateDegreesPerTick',
    'position',
    'rng',
    'variant',
  ])
  const variant = integerWithin(source.variant, 'game save Skorcha variant', 0, 2)
  const placement = NATIVE_HUB_NPC_CATALOG.skorcha.placements[variant]!
  const position = record(source.position, 'game save Skorcha position')
  onlyKeys(position, 'game save Skorcha position', ['x', 'y'])
  const x = finiteNumber(position.x, 'game save Skorcha x')
  const y = finiteNumber(position.y, 'game save Skorcha y')
  if (x !== placement.x || y !== placement.y) {
    throw new Error('game save Skorcha placement drifted')
  }
  if (typeof source.hatActive !== 'boolean') {
    throw new Error('game save Skorcha hat state is invalid')
  }
  const hatActive = source.hatActive
  const hatPhaseDegrees = finiteNumber(
    source.hatPhaseDegrees,
    'game save Skorcha hat phase',
  )
  const hatRateDegreesPerTick = finiteNumber(
    source.hatRateDegreesPerTick,
    'game save Skorcha hat rate',
  )
  if (
    hatPhaseDegrees < 0
    || hatPhaseDegrees >= 180
    || hatRateDegreesPerTick < 0
    || hatRateDegreesPerTick > 1.8
    || (!hatActive && hatPhaseDegrees !== 0)
    || (hatActive && hatRateDegreesPerTick < Math.fround(0.45))
  ) throw new Error('game save Skorcha hat state is invalid')
  return {
    dismissalIndex: integerWithin(
      source.dismissalIndex,
      'game save Skorcha dismissal',
      0,
      2,
    ) as 0 | 1 | 2,
    gesture: integerWithin(source.gesture, 'game save Skorcha gesture', 0, 2) as 0 | 1 | 2,
    gestureTicksRemaining: integerWithin(
      source.gestureTicksRemaining,
      'game save Skorcha gesture timer',
      0,
      29,
    ),
    hatActive,
    hatPhaseDegrees,
    hatRateDegreesPerTick,
    position: { x, y },
    rng: parseNativeRng(source.rng, 'game save Skorcha RNG'),
    variant: variant as 0 | 1 | 2,
  }
}

function parseNativeRng(value: unknown, field: string): NativeRngState {
  const source = record(value, field)
  onlyKeys(source, field, ['indexA', 'indexB', 'words'])
  const words = array(source.words, `${field} words`).map((word, index) => (
    integerWithin(word, `${field} words ${index}`, 0, 0x3fffffff)
  ))
  if (words.length !== 55) throw new Error(`${field} is invalid`)
  return {
    indexA: integerWithin(source.indexA, `${field} index A`, 0, 54),
    indexB: integerWithin(source.indexB, `${field} index B`, 0, 54),
    words,
  }
}

function validatePlayerStore(value: unknown, playerId: string): GameSimulationState['playerEntities'] {
  const store = record(value, 'game save players')
  onlyKeys(store, 'game save players', PLAYER_STORE_KEYS)
  const arrays = PLAYER_STORE_KEYS.filter((key) => key !== 'nextEntityId')
    .map((key) => store[key])
  if (arrays.some((entry) => !Array.isArray(entry) || entry.length !== 1)) {
    throw new Error('game save must contain exactly one owner component row')
  }
  const identities = store.identities as Array<Record<string, unknown>>
  if (identities[0]?.playerId !== playerId) throw new Error('game save owner identity drifted')
  if (!Number.isSafeInteger(store.nextEntityId) || Number(store.nextEntityId) < 1) {
    throw new Error('game save player entity sequence is invalid')
  }
  const economies = (store.economies as unknown[]).map((value, index) => {
    const economy = record(value, `game save player economy ${index}`)
    const feedback = economy.actionFeedback && typeof economy.actionFeedback === 'object'
      && !('unforgeOutcome' in economy.actionFeedback)
      ? { ...economy.actionFeedback, unforgeOutcome: null }
      : economy.actionFeedback
    const restored = normalizeHubEconomyInventorySlots({
      ...economy,
      actionFeedback: feedback,
      collegeIntroPending: economy.collegeIntroPending === true,
      npc: normalizeNativeHubNpcState(economy.npc, true),
      tutorialPending: economy.tutorialPending === true,
      unforgeBonuses: economy.unforgeBonuses ?? createNativeUnforgeBonuses(),
    } as unknown as HubEconomyState)
    if (!hubEconomyInventoryIsValid(restored)) {
      throw new Error(`game save player economy ${index} inventory is invalid`)
    }
    return restored
  })
  const progressions = (store.progressions as unknown[]).map((value, index) => {
    const progression = record(value, `game save player progression ${index}`)
    const rawRuntime = progression.hagathaRuntime
    const hagathaRuntime = rawRuntime === undefined
      ? applyNativeHagathaPurchaseRuntime(
          createNativeHagathaRuntimeState(),
          economies[index]!.ownedPerkSelectors,
        )
      : parseHagathaRuntime(rawRuntime, index)
    return { ...progression, hagathaRuntime,
      rescueProtection: progression.rescueProtection === undefined ? createNativePlayerRescueProtection()
        : nativePlayerRescueProtection(progression.rescueProtection, `game save player ${index} rescue protection`) }
  })
  const skillBooks = (store.skillBooks as unknown[]).map((value, index) => {
    const skillBook = record(value, `game save player skill book ${index}`)
    const expectedRoots = createPlayerSkillBook((store.configs as PlayerCharacterConfig[])[index]!)
    const elementRoot = integerWithin(skillBook.elementRoot, 'game save element root', 0, 4)
    const disciplineRoot = integerWithin(skillBook.disciplineRoot, 'game save discipline root', 0, 7)
    if (elementRoot !== expectedRoots.elementRoot || disciplineRoot !== expectedRoots.disciplineRoot) {
      throw new Error(`game save player skill book ${index} roots disagree with its character`)
    }
    const buildId = skillBook.weldBuildId
    const build = typeof buildId === 'number' ? nativeWeldBuild(buildId) : null
    const effectiveRanks = skillBook.effectiveRanks
    if (skillBook.weldComponentRanks !== undefined) {
      const weldComponentRanks = skillBook.weldComponentRanks === null
        ? null
        : parseWeldComponentRanks(skillBook.weldComponentRanks, index)
      if ((build === null) !== (weldComponentRanks === null)) {
        throw new Error(`game save player skill book ${index} Weld cache is invalid`)
      }
      return { ...skillBook, weldComponentRanks }
    }
    return {
      ...skillBook,
      weldComponentRanks: build !== null && Array.isArray(effectiveRanks)
        ? nativeWeldComponentRanksForBuild(effectiveRanks.map(Number), build)
        : null,
    }
  })
  const belts = (store.belts as unknown[]).map((value, index) => normalizeSavedBelt(
    value,
    index,
    skillBooks[index] as unknown as PlayerSkillBookComponent,
    economies[index]!,
    WEB_GAME_SAVE_SCHEMA_VERSION,
  ))
  return {
    ...store,
    belts,
    economies,
    progressions,
    skillBooks,
  } as unknown as GameSimulationState['playerEntities']
}

function normalizeNativeHubNpcState(
  value: unknown,
  requireHelpFlags: boolean,
): NativeHubNpcState {
  const acknowledgedHelpFlags = () => (
    Object.freeze(Array<boolean>(NATIVE_HUB_HELP_ROW_COUNT).fill(false))
  )
  if (value === undefined) {
    if (requireHelpFlags) throw new Error('game save Hub NPC state is missing')
    return { ...createNativeHubNpcState(), helpFlags: acknowledgedHelpFlags() }
  }
  const state = record(value, 'game save Hub NPC state')
  if (requireHelpFlags && state.helpFlags === undefined) {
    throw new Error('game save Hub NPC help flags are missing')
  }
  onlyKeys(
    state,
    'game save Hub NPC state',
    state.helpFlags === undefined
      ? ['boast', 'librarianLaceRead']
      : ['boast', 'helpFlags', 'librarianLaceRead'],
  )
  const boast = record(state.boast, 'game save Boast state')
  onlyKeys(boast, 'game save Boast state', [
    'failed',
    'failureSequence',
    'selected',
    'succeeded',
  ])
  const selected = savedBoastSelection(boast.selected)
  const helpFlags = state.helpFlags === undefined
    ? acknowledgedHelpFlags()
    : array(state.helpFlags, 'game save Hub NPC help flags')
  if (
    typeof boast.failed !== 'boolean'
    || !Number.isSafeInteger(boast.failureSequence)
    || Number(boast.failureSequence) < 0
    || Number(boast.failureSequence) > 1
    || typeof boast.succeeded !== 'boolean'
    || boast.failed !== (boast.failureSequence === 1)
    || (boast.failed === true && boast.succeeded === true)
    || (selected === 3 && boast.failed === true)
    || (selected === null && (boast.failed === true || boast.succeeded === true))
    || helpFlags.length !== NATIVE_HUB_HELP_ROW_COUNT
    || helpFlags.some(value => typeof value !== 'boolean')
    || typeof state.librarianLaceRead !== 'boolean'
  ) throw new Error('game save Hub NPC state is invalid')
  return {
    boast: {
      failed: boast.failed,
      failureSequence: Number(boast.failureSequence),
      selected,
      succeeded: boast.succeeded,
    } as NativeHubNpcState['boast'],
    helpFlags: helpFlags as boolean[],
    librarianLaceRead: state.librarianLaceRead,
  }
}

function savedBoastSelection(value: unknown): BoastSelection | null {
  if (value === null) return null
  if (typeof value === 'number') {
    if (nativeBoastDefinition(value) === null) throw new Error('game save Boast selection is invalid')
    return value as 0 | 1 | 2 | 3 | 4
  }
  const source = record(value, 'game save mod Boast selection')
  onlyKeys(source, 'game save mod Boast selection', ['contentId', 'kind', 'modId'])
  const selection: ModBoastSelection = {
    contentId: String(source.contentId),
    kind: source.kind as 'mod',
    modId: String(source.modId),
  }
  if (
    selection.kind !== 'mod'
    || typeof source.contentId !== 'string'
    || !/^[1-9][0-9]{0,18}$/.test(selection.contentId)
    || typeof source.modId !== 'string'
    || !/^[a-z0-9](?:[a-z0-9._-]{0,126}[a-z0-9])?$/.test(selection.modId)
  ) throw new Error('game save mod Boast selection is invalid')
  return selection
}

function parseWeldComponentRanks(value: unknown, index: number) {
  if (!Array.isArray(value) || value.length !== 6) {
    throw new Error(`game save player skill book ${index} Weld cache is invalid`)
  }
  return value.map((rank) => {
    if (!Number.isInteger(rank) || rank < 0 || rank > 255) {
      throw new Error(`game save player skill book ${index} Weld cache is invalid`)
    }
    return rank
  }) as [number, number, number, number, number, number]
}

function parseHagathaRuntime(value: unknown, index: number) {
  const runtime = record(value, `game save Hagatha runtime ${index}`)
  onlyKeys(runtime, `game save Hagatha runtime ${index}`, [
    'cheatDeathCharges',
    'reverieActive',
    'serendipityActive',
  ])
  if (
    (runtime.cheatDeathCharges !== 0 && runtime.cheatDeathCharges !== 1)
    || typeof runtime.reverieActive !== 'boolean'
    || typeof runtime.serendipityActive !== 'boolean'
  ) throw new Error(`game save Hagatha runtime ${index} is invalid`)
  return {
    cheatDeathCharges: runtime.cheatDeathCharges,
    reverieActive: runtime.reverieActive,
    serendipityActive: runtime.serendipityActive,
  }
}

function normalizeHagathaRuntimeForOwnership(
  source: NativeHagathaRuntimeState,
  ownedPerkSelectors: readonly number[],
  sourceSchemaVersion: number,
  index: number,
): NativeHagathaRuntimeState {
  let normalized = source
  for (const selector of [7, 24, 25]) {
    if (!ownedPerkSelectors.includes(selector)) {
      normalized = removeNativeHagathaRuntime(normalized, selector)
    }
  }
  if (sourceSchemaVersion >= 24 && normalized !== source) {
    throw new Error(`game save Hagatha runtime ${index} has no matching ownership`)
  }
  return normalized
}

function parseLoadedBoneyard(value: unknown): LoadedBoneyard {
  const loaded = record(value, 'game save loaded Boneyard')
  onlyKeys(loaded, 'game save loaded Boneyard', [
    'choice',
    'geometrySha256',
    'runId',
    'scene',
    'seed',
    'sourceSha256',
  ])
  if (
    typeof loaded.runId !== 'string'
    || loaded.runId.length === 0
    || typeof loaded.seed !== 'string'
    || typeof loaded.geometrySha256 !== 'string'
    || typeof loaded.sourceSha256 !== 'string'
  ) throw new Error('game save loaded Boneyard identity is invalid')
  record(loaded.choice, 'game save Boneyard choice')
  record(loaded.scene, 'game save Boneyard scene')
  return loaded as unknown as LoadedBoneyard
}

function assertBoundedJsonTree(value: unknown): void {
  let nodes = 0
  const visit = (node: unknown, depth: number): void => {
    nodes += 1
    if (nodes > MAX_WEB_GAME_SAVE_JSON_NODES) throw new Error('game save has too many values')
    if (depth > MAX_WEB_GAME_SAVE_JSON_DEPTH) throw new Error('game save is too deeply nested')
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) {
      for (const child of node) visit(child, depth + 1)
      return
    }
    for (const [key, child] of Object.entries(node)) {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
        throw new Error(`game save has unsafe field ${key}`)
      }
      visit(child, depth + 1)
    }
  }
  visit(value, 0)
}

function sameCharacter(
  first: PlayerCharacterConfig | undefined,
  second: PlayerCharacterConfig,
): boolean {
  return first?.discipline === second.discipline
    && first.displayName === second.displayName
    && first.element === second.element
}

function legacySpiderWaveProgram(loaded: LoadedBoneyard, waves: Record<string, unknown>) {
  const spiderWaves = nativeSpiderWaveDefinitions(loaded.sourceSha256)
  const waveOrdinal = finiteNumber(waves.waveOrdinal, 'game save wave ordinal')
  const next = spiderWaves.findIndex(definition => definition.startWave >= waveOrdinal)
  return {
    spiderWaves,
    spiderState: { ...createNativeSpiderWaveState(), phaseIndex: next < 0 ? spiderWaves.length : next },
  }
}

function normalizeSavedPuppetHit(
  value: unknown, lastDamageTick: unknown, savedTick: number, sourceSchemaVersion: number, field: string,
): ReturnType<typeof nativePuppetHit> {
  if (sourceSchemaVersion < 34) {
    const hit = lastDamageTick == null ? createNativePuppetHit(savedTick)
      : receiveNativePuppetHit(integerWithin(lastDamageTick, `${field} damage tick`, 0, savedTick))
    return { ...hit, timer: nativePuppetHitAlpha(hit, savedTick), tick: savedTick }
  }
  const hit = nativePuppetHit(value, field)
  if (hit.tick > savedTick) throw new Error(`${field} update tick is in the future`)
  return hit
}

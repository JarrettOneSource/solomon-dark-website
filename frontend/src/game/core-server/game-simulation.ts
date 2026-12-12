import { finalizeHubFlameLashVisuals } from '../core-kernels/native-weld-flame-birth.ts'
import { PLAYER_BELT_SLOT_COUNT } from '../core-kernels/native-belt.ts'
import { createNativeScreenFlashes, createNativeScreenFlashWriter, resetNativeScreenFlashes, type NativeScreenFlashState, type WriteNativeScreenFlash } from '../core-kernels/native-screen-flash.ts'
import type { NativeSkillBookOutcome } from '../core-kernels/hub-economy.ts'
import { insertLootInventoryItem, renameInventorySack } from '../core-kernels/hub-economy.ts'
import { finalizeBoneyardPuppetQueries } from './enemies/puppet-hits.ts'
import type { BoastDefinition, BoastResolver, BoastSelection } from '../core-kernels/boast.ts'
import { boastUsesRandomSkillChoices, failBoast, scoreBoast, succeedBoast } from '../core-kernels/boast.ts'
import { boneyardActiveBounds } from '../core-kernels/boneyard-arena-transition.ts'
import { isBoneyardPlayerCombatEnabled } from '../core-kernels/boneyard-encounter.ts'
import { nearestBoneyardGoodie } from '../core-kernels/boneyard-goodie-interaction.ts'
import type { BoneyardEnemySpawnIntent } from '../core-kernels/boneyard-wave-director.ts'
import type { LoadedBoneyard } from '../core-kernels/boneyard.ts'
import { hubCollegeAdmissionPrimaryUnset } from '../core-kernels/college-admission-lifecycle.ts'
import type { GameRunLifecycleState } from '../core-kernels/game-run.ts'
import { confirmPostRunLoadout, continueGameOver, continuePostRunToCollegeIntro, createGameRunLifecycle, startGameRun, stepGameRunLifecycle, synchronizeGameRunParticipants } from '../core-kernels/game-run.ts'
import type { NativeHallOfFameRunState } from '../core-kernels/hall-of-fame-score.ts'
import { NATIVE_HALL_OF_FAME_SCORE, archiveNativeHallOfFameRun, createNativeHallOfFameRun, recordNativeHallOfFameAwesomestKill, recordNativeHallOfFameOrdinaryKill, resetNativeHallOfFameKillStreak } from '../core-kernels/hall-of-fame-score.ts'
import type { EquipmentSlot, HubEconomyRejection, HubEconomyState, HubEconomyResult, NativeInventoryDyeSession, HubInventoryAction, HubInventoryItem, HubTraderId, ModConsumableContent } from '../core-kernels/hub-economy.ts'
import { NATIVE_EQUIPMENT_LEVEL_REDUCTION_SKILL_ID, applyNativeStarterEquipmentAppearance, beginInventoryDyeSession, archiveCompletedRunEconomy, archiveHagathaLastWordItems, buyDowsingOffer, buyFomentiusItem, buyHagathaPerk, buyTeacherSpell, closeDowsingOffers, closeHagathaShop, consumeInventoryItem, dowse, dyeInventoryClothing, equipEligibleInventorySackContents, equipInventoryItem, findInventoryItem, hagathaOffers, moveInventoryItem, readInventorySkillBook, readLibrarianBook, reconcileHubEconomyModPackages, removeHagathaPerk, selectHubBoast, transferInventoryItem, unequipInventorySlot, unforgeInventoryItem } from '../core-kernels/hub-economy.ts'
import { HUB_CAMERA_SCALE } from '../core-kernels/hub-math.ts'
import { HUB_REGION_DEFINITIONS, firstHubRegionLineObstruction, isHubRegionPathTraversable, isHubRegionTraversable } from '../core-kernels/hub-regions.ts'
import type { PlayerBeltComponent } from '../core-kernels/native-belt.ts'
import { nativeBeltEntryItem, nativeBeltEquipmentSlots } from '../core-kernels/native-belt.ts'
import { NATIVE_COLLEGE_COURTYARD_PATH, nativeCollegePathHeadingDegrees } from '../core-kernels/native-college-intro.ts'
import { nativeEquipmentHasFeature, nativeEquipmentRecipeEffects } from '../core-kernels/native-equipment-effects.ts'
import { NATIVE_HAGATHA_LAST_WORD_DAMAGE, NATIVE_HAGATHA_LAST_WORD_PRESENTATION_SCALE, NATIVE_HAGATHA_LAST_WORD_SACK_SUFFIXES, nativeHagathaBossDamageFactor } from '../core-kernels/native-hagatha-effects.ts'
import type { NativeBoastFailureProducer } from '../core-kernels/native-hub-npc.ts'
import { acknowledgeNativeHubNpcHint, resolveNativeBoast } from '../core-kernels/native-hub-npc.ts'
import { nativeHurricaneChargeTick } from '../core-kernels/native-hurricane.ts'
import type { NativeLootItem } from '../core-kernels/native-loot-items.ts'
import { NATIVE_LOOT_CARRIER_PLACEMENT_RADIUS, nativeLootModifiers } from '../core-kernels/native-loot.ts'
import { resolveNativeSkillDamageValue } from '../core-kernels/native-offensive-resolution.ts'
import { nativePrimarySkillProfile } from '../core-kernels/native-primary-skill-profile.ts'
import { createNativePuppetHit } from '../core-kernels/native-puppet-hit.ts'
import type { NativeRngState } from '../core-kernels/native-rng.ts'
import { createNativeRng, drawNativeFloat, drawNativeInteger } from '../core-kernels/native-rng.ts'
import type { NativeSecondarySimulationState, NativeSecondaryTargetEffectState, NativeSecondaryTickContext, NativeSecondaryTickResult } from '../core-kernels/native-secondary-abilities.ts'
import { activateNativeSecondaryBeltSkill, applyNativeSecondaryDazzle, applyNativeSecondaryEtherBurn, applyNativeSecondaryFireBurn, applyNativeSecondaryTargetEffect, applyNativeUnforgeCooldownRejuvenation, createNativeSecondarySimulation, emitNativePlayerScreenFlash, enrollNativeSecondaryPainterOwners, materializeNativePlayerFlashResponse, nativeSecondaryManaCeiling, nativeSecondaryManaReserve, nativeSecondaryTargetEffect, retainNativeSecondaryTargetEffects, removeNativeSecondaryOwner, resetNativeSecondaryWorld, spawnNativeScriptFires, stepNativeMindblastPresentation, stepNativeSecondaryAbilities, triggerNativePlayerMindblast } from '../core-kernels/native-secondary-abilities.ts'
import { NATIVE_GOLEM_PLACEMENT_RADIUS, NATIVE_GOLEM_RADIUS } from '../core-kernels/native-secondary-golem.ts'
import { captureNativeEtherDrainImage, pulseNativeEtherDrain } from '../core-kernels/native-secondary-abilities.ts'
import { createNativeDeathWeaponActor, stepNativeDeathWeaponActors } from '../core-kernels/native-death-animations.ts'
import { playerDeathEquipmentAppearance } from '../core-kernels/player-equipment-appearance.ts'
import { NATIVE_ETHER_DRAIN_CONSUMPTION_DISTANCE_SQUARED, NATIVE_ETHER_DRAIN_CORPSE_TIMER_TICKS } from '../core-kernels/native-ether-drain.ts'
import { NATIVE_SECONDARY_ABILITY_IDS, type NativeSecondaryAbilityId } from '../core-kernels/native-secondary-ability-contract.ts'
import { rollNativeStarterEquipmentAppearance } from '../core-kernels/native-starter-equipment.ts'
import type { NativeTutorialSurfaceAction } from '../core-kernels/native-tutorial.ts'
import { NATIVE_TUTORIAL_FIRES, acknowledgeNativeTutorialMovementInstruction, applyNativeTutorialSurfaceAction, nativeTutorialCameraBounds, nativeTutorialCameraLockSafetyClear, nativeTutorialForcedVelocity, nativeTutorialHostileScenePaused, nativeTutorialHudAccess, stepNativeTutorial } from '../core-kernels/native-tutorial.ts'
import type { DeferredNativeWorldManagerRegistrations, NativeWorldManagerOrder, NativeWorldManagerOrderState } from '../core-kernels/native-world-manager-order.ts'
import { createDeferredNativeWorldManagerRegistrations, createNativeWorldManagerOrder } from '../core-kernels/native-world-manager-order.ts'
import type { PlayerCharacterConfig, PlayerCharacterInput, PlayerCharacterState } from '../core-kernels/player-character.ts'
import { NATIVE_GAMEPLAY_VIEWPORT_WIDTH, PLAYER_CHARACTER_FOOTSTEP_TICK_INTERVAL, PLAYER_CHARACTER_MOVEMENT_TICK_SECONDS, PLAYER_CHARACTER_RADIUS, createIdlePlayerCharacterInput, createIdlePlayerPrimaryCast, createPlayerCharacter, playerCharacterFacing } from '../core-kernels/player-character.ts'
import { playerCollisionEnabledAfterCombatTick, playerMovementScale } from '../core-kernels/player-combat.ts'
import { NATIVE_FLASH_RESPONSE_RADIUS } from '../core-kernels/player-harmful-contact.ts'
import { NATIVE_PLAYER_STAFF_CAST_TWO_OVERLAY } from '../core-kernels/player-lighting.ts'
import type { PlayerLevelUpBarrierState, PlayerProgressionComponent, PlayerSkillBookComponent, PlayerStatBookComponent, SharedPlayerLevelMilestone } from '../core-kernels/player-progression.ts'
import { NATIVE_SKILL_CATALOG, applyNativeUnforgeFullRejuvenation, boneyardEnemyExperienceAward, drawNativePlayerCreationOfferSeed, grantNativeUnforgeMindDredge, nativeSkillCategory } from '../core-kernels/player-progression.ts'
import type { PrimarySpellTarget } from '../core-kernels/primary-spell-targeting.ts'
import { nativePrimaryViewBounds, nativePrimaryViewRayEndpoint } from '../core-kernels/primary-spell-targeting.ts'
import type { PrimarySpellSimulationState } from '../core-kernels/primary-spells.ts'
import { createPrimarySpellSimulation, removePrimarySpellOwner, stepPrimarySpells } from '../core-kernels/primary-spells.ts'
import type { Vector2 } from '../core-kernels/vector.ts'
import { reserveNativeHubFixedActorPainters } from '../hub-painter-order.ts'
import { finalizeAirWaterPlayerVisualActors, synchronizeAirWaterPlayerVisualActors } from './air-water-player-visual-system.ts'
import { canPlaceBoneyardBody, firstBoneyardLineObstruction, firstBoneyardPathBlockProgress, resolveBoneyardMovement, withBoneyardGateCollision } from './boneyard-collision.ts'
import { findBoneyardEnemyRoute } from './boneyard-enemy-navigation.ts'
import type { BoneyardLootEvent, BoneyardLootPickup } from './boneyard-loot-store.ts'
import { NATIVE_LOOT_EVENT_RETENTION_TICKS, activateBoneyardGoodie, boneyardGoodieKeyNeeded, nativeHagathaLastWordLoot, removeBoneyardLootActors } from './boneyard-loot-store.ts'
import { createBoneyardProjectileVisibility } from './boneyard-projectile-world.ts'
import { resolveBoneyardSpellCombat } from './boneyard-spell-combat.ts'
import { resolveBoneyardSpecialDeathPayload } from './spell-combat/special-death.ts'
import { createBoneyardWorld } from './boneyard-world-construction.ts'
import { createBoneyardWorldLightSampler } from './boneyard-world-light.ts'
import { applyBoneyardSecondaryEnemyKnockbacks, placePlayersInBoneyard, spawnPlayerCharacterInBoneyard } from './boneyard-world-placement.ts'
import type { BoneyardPlayerMovementContact, BoneyardWorldState } from './boneyard-world-state.ts'
import { boneyardPrimarySpellTargets, boneyardWorldSceneryTargets } from './boneyard-world-targets.ts'
import { stepBoneyardWorldTick } from './boneyard-world.ts'
import { removeCocoonOwner } from './enemies/cocoon.ts'
import { applyBoneyardStaffHeadingPerturbation, damageBoneyardEnemy } from './enemies/damage.ts'
import type { BoneyardEnemyAttributionObserver, BoneyardEnemyLethalObserver, BoneyardEnemyPlayerDamage, BoneyardEnemyReward, BoneyardEnemySemanticEvent } from './enemies/model.ts'
import { boneyardEnemyActorFlags, boneyardEnemyCollisionRadius } from './enemies/model.ts'
import type { HubStudentPopulationState } from './hub-students.ts'
import { registerHubStudentPopulationPainters } from './hub-students.ts'
import type { HubWorldState } from './hub-world.ts'
import { addHubParticipant, beginHubCollegeIntro, confirmHubCollegeIntroLoadout, createHubWorld, hubSpawnPoint, removeHubParticipant, stepHubWorldTick } from './hub-world.ts'
import { createNativeSecondaryTargetMembership, boneyardNativeSecondaryDampenCandidates, boneyardNativeSecondaryTarget, boneyardNativeSecondaryTargets, resolveBoneyardNativeSecondaryCombat, resolveBoneyardNativeTeleport, resolveNativeCollisionAdjustedPosition } from './native-secondary-world.ts'
import { applyBoneyardEtherDrainWorldAnimationForces, boneyardNativeEtherDrainTargets, boneyardNativeEtherDrainWorldAnimations, nativeEtherDrainCapturedImage } from './native-ether-drain-world.ts'
import { applyBoneyardEtherDrainForces } from './boneyard-world-placement.ts'
import { sealPlayerCombatInput } from './player-combat-input.ts'
import { applyPlayerContacts, finiteModMutation, gameWorldKey } from './player-contact-system.ts'
import { emitPlayerCharmLossFeedback, emitPlayerCheatDeathFeedback } from './boneyard-player-status.ts'
import type { PlayerEntityStore } from './player-entity-store.ts'
import { addPlayerEntity, applyPlayerEntityDamageX4Bonus, applyPlayerEntityHagathaPurchaseEffects, applyPlayerEntityHagathaRemovalEffects, applyPlayerEntityPotionEffect, applyPlayerEntitySkillChoice, autofillPlayerEntitySkillSelections, bindPlayerEntityBeltItem, bindPlayerEntitySkillQuickbar, coldSlowPlayerEntity, consumePlayerEntityWizardKey, createPlayerEntityStore, creditPlayerEntityLootGold, dazzlePlayerEntity, deferPlayerEntitySkillChoice, forcePlayerEntitySkillOfferIds, grantPlayerEntityBonusSkillChoice, grantPlayerEntityExperience, grantSharedPlayerEntityExperience, importPlayerEntity, increaseRandomPlayerEntitySkill, insertPlayerEntityLootItem, playerBeltAt, playerCharacterAt, playerCharacterRecords, playerEconomyAt, playerEntityCanAcceptInput, playerEntityCanCast, playerEntityIndex, playerEntityMovementScale, playerLightingAt, playerProgressionAt, playerSkillBookAt, playerSkillDerivedStatsAt, playerSkillRuntimeAt, playerStatBookAt, poisonPlayerEntity, preparePlayerEntityTutorialLoadout, refreshPlayerEntityHagathaSkillEffects, removePlayerEntity, replacePlayerCharacter, replacePlayerCharacterRecords, replacePlayerEconomy, replacePlayerEntitySkillChoiceWithMod, replacePlayerLoadout, replacePlayerPainterRegistration, rerollPlayerEntitySkillOffer, resetPlayerEntitiesForNewRun, respawnPlayerEntityAt, restorePlayerEntityHealth, restorePlayerEntityMana, selectPlayerEntityConcentrationSkill, selectPlayerEntityConcentrationSlot, selectPlayerEntityPrimarySkill, setPlayerDeathWeaponPainterRegistration, setPlayerEntityAutomaticSkillChoice, setPlayerEntityMana, setPlayerEntityMindstar, setPlayerEntitySpectating, stepPlayerEntityCombatTick, stepPlayerEntityOverlayLightingTick, synchronizePlayerEntityLevelMilestone, tryDebitPlayerEntityMana, unlockPlayerEntityAdvancedSkill } from './player-entity-store.ts'
import { synchronizePlayerHardenEffects } from './player-harden-effects.ts'
import { stepPlayerStaffCombatSystem } from './player-staff-combat-system.ts'
import { stepPlayerEntityRescueProtectionTick } from './player-entity-store.ts'
import { damagePlayerEntityWithResult } from './player-entity-store.ts'
import { spawnNativePlayerRescueShockwave } from '../core-kernels/native-secondary-abilities.ts'
import { recordNativeSecondaryCameraDisplacement, type NativeSecondaryCameraDisplacement } from '../core-kernels/native-secondary-abilities.ts'
import { moveBoneyardKnockbackAreaTarget } from './boneyard-world-placement.ts'
import type { RegisterNativeWorldPainter } from '../core-kernels/native-world-manager-order.ts'
export type PlayerId = string

export type GameWorldState = HubWorldState | BoneyardWorldState

export interface GameSimulationState {
  accumulatorSeconds: number
  combatRng: NativeRngState
  enhancedEffects: boolean
  hallOfFameClockStartedAtTick: number
  inventoryDyeSessions: Readonly<Record<PlayerId, NativeInventoryDyeSession>>
  levelUpBarrier: PlayerLevelUpBarrierState | null
  worldManagerOrder: NativeWorldManagerOrderState
  modEffects: readonly GameSimulationModEffect[]
  nextLevelUpBarrierId: number
  nextModConsumableUseId: number
  playerEntities: PlayerEntityStore
  gameRng: NativeRngState
  primarySpells: PrimarySpellSimulationState
  secondaryAbilities: NativeSecondarySimulationState
  screenFlashes: NativeScreenFlashState
  run: GameRunLifecycleState
  tick: number
  world: GameWorldState
}

export interface DetachedGameSimulationPlayer {
  readonly hallOfFameRun: NativeHallOfFameRunState
  readonly playerEntities: PlayerEntityStore
  readonly playerId: PlayerId
  readonly runId: string
}

export interface DetachedGameSimulationPlayerTransaction {
  readonly detached: DetachedGameSimulationPlayer
  readonly state: GameSimulationState
}

export interface GameSimulationOptions {
  combatRngSeed?: number
  enhancedEffects?: boolean
  hubSkorchaHiddenTicks?: number
  hubSkorchaVisibleTicks?: number
  hubStudentPopulation?: HubStudentPopulationState
  hubTraderAnimationSeed?: number
  initialPlayerExperience?: number
  gameRngSeed?: number
}

export interface GameSimulationInventoryActionResult {
  readonly accepted: boolean
  readonly modConsumption: GameSimulationModConsumption | null
  readonly reason: HubEconomyRejection | 'service-unavailable' | null
  readonly state: GameSimulationState
}

export type PlayerCharacterInputs = Readonly<Record<PlayerId, PlayerCharacterInput>>

export interface GameSimulationTickOptions {
  readonly attributionObserver?: BoneyardEnemyAttributionObserver
  readonly collegeIntroReadyPlayerIds?: ReadonlySet<PlayerId>
  readonly enemySpawnIntents?: readonly BoneyardEnemySpawnIntent[]
  readonly extensions?: GameSimulationExtensions
}

export interface GameSimulationModEffect {
  readonly color: readonly [number, number, number, number]
  readonly contentId: string
  readonly expiresTick: number
  readonly playerId: string
  readonly startedTick: number
  readonly useId: number
}

export interface GameSimulationModConsumption {
  readonly content: ModConsumableContent
  readonly playerId: string
  readonly tick: number
  readonly useId: number
}

export interface GameSimulationDamageFilterInput {
  readonly amount: number
  readonly damageKind: 'magic' | 'physical' | 'poison'
  readonly sourceActorId: number | null
  readonly targetPlayerId: string
  readonly tick: number
}

export interface GameSimulationManaFilterInput {
  readonly currentMana: number
  readonly delta: number
  readonly maximumMana: number
  readonly playerId: string
  readonly source: 'enemy-contact' | 'overload' | 'passive-recovery' | 'primary-cast' | 'secondary-cast' | 'stock-orb' | 'stock-potion'
  readonly tick: number
}

export interface GameSimulationExtensions {
  createLootItems(input: Readonly<{
    actorSeed: number
    enemyToken: import('../core-kernels/boneyard-wave-schema.ts').BoneyardWaveEnemyToken
  }>): readonly HubInventoryItem[]
  filterDamage(input: GameSimulationDamageFilterInput): number
  filterMana(input: GameSimulationManaFilterInput): number
  hasConsumable(contentId: string): boolean
  resolveBoast?(selection: BoastSelection): BoastDefinition | null
}

export const DEFAULT_PLAYER_ID = 'local-player'
export const GAME_FIXED_TICK_SECONDS = PLAYER_CHARACTER_MOVEMENT_TICK_SECONDS
export const GAME_TICK_RATE = 1 / GAME_FIXED_TICK_SECONDS
export const BONEYARD_ENEMY_EVENT_LANE_CAPACITY = 512
export const BONEYARD_ENEMY_EVENT_RETENTION_TICKS = GAME_TICK_RATE
export const DEFAULT_PLAYER_CHARACTER_CONFIG: PlayerCharacterConfig = {
  discipline: 'arcane',
  displayName: 'Helvidius',
  element: 'ether',
}

export function createGameSimulation(
  characters: Readonly<Record<PlayerId, PlayerCharacterConfig>> = {
    [DEFAULT_PLAYER_ID]: DEFAULT_PLAYER_CHARACTER_CONFIG,
  },
  options: GameSimulationOptions = {},
): GameSimulationState {
  const worldManagerOrder = createNativeWorldManagerOrder()
  reserveNativeHubFixedActorPainters(worldManagerOrder)
  let world = createHubWorld(Object.keys(characters), {
    skorchaHiddenTicks: options.hubSkorchaHiddenTicks,
    skorchaVisibleTicks: options.hubSkorchaVisibleTicks,
    studentPopulation: options.hubStudentPopulation,
    traderAnimationSeed: options.hubTraderAnimationSeed,
  })
  let playerEntities = createPlayerEntityStore()
  let gameRng = createNativeRng(options.gameRngSeed ?? 0)
  for (const [playerId, config] of Object.entries(characters)) {
    const draw = drawNativePlayerCreationOfferSeed(gameRng)
    gameRng = draw.rng
    playerEntities = addPlayerEntity(
      playerEntities,
      playerId,
      config,
      createPlayerCharacter(config, hubSpawnPoint()),
      draw.seed,
      worldManagerOrder.register('actor'),
    )
  }
  world = {
    ...world,
    studentPopulation: registerHubStudentPopulationPainters(
      world.studentPopulation,
      worldManagerOrder.register,
    ),
  }
  if (options.initialPlayerExperience !== undefined) {
    for (const { playerId } of playerEntities.identities) {
      const granted = grantPlayerEntityExperience(
        playerEntities,
        playerId,
        options.initialPlayerExperience,
        gameRng,
      )
      playerEntities = granted.store
      gameRng = granted.rng
    }
  }
  const participantIds = stableExistingPlayerIds(
    playerEntities,
    playerEntities.identities.map(({ playerId }) => playerId),
  )
  const pendingPlayerIds = pendingOfferPlayerIds(playerEntities, participantIds)
  const milestoneSourceId = pendingPlayerIds[0] ?? null
  const milestoneSource = milestoneSourceId === null
    ? null
    : playerProgressionAt(playerEntities, milestoneSourceId)
  const levelUpBarrier = milestoneSourceId === null || milestoneSource === null
    ? null
    : createLevelUpBarrier(
        1,
        milestoneSourceId,
        milestoneSource.experience,
        milestoneSource.level,
        participantIds,
        pendingPlayerIds,
        null,
      )
  return {
    accumulatorSeconds: 0,
    combatRng: createNativeRng(options.combatRngSeed ?? 0),
    enhancedEffects: options.enhancedEffects ?? true,
    hallOfFameClockStartedAtTick: 0,
    inventoryDyeSessions: {},
    levelUpBarrier,
    worldManagerOrder: worldManagerOrder.state(),
    modEffects: Object.freeze([]),
    nextLevelUpBarrierId: levelUpBarrier === null ? 1 : 2,
    nextModConsumableUseId: 1,
    playerEntities,
    gameRng,
    primarySpells: createPrimarySpellSimulation(),
    secondaryAbilities: createNativeSecondarySimulation(),
    screenFlashes: createNativeScreenFlashes(),
    run: createGameRunLifecycle(),
    tick: 0,
    world,
  }
}

export function addPlayerCharacter(
  state: GameSimulationState,
  playerId: PlayerId,
  config: PlayerCharacterConfig,
): GameSimulationState {
  if (playerEntityIndex(state.playerEntities, playerId) >= 0) return state
  const world = state.world.kind === 'hub'
    ? addHubParticipant(state.world, playerId)
    : {
        ...state.world,
        hallOfFameRuns: {
          ...state.world.hallOfFameRuns,
          [playerId]: createNativeHallOfFameRun(state.hallOfFameClockStartedAtTick),
        },
      }
  const draw = drawNativePlayerCreationOfferSeed(state.gameRng)
  const worldManagerOrder = createNativeWorldManagerOrder(state.worldManagerOrder)
  const playerEntities = addPlayerEntity(
    state.playerEntities,
    playerId,
    config,
    spawnPlayerForWorld(state.world, config),
    draw.seed,
    worldManagerOrder.register('actor'),
  )
  return {
    ...state,
    worldManagerOrder: worldManagerOrder.state(),
    playerEntities,
    gameRng: draw.rng,
    run: synchronizeGameRunParticipants(
      state.run,
      playerEntities.identities.map(({ playerId: id }) => id),
    ),
    world,
  }
}

export function armGameSimulationCollegeIntro(
  state: GameSimulationState,
  playerId: PlayerId,
): GameSimulationState {
  if (state.world.kind !== 'hub' || state.run.phase !== 'hub') return state
  const economy = playerEconomyAt(state.playerEntities, playerId)
  const player = playerCharacterAt(state.playerEntities, playerId)
  const participant = state.world.participants[playerId]
  if (!economy?.collegeIntroPending || !player || !participant) return state
  const progression = playerProgressionAt(state.playerEntities, playerId)
  if (!progression) return state
  const appearance = rollNativeStarterEquipmentAppearance(
    createNativeRng(progression.offerSeed),
    'college',
  )
  const economyWithAppearance = applyNativeStarterEquipmentAppearance(economy, appearance)
  const playerEntitiesWithAppearance = economyWithAppearance === economy
    ? state.playerEntities
    : replacePlayerEconomy(state.playerEntities, playerId, economyWithAppearance)
  const collegeIntroAlreadyPassed = participant.collegeIntro === null
    && (participant.region !== 'courtyard' || participant.transition !== null)
  const world = collegeIntroAlreadyPassed
    ? state.world
    : beginHubCollegeIntro(state.world, playerId)
  if (world === state.world) {
    const resetPrimaryCast = participant.collegeIntro !== null
      || (
        hubCollegeAdmissionPrimaryUnset(participant, true)
        && player.primaryCast.selectedPrimaryId !== -1
      )
    if (!resetPrimaryCast) {
      return playerEntitiesWithAppearance === state.playerEntities
        ? state
        : { ...state, playerEntities: playerEntitiesWithAppearance }
    }
    return {
      ...state,
      playerEntities: replacePlayerCharacter(
        playerEntitiesWithAppearance,
        playerId,
        { ...player, primaryCast: createIdlePlayerPrimaryCast() },
      ),
    }
  }
  const character = {
    ...createPlayerCharacter(player.config, NATIVE_COLLEGE_COURTYARD_PATH[0]),
    ...playerCharacterFacing(nativeCollegePathHeadingDegrees(
      'courtyard-walk',
      0,
      NATIVE_COLLEGE_COURTYARD_PATH[0],
    )),
  }
  return {
    ...state,
    playerEntities: replacePlayerCharacter(
      playerEntitiesWithAppearance,
      playerId,
      character,
    ),
    world,
  }
}

export function declineGameSimulationTutorial(
  state: GameSimulationState,
  playerId: PlayerId,
): GameSimulationState {
  if (state.world.kind !== 'hub' || state.run.phase !== 'hub') return state
  const economy = playerEconomyAt(state.playerEntities, playerId)
  const participant = state.world.participants[playerId]
  if (
    !economy?.tutorialPending
    || !economy.collegeIntroPending
    || !participant
    || participant.region !== 'courtyard'
    || participant.transition !== null
    || participant.collegeIntro !== null
  ) return state
  return {
    ...state,
    playerEntities: replacePlayerEconomy(state.playerEntities, playerId, {
      ...economy,
      collegeIntroPending: false,
      revision: economy.revision + 1,
      tutorialPending: false,
    }),
  }
}

export function completedGameSimulationCollegeIntroPlayerIds(
  previous: GameSimulationState,
  current: GameSimulationState,
): readonly PlayerId[] {
  return previous.playerEntities.identities.flatMap(({ playerId }) => (
    playerEconomyAt(previous.playerEntities, playerId)?.collegeIntroPending === true
    && playerEconomyAt(current.playerEntities, playerId)?.collegeIntroPending === false
      ? [playerId]
      : []
  ))
}

export function removePlayerCharacter(
  state: GameSimulationState,
  playerId: PlayerId,
): GameSimulationState {
  if (playerEntityIndex(state.playerEntities, playerId) < 0) return state
  const playerEntities = removePlayerEntity(state.playerEntities, playerId)
  const levelUpBarrier = removeLevelUpBarrierParticipant(
    state.levelUpBarrier,
    playerId,
  )
  const world = state.world.kind === 'hub'
    ? removeHubParticipant(state.world, playerId)
    : {
        ...state.world,
        enemies: removeCocoonOwner(state.world.enemies, playerId),
        hallOfFameRuns: Object.fromEntries(Object.entries(
          state.world.hallOfFameRuns,
        ).filter(([id]) => id !== playerId)),
      }
  return {
    ...state,
    inventoryDyeSessions: closeGameSimulationInventoryDyeSession(state, playerId).inventoryDyeSessions,
    levelUpBarrier,
    playerEntities,
    primarySpells: removePrimarySpellOwner(state.primarySpells, playerId),
    secondaryAbilities: retainNativeSecondaryTargetEffects(
      removeNativeSecondaryOwner(state.secondaryAbilities, playerId), createNativeSecondaryTargetMembership(world),
    ),
    run: synchronizeGameRunParticipants(
      state.run,
      playerEntities.identities.map(({ playerId: id }) => id),
    ),
    world,
  }
}

export function detachGameSimulationPlayer(
  state: GameSimulationState,
  playerId: PlayerId,
): DetachedGameSimulationPlayer {
  if (
    state.world.kind !== 'boneyard'
    || state.run.phase !== 'active'
    || state.run.runId === null
  ) throw new Error('active-run detach requires a live Boneyard')
  const hallOfFameRun = state.world.hallOfFameRuns[playerId]
  if (!hallOfFameRun) throw new Error(`active-run detach has no Hall row for ${playerId}`)
  const selected = partitionGameSimulationPlayers(state, [playerId]).selected
  return Object.freeze({
    hallOfFameRun,
    playerEntities: selected.playerEntities,
    playerId,
    runId: state.run.runId,
  })
}

export function rejoinGameSimulationPlayer(
  target: GameSimulationState,
  detached: DetachedGameSimulationPlayer,
  playerId: PlayerId,
  milestone: SharedPlayerLevelMilestone | null,
  resolveModBoast?: BoastResolver,
): GameSimulationState {
  if (
    target.world.kind !== 'boneyard'
    || target.run.phase !== 'active'
    || target.run.runId === null
    || detached.runId !== target.run.runId
    || detached.runId !== target.world.runId
  ) throw new Error('active-run rejoin requires one matching live Boneyard')
  if (
    playerEntityIndex(target.playerEntities, playerId) >= 0
    || detached.playerId !== playerId
    || detached.playerEntities.identities.length !== 1
    || detached.playerEntities.identities[0]?.playerId !== playerId
  ) throw new Error('active-run rejoin requires one detached matching player')

  const detachedProgression = playerProgressionAt(detached.playerEntities, playerId)
  const detachedLighting = playerLightingAt(detached.playerEntities, playerId)
  const config = detached.playerEntities.configs[0]
  if (!detachedProgression || !detachedLighting || !config) {
    throw new Error('active-run rejoin detached player state is incomplete')
  }
  if (milestone !== null) {
    const expectedCrossedLevels = Array.from(
      { length: milestone.level - detachedProgression.level },
      (_, index) => detachedProgression.level + index + 1,
    )
    if (
      milestone.level < detachedProgression.level
      || expectedCrossedLevels.length !== milestone.crossedLevels.length
      || expectedCrossedLevels.some((level, index) => level !== milestone.crossedLevels[index])
    ) throw new Error('active-run rejoin level milestone is inconsistent')
  }

  const worldManagerOrder = createNativeWorldManagerOrder(target.worldManagerOrder)
  const lightRegistration = worldManagerOrder.register('actor')
  const futureHit = detachedProgression.hitFeedback.tick > target.tick
  const futureDamage = detachedProgression.lastDamageTick !== null
    && detachedProgression.lastDamageTick > target.tick
  const importedProgression = futureHit || futureDamage
    ? {
        ...detachedProgression,
        hitFeedback: futureHit
          ? createNativePuppetHit(target.tick)
          : detachedProgression.hitFeedback,
        lastDamageTick: futureDamage
          ? null
          : detachedProgression.lastDamageTick,
      }
    : detachedProgression
  let playerEntities = importPlayerEntity(
    target.playerEntities,
    { ...detached.playerEntities, progressions: [importedProgression] },
    playerId,
    playerId,
    lightRegistration,
    spawnPlayerCharacterInBoneyard(config, target.world),
  )
  if (detachedLighting.deathWeaponPainterRegistration !== null) {
    playerEntities = setPlayerDeathWeaponPainterRegistration(
      playerEntities,
      playerId,
      worldManagerOrder.register('actor'),
    )
  }
  let gameRng = target.gameRng
  if (milestone !== null && milestone.crossedLevels.length > 0) {
    const synchronized = synchronizePlayerEntityLevelMilestone(
      playerEntities,
      playerId,
      milestone,
      gameRng,
    )
    playerEntities = synchronized.store
    gameRng = synchronized.rng
  }
  const automatic = assignAutomaticSkillChoices(
    playerEntities,
    [playerId],
    gameRng,
    resolveModBoast,
  )
  playerEntities = automatic.store

  const participantIds = stableExistingPlayerIds(
    playerEntities,
    playerEntities.identities.map(({ playerId: id }) => id),
  )
  const pendingPlayerIds = pendingOfferPlayerIds(playerEntities, participantIds)
  const existingBarrier = target.levelUpBarrier
  const progression = playerProgressionAt(playerEntities, playerId)!
  const barrierMilestone = milestone ?? {
    crossedLevels: Object.freeze([]),
    experience: progression.experience,
    level: progression.level,
  }
  const levelUpBarrier = pendingPlayerIds.length === 0
    ? null
    : existingBarrier === null
      ? createLevelUpBarrier(
          target.nextLevelUpBarrierId,
          playerId,
          barrierMilestone.experience,
          barrierMilestone.level,
          participantIds,
          pendingPlayerIds,
          target.run.runId,
        )
      : Object.freeze({
          ...existingBarrier,
          milestoneExperience: Math.max(
            existingBarrier.milestoneExperience,
            barrierMilestone.experience,
          ),
          milestoneLevel: Math.max(existingBarrier.milestoneLevel, barrierMilestone.level),
          participantIds,
          pendingPlayerIds,
        })
  return {
    ...target,
    gameRng: automatic.rng,
    levelUpBarrier,
    worldManagerOrder: worldManagerOrder.state(),
    nextLevelUpBarrierId: existingBarrier === null && levelUpBarrier !== null
      ? target.nextLevelUpBarrierId + 1
      : target.nextLevelUpBarrierId,
    playerEntities,
    run: synchronizeGameRunParticipants(
      target.run,
      playerEntities.identities.map(({ playerId: id }) => id),
    ),
    world: {
      ...target.world,
      hallOfFameRuns: {
        ...target.world.hallOfFameRuns,
        [playerId]: detached.hallOfFameRun,
      },
    },
  }
}

export function synchronizeDetachedGameSimulationPlayer(
  target: GameSimulationState,
  detached: DetachedGameSimulationPlayer,
  milestone: SharedPlayerLevelMilestone,
  resolveModBoast?: BoastResolver,
): DetachedGameSimulationPlayerTransaction {
  return commitDetachedGameSimulationPlayerTransaction(
    target,
    rejoinGameSimulationPlayer(target, detached, detached.playerId, milestone, resolveModBoast),
    detached.playerId,
  )
}

export function selectDetachedGameSimulationPlayerSkill(
  target: GameSimulationState,
  detached: DetachedGameSimulationPlayer,
  selection: { choiceIndex: number; offerSequence: number; skillId: number },
  resolveModBoast?: BoastResolver,
): DetachedGameSimulationPlayerTransaction | null {
  const staged = rejoinGameSimulationPlayer(
    target,
    detached,
    detached.playerId,
    null,
    resolveModBoast,
  )
  const selected = selectGameSimulationPlayerSkill(staged, detached.playerId, selection, resolveModBoast)
  return selected === null
    ? null
    : commitDetachedGameSimulationPlayerTransaction(target, selected, detached.playerId)
}

export function rerollDetachedGameSimulationPlayerSkill(
  target: GameSimulationState,
  detached: DetachedGameSimulationPlayer,
  offerSequence: number,
  resolveModBoast?: BoastResolver,
): DetachedGameSimulationPlayerTransaction | null {
  const staged = rejoinGameSimulationPlayer(
    target,
    detached,
    detached.playerId,
    null,
    resolveModBoast,
  )
  const rerolled = rerollGameSimulationPlayerSkill(staged, detached.playerId, offerSequence)
  return rerolled === null
    ? null
    : commitDetachedGameSimulationPlayerTransaction(target, rerolled, detached.playerId)
}

export function saveDetachedGameSimulationPlayerSkill(
  target: GameSimulationState,
  detached: DetachedGameSimulationPlayer,
  offerSequence: number,
  resolveModBoast?: BoastResolver,
): DetachedGameSimulationPlayerTransaction | null {
  const staged = rejoinGameSimulationPlayer(
    target,
    detached,
    detached.playerId,
    null,
    resolveModBoast,
  )
  const saved = saveGameSimulationPlayerSkill(staged, detached.playerId, offerSequence)
  return saved === null
    ? null
    : commitDetachedGameSimulationPlayerTransaction(target, saved, detached.playerId)
}

export function projectDetachedGameSimulationPlayer(
  target: GameSimulationState,
  detached: DetachedGameSimulationPlayer,
  resolveModBoast?: BoastResolver,
): GameSimulationState {
  return rejoinGameSimulationPlayer(
    target,
    detached,
    detached.playerId,
    null,
    resolveModBoast,
  )
}

function commitDetachedGameSimulationPlayerTransaction(
  target: GameSimulationState,
  staged: GameSimulationState,
  playerId: PlayerId,
): DetachedGameSimulationPlayerTransaction {
  return {
    detached: detachGameSimulationPlayer(staged, playerId),
    state: {
      ...target,
      gameRng: staged.gameRng,
      secondaryAbilities: {
        ...target.secondaryAbilities,
        rng: staged.secondaryAbilities.rng,
      },
    },
  }
}

export function partitionGameSimulationPlayers(
  state: GameSimulationState,
  selectedPlayerIds: readonly PlayerId[],
): Readonly<{ remaining: GameSimulationState; selected: GameSimulationState }> {
  const selectedSet = new Set(selectedPlayerIds)
  if (
    selectedSet.size !== selectedPlayerIds.length
    || selectedPlayerIds.some((playerId) => playerEntityIndex(state.playerEntities, playerId) < 0)
  ) throw new Error('game simulation partition requires unique existing players')
  let selected = state
  let remaining = state
  for (const { playerId } of state.playerEntities.identities) {
    if (selectedSet.has(playerId)) remaining = removePlayerCharacter(remaining, playerId)
    else selected = removePlayerCharacter(selected, playerId)
  }
  return { remaining, selected }
}

export function mergeGameSimulationPlayersIntoHub(
  target: GameSimulationState,
  source: GameSimulationState,
): GameSimulationState {
  if (target.world.kind !== 'hub' || source.world.kind !== 'hub') {
    throw new Error('game simulation merge requires two Hub worlds')
  }
  const worldManagerOrder = createNativeWorldManagerOrder(target.worldManagerOrder)
  let playerEntities = target.playerEntities
  let world = target.world
  for (const { playerId } of source.playerEntities.identities) {
    if (playerEntityIndex(playerEntities, playerId) >= 0) {
      throw new Error(`Hub already contains player ${playerId}`)
    }
    const participant = source.world.participants[playerId]
    if (!participant) throw new Error(`source Hub participant ${playerId} is missing`)
    playerEntities = importPlayerEntity(
      playerEntities,
      source.playerEntities,
      playerId,
      playerId,
      worldManagerOrder.register('actor'),
    )
    world = addHubParticipant(world, playerId, participant)
  }
  return {
    ...target,
    worldManagerOrder: worldManagerOrder.state(),
    playerEntities,
    world,
  }
}

export function enterBoneyardWorld(
  state: GameSimulationState,
  loaded: LoadedBoneyard,
): GameSimulationState {
  if (state.levelUpBarrier !== null) {
    throw new Error('cannot enter a Boneyard during a level-up barrier')
  }
  const worldManagerOrder = createNativeWorldManagerOrder()
  const playerLightRegistrations = Object.fromEntries(
    state.playerEntities.identities.map(({ playerId }) => [
      playerId,
      worldManagerOrder.register('actor'),
    ]),
  )
  const baseWorld = createBoneyardWorld(loaded)
  const lanternLightRegistration = loaded.scene.solomonDig === null
    ? null
    : worldManagerOrder.register('actor')
  const solomonPainterRegistration = loaded.scene.solomonDig === null
    ? null
    : worldManagerOrder.register('actor')
  const tutorialProfileEconomy = baseWorld.tutorial === null
    ? null
    : playerEconomyAt(
        state.playerEntities,
        state.playerEntities.identities[0]?.playerId ?? '',
      )
  const world: BoneyardWorldState = {
    ...baseWorld,
    hallOfFameRuns: Object.fromEntries(state.playerEntities.identities.map(({ playerId }) => [
      playerId,
      createNativeHallOfFameRun(state.hallOfFameClockStartedAtTick),
    ])),
    lanternLightRegistration,
    solomonPainterRegistration,
    tutorialProfileEconomy: tutorialProfileEconomy === null
      ? null
      : tutorialProfileEconomy.collegeIntroPending
        ? tutorialProfileEconomy
        : {
            ...tutorialProfileEconomy,
            collegeIntroPending: true,
            revision: tutorialProfileEconomy.revision + 1,
          },
  }
  const placements = placePlayersInBoneyard(playerCharacterRecords(state.playerEntities), world)
  let playerEntities = clearPlayerEntityMindstars(resetPlayerEntitiesForNewRun(
    state.playerEntities,
    placements,
    playerLightRegistrations,
    { preserveConcentrations: true },
  ))
  if (world.tutorial !== null) {
    if (playerEntities.identities.length !== 1) {
      throw new Error('the stock Tutorial requires exactly one authoritative player')
    }
    for (const { playerId } of playerEntities.identities) {
      playerEntities = preparePlayerEntityTutorialLoadout(playerEntities, playerId)
    }
  }
  let secondaryAbilities = resetNativeSecondaryWorld(state.secondaryAbilities)
  if (world.tutorial !== null) {
    secondaryAbilities = spawnNativeScriptFires(
      secondaryAbilities,
      playerEntities.identities[0]!.playerId,
      `boneyard:${world.runId}`,
      NATIVE_TUTORIAL_FIRES,
      worldManagerOrder.register,
    )
  }
  return {
    ...state,
    levelUpBarrier: null,
    inventoryDyeSessions: {},
    worldManagerOrder: worldManagerOrder.state(),
    modEffects: Object.freeze([]),
    playerEntities,
    primarySpells: createPrimarySpellSimulation(),
    screenFlashes: resetNativeScreenFlashes(state.screenFlashes),
    secondaryAbilities,
    run: startGameRun(
      state.run,
      loaded.runId,
      state.playerEntities.identities.map(({ playerId }) => playerId),
    ),
    world,
  }
}

export function returnGameSimulationToHub(state: GameSimulationState): GameSimulationState {
  const hubSeed = drawNativeInteger(state.gameRng, 0x40000000)
  const worldManagerOrder = createNativeWorldManagerOrder()
  reserveNativeHubFixedActorPainters(worldManagerOrder)
  let world = createHubWorld(
    state.playerEntities.identities.map(({ playerId }) => playerId),
    {
      traderAnimationSeed: hubSeed.value,
    },
  )
  const playerLightRegistrations = Object.fromEntries(
    state.playerEntities.identities.map(({ playerId }) => [
      playerId,
      worldManagerOrder.register('actor'),
    ]),
  )
  world = {
    ...world,
    studentPopulation: registerHubStudentPopulationPainters(
      world.studentPopulation,
      worldManagerOrder.register,
    ),
  }
  const placements = Object.fromEntries(state.playerEntities.identities.map(({ playerId }, index) => {
    const config = state.playerEntities.configs[index]!
    return [playerId, createPlayerCharacter(config, hubSpawnPoint())]
  }))
  return {
    ...state,
    gameRng: hubSeed.state,
    inventoryDyeSessions: {},
    modEffects: Object.freeze([]),
    levelUpBarrier: null,
    worldManagerOrder: worldManagerOrder.state(),
    playerEntities: clearPlayerEntityMindstars(resetPlayerEntitiesForNewRun(
      state.playerEntities,
      placements,
      playerLightRegistrations,
    )),
    primarySpells: createPrimarySpellSimulation(),
    screenFlashes: resetNativeScreenFlashes(state.screenFlashes),
    secondaryAbilities: resetNativeSecondaryWorld(state.secondaryAbilities),
    run: createGameRunLifecycle(),
    world,
  }
}

function enterPostRunLoadout(
  state: GameSimulationState,
  run: GameRunLifecycleState,
): GameSimulationState {
  if (run.phase !== 'loadout') {
    throw new Error('post-run loadout requires a completed Game Over fade')
  }
  const hubSeed = drawNativeInteger(state.gameRng, 0x40000000)
  const worldManagerOrder = createNativeWorldManagerOrder()
  reserveNativeHubFixedActorPainters(worldManagerOrder)
  let world = createHubWorld(
    state.playerEntities.identities.map(({ playerId }) => playerId),
    {
      traderAnimationSeed: hubSeed.value,
    },
  )
  const playerLightRegistrations = Object.fromEntries(
    state.playerEntities.identities.map(({ playerId }) => [
      playerId,
      worldManagerOrder.register('actor'),
    ]),
  )
  world = {
    ...world,
    studentPopulation: registerHubStudentPopulationPainters(
      world.studentPopulation,
      worldManagerOrder.register,
    ),
  }
  const placements = Object.fromEntries(state.playerEntities.identities.map(({ playerId }, index) => {
    const config = state.playerEntities.configs[index]!
    return [playerId, createPlayerCharacter(config, hubSpawnPoint())]
  }))
  let playerEntities = resetPlayerEntitiesForNewRun(
    state.playerEntities,
    placements,
    playerLightRegistrations,
  )
  playerEntities = clearPlayerEntityMindstars(playerEntities)
  for (const { playerId } of playerEntities.identities) {
    const economy = gameSimulationDurableProfileEconomy(state, playerId)
    playerEntities = replacePlayerEconomy(playerEntities, playerId, economy)
  }
  let next: GameSimulationState = {
    ...state,
    gameRng: hubSeed.state,
    hallOfFameClockStartedAtTick: state.tick,
    levelUpBarrier: null,
    worldManagerOrder: worldManagerOrder.state(),
    modEffects: Object.freeze([]),
    playerEntities,
    primarySpells: createPrimarySpellSimulation(),
    screenFlashes: resetNativeScreenFlashes(state.screenFlashes),
    secondaryAbilities: resetNativeSecondaryWorld(state.secondaryAbilities),
    run,
    world,
  }
  const tutorialCollegeIntro = state.world.kind === 'boneyard'
    && state.world.tutorial !== null
    && playerEntities.identities.some(({ playerId }) => (
      playerEconomyAt(playerEntities, playerId)?.collegeIntroPending === true
    ))
  if (tutorialCollegeIntro) {
    next = {
      ...next,
      run: continuePostRunToCollegeIntro(run)!,
    }
    for (const { playerId } of playerEntities.identities) {
      next = armGameSimulationCollegeIntro(next, playerId)
    }
  }
  return next
}

export function gameSimulationDurableProfileEconomy(
  state: GameSimulationState,
  playerId: PlayerId,
): HubEconomyState {
  const economy = playerEconomyAt(state.playerEntities, playerId)
  const player = playerCharacterAt(state.playerEntities, playerId)
  if (!economy || !player) throw new Error(`game simulation has no profile owner ${playerId}`)
  if (state.world.kind === 'boneyard' && state.world.tutorial !== null) {
    if (state.world.tutorialProfileEconomy === null) {
      throw new Error('Tutorial profile baseline is absent')
    }
    const tutorialCompleted = state.run.phase === 'game-over'
      || state.run.phase === 'loadout'
    if (!tutorialCompleted) return state.world.tutorialProfileEconomy
    return {
      ...state.world.tutorialProfileEconomy,
      revision: Math.max(
        state.world.tutorialProfileEconomy.revision,
        economy.revision,
      ) + 1,
      tutorialPending: false,
    }
  }
  if (state.run.phase === 'loadout' && state.world.kind === 'hub') return economy
  const completedRun = state.world.kind === 'boneyard'
    && (state.run.phase === 'game-over' || state.run.phase === 'loadout')
  const corpseConsumed = playerProgressionAt(state.playerEntities, playerId)?.corpseConsumed ?? false
  const lastWord = completedRun && !corpseConsumed && economy.ownedPerkSelectors.includes(12)
  return archiveCompletedRunEconomy(economy, {
    displayName: player.config.displayName,
    groundGold: lastWord && state.world.kind === 'boneyard'
      ? state.world.loot.actors
          .filter(actor => actor.kind === 'gold')
          .reduce((total, actor) => total + actor.amount, 0)
      : 0,
    groundItems: lastWord && state.world.kind === 'boneyard'
      ? state.world.loot.actors.flatMap(actor => (
          actor.kind === 'sack' && actor.item ? [actor.item] : []
        ))
      : [],
    starterElement: player.config.element,
    transferCarriedItems: completedRun && !corpseConsumed,
  })
}

export function gameSimulationRetiredWizardEconomy(
  state: GameSimulationState,
  playerId: PlayerId,
): HubEconomyState {
  const economy = playerEconomyAt(state.playerEntities, playerId)
  const player = playerCharacterAt(state.playerEntities, playerId)
  if (!economy || !player) throw new Error(`game simulation has no profile owner ${playerId}`)
  if (state.world.kind === 'boneyard' && state.world.tutorial !== null) {
    if (state.world.tutorialProfileEconomy === null) {
      throw new Error('Tutorial profile baseline is absent')
    }
    return state.world.tutorialProfileEconomy
  }
  return archiveCompletedRunEconomy(economy, {
    displayName: player.config.displayName,
    groundGold: 0,
    groundItems: [],
    starterElement: player.config.element,
    transferCarriedItems: true,
  })
}

export function confirmGameSimulationLoadout(
  state: GameSimulationState,
  playerId: PlayerId,
  selection: Pick<PlayerCharacterConfig, 'discipline' | 'displayName' | 'element'>,
): GameSimulationState | null {
  const player = playerCharacterAt(state.playerEntities, playerId)
  if (!player) return null
  const config = {
    ...player.config,
    discipline: selection.discipline,
    displayName: selection.displayName,
    element: selection.element,
  }
  if (state.world.kind === 'hub') {
    const world = confirmHubCollegeIntroLoadout(state.world, playerId)
    if (world !== state.world) {
      const offerSeed = drawNativePlayerCreationOfferSeed(state.gameRng)
      const selected = refreshPlayerEntityHagathaSkillEffects(replacePlayerLoadout(
        state.playerEntities,
        playerId,
        createPlayerCharacter(config, player.position),
        offerSeed.seed,
      ), playerId, offerSeed.rng)
      const selectedEntities = selected.store
      const selectedEconomy = playerEconomyAt(selectedEntities, playerId)
      if (!selectedEconomy) throw new Error(`College loadout lost profile owner ${playerId}`)
      return {
        ...state,
        gameRng: selected.rng,
        playerEntities: replacePlayerEconomy(
          selectedEntities,
          playerId,
          {
            ...selectedEconomy,
            collegeIntroPending: false,
            revision: selectedEconomy.revision + 1,
            tutorialPending: false,
          },
        ),
        world,
      }
    }
  }
  const run = confirmPostRunLoadout(state.run, playerId)
  if (!run) return null
  const offerSeed = drawNativePlayerCreationOfferSeed(state.gameRng)
  const selected = refreshPlayerEntityHagathaSkillEffects(replacePlayerLoadout(
    state.playerEntities,
    playerId,
    createPlayerCharacter(config, player.position),
    offerSeed.seed,
    { starterAppearanceOwner: config.element },
  ), playerId, offerSeed.rng)
  return {
    ...state,
    gameRng: selected.rng,
    playerEntities: selected.store,
    run,
  }
}

export function continueGameSimulationOver(
  state: GameSimulationState,
  runId: string,
  eventId: number,
): GameSimulationState | null {
  const run = continueGameOver(state.run, runId, eventId)
  return run ? { ...state, run } : null
}

export function applyGameSimulationTutorialAction(
  state: GameSimulationState,
  playerId: PlayerId,
  action: NativeTutorialSurfaceAction,
): GameSimulationState | null {
  if (state.world.kind !== 'boneyard' || state.world.tutorial === null) return null
  if (
    state.playerEntities.identities.length !== 1
    || state.playerEntities.identities[0]?.playerId !== playerId
  ) return null
  const tutorial = applyNativeTutorialSurfaceAction(state.world.tutorial, action)
  return tutorial === state.world.tutorial
    ? state
    : { ...state, world: { ...state.world, tutorial } }
}

export function getPlayerCharacter(
  state: GameSimulationState,
  playerId = DEFAULT_PLAYER_ID,
): PlayerCharacterState {
  const player = playerCharacterAt(state.playerEntities, playerId)
  if (!player) throw new Error(`game simulation has no player character ${playerId}`)
  return player
}

export function getPlayerProgression(
  state: GameSimulationState,
  playerId = DEFAULT_PLAYER_ID,
): PlayerProgressionComponent {
  const progression = playerProgressionAt(state.playerEntities, playerId)
  if (!progression) throw new Error(`game simulation has no player progression ${playerId}`)
  return progression
}

export function getPlayerEconomy(
  state: GameSimulationState,
  playerId = DEFAULT_PLAYER_ID,
): HubEconomyState {
  const economy = playerEconomyAt(state.playerEntities, playerId)
  if (!economy) throw new Error(`game simulation has no player economy ${playerId}`)
  return economy
}

export function failGameSimulationPlayerBoast(
  state: GameSimulationState,
  playerId: PlayerId,
  producer: NativeBoastFailureProducer,
  extensions?: GameSimulationExtensions,
): GameSimulationState {
  const playerEntities = failPlayerEntityBoast(
    state.playerEntities,
    playerId,
    producer,
    extensions,
  )
  return playerEntities === state.playerEntities ? state : { ...state, playerEntities }
}

export function reconcileGameSimulationPlayerModPackages(
  state: GameSimulationState,
  playerId: PlayerId,
  availableModIds: readonly string[],
): GameSimulationState {
  const economy = playerEconomyAt(state.playerEntities, playerId)
  if (!economy) return state
  const reconciled = reconcileHubEconomyModPackages(economy, availableModIds)
  return reconciled === economy
    ? state
    : finalizeInventorySkillAvailability(state, {
        ...state,
        playerEntities: replacePlayerEconomy(state.playerEntities, playerId, reconciled),
      }, playerId)
}

export function applyGameSimulationHubAction(
  state: GameSimulationState,
  playerId: PlayerId,
  action: HubInventoryAction,
  extensions?: GameSimulationExtensions,
): GameSimulationInventoryActionResult {
  const painting = action.type === 'open-dye' || action.type === 'dye' || action.type === 'close-dye'
  const prepared = painting ? state : closeGameSimulationInventoryDyeSession(state, playerId)
  const result = applyGameSimulationHubActionTransaction(prepared, playerId, action, extensions)
  const finalized = finalizeInventorySkillAvailability(state, result.state, playerId)
  return finalized === result.state ? result : { ...result, state: finalized }
}

export function closeGameSimulationInventoryDyeSession(
  state: GameSimulationState,
  playerId: PlayerId,
  sessionId?: string,
): GameSimulationState {
  const current = state.inventoryDyeSessions[playerId]
  if (!current || (sessionId !== undefined && current.id !== sessionId)) return state
  const inventoryDyeSessions = { ...state.inventoryDyeSessions }
  delete inventoryDyeSessions[playerId]
  return { ...state, inventoryDyeSessions }
}

function finalizeInventorySkillAvailability(
  previous: GameSimulationState,
  next: GameSimulationState,
  playerId: PlayerId,
): GameSimulationState {
  if (playerSkillBookAt(previous.playerEntities, playerId)?.effectiveRanks
    === playerSkillBookAt(next.playerEntities, playerId)?.effectiveRanks) return next
  // An inventory operation can be committed while gameplay is paused. Finish
  // the native concentration/primary selection pass with the simulation RNG
  // before publishing or saving; an unavailable selected primary is not a
  // valid intermediate snapshot. Belt sack and ordinary equipment share this.
  const selected = autofillPlayerEntitySkillSelections(next.playerEntities, playerId, next.gameRng)
  return selected.store === next.playerEntities && selected.rng === next.gameRng
    ? next
    : { ...next, gameRng: selected.rng, playerEntities: selected.store }
}

function applyGameSimulationHubActionTransaction(
  state: GameSimulationState,
  playerId: PlayerId,
  action: HubInventoryAction,
  extensions?: GameSimulationExtensions,
): GameSimulationInventoryActionResult {
  const economy = playerEconomyAt(state.playerEntities, playerId)
  const player = playerCharacterAt(state.playerEntities, playerId)
  const skillBook = playerSkillBookAt(state.playerEntities, playerId)
  if (
    !economy
    || !player
    || !skillBook
    || state.levelUpBarrier !== null
    || (state.world.kind === 'hub'
      && state.world.participants[playerId]?.transition !== null)
  ) {
    return { accepted: false, modConsumption: null, reason: 'service-unavailable', state }
  }
  if (action.type === 'interact-goodie') {
    return interactWithBoneyardGoodie(state, playerId, player)
  }
  if (action.type === 'bind-belt-item') {
    const bound = bindGameSimulationPlayerBeltItem(
      state,
      playerId,
      action.itemId,
      action.slot,
    )
    return bound === null
      ? { accepted: false, modConsumption: null, reason: 'ineligible-item', state }
      : { accepted: true, modConsumption: null, reason: null, state: bound }
  }
  if (action.type === 'activate-belt-slot') {
    return activateGameSimulationBeltSlot(state, playerId, action.slot, action.aim ?? null, extensions)
  }
  if (action.type === 'acknowledge-college-intro-dialogue') {
    if (state.world.kind !== 'hub') {
      return { accepted: false, modConsumption: null, reason: 'service-unavailable', state }
    }
    const participant = state.world.participants[playerId]
    if (participant?.collegeIntro?.phase !== 'arch-dialogue') {
      return { accepted: false, modConsumption: null, reason: 'service-unavailable', state }
    }
    return {
      accepted: true,
      modConsumption: null,
      reason: null,
      state: {
        ...state,
        world: {
          ...state.world,
          participants: {
            ...state.world.participants,
            [playerId]: { ...participant, collegeIntro: null },
          },
        },
      },
    }
  }
  if (action.type === 'acknowledge-npc-hint') {
    if (!hubServiceAvailable(state, playerId)) {
      return { accepted: false, modConsumption: null, reason: 'service-unavailable', state }
    }
    const npc = acknowledgeNativeHubNpcHint(economy.npc, action.interactionId)
    if (npc === economy.npc) {
      return { accepted: true, modConsumption: null, reason: null, state }
    }
    return {
      accepted: true,
      modConsumption: null,
      reason: null,
      state: {
        ...state,
        playerEntities: replacePlayerEconomy(state.playerEntities, playerId, {
          ...economy,
          npc,
          revision: economy.revision + 1,
        }),
      },
    }
  }
  const trader = traderForAction(action)
  if ((trader || isHubNpcAction(action)) && !hubServiceAvailable(state, playerId)) {
    return { accepted: false, modConsumption: null, reason: 'service-unavailable', state }
  }

  const consumedPotion = action.type === 'consume'
    ? findInventoryItem(economy.backpack, action.itemId)
    : null
  const equippedItem = action.type === 'equip'
    ? findInventoryItem(economy.backpack, action.itemId)
    : null
  const skillBookItem = action.type === 'read-skill-book'
    ? findInventoryItem(economy.backpack, action.itemId)
    : null
  const purchasedHagathaSelectors = action.type === 'buy-hagatha'
    ? hagathaOffers(economy).find(({ selector }) => selector === action.selector)?.members ?? []
    : []
  if (consumedPotion?.modContent &&
      extensions?.hasConsumable(consumedPotion.modContent.contentId) !== true) {
    return { accepted: false, modConsumption: null, reason: 'service-unavailable', state }
  }
  let inventoryDyeSessions = state.inventoryDyeSessions
  const result: HubEconomyResult = (() => {
    switch (action.type) {
      case 'buy-dowsing': return buyDowsingOffer(economy, action.offerId)
      case 'buy-fomentius': return buyFomentiusItem(economy, action.itemId)
      case 'buy-hagatha': return buyHagathaPerk(economy, action.selector)
      case 'remove-hagatha': return removeHagathaPerk(economy, action.selector)
      case 'buy-teacher-spell': return buyTeacherSpell(
        economy,
        action.skillId,
        skillBook.advancedUnlocks,
      )
      case 'close-dowsing': {
        const next = closeDowsingOffers(economy)
        return {
          accepted: true,
          dowsingPitch: null,
          reason: null,
          state: next,
          unforgeOutcome: null,
        }
      }
      case 'close-hagatha': return {
        accepted: true,
        dowsingPitch: null,
        reason: null,
        state: closeHagathaShop(economy),
        unforgeOutcome: null,
      }
      case 'consume': return consumeInventoryItem(economy, action.itemId)
      case 'open-dye': {
        const opened = beginInventoryDyeSession(economy, action.dyeItemId, action.sessionId)
        if (opened.accepted && opened.session) {
          inventoryDyeSessions = { ...inventoryDyeSessions, [playerId]: opened.session }
        }
        return opened
      }
      case 'close-dye': {
        inventoryDyeSessions = closeGameSimulationInventoryDyeSession(
          state, playerId, action.sessionId,
        ).inventoryDyeSessions
        return { accepted: true, dowsingPitch: null, reason: null, state: economy, unforgeOutcome: null }
      }
      case 'dye': {
        const session = inventoryDyeSessions[playerId]
        if (!session || session.id !== action.sessionId) {
          return { accepted: false, dowsingPitch: null, reason: 'invalid-target', state: economy, unforgeOutcome: null }
        }
        const painted = dyeInventoryClothing(
          economy, session, action.targetItemId, action.layer, action.swatchRows,
        )
        if (painted.accepted && painted.session) {
          inventoryDyeSessions = { ...inventoryDyeSessions, [playerId]: painted.session }
        }
        return painted
      }
      case 'dowse': return dowse(economy, action.referenceItemId)
      case 'equip': return equipInventoryItem(economy, action.itemId, action.slot, {
        creativityRank:
          skillBook.permanentRanks[NATIVE_EQUIPMENT_LEVEL_REDUCTION_SKILL_ID] ?? 0,
        playerLevel: getPlayerProgression(state, playerId).level,
      })
      case 'move-inventory-item': return moveInventoryItem(
        economy,
        action.itemId,
        action.destinationSackId,
        action.destinationSlot,
      )
      case 'read-librarian-book': return readLibrarianBook(economy, action.bookId)
      case 'read-skill-book': return readInventorySkillBook(economy, action.itemId)
      case 'rename-sack': return renameInventorySack(economy, action.itemId, action.name)
      case 'select-boast': return selectHubBoast(
        economy,
        action.boastId,
        extensions?.resolveBoast,
      )
      case 'transfer': return transferInventoryItem(economy, action.itemId, action.direction)
      case 'unforge': return unforgeInventoryItem(
        economy,
        action.itemId,
        getPlayerProgression(state, playerId),
      )
      case 'unequip': return unequipInventorySlot(
        economy,
        action.slot,
        action.destinationSackId ?? null,
        action.destinationSlot ?? null,
      )
    }
  })()
  const actionFeedback = {
    accepted: result.accepted,
    action: action.type,
    ...((action.type === 'open-dye' || action.type === 'dye' || action.type === 'close-dye')
      ? { dyeSessionId: action.sessionId } : {}),
    skillBookOutcome: null,
    dowsingPitch: result.dowsingPitch,
    reason: result.reason,
    sequence: (economy.actionFeedback?.sequence ?? 0) + 1,
    transferDirection: action.type === 'transfer' ? action.direction : null,
    transferGesture: action.type === 'transfer' ? action.gesture : null,
    unforgeOutcome: result.unforgeOutcome,
  } as const
  const nextEconomy = {
    ...result.state,
    actionFeedback,
    revision: Math.max(result.state.revision, economy.revision + 1),
  }
  let playerEntities = replacePlayerEconomy(state.playerEntities, playerId, nextEconomy)
  let gameRng = state.gameRng
  let levelUpBarrier: PlayerLevelUpBarrierState | null = state.levelUpBarrier
  let nextLevelUpBarrierId = state.nextLevelUpBarrierId
  let secondaryAbilities = state.secondaryAbilities
  let world = state.world
  if (result.accepted && action.type === 'buy-hagatha') {
    const effectSelectors = purchasedHagathaSelectors.filter((selector) => (
      (selector !== 6 && selector !== 14)
      || !economy.firstMixedSelectors.includes(selector)
    ))
    const applied = applyPlayerEntityHagathaPurchaseEffects(
      playerEntities,
      playerId,
      effectSelectors,
      gameRng,
    )
    playerEntities = applied.store
    gameRng = applied.rng
  }
  if (result.accepted && action.type === 'remove-hagatha') {
    playerEntities = applyPlayerEntityHagathaRemovalEffects(
      playerEntities,
      playerId,
      action.selector,
    )
  }
  if (result.accepted && action.type === 'buy-teacher-spell') {
    const unlocked = unlockPlayerEntityAdvancedSkill(playerEntities, playerId, action.skillId)
    if (unlocked === null) {
      throw new Error(`Teacher spell transaction diverged for skill ${action.skillId}`)
    }
    playerEntities = unlocked
  }
  if (result.accepted && action.type === 'consume' && consumedPotion?.nativeTypeId === 7001) {
    playerEntities = failPlayerEntityBoast(
      playerEntities,
      playerId,
      'potion-use',
      extensions,
    )
  }
  if (result.accepted && action.type === 'consume' && consumedPotion?.nativeSubtype != null &&
      consumedPotion.modContent === undefined) {
    const beforeMana = getPlayerProgression(state, playerId).currentMana
    playerEntities = applyPlayerEntityPotionEffect(
      playerEntities,
      playerId,
      consumedPotion.nativeSubtype,
    )
    const afterPotion = playerProgressionAt(playerEntities, playerId)
    if (afterPotion && afterPotion.currentMana !== beforeMana && extensions) {
      const delta = filterManaDelta(
        extensions,
        state.tick,
        playerId,
        beforeMana,
        afterPotion.maximumMana,
        afterPotion.currentMana - beforeMana,
        'stock-potion',
      )
      playerEntities = setPlayerEntityMana(
        playerEntities,
        playerId,
        Math.max(0, Math.min(afterPotion.maximumMana, beforeMana + delta)),
      )
    }
    const hallRun = world.kind === 'boneyard'
      ? world.hallOfFameRuns[playerId]
      : undefined
    if (world.kind === 'boneyard' && hallRun !== undefined) {
      world = {
        ...world,
        hallOfFameRuns: {
          ...world.hallOfFameRuns,
          [playerId]: resetNativeHallOfFameKillStreak(hallRun),
        },
      }
    }
  }
  if (
    result.accepted
    && action.type === 'equip'
    && equippedItem !== null
    && inventoryItemHasMagicalEffects(equippedItem)
  ) {
    playerEntities = failPlayerEntityBoast(
      playerEntities,
      playerId,
      'magical-equipment',
      extensions,
    )
  }
  if (result.accepted && action.type === 'unforge' && result.unforgeOutcome) {
    const index = playerEntityIndex(playerEntities, playerId)
    const progressions = [...playerEntities.progressions]
    if (result.unforgeOutcome.kind === 'full-rejuvenation') {
      progressions[index] = applyNativeUnforgeFullRejuvenation(progressions[index]!)
      playerEntities = { ...playerEntities, progressions: Object.freeze(progressions) }
      secondaryAbilities = applyNativeUnforgeCooldownRejuvenation(secondaryAbilities, playerId)
    } else if (result.unforgeOutcome.kind === 'mind-dredge') {
      progressions[index] = grantNativeUnforgeMindDredge(progressions[index]!)
      playerEntities = { ...playerEntities, progressions: Object.freeze(progressions) }
    }
  }
  if (result.accepted && action.type === 'read-skill-book') {
    let skillBookOutcome: NativeSkillBookOutcome
    if (skillBookItem?.nativeSubtype === 2) {
      skillBookOutcome = { kind: 'choice' }
      const granted = grantPlayerEntityBonusSkillChoice(playerEntities, playerId, gameRng)
      playerEntities = granted.store
      gameRng = granted.rng
      const automatic = assignAutomaticSkillChoices(
        playerEntities,
        [playerId],
        gameRng,
        extensions?.resolveBoast,
      )
      playerEntities = automatic.store
      gameRng = automatic.rng
      const progression = playerProgressionAt(playerEntities, playerId)
      if (progression !== null) {
        const requested = state.run.phase === 'active'
          ? state.run.eligiblePlayerIds
          : playerEntities.identities.map(({ playerId: id }) => id)
        const participantIds = stableExistingPlayerIds(playerEntities, requested)
        levelUpBarrier = createLevelUpBarrier(
          nextLevelUpBarrierId,
          playerId,
          progression.experience,
          progression.level,
          participantIds,
          pendingOfferPlayerIds(playerEntities, participantIds),
          world.kind === 'boneyard' ? world.runId : null,
        )
        nextLevelUpBarrierId += 1
      }
    } else if (skillBookItem?.nativeSubtype === 3) {
      const increased = increaseRandomPlayerEntitySkill(playerEntities, playerId, gameRng)
      playerEntities = increased.store
      gameRng = increased.rng
      skillBookOutcome = { kind: 'rank', skillId: increased.skillId }
    } else {
      throw new Error('Accepted skill book has an invalid native subtype')
    }
    const updatedEconomy = playerEconomyAt(playerEntities, playerId)!
    playerEntities = replacePlayerEconomy(playerEntities, playerId, {
      ...updatedEconomy,
      actionFeedback: { ...actionFeedback, skillBookOutcome },
    })
  }
  const modConsumption = result.accepted && action.type === 'consume' && consumedPotion?.modContent
    ? Object.freeze({
        content: consumedPotion.modContent,
        playerId,
        tick: state.tick,
        useId: state.nextModConsumableUseId,
      })
    : null
  const modEffects = modConsumption?.content.consumeVfx
    ? Object.freeze([
        ...state.modEffects.filter(effect => (
          effect.playerId !== playerId || effect.contentId !== modConsumption.content.contentId
        )),
        Object.freeze({
          color: modConsumption.content.consumeVfx.color,
          contentId: modConsumption.content.contentId,
          expiresTick: state.tick + Math.max(
            1,
            Math.ceil(modConsumption.content.durationMs / (GAME_FIXED_TICK_SECONDS * 1_000)),
          ),
          playerId,
          startedTick: state.tick,
          useId: modConsumption.useId,
        }),
       ])
     : state.modEffects
  return {
    accepted: result.accepted,
    modConsumption,
    reason: result.reason,
    state: {
      ...state,
      inventoryDyeSessions,
      gameRng,
      levelUpBarrier,
      modEffects,
      nextLevelUpBarrierId,
      nextModConsumableUseId: modConsumption
        ? state.nextModConsumableUseId + 1
        : state.nextModConsumableUseId,
      playerEntities,
      secondaryAbilities,
      world,
    },
  }
}

export function getPlayerSkillBook(
  state: GameSimulationState,
  playerId = DEFAULT_PLAYER_ID,
): PlayerSkillBookComponent {
  const skillBook = playerSkillBookAt(state.playerEntities, playerId)
  if (!skillBook) throw new Error(`game simulation has no player skill book ${playerId}`)
  return skillBook
}

export function getPlayerBelt(
  state: GameSimulationState,
  playerId = DEFAULT_PLAYER_ID,
): PlayerBeltComponent {
  const belt = playerBeltAt(state.playerEntities, playerId)
  if (!belt) throw new Error(`game simulation has no player belt ${playerId}`)
  return belt
}

export function bindGameSimulationPlayerSkillQuickbar(
  state: GameSimulationState,
  playerId: PlayerId,
  skillId: number | null,
  slot: number,
): GameSimulationState | null {
  if (!gameSimulationPlayerCanEditBooks(state, playerId)) return null
  try {
    return {
      ...state,
      playerEntities: bindPlayerEntitySkillQuickbar(
        state.playerEntities,
        playerId,
        skillId,
        slot,
      ),
    }
  } catch {
    return null
  }
}

function bindGameSimulationPlayerBeltItem(
  state: GameSimulationState,
  playerId: PlayerId,
  itemId: number,
  slot: number,
): GameSimulationState | null {
  if (!gameSimulationPlayerCanEditBooks(state, playerId)) return null
  try {
    return {
      ...state,
      playerEntities: bindPlayerEntityBeltItem(
        state.playerEntities,
        playerId,
        itemId,
        slot,
      ),
    }
  } catch {
    return null
  }
}

export function selectGameSimulationPlayerPrimarySkill(
  state: GameSimulationState,
  playerId: PlayerId,
  skillId: number,
): GameSimulationState | null {
  if (
    !gameSimulationPlayerCanEditBooks(state, playerId)
    || gameSimulationHubCollegePrimaryUnset(state.world, state.playerEntities, playerId)
  ) return null
  try {
    return {
      ...state,
      playerEntities: selectPlayerEntityPrimarySkill(state.playerEntities, playerId, skillId),
    }
  } catch {
    return null
  }
}

export function selectGameSimulationPlayerConcentration(
  state: GameSimulationState,
  playerId: PlayerId,
  skillId: number,
): GameSimulationState | null {
  if (!gameSimulationPlayerCanEditBooks(state, playerId)) return null
  try {
    return {
      ...state,
      playerEntities: selectPlayerEntityConcentrationSkill(
        state.playerEntities,
        playerId,
        skillId,
      ),
    }
  } catch {
    return null
  }
}

export function selectGameSimulationPlayerConcentrationSlot(
  state: GameSimulationState,
  playerId: PlayerId,
  skillId: number,
  slot: 0 | 1,
): GameSimulationState | null {
  if (!gameSimulationPlayerCanEditBooks(state, playerId)) return null
  try {
    return {
      ...state,
      playerEntities: selectPlayerEntityConcentrationSlot(
        state.playerEntities,
        playerId,
        skillId,
        slot,
      ),
    }
  } catch {
    return null
  }
}

function gameSimulationPlayerCanEditBooks(
  state: GameSimulationState,
  playerId: PlayerId,
): boolean {
  return (state.run.phase === 'hub' || state.run.phase === 'active')
    && state.levelUpBarrier === null
    && playerEntityCanAcceptInput(state.playerEntities, playerId)
}

export function getPlayerStatBook(
  state: GameSimulationState,
  playerId = DEFAULT_PLAYER_ID,
): PlayerStatBookComponent {
  const statBook = playerStatBookAt(state.playerEntities, playerId)
  if (!statBook) throw new Error(`game simulation has no player stat book ${playerId}`)
  return statBook
}

export function gameSimulationPlayerRecords(
  state: GameSimulationState,
): Readonly<Record<PlayerId, PlayerCharacterState>> {
  return playerCharacterRecords(state.playerEntities)
}

export function grantGameSimulationPlayerExperience(
  state: GameSimulationState,
  playerId: PlayerId,
  amount: number,
  resolveModBoast?: BoastResolver,
): GameSimulationState {
  const previousLevel = getPlayerProgression(state, playerId).level
  let next = grantSharedGameSimulationExperience(state, playerId, amount, resolveModBoast)
  const level = getPlayerProgression(next, playerId).level
  if (level <= previousLevel) return next
  const worldManagerOrder = createNativeWorldManagerOrder(next.worldManagerOrder)
  const triggered = triggerMindblowingRing(
    next.playerEntities,
    next.secondaryAbilities,
    next.world,
    playerId,
    level,
    next.tick,
    worldManagerOrder,
    next.enhancedEffects,
  )
  next = {
    ...next,
    worldManagerOrder: worldManagerOrder.state(),
    secondaryAbilities: triggered.secondaryAbilities,
    world: triggered.world,
  }
  return next
}

export function selectGameSimulationPlayerSkill(
  state: GameSimulationState,
  playerId: PlayerId,
  selection: { choiceIndex: number; offerSequence: number; skillId: number },
  resolveModBoast?: BoastResolver,
): GameSimulationState | null {
  const applied = applyPlayerEntitySkillChoice(
    state.playerEntities,
    playerId,
    selection,
    state.gameRng,
  )
  if (!applied) return null
  const automatic = assignAutomaticSkillChoices(applied.store, [playerId], applied.rng, resolveModBoast)
  const barrier = state.levelUpBarrier
  if (barrier === null || !barrier.participantIds.includes(playerId)) {
    return {
      ...state,
      gameRng: automatic.rng,
      playerEntities: automatic.store,
    }
  }
  const pendingPlayerIds = pendingOfferPlayerIds(automatic.store, barrier.participantIds)
  return {
    ...state,
    gameRng: automatic.rng,
    levelUpBarrier: pendingPlayerIds.length === 0
      ? null
      : Object.freeze({ ...barrier, pendingPlayerIds }),
    playerEntities: automatic.store,
  }
}

export function replaceGameSimulationPlayerSkillWithMod(
  state: GameSimulationState,
  playerId: PlayerId,
  offerSequence: number,
  resolveModBoast?: BoastResolver,
): GameSimulationState | null {
  const applied = replacePlayerEntitySkillChoiceWithMod(
    state.playerEntities,
    playerId,
    offerSequence,
    state.gameRng,
  )
  if (!applied) return null
  const automatic = assignAutomaticSkillChoices(applied.store, [playerId], applied.rng, resolveModBoast)
  const barrier = state.levelUpBarrier
  const pendingPlayerIds = barrier === null
    ? []
    : pendingOfferPlayerIds(automatic.store, barrier.participantIds)
  return {
    ...state,
    gameRng: automatic.rng,
    levelUpBarrier: barrier === null || pendingPlayerIds.length === 0
      ? null
      : Object.freeze({ ...barrier, pendingPlayerIds }),
    playerEntities: automatic.store,
  }
}

export function rerollGameSimulationPlayerSkill(
  state: GameSimulationState,
  playerId: PlayerId,
  offerSequence: number,
): GameSimulationState | null {
  const barrier = state.levelUpBarrier
  if (barrier === null || !barrier.pendingPlayerIds.includes(playerId)) return null
  const draw = drawNativeInteger(state.gameRng, 1_000_000)
  const playerEntities = rerollPlayerEntitySkillOffer(
    state.playerEntities,
    playerId,
    offerSequence,
    draw.value,
    draw.state,
  )
  if (!playerEntities) return null
  return {
    ...state,
    playerEntities: playerEntities.store,
    gameRng: playerEntities.rng,
  }
}

export function saveGameSimulationPlayerSkill(
  state: GameSimulationState,
  playerId: PlayerId,
  offerSequence: number,
): GameSimulationState | null {
  const barrier = state.levelUpBarrier
  if (barrier === null || !barrier.pendingPlayerIds.includes(playerId)) return null
  const playerEntities = deferPlayerEntitySkillChoice(
    state.playerEntities,
    playerId,
    offerSequence,
    state.gameRng,
  )
  if (!playerEntities) return null
  const pendingPlayerIds = pendingOfferPlayerIds(
    playerEntities.store,
    barrier.participantIds,
  )
  return {
    ...state,
    gameRng: playerEntities.rng,
    levelUpBarrier: pendingPlayerIds.length === 0
      ? null
      : Object.freeze({ ...barrier, pendingPlayerIds }),
    playerEntities: playerEntities.store,
  }
}

export function stepGameSimulationTick(
  state: GameSimulationState,
  inputs: PlayerCharacterInputs,
  options: GameSimulationTickOptions = {},
): GameSimulationState {
  const flashes = createNativeScreenFlashWriter(state.screenFlashes, state.tick + 1)
  for (const playerId of Object.keys(state.inventoryDyeSessions)) {
    const input = inputs[playerId]
    if (input && (input.movement.x !== 0 || input.movement.y !== 0
      || input.cast.primary || input.cast.quickbar !== null)) {
      state = closeGameSimulationInventoryDyeSession(state, playerId)
    }
  }
  let result = stepGameSimulationTickWithScreenFlashes(state, inputs, options, flashes.write)
  for (const playerId of Object.keys(result.inventoryDyeSessions)) {
    if (playerProgressionAt(result.playerEntities, playerId)?.lifeState !== 'alive') {
      result = closeGameSimulationInventoryDyeSession(result, playerId)
    }
  }
  if (result === state) return state
  return { ...result, screenFlashes: result.screenFlashes === state.screenFlashes
    ? flashes.state() : result.screenFlashes }
}

function stepGameSimulationTickWithScreenFlashes(
  state: GameSimulationState,
  inputs: PlayerCharacterInputs,
  options: GameSimulationTickOptions,
  writeScreenFlash: WriteNativeScreenFlash,
): GameSimulationState {
  const liveModEffects = state.modEffects.filter(effect => effect.expiresTick > state.tick)
  if (liveModEffects.length !== state.modEffects.length) {
    state = { ...state, modEffects: Object.freeze(liveModEffects) }
  }
  if (state.run.phase === 'game-over') {
    if (state.world.kind !== 'boneyard') {
      throw new Error('Game Over requires the terminal Boneyard world')
    }
    const worldManagerOrder = createNativeWorldManagerOrder(state.worldManagerOrder)
    let playerEntities = stepPlayerEntityOverlayLightingTick(state.playerEntities)
    const rescueProtection = stepPlayerEntityRescueProtectionTick(playerEntities, state.secondaryAbilities.rng,
      playerId => gameWorldKey(state.world, playerId), worldManagerOrder.register)
    playerEntities = rescueProtection.store
    const combat = stepPlayerEntityCombatTick(
      playerEntities,
      rescueProtection.rng,
      new Set(),
      playerCombatMutations(options.extensions, state.tick, state.secondaryAbilities),
      state.tick,
    )
    playerEntities = combat.store
    let secondaryAbilities = stepNativeMindblastPresentation({ ...state.secondaryAbilities, rng: combat.rng }, state.tick + 1)
    for (const playerId of combat.deathBurstPlayerIds) {
      playerEntities = setPlayerEntityMindstar(playerEntities, playerId, false)
      secondaryAbilities = removeNativeSecondaryOwner(secondaryAbilities, playerId)
    }
    const run = stepGameRunLifecycle(state.run, new Set())
    const tick = state.tick + 1
    let gameRng = state.gameRng
    let world = state.world
    world = recordPlayerCharmLossFeedback(world, playerEntities, combat.hagathaCharmLossPlayerIds, tick)
    world = recordPlayerCheatDeathFeedback(world, playerEntities, combat.cheatDeathPlayerIds, tick, writeScreenFlash)
    secondaryAbilities = spawnAcceptedPlayerRescueWaves(secondaryAbilities, world, playerEntities,
      combat.cheatDeathPlayerIds, worldManagerOrder.register)
    const consumedCorpses = consumeNativeEtherDrainPlayerCorpses(world, playerEntities, secondaryAbilities, tick, worldManagerOrder.register)
    playerEntities = consumedCorpses.playerEntities
    secondaryAbilities = consumedCorpses.secondaryAbilities
    // The former drop view followed the continuing death clock on Game Over.
    // Keep its independent Bouncer moving while the gameplay world is frozen.
    const weapons = stepNativeDeathWeaponActors(world.deathWeapons, tick, secondaryAbilities.rng)
    world = { ...world, deathWeapons: weapons.actors }
    secondaryAbilities = { ...secondaryAbilities, rng: weapons.rng }
    for (const playerId of combat.lastWordBurstPlayerIds) {
      const triggered = triggerHagathaLastWord(
        playerEntities,
        secondaryAbilities,
        world,
        playerId,
        tick,
        worldManagerOrder,
        state.enhancedEffects,
      )
      secondaryAbilities = triggered.secondaryAbilities
      world = triggered.world
    }
    for (const playerId of combat.lastWordArchivePlayerIds) {
      const archived = archiveHagathaLastWordGroundLoot(
        playerEntities,
        world,
        playerId,
        gameRng,
      )
      playerEntities = archived.playerEntities
      gameRng = archived.rng
      world = archived.world
    }
    if (run.gameOverTicks === NATIVE_HALL_OF_FAME_SCORE.archiveDeathTick) {
      const hallOfFameRuns: Record<string, ReturnType<typeof archiveNativeHallOfFameRun>> = {}
      for (const [playerId, hallRun] of Object.entries(state.world.hallOfFameRuns).sort()) {
        const heading = drawNativeFloat(
          gameRng,
          NATIVE_HALL_OF_FAME_SCORE.portraitHeadingJitterDegrees,
          true,
        )
        const scale = drawNativeFloat(
          heading.state,
          NATIVE_HALL_OF_FAME_SCORE.portraitScaleJitter,
        )
        gameRng = scale.state
        const boast = playerEconomyAt(playerEntities, playerId)?.npc.boast
        const scoredRun = boast === undefined
          ? hallRun
          : {
              ...hallRun,
              awesomeness: scoreBoast(
                hallRun.awesomeness,
                boast,
                gameBoastResolver(options.extensions),
              ),
            }
        hallOfFameRuns[playerId] = archiveNativeHallOfFameRun(
          scoredRun,
          tick,
          Math.fround(
            NATIVE_HALL_OF_FAME_SCORE.portraitHeadingCenterDegrees + heading.value,
          ),
          Math.fround(NATIVE_HALL_OF_FAME_SCORE.portraitScaleBase + scale.value),
        )
      }
      world = { ...world, hallOfFameRuns }
    }
    const frozen = {
      ...state,
      gameRng,
      worldManagerOrder: worldManagerOrder.state(),
      playerEntities,
      run,
      secondaryAbilities,
      tick,
      world,
    }
    return run.phase === 'loadout' ? enterPostRunLoadout(frozen, run) : frozen
  }
  if (state.levelUpBarrier !== null) return state
  const worldManagerOrder = createNativeWorldManagerOrder(state.worldManagerOrder)
  if (state.world.kind === 'boneyard' && state.world.tutorial !== null) {
    const tutorialPlayerId = state.playerEntities.identities[0]?.playerId
    const forcedVelocity = nativeTutorialForcedVelocity(state.world.tutorial)
    const tutorialPlayer = tutorialPlayerId
      ? playerCharacterAt(state.playerEntities, tutorialPlayerId)
      : null
    if (tutorialPlayerId && tutorialPlayer && forcedVelocity) {
      state = {
        ...state,
        playerEntities: replacePlayerCharacter(
          state.playerEntities,
          tutorialPlayerId,
          { ...tutorialPlayer, velocity: forcedVelocity },
        ),
      }
    }
  }
  const players = playerCharacterRecords(state.playerEntities)
  const staffActionOwnerIds = new Set(state.primarySpells.transients.flatMap((transient) => (
    transient.kind === 'player-staff-melee' || transient.kind === 'player-staff-spin'
      ? [transient.ownerId]
      : []
  )))
  const activeInputs = Object.fromEntries(Object.keys(players).map((playerId) => {
    const admittedInput = getPlayerProgression(state, playerId).pendingOffer
      || !playerEntityCanAcceptInput(state.playerEntities, playerId)
      || (state.run.phase !== 'hub' && state.run.phase !== 'active')
      ? createIdlePlayerCharacterInput()
      : inputs[playerId] ?? createIdlePlayerCharacterInput()
    const input = state.world.kind === 'hub'
      ? sealPlayerCombatInput(
          admittedInput,
          playerBeltAt(state.playerEntities, playerId)!,
        )
      : admittedInput
    const tutorial = state.world.kind === 'boneyard' ? state.world.tutorial : null
    const tutorialAccess = tutorial ? nativeTutorialHudAccess(tutorial) : null
    const gatedInput = tutorial
      ? {
          ...input,
          cast: {
            primary: tutorial.stage >= 2 && input.cast.primary,
            quickbar: tutorialAccess!.quickbar ? input.cast.quickbar : null,
          },
        }
      : input
    return [playerId, staffActionOwnerIds.has(playerId)
      ? {
          // Staff occupancy blocks primary firing, not movement or the independent belt dispatcher.
          ...gatedInput,
          cast: { ...gatedInput.cast, primary: false },
        }
      : gatedInput]
  }))
  switch (state.world.kind) {
    case 'hub': {
      const result = stepHubWorldTick(
        state.world,
        players,
        activeInputs,
        Object.fromEntries(Object.keys(players).map((playerId) => [
          playerId,
          playerEntityMovementScale(state.playerEntities, playerId),
        ])),
        options.collegeIntroReadyPlayerIds ?? null,
        new Set(state.playerEntities.identities.flatMap(({ playerId }) => (
          playerEconomyAt(state.playerEntities, playerId)?.collegeIntroPending
            ? [playerId]
            : []
        ))),
        worldManagerOrder.register,
      )
      return finishGameSimulationTick(
        state,
        result,
        activeInputs,
        worldManagerOrder,
        null,
        writeScreenFlash,
        options.extensions,
        options.attributionObserver,
      )
    }
    case 'boneyard': {
      let boneyardWorld = state.world
      let tutorialSpawnIntents: readonly BoneyardEnemySpawnIntent[] = []
      if (boneyardWorld.tutorial !== null) {
        const tutorialPlayerId = state.playerEntities.identities[0]?.playerId
        if (!tutorialPlayerId || state.playerEntities.identities.length !== 1) {
          throw new Error('the stock Tutorial requires exactly one authoritative player')
        }
        const tutorialPlayer = getPlayerCharacter(state, tutorialPlayerId)
        const tutorialProgression = getPlayerProgression(state, tutorialPlayerId)
        const tutorialEconomy = getPlayerEconomy(state, tutorialPlayerId)
        const tutorialSecondary = state.secondaryAbilities.players[tutorialPlayerId]
        const tutorial = stepNativeTutorial(boneyardWorld.tutorial, {
          acidRainCastSequence: tutorialSecondary?.castSequence ?? 0,
          acidRainLastSkillId: tutorialSecondary?.lastSkillId ?? null,
          cameraLockSafetyClear: nativeTutorialCameraLockSafetyClear([
            ...boneyardWorld.enemies.actors.map((actor) => ({
              position: actor.position,
              radius: boneyardEnemyCollisionRadius(actor),
            })),
            ...boneyardWorld.enemies.maggots.map((maggot) => ({
              position: maggot.position,
              radius: maggot.collisionRadius,
            })),
            ...boneyardWorld.loot.actors.filter(({ kind }) => kind === 'sack').map((actor) => ({
              position: actor.position,
              radius: NATIVE_LOOT_CARRIER_PLACEMENT_RADIUS,
            })),
          ]),
          currentHealth: tutorialProgression.currentHealth,
          enemyCount: boneyardWorld.enemies.actors.length,
          groundSackCount: boneyardWorld.loot.actors.filter(({ nativeTypeId }) => (
            nativeTypeId === 2013
          )).length,
          hasTopLevelNonPotionItem: tutorialEconomy.backpack.some(({ nativeTypeId }) => (
            nativeTypeId !== 7001
          )),
          healthPotionCount: countTutorialHealthPotions(tutorialEconomy.backpack),
          level: tutorialProgression.level,
          levelUpPending: state.levelUpBarrier !== null,
          maximumHealth: tutorialProgression.maximumHealth,
          playerActionIdle: !tutorialPlayer.primaryCast.held
            && !tutorialSecondary?.castAction,
          playerPosition: tutorialPlayer.position,
          primaryCastSequence: tutorialPlayer.primaryCast.castSequence,
          solomonPhase: boneyardWorld.encounter?.phase ?? null,
          solomonRunEventId: boneyardWorld.encounter?.runEventId ?? 0,
          tick: state.tick + 1,
        })
        boneyardWorld = { ...boneyardWorld, tutorial: tutorial.state }
        state = { ...state, world: boneyardWorld }
        if (tutorial.forceOfferSkillIds !== null) {
          state = {
            ...state,
            playerEntities: forcePlayerEntitySkillOfferIds(
              state.playerEntities,
              tutorialPlayerId,
              tutorial.forceOfferSkillIds,
            ),
          }
        }
        if (tutorial.grantExperience > 0) {
          state = grantGameSimulationPlayerExperience(
            state,
            tutorialPlayerId,
            tutorial.grantExperience,
            options.extensions?.resolveBoast,
          )
          if (state.world.kind !== 'boneyard') {
            throw new Error('Tutorial experience changed the active world')
          }
          boneyardWorld = state.world
        }
        tutorialSpawnIntents = tutorial.spawnIntents
      }
      const deferredEnemyProjectileLightRegistrations = createDeferredNativeWorldManagerRegistrations()
      const result = stepBoneyardWorldTick(
        boneyardWorld,
        players,
        activeInputs,
        Object.fromEntries(Object.keys(players).map((playerId) => {
          const progression = getPlayerProgression(state, playerId)
          const economy = getPlayerEconomy(state, playerId)
          // Reserve slots and stack quantities before accepted ground carriers retire.
          let pickupEconomy = economy
          const skillBook = getPlayerSkillBook(state, playerId)
          const derived = playerSkillDerivedStatsAt(state.playerEntities, playerId)
          if (derived === null) throw new Error(`player ${playerId} has no native skill runtime`)
          return [playerId, {
            alive: progression.lifeState === 'alive',
            collisionEnabled: playerCollisionEnabledAfterCombatTick(progression),
            eligible: state.run.eligiblePlayerIds.includes(playerId),
            inventoryHasHealthPotion: economyContainsHealthPotion(economy),
            level: progression.level,
            lootModifiers: nativeLootModifiers(economy.ownedPerkSelectors, {
              goldAmount: derived.goldAmountMultiplier,
              orbPull: derived.orbPullMultiplier,
              pickupFactor: derived.pickupRangeScalar,
            }),
            movementScale: playerEntityMovementScale(state.playerEntities, playerId),
            ownedRecipeIndexes: economyOwnedRecipeIndexes(economy),
            ownedRecipeIndexesAfterPickups: (items: readonly HubInventoryItem[]) => {
              let projected = economy
              for (const item of items) projected = insertLootInventoryItem(projected, item).state
              return economyOwnedRecipeIndexes(projected)
            },
            reserveLootItem: (item: HubInventoryItem) => {
              const inserted = insertLootInventoryItem(pickupEconomy, item)
              pickupEconomy = inserted.state
              return inserted.accepted
            },
            advancedUnlocks: skillBook.advancedUnlocks,
          }]
        })),
        state.tick + 1,
        worldManagerOrder.register,
        deferredEnemyProjectileLightRegistrations.register,
        state.secondaryAbilities.targetEffects
          .filter(({ worldKey }) => worldKey === `boneyard:${boneyardWorld.runId}`)
          .reduce<Record<number, NativeSecondaryTargetEffectState>>(
            (effects, effect) => {
              effects[effect.targetId] = effect
              return effects
            },
            {},
          ),
        state.secondaryAbilities.actors
          .filter((actor) => (
            actor.kind === 'golem'
            && actor.worldKey === `boneyard:${boneyardWorld.runId}`
          ))
          .map((actor) => ({
            collisionRadius: NATIVE_GOLEM_RADIUS,
            id: `golem:${actor.id}`,
            position: actor.position,
          })),
        [...tutorialSpawnIntents, ...(options.enemySpawnIntents ?? [])],
        options.extensions?.createLootItems,
        boneyardWorld.tutorial !== null
          && nativeTutorialHostileScenePaused(boneyardWorld.tutorial),
        { playerEntities: state.playerEntities, primarySpells: state.primarySpells, secondaryAbilities: state.secondaryAbilities },
        state.enhancedEffects,
        writeScreenFlash,
      )
      return finishGameSimulationTick(
        state,
        result,
        activeInputs,
        worldManagerOrder,
        deferredEnemyProjectileLightRegistrations,
        writeScreenFlash,
        options.extensions,
        options.attributionObserver,
      )
    }
  }
}

function finishGameSimulationTick(
  previous: GameSimulationState,
  result: {
    enemyEvents?: readonly BoneyardEnemySemanticEvent[]
    lootEvents?: readonly BoneyardLootEvent[]
    lootPickups?: readonly BoneyardLootPickup[]
    movementContactsByPlayerId?: Readonly<
      Record<string, readonly BoneyardPlayerMovementContact[]>
    >
    movementEpochActiveByPlayerId?: Readonly<Record<string, boolean>>
    playerDamage?: readonly BoneyardEnemyPlayerDamage[]
    players: Readonly<Record<PlayerId, PlayerCharacterState>>
    rewards?: readonly BoneyardEnemyReward[]
    world: GameWorldState
  },
  inputs: PlayerCharacterInputs,
  worldManagerOrder: NativeWorldManagerOrder,
  deferredEnemyProjectileLightRegistrations: DeferredNativeWorldManagerRegistrations | null,
  writeScreenFlash: WriteNativeScreenFlash,
  extensions?: GameSimulationExtensions,
  attributionObserver?: BoneyardEnemyAttributionObserver,
): GameSimulationState {
  const tick = previous.tick + 1
  let resolvedPlayers = result.players
  let playerEntities = replacePlayerCharacterRecords(previous.playerEntities, resolvedPlayers)
  if (previous.world.kind === 'hub' && result.world.kind === 'hub') {
    for (const { playerId } of playerEntities.identities) {
      const before = previous.world.participants[playerId]
      const after = result.world.participants[playerId]
      const economy = playerEconomyAt(playerEntities, playerId)
      if (before && after && before.region !== after.region) {
        playerEntities = replacePlayerPainterRegistration(
          playerEntities,
          playerId,
          worldManagerOrder.register('actor'),
        )
      }
      if (
        economy?.collegeIntroPending
        && before?.transition?.phase === 'incoming'
        && before.transition.sourceRegion === 'office'
        && before.transition.destination === 'courtyard'
        && after?.region === 'courtyard'
        && after.transition === null
      ) {
        playerEntities = replacePlayerEconomy(playerEntities, playerId, {
          ...economy,
          collegeIntroPending: false,
          revision: economy.revision + 1,
        })
      }
    }
  }
  playerEntities = stepPlayerEntityOverlayLightingTick(playerEntities)
  const rescueProtection = stepPlayerEntityRescueProtectionTick(playerEntities, previous.secondaryAbilities.rng,
    playerId => gameWorldKey(result.world, playerId), worldManagerOrder.register)
  playerEntities = rescueProtection.store
  let world = result.world
  if (world.kind === 'boneyard' && world.tutorial !== null) {
    const tutorialPlayerId = playerEntities.identities[0]?.playerId
    const movement = tutorialPlayerId === undefined
      ? null
      : inputs[tutorialPlayerId]?.movement ?? null
    if (tutorialPlayerId !== undefined && movement !== null) {
      const tutorial = acknowledgeNativeTutorialMovementInstruction(world.tutorial, {
        movementEpochActive:
          result.movementEpochActiveByPlayerId?.[tutorialPlayerId] === true,
        userMovementRequested: movement.x !== 0 || movement.y !== 0,
      })
      if (tutorial !== world.tutorial) world = { ...world, tutorial }
    }
  }
  const combatAdmissionEnabled = world.kind !== 'boneyard'
    || isBoneyardPlayerCombatEnabled(world.encounter)
  const combatInputs = combatAdmissionEnabled
    ? inputs
    : Object.fromEntries(Object.entries(inputs).map(([playerId, input]) => [
        playerId,
        sealPlayerCombatInput(
          input,
          playerBeltAt(playerEntities, playerId)!,
        ),
      ]))
  let gameRng = previous.gameRng
  let secondaryAbilities = { ...previous.secondaryAbilities, rng: rescueProtection.rng }
  let levelUpBarrier = previous.levelUpBarrier
  let nextLevelUpBarrierId = previous.nextLevelUpBarrierId
  const unsteppedSecondaryActorIds = new Set<number>()
  const lethalObserver: BoneyardEnemyLethalObserver = {
    attributionObserver,
    onReward: ({ enemy, playerId }) => {
      if (world.kind !== 'boneyard' || playerId === null) return
      const run = world.hallOfFameRuns[playerId]
      const before = playerProgressionAt(playerEntities, playerId)
      if (run === undefined || before === null) return
      world = {
        ...world,
        hallOfFameRuns: {
          ...world.hallOfFameRuns,
          [playerId]: recordNativeHallOfFameAwesomestKill(run, {
            enemy,
            player: {
              currentHealth: before.currentHealth,
              level: before.level,
              maximumHealth: before.maximumHealth,
              scoreHealthMultiplierEnabled: before.lifeState === 'alive',
            },
            regionPulseAccumulator: world.enemyWorldFeedback.accumulator,
          }, (count) => {
            const draw = drawNativeInteger(gameRng, count)
            gameRng = draw.state
            return draw.value
          }),
        },
      }

      const after = playerProgressionAt(playerEntities, playerId)
      const currentRun = world.kind === 'boneyard'
        ? world.hallOfFameRuns[playerId]
        : undefined
      if (world.kind === 'boneyard' && after !== null && currentRun !== undefined) {
        world = {
          ...world,
          hallOfFameRuns: {
            ...world.hallOfFameRuns,
            [playerId]: recordNativeHallOfFameOrdinaryKill(
              currentRun,
              {
                currentHealth: after.currentHealth,
                level: after.level,
                maximumHealth: after.maximumHealth,
                scoreHealthMultiplierEnabled: after.lifeState === 'alive',
              },
              world.enemyWorldFeedback.accumulator,
            ),
          },
        }
      }
    },
  }
  const contacts = applyPlayerContacts({ world, playerEntities, secondaryAbilities, enhancedEffects: previous.enhancedEffects },
    resolvedPlayers, result.playerDamage ?? [], tick, extensions, worldManagerOrder.register, writeScreenFlash)
  world = contacts.world
  playerEntities = contacts.playerEntities
  secondaryAbilities = contacts.secondaryAbilities
  resolvedPlayers = contacts.resolvedPlayers
  const { appliedPlayerDamage, reflectedEnemyDamage, deflectPitchesByEventId, playerDamageSoundEvents } = contacts
  for (const reward of result.rewards ?? []) {
    if (reward.playerId === null || playerEntityIndex(playerEntities, reward.playerId) < 0) continue
    const previousLevel = playerProgressionAt(playerEntities, reward.playerId)?.level
    const progressionState: GameSimulationState = {
      ...previous,
      gameRng,
      levelUpBarrier,
      nextLevelUpBarrierId,
      playerEntities,
      secondaryAbilities,
    }
    const participantIds = levelUpParticipantIds(progressionState)
    if (!participantIds.includes(reward.playerId)) continue
    const rewardDerived = playerSkillDerivedStatsAt(playerEntities, reward.playerId)
    const creditedExperience = boneyardEnemyExperienceAward({
      arenaPlayerCount: participantIds.length,
      evaluatedActorReward: reward.experience,
      receiverLevel: getPlayerProgression(progressionState, reward.playerId).level,
      receiverXpBonus: rewardDerived?.experienceBonus ?? 0,
    })
    attributionObserver?.onEnemyKillExperience({
      actorId: reward.actorId,
      amount: creditedExperience,
      enemyToken: reward.lootSource.enemyToken,
      playerId: reward.playerId,
    })
    const awarded = grantSharedGameSimulationExperience(
      progressionState,
      reward.playerId,
      creditedExperience,
      extensions?.resolveBoast,
    )
    playerEntities = awarded.playerEntities
    levelUpBarrier = awarded.levelUpBarrier
    nextLevelUpBarrierId = awarded.nextLevelUpBarrierId
    secondaryAbilities = awarded.secondaryAbilities
    gameRng = awarded.gameRng
    const level = playerProgressionAt(playerEntities, reward.playerId)?.level
    if (previousLevel !== undefined && level !== undefined && level > previousLevel) {
      const triggered = triggerMindblowingRing(
        playerEntities,
        secondaryAbilities,
        world,
        reward.playerId,
        level,
        tick,
        worldManagerOrder,
        previous.enhancedEffects,
        lethalObserver,
      )
      secondaryAbilities = triggered.secondaryAbilities
      world = triggered.world
      for (const actorId of triggered.actorIds) unsteppedSecondaryActorIds.add(actorId)
    }
  }
  const bonusSkillChoicePlayerIds: string[] = []
  const lootTextOverrides = new Map<number, string>()
  for (const pickup of result.lootPickups ?? []) {
    if (playerEntityIndex(playerEntities, pickup.playerId) < 0) continue
    attributionObserver?.onLootPickup?.({
      amount: pickup.amount,
      bonusKind: pickup.bonusKind,
      itemKind: pickup.item?.kind ?? null,
      itemName: pickup.item?.name ?? null,
      itemQuantity: pickup.item?.quantity ?? null,
      kind: pickup.kind,
      orbKind: pickup.orbKind,
      playerId: pickup.playerId,
    })
    switch (pickup.kind) {
      case 'gold':
        playerEntities = creditPlayerEntityLootGold(
          playerEntities,
          pickup.playerId,
          pickup.amount,
        )
        break
      case 'sack':
        if (pickup.item !== null) {
          playerEntities = insertPlayerEntityLootItem(
            playerEntities,
            pickup.playerId,
            pickup.item,
          ).store
        }
        break
      case 'orb':
        if (pickup.orbKind === 'health') {
          playerEntities = restorePlayerEntityHealth(
            playerEntities,
            pickup.playerId,
            Math.fround(pickup.orbValue * 25),
          )
        } else if (pickup.orbKind === 'mana') {
          playerEntities = applyFilteredManaDelta(
            playerEntities,
            pickup.playerId,
            Math.fround(pickup.orbValue * 40),
            'stock-orb',
            tick,
            extensions,
          )
        }
        break
      case 'bonus':
        if (pickup.bonusKind === 0) {
          const granted = grantPlayerEntityBonusSkillChoice(
            playerEntities,
            pickup.playerId,
            gameRng,
          )
          playerEntities = granted.store
          gameRng = granted.rng
          const automatic = assignAutomaticSkillChoices(
            playerEntities,
            [pickup.playerId],
            gameRng,
            extensions?.resolveBoast,
          )
          playerEntities = automatic.store
          gameRng = automatic.rng
          bonusSkillChoicePlayerIds.push(pickup.playerId)
        } else if (pickup.bonusKind === 1 && world.kind === 'boneyard') {
          const increased = increaseRandomPlayerEntitySkill(
            playerEntities,
            pickup.playerId,
            world.loot.sharedRng,
          )
          playerEntities = increased.store
          world = { ...world, loot: { ...world.loot, sharedRng: increased.rng } }
          if (increased.skillId !== null) {
            lootTextOverrides.set(
              pickup.actorId,
              `${NATIVE_SKILL_CATALOG[increased.skillId]?.name ?? `Skill ${increased.skillId}`} +1`,
            )
          }
        } else if (pickup.bonusKind === 2) {
          playerEntities = applyPlayerEntityDamageX4Bonus(playerEntities, pickup.playerId)
        }
        break
    }
  }
  if (bonusSkillChoicePlayerIds.length > 0 && levelUpBarrier === null) {
    const sourcePlayerId = bonusSkillChoicePlayerIds[0]!
    const sourceProgression = playerProgressionAt(playerEntities, sourcePlayerId)
    if (sourceProgression !== null) {
      const participantIds = stableExistingPlayerIds(
        playerEntities,
        previous.run.eligiblePlayerIds,
      )
      const pendingPlayerIds = pendingOfferPlayerIds(playerEntities, participantIds)
      levelUpBarrier = createLevelUpBarrier(
        nextLevelUpBarrierId,
        sourcePlayerId,
        sourceProgression.experience,
        sourceProgression.level,
        participantIds,
        pendingPlayerIds,
        world.kind === 'boneyard' ? world.runId : null,
      )
      nextLevelUpBarrierId += 1
    }
  }
  const boneyardCollision = result.world.kind === 'boneyard'
    ? withBoneyardGateCollision(result.world.collision, result.world.gateLeaves)
    : null
  const boneyardStaticCollision = result.world.kind === 'boneyard'
    ? result.world.collision
    : null
  const boneyardSpellBounds = result.world.kind === 'boneyard'
    ? result.world.arenaTransition === null
      ? result.world.bounds
      : boneyardActiveBounds(result.world.arenaTransition)
    : null
  const spellObstructionPoint = (
    playerId: string,
    start: Vector2,
    end: Vector2,
    excludedSourceId: string | undefined,
    nativeExclusionMask: number,
  ): Vector2 | null => {
    if (result.world.kind === 'boneyard') {
      return firstBoneyardLineObstruction(
        start,
        end,
        boneyardSpellBounds!,
        boneyardCollision!,
        excludedSourceId,
        nativeExclusionMask,
      )
    }
    const region = result.world.participants[playerId]?.region
    return region === undefined
      ? null
      : firstHubRegionLineObstruction(region, start, end)
  }
  let spellsBeforePrimary = previous.primarySpells
  const knockbackPlayerCombat = () => Object.fromEntries(playerEntities.identities.map(({ playerId }, index) => [
    playerId, { alive: playerEntities.progressions[index]!.lifeState === 'alive',
      collisionEnabled: playerCollisionEnabledAfterCombatTick(playerEntities.progressions[index]!),
      eligible: previous.run.eligiblePlayerIds.includes(playerId), movementScale: playerEntityMovementScale(playerEntities, playerId) },
  ]))
  let staffCameraDisplacements: readonly NativeSecondaryCameraDisplacement[] = []
  let staffActingPlayerIds: ReadonlySet<string> = new Set()
  let postStaffInputs = combatInputs
  if (world.kind === 'boneyard') {
    const staff = stepPlayerStaffCombatSystem({
      moveKnockbackArea: (enemies, targetId, delta, sourceActorId) => {
        if (world.kind !== 'boneyard') throw new Error('Staff area movement requires its Boneyard')
        const moved = moveBoneyardKnockbackAreaTarget({ ...world, enemies }, resolvedPlayers,
          targetId, delta, sourceActorId, knockbackPlayerCombat())
        world = { ...world, lanternPosition: moved.world.lanternPosition }
        return { enemies: moved.world.enemies, contactIds: moved.contactIds }
      },
      enhancedEffects: previous.enhancedEffects,
      combatAdmissionEnabled,
      enemies: world.enemies,
      inputs: combatInputs,
      lethalObserver,
      movementContactsByPlayerId: result.movementContactsByPlayerId ?? {},
      movementEpochActiveByPlayerId: result.movementEpochActiveByPlayerId ?? {},
      knockbackTargetVisible: (origin, target) => {
        const blocked = firstBoneyardPathBlockProgress(
          origin,
          target,
          boneyardSpellBounds!,
          boneyardCollision!,
          0,
        )
        return blocked === null || blocked >= 1
      },
      playerEntities,
      players: resolvedPlayers,
      registerWorldPainter: worldManagerOrder.register,
      rng: secondaryAbilities.rng,
      secondaryActionPlayerIds: new Set(Object.entries(secondaryAbilities.players)
        .filter(([, player]) => player.castAction !== null || player.castSpinTicksRemaining > 0)
        .map(([playerId]) => playerId)),
      spells: spellsBeforePrimary,
      tick,
      worldKey: `boneyard:${world.runId}`,
    })
    playerEntities = staff.playerEntities
    staffCameraDisplacements = staff.cameraDisplacements
    resolvedPlayers = staff.players
    secondaryAbilities = { ...secondaryAbilities, rng: staff.rng }
    spellsBeforePrimary = staff.spells
    staffActingPlayerIds = staff.actingPlayerIds
    world = {
      ...world,
      enemies: staff.enemies,
      enemyEvents: retainBoneyardEnemyEvents(world.enemyEvents, staff.events, tick),
    }
    if (staff.displacements.length > 0) {
      world = applyBoneyardSecondaryEnemyKnockbacks(
        world,
        resolvedPlayers,
        staff.displacements.map(({ actorId, delta }) => ({
          delta,
          sourceActorId: 0,
          targetId: actorId,
        })),
        Object.fromEntries(playerEntities.identities.map(({ playerId }, index) => [
          playerId,
          {
            alive: playerEntities.progressions[index]!.lifeState === 'alive',
            collisionEnabled: playerCollisionEnabledAfterCombatTick(
              playerEntities.progressions[index]!,
            ),
            eligible: previous.run.eligiblePlayerIds.includes(playerId),
            movementScale: playerEntityMovementScale(playerEntities, playerId),
          },
        ])),
      )
    }
    for (const perturbation of staff.headingPerturbations) {
      world = {
        ...world,
        enemies: applyBoneyardStaffHeadingPerturbation(
          world.enemies,
          perturbation.actorId,
          perturbation.headingDegrees,
        ),
      }
    }
    for (const dazzle of staff.dazzleRequests) {
      secondaryAbilities = applyNativeSecondaryDazzle(
        secondaryAbilities,
        `boneyard:${world.runId}`,
        dazzle.targetId,
        dazzle.durationTicks,
      )
    }
    for (const feedback of staff.pikeBreakFeedback) {
      secondaryAbilities = emitNativePlayerScreenFlash(secondaryAbilities, {
        ...feedback,
        screenFlash: {
          alpha: 1,
          blue: 1,
          decayPerTick: Math.fround(0.1),
          green: 1,
          pointAttenuated: false,
          red: 1,
        },
        tick,
      }, writeScreenFlash)
    }
    postStaffInputs = Object.fromEntries(Object.entries(combatInputs).map(([playerId, input]) => [
      playerId,
      staff.actingPlayerIds.has(playerId)
        ? { ...input, cast: { ...input.cast, primary: false } }
        : input,
    ]))
  }
  const unsteppedSecondaryActors = secondaryAbilities.actors.filter(({ id }) => (
    unsteppedSecondaryActorIds.has(id)
  ))
  for (const [playerId, input] of Object.entries(postStaffInputs)) {
    const slot = input.cast.quickbar
    if (slot === null) continue
    const skillBook = playerSkillBookAt(playerEntities, playerId)
    const entry = playerBeltAt(playerEntities, playerId)?.[slot] ?? null
    const skillId = entry?.kind === 'skill' ? entry.skillId : null
    const category = skillId === null ? null : nativeSkillCategory(skillId)
    if (skillId !== null && category === 1) {
      if (!gameSimulationHubCollegePrimaryUnset(world, playerEntities, playerId)) {
        playerEntities = selectPlayerEntityPrimarySkill(playerEntities, playerId, skillId)
      }
    } else if (skillId !== null && category === 2) {
      playerEntities = failPlayerEntityBoast(
        playerEntities,
        playerId,
        'secondary-cast',
        extensions,
      )
    } else if (
      skillId !== null
      && category === 3
      && slot !== (secondaryAbilities.players[playerId]?.heldSlot ?? null)
      && (playerProgressionAt(playerEntities, playerId)?.mindChugTicksRemaining ?? 0) === 0
      && (skillBook?.effectiveRanks[skillId] ?? 0) > 0
    ) {
      playerEntities = selectPlayerEntityConcentrationSkill(playerEntities, playerId, skillId)
    }
  }
  const secondaryProjectileVisible = world.kind === 'boneyard'
    ? createBoneyardProjectileVisibility(world.bounds, Object.entries(resolvedPlayers).map(([playerId, player]) => {
        const input = postStaffInputs[playerId] ?? createIdlePlayerCharacterInput()
        return { position: player.position, viewportHeight: input.viewportHeight, viewportWidth: input.viewportWidth }
      }))
    : null
  if (world.kind === 'boneyard') {
    const weapons = stepNativeDeathWeaponActors(world.deathWeapons, tick, secondaryAbilities.rng)
    world = { ...world, deathWeapons: weapons.actors }
    secondaryAbilities = { ...secondaryAbilities, rng: weapons.rng }
  }
  const secondaryResult = stepNativeSecondaryAbilities({
    ...secondaryAbilities,
    actors: secondaryAbilities.actors.filter(({ id }) => !unsteppedSecondaryActorIds.has(id)),
  }, createNativeSecondaryTickContext(
    world,
    boneyardCollision,
    resolvedPlayers,
    playerEntities,
    postStaffInputs,
    spellsBeforePrimary,
    secondaryAbilities,
    worldManagerOrder,
    secondaryProjectileVisible,
    tick,
    previous.enhancedEffects,
    writeScreenFlash,
    {
      readWorld: () => world,
      move: (worldKey, targetId, delta, sourceActorId) => {
        if (world.kind !== 'boneyard' || worldKey !== `boneyard:${world.runId}`) return []
        const moved = moveBoneyardKnockbackAreaTarget(world, resolvedPlayers,
          targetId, delta, sourceActorId, knockbackPlayerCombat())
        world = moved.world
        return moved.contactIds
      },
    },
  ))
  secondaryAbilities = unsteppedSecondaryActors.length === 0
    ? secondaryResult.state
    : {
        ...secondaryResult.state,
        actors: Object.freeze([
          ...secondaryResult.state.actors,
          ...unsteppedSecondaryActors,
        ].sort((left, right) => left.id - right.id)),
      }
  const secondaryCameraDisplacements = secondaryAbilities.cameraDisplacements
  secondaryAbilities = { ...secondaryAbilities, cameraDisplacements: [] }
  for (const proposal of [...staffCameraDisplacements, ...secondaryCameraDisplacements]) {
    secondaryAbilities = recordNativeSecondaryCameraDisplacement(secondaryAbilities,
      proposal.worldKey, proposal.displacement, proposal.tick)
  }
  if (world.kind === 'boneyard' && secondaryResult.etherDrainWorldAnimationContacts.length > 0) {
    const moved = applyBoneyardEtherDrainWorldAnimationForces(world, spellsBeforePrimary, secondaryAbilities,
      secondaryResult.etherDrainWorldAnimationContacts)
    world = moved.world
    spellsBeforePrimary = moved.primary
    secondaryAbilities = moved.secondary
  }
  if (world.kind === 'boneyard' && secondaryResult.etherDrainContacts.length > 0) {
    const moved = applyBoneyardEtherDrainForces(world, resolvedPlayers, secondaryAbilities,
      secondaryResult.etherDrainContacts, Object.fromEntries(playerEntities.identities.map(({ playerId }, index) => [playerId, {
        alive: playerEntities.progressions[index]!.lifeState === 'alive',
        collisionEnabled: playerCollisionEnabledAfterCombatTick(playerEntities.progressions[index]!),
        eligible: previous.run.eligiblePlayerIds.includes(playerId),
        movementScale: playerEntityMovementScale(playerEntities, playerId),
      }])))
    world = moved.world
    resolvedPlayers = moved.players
    secondaryAbilities = moved.secondary
    for (const fieldId of moved.consumedFieldActorIds) {
      secondaryAbilities = enrollNewSecondaryPainterOwners(secondaryAbilities,
        pulseNativeEtherDrain(secondaryAbilities, fieldId, 1, tick), worldManagerOrder.register)
    }
    const fieldDamage: BoneyardEnemyPlayerDamage[] = secondaryResult.etherDrainContacts.flatMap(contact => {
      if (contact.amount <= 0 || (contact.target.kind !== 'player' && contact.target.kind !== 'golem')) return []
      const field = secondaryAbilities.actors.find(actor => actor.id === contact.sourceActorId)
      if (!field) return []
      return [{ actorId: 0, coldSlowTicks: 0, dazzleTicks: 0, eventId: 0, hitStrength: contact.hitStrength,
        magicDamage: contact.amount, physicalDamage: 0, poisonDamage: 0, poisonDuration: 0,
        playerId: contact.target.kind === 'player' ? contact.target.id : `golem:${contact.target.id}`,
        source: { position: field.position, collisionRadius: field.radius, reflectableActorId: null },
        suppressHitResponse: (contact.damageFlags & 8) !== 0,
      }]
    })
    const received = applyPlayerContacts({ world, playerEntities, secondaryAbilities, enhancedEffects: previous.enhancedEffects },
      resolvedPlayers, fieldDamage, tick, extensions, worldManagerOrder.register, writeScreenFlash)
    world = received.world
    // Field flags suppress ordinary hit feedback; charm loss and rescue remain
    // independent in retail Player damage (0x0052FCEA, 0x005304B0).
    const feedback = received.playerDamageSoundEvents.filter(event => event.type === 'player-charm-lost'
      || event.type === 'player-cheat-death')
    if (world.kind === 'boneyard' && feedback.length > 0) {
      world = { ...world, enemyEvents: retainBoneyardEnemyEvents(world.enemyEvents,
        feedback, tick) }
    }
    playerEntities = received.playerEntities
    secondaryAbilities = received.secondaryAbilities
    resolvedPlayers = received.resolvedPlayers
  }
  const secondaryOutcomes = applySecondaryPlayerOutcomes(
    playerEntities,
    resolvedPlayers,
    secondaryAbilities,
    previous.secondaryAbilities,
    secondaryResult,
    tick,
    extensions,
  )
  playerEntities = secondaryOutcomes.playerEntities
  secondaryAbilities = secondaryOutcomes.secondaryAbilities
  const secondaryPlayers = secondaryOutcomes.secondaryPlayers
  const primaryOverridePlayerIds = new Set(secondaryResult.primaryOverridePlayerIds)
  const primaryInputs = Object.fromEntries(Object.entries(postStaffInputs).map(([playerId, input]) => [
    playerId,
    primaryOverridePlayerIds.has(playerId)
      || secondaryAbilities.players[playerId]?.castAction != null
      || (secondaryAbilities.players[playerId]?.castSpinTicksRemaining ?? 0) > 0
      ? { ...input, cast: { ...input.cast, primary: false } }
      : input,
  ]))
  const boulderGravestoneSourceIds = result.world.kind === 'boneyard'
    ? gravestoneSourceIds(result.world.scenerySpellTargets)
    : undefined
  const entityPlayers = playerCharacterRecords(playerEntities)
  const primaryPlayers: Record<PlayerId, PlayerCharacterState> = Object.fromEntries(
    Object.entries(secondaryPlayers).map(([playerId, player]) => [
      playerId,
      entityPlayers[playerId] === undefined
        ? player
        : { ...player, primaryCast: entityPlayers[playerId].primaryCast },
    ]),
  )
  const previousPrimaryPlayers = playerCharacterRecords(previous.playerEntities)
  const primaryPreviousPlayers: Record<PlayerId, PlayerCharacterState> = Object.fromEntries(
    Object.entries(previousPrimaryPlayers).map(([playerId, player]) => {
      const current = primaryPlayers[playerId]
      return [
        playerId,
        current !== undefined
          && current.primaryCast.selectedPrimaryId !== player.primaryCast.selectedPrimaryId
          ? { ...player, primaryCast: current.primaryCast }
          : player,
      ]
    }),
  )
  // The world stays immutable until this whole cast pass has completed.
  let primaryTargets: readonly PrimarySpellTarget[] | undefined
  const cast = stepPrimarySpells({
    writeScreenFlash,
    enhancedEffects: previous.enhancedEffects,
    canPlaceProjectile: (spell, position, radius) => {
      if (result.world.kind === 'boneyard') {
        return canPlaceBoneyardBody(
          position,
          boneyardSpellBounds!,
          boneyardCollision!,
          radius,
        )
      }
      const region = result.world.participants[spell.ownerId]?.region
      return region !== undefined && isHubRegionTraversable(region, position, radius)
    },
    canTraverseProjectile: (spell, from, to, radius = 0, nativeExclusionMask = 0) => {
      if (result.world.kind === 'boneyard') {
        const ignoredSourceIds = spell.kind === 'earth'
          || (spell.kind === 'weld-persistent' && spell.buildId === 1006)
          ? boulderGravestoneSourceIds
          : undefined
        return radius > 0
          ? firstBoneyardPathBlockProgress(
              from,
              to,
              boneyardSpellBounds!,
              boneyardCollision!,
              radius,
              ignoredSourceIds,
            ) === null
          : firstBoneyardLineObstruction(
              from,
              to,
              boneyardSpellBounds!,
              boneyardCollision!,
              undefined,
              nativeExclusionMask,
            ) === null
      }
      const region = result.world.participants[spell.ownerId]?.region
      if (region === undefined) return false
      return radius > 0
        ? isHubRegionPathTraversable(region, from, to, radius)
        : firstHubRegionLineObstruction(region, from, to) === null
    },
    ...(result.world.kind === 'boneyard'
      ? {
          findEnemyRoute: (
            start: Readonly<{ x: number; y: number }>,
            end: Readonly<{ x: number; y: number }>,
            clearance: number,
            bodyRadius: number,
          ) => findBoneyardEnemyRoute({
            bodyRadius,
            bounds: boneyardSpellBounds!,
            clearance,
            end,
            start,
            // GoodImp shares the persistent Arena NavMesh rather than
            // rebuilding it from each tick's articulated gate leaves.
            world: boneyardStaticCollision!,
          }),
          isEnemyPathClear: (
            start: Readonly<{ x: number; y: number }>,
            end: Readonly<{ x: number; y: number }>,
          ) => firstBoneyardPathBlockProgress(
            { ...start },
            { ...end },
            boneyardSpellBounds!,
            boneyardCollision!,
            0,
          ) === null,
        }
      : {}),
    castAuthority: Object.fromEntries(playerEntities.identities.flatMap(({ playerId }, index) => {
      if (gameSimulationHubCollegePrimaryUnset(result.world, playerEntities, playerId)) return []
      const weaponType = playerEntities.economies[index]!.equipment.weapon?.equipmentType
      const progression = playerEntities.progressions[index]!
      const derived = playerSkillDerivedStatsAt(playerEntities, playerId)
      const runtime = playerSkillRuntimeAt(playerEntities, playerId)
      if (derived === null || runtime === null) {
        throw new Error(`player ${playerId} has no native skill runtime`)
      }
      const primarySkill = nativePrimarySkillProfile(
        playerEntities.skillBooks[index]!,
        playerEntities.statBooks[index]!,
        {
          damage: derived.offensiveDamageFactor,
          equipment: runtime.equipmentModifiers,
          globalFlatDamage: derived.offensiveDamageFlat,
          globalManaReduction: derived.offensiveManaCostReduction,
          manaCostWaived: progression.hagathaRuntime.reverieActive,
          manaCost: derived.offensiveManaCostFactor,
        },
      )
      return [[
        playerId,
        {
          alive: progression.lifeState === 'alive',
          actionTimeFactor: playerMovementScale(progression),
          availableMana: progression.currentMana,
          castProgressFactor: derived.castProgressFactor,
          handCastFactor: derived.handCastFactor,
          weaponKind: weaponType === 'wand' || weaponType === 'staff' ? weaponType : null,
          eligible: playerEntityCanCast(playerEntities, playerId)
            && progression.pendingOffer === null,
          planeActive: (
            secondaryAbilities.players[playerId]?.planewalkerTicksRemaining ?? 0
          ) > 0,
          primarySkill,
        },
      ] as const]
    })),
    inputs: primaryInputs,
    players: primaryPlayers,
    previousPlayers: primaryPreviousPlayers,
    registerWorldPainter: worldManagerOrder.register,
    rng: previous.combatRng,
    spells: spellsBeforePrimary,
    tick,
    viewScale: result.world.kind === 'hub' ? HUB_CAMERA_SCALE : 1.35,
    spellObstructionPoint,
    playerLightRegistration: (playerId) => {
      const index = playerEntities.identities.findIndex(identity => identity.playerId === playerId)
      const registration = playerEntities.lightings[index]?.lightRegistration
      if (!registration) throw new Error('Flame factory lost its player light registration')
      return registration
    },
    flameLashViewBounds: (playerId) => {
      const player = resolvedPlayers[playerId]!
      const bounds = result.world.kind === 'boneyard'
        ? result.world.tutorial !== null
          ? nativeTutorialCameraBounds(result.world.tutorial) ?? result.world.bounds
          : result.world.arenaTransition?.cameraBounds ?? result.world.bounds
        : (() => {
            const definition = HUB_REGION_DEFINITIONS[result.world.participants[playerId]?.region ?? 'courtyard']
            return { x: 0, y: 0, w: definition.width, h: definition.height }
          })()
      const input = primaryInputs[playerId] ?? createIdlePlayerCharacterInput()
      return nativePrimaryViewBounds({ bounds, focus: player.position, padding: 25,
        scale: result.world.kind === 'hub' ? HUB_CAMERA_SCALE : 1.35,
        viewportHeight: input.viewportHeight, viewportWidth: input.viewportWidth })
    },
    spellRangeEndpoint: (playerId, start, direction, padding) => {
      const bounds = result.world.kind === 'boneyard'
        ? result.world.tutorial !== null
          ? nativeTutorialCameraBounds(result.world.tutorial) ?? result.world.bounds
          : result.world.arenaTransition?.cameraBounds ?? result.world.bounds
        : (() => {
            const region = result.world.participants[playerId]?.region
            if (region === undefined) return { x: start.x, y: start.y, w: 0, h: 0 }
            const definition = HUB_REGION_DEFINITIONS[region]
            return { x: 0, y: 0, w: definition.width, h: definition.height }
          })()
      const input = primaryInputs[playerId] ?? createIdlePlayerCharacterInput()
      const focus = resolvedPlayers[playerId]?.position ?? start
      const scale = result.world.kind === 'hub' ? HUB_CAMERA_SCALE : 1.35
      const view = nativePrimaryViewBounds({
        bounds,
        focus,
        padding,
        scale,
        viewportHeight: input.viewportHeight,
        viewportWidth: input.viewportWidth,
      })
      return nativePrimaryViewRayEndpoint({ direction, start, view })
    },
    spellTargets: () => {
      primaryTargets ??= result.world.kind === 'boneyard'
        ? boneyardPrimarySpellTargets(result.world)
        : []
      return primaryTargets
    },
    worldKeyForPlayer: (playerId) => result.world.kind === 'hub'
      ? `hub:${result.world.participants[playerId]?.region ?? 'courtyard'}`
      : `boneyard:${result.world.runId}`,
  })
  for (const playerId of cast.manaUnderflowPlayerIds) {
    playerEntities = failPlayerEntityBoast(
      playerEntities,
      playerId,
      'mana-underflow',
      extensions,
    )
  }
  for (const [playerId, cost] of Object.entries(cast.manaSpent)) {
    if (cost <= 0) continue
    playerEntities = applyFilteredManaDelta(
      playerEntities,
      playerId,
      -cost,
      'primary-cast',
      tick,
      extensions,
      `primary spell mana authority diverged for ${playerId}`,
    )
  }
  deferredEnemyProjectileLightRegistrations?.commit(worldManagerOrder)
  const airWaterVisualOwners = playerEntities.identities.flatMap(({ playerId }, index) => {
    const player = cast.players[playerId]
    const runtime = playerEntities.skillRuntimes[index]
    const skillBook = playerEntities.skillBooks[index]
    const statBook = playerEntities.statBooks[index]
    const derived = playerSkillDerivedStatsAt(playerEntities, playerId)
    if (!player || !runtime || !skillBook || !statBook || !derived) return []
    const hurricane = nativeHurricaneChargeTick(
      runtime.hurricaneCharge,
      runtime.hurricaneRefreshed,
      runtime.hurricaneEnabled,
      player.primaryCast.channelActive
        && skillBook.primarySkillId === 24
        && !player.primaryCast.underpowered,
    )
    return [{
      hurricaneCharge: hurricane.nextCharge,
      hurricaneContactCharge: hurricane.contactCharge,
      hurricaneDamageMaximum: resolveNativeSkillDamageValue(
        29,
        effectiveSkillNumericValue(skillBook, statBook, 29, 'mDamage2'),
        {
          damage: derived.offensiveDamageFactor,
          equipment: runtime.equipmentModifiers,
          globalFlatDamage: derived.offensiveDamageFlat,
          globalManaReduction: derived.offensiveManaCostReduction,
          manaCost: derived.offensiveManaCostFactor,
        },
      ),
      hurricaneDamageMinimum: resolveNativeSkillDamageValue(
        29,
        effectiveSkillNumericValue(skillBook, statBook, 29, 'mDamage1'),
        {
          damage: derived.offensiveDamageFactor,
          equipment: runtime.equipmentModifiers,
          globalFlatDamage: derived.offensiveDamageFlat,
          globalManaReduction: derived.offensiveManaCostReduction,
          manaCost: derived.offensiveManaCostFactor,
        },
      ),
      ownerId: playerId,
      position: player.position,
      worldKey: result.world.kind === 'hub'
        ? `hub:${result.world.participants[playerId]?.region ?? 'courtyard'}`
        : `boneyard:${result.world.runId}`,
    }]
  })
  const hurricaneVisuals = synchronizeAirWaterPlayerVisualActors(
    cast.spells,
    airWaterVisualOwners,
    tick,
    cast.rng,
    cast.channelEmissions,
    worldManagerOrder.register,
    previous.enhancedEffects,
  )
  let primarySpells = hurricaneVisuals.spells
  let combatRng = hurricaneVisuals.rng
  if (world.kind === 'boneyard') {
    const boneyardWorldKey = `boneyard:${world.runId}`
    const previousEvents = world.enemyEvents
    const previousLootEvents = previous.world.kind === 'boneyard'
      && previous.world.runId === world.runId
      ? previous.world.lootEvents
      : []
    const resolvedEnemyEvents = (result.enemyEvents ?? []).map((event) => {
      const deflectPitch = deflectPitchesByEventId.get(event.eventId)
      return deflectPitch === undefined
        ? event
        : Object.freeze({ ...event, deflectPitch })
    })
    world = {
      ...world,
      enemyEvents: retainBoneyardEnemyEvents(
        previousEvents,
        [...resolvedEnemyEvents, ...playerDamageSoundEvents],
        tick,
      ),
      lootEvents: retainBoneyardLootEvents(
        previousLootEvents,
        (result.lootEvents ?? []).map((event) => {
          const text = lootTextOverrides.get(event.actorId)
          return text === undefined || event.type !== 'loot-pickup'
            ? event
            : { ...event, text }
        }),
        tick,
      ),
    }
    for (const reflection of reflectedEnemyDamage) {
      const reflected = damageBoneyardEnemy(world.enemies, {
        enhancedEffects: previous.enhancedEffects,
        actorId: reflection.actorId,
        amount: reflection.amount,
        lethalObserver,
        registerWorldPainter: worldManagerOrder.register,
        sourcePlayerId: reflection.playerId,
        tick,
      })
      if (reflected.accepted) {
        world = {
          ...world,
          enemies: reflected.store,
          enemyEvents: retainBoneyardEnemyEvents(
            world.enemyEvents,
            reflected.events,
            tick,
          ),
        }
      }
    }
    const etherDrainFields = secondaryAbilities.actors.filter(actor => actor.kind === 'ether-drain' && actor.worldKey === boneyardWorldKey)
    const secondaryDeaths: ReturnType<typeof resolveBoneyardSpecialDeathPayload>[] = []
    const secondaryCombat = resolveBoneyardNativeSecondaryCombat(
      world.enemies,
      { ...secondaryResult, damage: [...secondaryResult.damage, ...secondaryResult.etherDrainContacts.flatMap(contact => (
        contact.target.kind === 'enemy' && contact.amount > 0 ? [{ amount: contact.amount, etherDrain: (contact.damageFlags & 0x100) !== 0,
          hitStrength: contact.hitStrength, kind: 'magic' as const, ownerId: contact.ownerId,
          sourceActorId: contact.sourceActorId, suppressHitReaction: (contact.damageFlags & 8) !== 0,
          suppressHurtSound: (contact.damageFlags & 8) !== 0, targetId: contact.target.id,
        }] : []
      ))] },
      tick,
      lethalObserver,
      (targetId, ownerId) => {
        const nativeTypeId = world.kind === 'boneyard'
          ? world.enemies.actors.find(({ id }) => id === targetId)?.config.nativeTypeId
          : undefined
        const economy = playerEconomyAt(playerEntities, ownerId)
        return nativeTypeId === undefined || economy === null
          ? 1
          : nativeHagathaBossDamageFactor(economy.ownedPerkSelectors, nativeTypeId)
      },
      worldManagerOrder.register,
      etherDrainFields.map(({ position }) => position),
      previous.enhancedEffects,
      (enemies, contact, victim) => {
        const detonation = resolveBoneyardSpecialDeathPayload({
          payload: contact.specialDeathPayload,
          victim,
          sourceEnemies: enemies,
          nextSpellId: primarySpells.nextId,
          rng: combatRng,
          ownerId: contact.ownerId,
          tick,
          worldKey: boneyardWorldKey,
          enhancedEffects: previous.enhancedEffects,
          registerWorldPainter: worldManagerOrder.register,
          lethalObserver,
        })
        combatRng = detonation.rng
        primarySpells = { ...primarySpells, nextId: detonation.spells.nextId }
        secondaryDeaths.push(detonation)
        return { enemies: detonation.enemies, events: detonation.events }
      },
    )
    world = {
      ...world,
      enemies: secondaryCombat.enemies,
      enemyEvents: retainBoneyardEnemyEvents(
        world.enemyEvents,
        secondaryCombat.events,
        tick,
      ),
    }
    for (const capture of secondaryCombat.captures) {
      secondaryAbilities = enrollNewSecondaryPainterOwners(secondaryAbilities,
        captureNativeEtherDrainImage(secondaryAbilities, etherDrainFields[capture.fieldIndex]!.id,
          capture.actor ? nativeEtherDrainCapturedImage(capture.actor, tick) : null, tick), worldManagerOrder.register)
    }
    world = applyBoneyardSecondaryEnemyKnockbacks(
      world,
      secondaryPlayers,
      secondaryResult.knockbacks.map((knockback) => {
        const ownerId = secondaryAbilities.actors.find(({ id }) => (
          id === knockback.sourceActorId
        ))?.ownerId ?? previous.secondaryAbilities.actors.find(({ id }) => (
          id === knockback.sourceActorId
        ))?.ownerId
        const pushStrengthFactor = ownerId === undefined
          ? 1
          : playerSkillDerivedStatsAt(playerEntities, ownerId)?.pushStrengthFactor ?? 1
        return pushStrengthFactor === 1
          ? knockback
          : {
              ...knockback,
              delta: {
                x: Math.fround(knockback.delta.x * pushStrengthFactor),
                y: Math.fround(knockback.delta.y * pushStrengthFactor),
              },
            }
      }),
      Object.fromEntries(playerEntities.identities.map(({ playerId }, index) => [
        playerId,
        {
          alive: playerEntities.progressions[index]!.lifeState === 'alive',
          collisionEnabled: playerCollisionEnabledAfterCombatTick(
            playerEntities.progressions[index]!,
          ),
          eligible: previous.run.eligiblePlayerIds.includes(playerId),
          movementScale: playerEntityMovementScale(playerEntities, playerId),
        },
      ])),
    )
    const boneyardWorld = world
    const collision = withBoneyardGateCollision(
      boneyardWorld.collision,
      boneyardWorld.gateLeaves,
    )
    const spiderLightAt = createBoneyardWorldLightSampler(boneyardWorld, secondaryPlayers, boneyardWorld.enemies, tick, {
      inputs, playerEntities, primarySpells, secondaryAbilities,
    })
    const spellCombat = resolveBoneyardSpellCombat(
      boneyardWorld.enemies,
      primarySpells,
      cast.channelEmissions,
      tick,
      `boneyard:${boneyardWorld.runId}`,
      combatRng,
      (start, end, radius) => firstBoneyardPathBlockProgress(
        start,
        end,
        boneyardWorld.bounds,
        collision,
        radius,
      ),
      worldManagerOrder.register,
      (targetId, kind, ownerId) => {
        const prismatic = kind === 'air'
          && (nativeSecondaryTargetEffect(
            secondaryAbilities,
            `boneyard:${boneyardWorld.runId}`,
            targetId,
          )?.prismaticTicks ?? 0) > 0
          ? 2
          : 1
        const nativeTypeId = boneyardWorld.enemies.actors.find(({ id }) => (
          id === targetId
        ))?.config.nativeTypeId
        const economy = playerEconomyAt(playerEntities, ownerId)
        return prismatic * (nativeTypeId === undefined || economy === null
          ? 1
          : nativeHagathaBossDamageFactor(economy.ownedPerkSelectors, nativeTypeId))
      },
      boneyardWorldSceneryTargets(boneyardWorld),
      lethalObserver,
      cast.fireActorContacts,
      (_actorId, start, requested, radius) => resolveBoneyardMovement(
        start,
        requested,
        boneyardWorld.bounds,
        collision,
        radius,
      ),
      (ownerId) => primaryInputs[ownerId]?.viewportWidth
        ?? NATIVE_GAMEPLAY_VIEWPORT_WIDTH,
      spiderLightAt,
      cast.frostMissileWorldContacts,
      previous.enhancedEffects,
    )
    combatRng = spellCombat.rng
    // Contacts already ran synchronously. Publish age-zero actors only after the
    // ordinary source-spell pass so it cannot replay their area damage this tick.
    primarySpells = secondaryDeaths.length === 0 ? spellCombat.spells : {
      ...spellCombat.spells,
      transients: [...spellCombat.spells.transients,
        ...secondaryDeaths.flatMap(death => death.spells.transients)],
    }
    world = {
      ...world,
      enemies: spellCombat.enemies,
      enemyEvents: retainBoneyardEnemyEvents(
        world.enemyEvents,
        spellCombat.events,
        tick,
      ),
    }
    const secondaryBeforeAdvancedBurn = secondaryAbilities
    for (const burn of [...secondaryDeaths.flatMap(death => death.burns), ...spellCombat.burns]) {
      const target = boneyardNativeSecondaryTarget(world.enemies, burn.targetId)
      const ownerIndex = playerEntityIndex(playerEntities, burn.ownerId)
      if (target === null || ownerIndex < 0) continue
      secondaryAbilities = applyNativeSecondaryFireBurn(secondaryAbilities, {
        damage: burn.damage,
        ownerId: burn.ownerId,
        rank: Math.max(1, playerEntities.skillBooks[ownerIndex]!.effectiveRanks[22] ?? 0),
        skillId: 22,
        target,
        worldKey: `boneyard:${boneyardWorld.runId}`,
      })
    }
    for (const burn of [...secondaryDeaths.flatMap(death => death.etherBurns), ...spellCombat.etherBurns]) {
      const target = boneyardNativeSecondaryTarget(world.enemies, burn.targetId)
      const ownerIndex = playerEntityIndex(playerEntities, burn.ownerId)
      if (target === null || ownerIndex < 0) continue
      secondaryAbilities = applyNativeSecondaryEtherBurn(secondaryAbilities, {
        ownerId: burn.ownerId,
        rank: Math.max(1, playerEntities.skillBooks[ownerIndex]!.effectiveRanks[14] ?? 0),
        target,
        worldKey: `boneyard:${boneyardWorld.runId}`,
      })
    }
    if (secondaryAbilities.nextActorId !== secondaryBeforeAdvancedBurn.nextActorId) {
      secondaryAbilities = enrollNewSecondaryPainterOwners(secondaryBeforeAdvancedBurn,
        secondaryAbilities, worldManagerOrder.register)
    }
    for (const effect of [...secondaryDeaths.flatMap(death => death.targetEffects), ...spellCombat.targetEffects]) {
      secondaryAbilities = applyNativeSecondaryTargetEffect(
        secondaryAbilities,
        effect.worldKey,
        effect.targetId,
        effect.patch,
      )
    }
  }
  if (world.kind === 'hub') {
    const flame = finalizeHubFlameLashVisuals(primarySpells, cast.channelEmissions, tick,
      combatRng, previous.enhancedEffects, worldManagerOrder.register)
    primarySpells = flame.spells; combatRng = flame.rng
  }
  const finalizedAirWaterVisuals = finalizeAirWaterPlayerVisualActors(
    primarySpells,
    cast.channelEmissions,
    tick,
    combatRng,
    worldManagerOrder.register,
  )
  primarySpells = finalizedAirWaterVisuals.spells
  combatRng = finalizedAirWaterVisuals.rng
  const players: Record<PlayerId, PlayerCharacterState> = { ...cast.players }
  if (tick % PLAYER_CHARACTER_FOOTSTEP_TICK_INTERVAL === 0) {
    for (const [playerId, player] of Object.entries(cast.players)) {
      const priorPlayer = playerCharacterAt(previous.playerEntities, playerId)
      players[playerId] = priorPlayer
        && priorPlayer.walkCyclePrimary !== player.walkCyclePrimary
        ? { ...player, footstepTick: tick }
        : player
    }
  }
  for (const playerId of secondaryResult.staffCastPulsePlayerIds) {
    const player = players[playerId]
    if (!player) continue
    players[playerId] = {
      ...player,
      primaryCast: {
        ...player.primaryCast,
        weaponPulse: NATIVE_PLAYER_STAFF_CAST_TWO_OVERLAY,
      },
    }
  }
  playerEntities = replacePlayerCharacterRecords(playerEntities, players)
  const combat = stepPlayerEntityCombatTick(
    playerEntities,
    secondaryAbilities.rng,
    staffActingPlayerIds,
    playerCombatMutations(extensions, tick, secondaryAbilities),
    tick,
  )
  playerEntities = combat.store
  secondaryAbilities = { ...secondaryAbilities, rng: combat.rng }
  if (world.kind === 'boneyard') {
    world = recordPlayerCharmLossFeedback(world, playerEntities, combat.hagathaCharmLossPlayerIds, tick)
    world = recordPlayerCheatDeathFeedback(world, playerEntities, combat.cheatDeathPlayerIds, tick, writeScreenFlash)
    secondaryAbilities = spawnAcceptedPlayerRescueWaves(secondaryAbilities, world, playerEntities,
      combat.cheatDeathPlayerIds, worldManagerOrder.register)
    const consumedCorpses = consumeNativeEtherDrainPlayerCorpses(world, playerEntities, secondaryAbilities, tick, worldManagerOrder.register)
    playerEntities = consumedCorpses.playerEntities
    secondaryAbilities = consumedCorpses.secondaryAbilities
  }
  const harden = synchronizePlayerHardenEffects({
    enhancedEffects: previous.enhancedEffects,
    after: playerEntities,
    before: previous.playerEntities,
    chips: contacts.hardenChips,
    register: worldManagerOrder.register,
    rng: combatRng,
    secondary: secondaryAbilities,
    spells: primarySpells,
    tick,
    worldKey: (playerId) => gameWorldKey(world, playerId),
  })
  primarySpells = harden.spells
  secondaryAbilities = harden.secondary
  combatRng = harden.rng
  for (const response of combat.poisonResponses) {
    const character = playerCharacterAt(playerEntities, response.playerId)
    if (character === null) continue
    if (response.kind === 'flash') {
      secondaryAbilities = materializeNativePlayerFlashResponse(secondaryAbilities, {
        ownerId: response.playerId,
        position: character.position,
        response: response.response,
        targetIds: world.kind === 'boneyard'
          ? boneyardNativeSecondaryTargets(world.enemies, character.position,
              NATIVE_FLASH_RESPONSE_RADIUS).map(target => target.id)
          : [],
        tick,
        worldKey: gameWorldKey(world, response.playerId),
      }, worldManagerOrder.register, writeScreenFlash)
    } else if (world.kind === 'boneyard') {
      const event: BoneyardEnemySemanticEvent = {
        actorId: 0,
        deflectPitch: response.pitch,
        eventId: world.enemies.nextEventId,
        targetPlayerId: response.playerId,
        tick,
        type: 'player-deflected',
      }
      world = {
        ...world,
        enemies: { ...world.enemies, nextEventId: world.enemies.nextEventId + 1 },
        enemyEvents: retainBoneyardEnemyEvents(world.enemyEvents, [event], tick),
      }
    }
  }
  for (const { playerId } of playerEntities.identities) {
    const progression = playerProgressionAt(playerEntities, playerId)
    const lighting = playerLightingAt(playerEntities, playerId)
    if (!progression || !lighting) continue
    if (
      progression.lifeState === 'dying'
      && !progression.corpseConsumed
      && lighting.deathWeaponPainterRegistration === null
    ) {
      playerEntities = setPlayerDeathWeaponPainterRegistration(
        playerEntities,
        playerId,
        worldManagerOrder.register('actor'),
      )
      if (world.kind === 'boneyard') {
        const character = playerCharacterAt(playerEntities, playerId)!
        const economy = playerEconomyAt(playerEntities, playerId)!
        const born = createNativeDeathWeaponActor({ deathEpoch: progression.deathEpoch,
          headingIndex: character.headingIndex, id: world.nextDeathWeaponId, ownerId: playerId,
          painterRegistration: playerLightingAt(playerEntities, playerId)!.deathWeaponPainterRegistration!,
          position: character.position, tick,
          weapon: playerDeathEquipmentAppearance(character.config.element, economy.equipment).weapon }, secondaryAbilities.rng)
        secondaryAbilities = { ...secondaryAbilities, rng: born.rng }
        world = { ...world, deathWeapons: [...world.deathWeapons, born.actor], nextDeathWeaponId: world.nextDeathWeaponId + 1 }
      }
    } else if (
      progression.lifeState === 'alive'
      && lighting.deathWeaponPainterRegistration !== null
    ) {
      playerEntities = setPlayerDeathWeaponPainterRegistration(
        playerEntities,
        playerId,
        null,
      )
    }
  }
  if (world.kind === 'boneyard') {
    for (const playerId of combat.lastWordBurstPlayerIds) {
      const triggered = triggerHagathaLastWord(
        playerEntities,
        secondaryAbilities,
        world,
        playerId,
        tick,
        worldManagerOrder,
        previous.enhancedEffects,
        lethalObserver,
      )
      secondaryAbilities = triggered.secondaryAbilities
      world = triggered.world
    }
    for (const playerId of combat.lastWordArchivePlayerIds) {
      const archived = archiveHagathaLastWordGroundLoot(
        playerEntities,
        world,
        playerId,
        gameRng,
      )
      playerEntities = archived.playerEntities
      gameRng = archived.rng
      world = archived.world
    }
  }
  for (const playerId of combat.deathBurstPlayerIds) {
    if (world.kind === 'boneyard') world = { ...world, enemies: removeCocoonOwner(world.enemies, playerId) }
    secondaryAbilities = removeNativeSecondaryOwner(secondaryAbilities, playerId)
    playerEntities = setPlayerEntityMindstar(playerEntities, playerId, false)
  }
  for (const playerId of combat.completedDeathPresentationPlayerIds) {
    playerEntities = setPlayerEntitySpectating(playerEntities, playerId)
  }
  for (const damage of appliedPlayerDamage) {
    playerEntities = coldSlowPlayerEntity(
      playerEntities,
      damage.playerId,
      damage.coldSlowTicks,
    )
    playerEntities = dazzlePlayerEntity(
      playerEntities,
      damage.playerId,
      damage.dazzleTicks,
    )
    playerEntities = poisonPlayerEntity(
      playerEntities,
      damage.playerId,
      damage.poisonDamage,
      damage.poisonDuration,
    )
  }
  if (
    previous.world.kind === 'boneyard'
    && world.kind === 'boneyard'
    && completedBoneyardWaveBoundary(previous.world, world)
  ) {
    if (world.waves !== null) {
      for (const playerId of previous.run.eligiblePlayerIds) {
        if (playerProgressionAt(playerEntities, playerId)?.lifeState === 'alive') {
          playerEntities = succeedPlayerEntityBoast(
            playerEntities,
            playerId,
            world.waves.waveOrdinal,
            extensions,
          )
        }
      }
    }
    for (const playerId of previous.run.eligiblePlayerIds) {
      const respawn = respawnPlayerEntityAt(playerEntities, playerId, world.spawn)
      if (!respawn.didRespawn) continue
      playerEntities = setPlayerDeathWeaponPainterRegistration(respawn.store, playerId, null)
      const { deathEpoch } = playerProgressionAt(playerEntities, playerId)!
      world = {
        ...world,
        deathWeapons: world.deathWeapons.filter(actor =>
          actor.ownerId !== playerId || actor.deathEpoch !== deathEpoch),
      }
    }
  }
  if (world.kind === 'boneyard' && world.enemyEvents.some(event => (
    event.type === 'cocoon-released' && event.tick === tick
  ))) world = { ...world, enemyWorldFeedback: { ...world.enemyWorldFeedback, magnitude: Math.fround(0.2) } }
  const previousEnemyEventId = previous.world.kind === 'boneyard'
    ? previous.world.enemyEvents.at(-1)?.eventId ?? 0 : 0
  if (world.kind === 'boneyard' && world.enemyEvents.some(event =>
    event.type === 'enemy-dialogue-stop' && event.eventId > previousEnemyEventId)) {
    world = { ...world,
      encounter: world.encounter === null ? null : { ...world.encounter, voiceTicksRemaining: 0, queuedGetHimBoys: false },
      tutorial: world.tutorial === null ? null : { ...world.tutorial,
        narration: { ...world.tutorial.narration, current: null, pending: [], ticksRemaining: 0 } },
    }
  }
  const alivePlayerIds = new Set(playerEntities.identities.flatMap(({ playerId }, index) => (
    playerEntities.progressions[index]!.lifeState === 'alive'
      || playerEntities.progressions[index]!.lifeState === 'lethal-pending'
      ? [playerId]
      : []
  )))
  secondaryAbilities = retainNativeSecondaryTargetEffects(secondaryAbilities, createNativeSecondaryTargetMembership(world))
  if (world.kind === 'boneyard') world = finalizeBoneyardPuppetQueries(world, playerCharacterRecords(playerEntities), {
    primarySpells, secondaryAbilities, playerEntities,
  })
  return {
    accumulatorSeconds: previous.accumulatorSeconds,
    combatRng,
    enhancedEffects: previous.enhancedEffects,
    hallOfFameClockStartedAtTick: previous.hallOfFameClockStartedAtTick,
    inventoryDyeSessions: previous.inventoryDyeSessions,
    levelUpBarrier,
    worldManagerOrder: worldManagerOrder.state(),
    modEffects: previous.modEffects,
    nextLevelUpBarrierId,
    nextModConsumableUseId: previous.nextModConsumableUseId,
    playerEntities,
    gameRng,
    primarySpells,
    secondaryAbilities,
    screenFlashes: previous.screenFlashes,
    run: stepGameRunLifecycle(previous.run, alivePlayerIds),
    tick,
    world,
  }
}

function gameSimulationHubCollegePrimaryUnset(
  world: GameWorldState,
  playerEntities: PlayerEntityStore,
  playerId: PlayerId,
): boolean {
  return world.kind === 'hub'
    && hubCollegeAdmissionPrimaryUnset(
      world.participants[playerId],
      playerEconomyAt(playerEntities, playerId)?.collegeIntroPending === true,
    )
}


function completedBoneyardWaveBoundary(
  previous: BoneyardWorldState,
  next: BoneyardWorldState,
): boolean {
  return previous.runId === next.runId
    && previous.waves !== null
    && next.waves !== null
    && next.waves.waveOrdinal > 0
    && previous.waves.phase === 'wave-threshold'
    && next.waves.phase === 'wave-lull-delay'
}

function playerCombatMutations(
  extensions: GameSimulationExtensions | undefined,
  tick: number,
  secondaryAbilities: NativeSecondarySimulationState,
): Readonly<{
  filterMana?: (playerId: string, delta: number, current: number, maximum: number) => number
  filterPoisonDamage?: (playerId: string, amount: number) => number
  manaCeiling: (playerId: string, maximum: number) => number
}> {
  const manaCeiling = (playerId: string, maximumMana: number) => {
    const player = secondaryAbilities.players[playerId]
    return player === undefined
      ? maximumMana
      : nativeSecondaryManaCeiling(maximumMana, player)
  }
  if (!extensions) return { manaCeiling }
  return {
    filterMana: (playerId, delta, currentMana, maximumMana) => filterManaDelta(
      extensions,
      tick,
      playerId,
      currentMana,
      maximumMana,
      delta,
      'passive-recovery',
    ),
    filterPoisonDamage: (targetPlayerId, amount) => {
      const filtered = extensions.filterDamage({
        amount,
        damageKind: 'poison',
        sourceActorId: null,
        targetPlayerId,
        tick,
      })
      return finiteModMutation(filtered, 'filtered poison damage') <= 0 ? 0 : filtered
    },
    manaCeiling,
  }
}

function applySecondaryPlayerOutcomes(
  playerEntities: PlayerEntityStore,
  resolvedPlayers: Readonly<Record<PlayerId, PlayerCharacterState>>,
  secondaryAbilities: NativeSecondarySimulationState,
  previousSecondaryAbilities: NativeSecondarySimulationState,
  secondaryResult: NativeSecondaryTickResult,
  tick: number,
  extensions?: GameSimulationExtensions,
): {
  readonly playerEntities: PlayerEntityStore
  readonly secondaryAbilities: NativeSecondarySimulationState
  readonly secondaryPlayers: Readonly<Record<PlayerId, PlayerCharacterState>>
} {
  const secondaryPlayers: Record<PlayerId, PlayerCharacterState> = {
    ...resolvedPlayers,
  }
  for (const [playerId, position] of Object.entries(secondaryResult.relocatedPlayers)) {
    const character = secondaryPlayers[playerId]
    if (!character) continue
    secondaryPlayers[playerId] = { ...character, position: { ...position } }
    playerEntities = replacePlayerCharacter(
      playerEntities,
      playerId,
      secondaryPlayers[playerId],
    )
  }
  for (const [playerId, headingDegrees] of Object.entries(
    secondaryResult.facingHeadingDegreesByPlayer,
  )) {
    const character = secondaryPlayers[playerId]
    if (!character) continue
    secondaryPlayers[playerId] = { ...character, ...playerCharacterFacing(headingDegrees) }
    playerEntities = replacePlayerCharacter(
      playerEntities,
      playerId,
      secondaryPlayers[playerId],
    )
  }
  for (const [playerId, amount] of Object.entries(secondaryResult.manaRecovered)) {
    playerEntities = restorePlayerEntityMana(playerEntities, playerId, amount)
  }
  for (const [playerId, amount] of Object.entries(secondaryResult.healthRecovered)) {
    playerEntities = restorePlayerEntityHealth(playerEntities, playerId, amount)
  }
  for (const [playerId, cost] of Object.entries(secondaryResult.manaSpent)) {
    if (cost <= 0) continue
    playerEntities = applyFilteredManaDelta(
      playerEntities,
      playerId,
      -cost,
      'secondary-cast',
      tick,
      extensions,
      `secondary ability mana authority diverged for ${playerId}`,
    )
  }
  for (const playerId of secondaryResult.manaUnderflowPlayerIds) {
    playerEntities = failPlayerEntityBoast(
      playerEntities,
      playerId,
      'mana-underflow',
      extensions,
    )
  }
  for (const playerId of secondaryResult.overloadedPlayerIds) {
    const progression = playerProgressionAt(playerEntities, playerId)
    if (progression) {
      playerEntities = applyFilteredManaDelta(
        playerEntities,
        playerId,
        -progression.currentMana,
        'overload',
        tick,
        extensions,
      )
    }
  }
  for (const { playerId } of playerEntities.identities) {
    const wasActive = previousSecondaryAbilities.players[playerId]?.mindstar ?? false
    const isActive = secondaryAbilities.players[playerId]?.mindstar ?? false
    if (wasActive !== isActive) {
      playerEntities = setPlayerEntityMindstar(playerEntities, playerId, isActive)
    }
  }
  secondaryAbilities = reconcileNativeSecondaryManaReserves(
    secondaryAbilities,
    playerEntities,
  )
  return { playerEntities, secondaryAbilities, secondaryPlayers }
}

function enrollNewSecondaryPainterOwners(
  before: NativeSecondarySimulationState,
  after: NativeSecondarySimulationState,
  register: NativeWorldManagerOrder['register'],
): NativeSecondarySimulationState {
  const born = after.actors.filter(actor => actor.id >= before.nextActorId)
  if (born.length === 0) return after
  const enrolled = enrollNativeSecondaryPainterOwners({ ...after, actors: born }, register)
  const owners = new Map(enrolled.actors.map(actor => [actor.id, actor]))
  return { ...after, actors: Object.freeze(after.actors.map(actor =>
    actor.id < before.nextActorId ? actor : owners.get(actor.id)!)) }
}

// Player maintenance0x005339E7..0x00533AAA owns this timer in both death paths.
function consumeNativeEtherDrainPlayerCorpses(
  world: BoneyardWorldState,
  sourceEntities: PlayerEntityStore,
  sourceSecondary: NativeSecondarySimulationState,
  tick: number,
  register: NativeWorldManagerOrder['register'],
): Readonly<{ playerEntities: PlayerEntityStore; secondaryAbilities: NativeSecondarySimulationState }> {
  let secondaryAbilities = sourceSecondary
  const worldKey = `boneyard:${world.runId}`
  const fields = sourceSecondary.actors.filter(actor => actor.kind === 'ether-drain' && actor.worldKey === worldKey)
  const progressions = sourceEntities.progressions.map((progression, index) => {
    if (progression.lifeState !== 'dying' || progression.corpseConsumed || progression.deathTick < NATIVE_ETHER_DRAIN_CORPSE_TIMER_TICKS) return progression
    const playerId = sourceEntities.identities[index]!.playerId
    const player = playerCharacterAt(sourceEntities, playerId)!
    let consumed = false
    for (const field of fields) {
      const dx = Math.fround(field.position.x - player.position.x)
      const dy = Math.fround(field.position.y - player.position.y)
      if (Math.fround(dx * dx + dy * dy) >= NATIVE_ETHER_DRAIN_CONSUMPTION_DISTANCE_SQUARED) continue
      secondaryAbilities = enrollNewSecondaryPainterOwners(secondaryAbilities,
        pulseNativeEtherDrain(secondaryAbilities, field.id, 2, tick), register)
      consumed = true
    }
    return consumed ? { ...progression, corpseConsumed: true } : progression
  })
  return { playerEntities: { ...sourceEntities, progressions }, secondaryAbilities }
}

function createNativeSecondaryTickContext(
  world: GameWorldState,
  boneyardCollision: ReturnType<typeof withBoneyardGateCollision> | null,
  resolvedPlayers: Readonly<Record<PlayerId, PlayerCharacterState>>,
  playerEntities: PlayerEntityStore,
  postStaffInputs: PlayerCharacterInputs,
  primarySpells: PrimarySpellSimulationState,
  secondaryAbilities: NativeSecondarySimulationState,
  worldManagerOrder: NativeWorldManagerOrder,
  secondaryProjectileVisible: ReturnType<typeof createBoneyardProjectileVisibility> | null,
  tick: number,
  enhancedEffects: boolean,
  writeScreenFlash?: WriteNativeScreenFlash,
  areaMovement?: Readonly<{
    readWorld: () => GameWorldState
    move: NonNullable<NativeSecondaryTickContext['knockbackAreaMovement']>
  }>,
): NativeSecondaryTickContext {
  const boneyardBodyBounds = world.kind === 'boneyard'
    ? world.arenaTransition === null ? world.bounds : boneyardActiveBounds(world.arenaTransition)
    : null
  return {
    knockbackAreaMovement: areaMovement === undefined ? undefined : (worldKey, targetId, delta, sourceActorId) => {
      const ids = areaMovement.move(worldKey, targetId, delta, sourceActorId)
      world = areaMovement.readWorld()
      return ids
    },
    worldKey: world.kind === 'boneyard' ? `boneyard:${world.runId}` : null,
    writeScreenFlash,
    enhancedEffects,
    etherDrainTargets: worldKey => world.kind === 'boneyard' && worldKey === `boneyard:${world.runId}`
      ? boneyardNativeEtherDrainTargets(world, resolvedPlayers, playerEntities, secondaryAbilities) : [],
    etherDrainWorldAnimations: worldKey => world.kind === 'boneyard' && worldKey === `boneyard:${world.runId}`
      ? boneyardNativeEtherDrainWorldAnimations(world, primarySpells, secondaryAbilities) : [],
    dampenCandidates: (worldKey, origin) => (
      world.kind === 'boneyard'
      && worldKey === `boneyard:${world.runId}`
        ? boneyardNativeSecondaryDampenCandidates(world.enemies, origin)
        : { casterTargetIds: [], projectiles: [], shieldTargetIds: [] }
    ),
    effectVisible: (worldKey, position, margin) => world.kind === 'boneyard'
      && worldKey === `boneyard:${world.runId}`
      && secondaryProjectileVisible !== null
      && secondaryProjectileVisible(position, margin),
    effectPositionBlocked: (worldKey, position) => {
      if (
        world.kind === 'boneyard'
        && worldKey === `boneyard:${world.runId}`
      ) {
        return !canPlaceBoneyardBody(
          position,
          world.bounds,
          boneyardCollision!,
          0,
        )
      }
      if (world.kind !== 'hub') return false
      const region = Object.values(world.participants)
        .find((participant) => `hub:${participant.region}` === worldKey)?.region
      return region === undefined || !isHubRegionTraversable(region, position, 0)
    },
    golemFootPlacement: (playerId, worldKey, currentPosition, requestedPosition) => {
      if (
        world.kind === 'boneyard'
        && worldKey === `boneyard:${world.runId}`
      ) {
        return resolveBoneyardMovement(
          currentPosition,
          requestedPosition,
          boneyardBodyBounds!,
          boneyardCollision!,
          0,
        )
      }
      if (world.kind !== 'hub') return currentPosition
      const region = world.participants[playerId]?.region
      return region !== undefined && isHubRegionTraversable(region, requestedPosition, 0)
        ? requestedPosition
        : currentPosition
    },
    golemMovement: (playerId, worldKey, origin, requestedPosition, radius) => {
      if (
        world.kind === 'boneyard'
        && worldKey === `boneyard:${world.runId}`
      ) {
        return resolveBoneyardMovement(
          origin,
          requestedPosition,
          boneyardBodyBounds!,
          boneyardCollision!,
          radius,
        )
      }
      if (world.kind !== 'hub') return origin
      const region = world.participants[playerId]?.region
      return region !== undefined && isHubRegionTraversable(
        region,
        requestedPosition,
        radius,
      ) ? requestedPosition : origin
    },
    golemPlacement: (playerId, worldKey, requestedPosition, rng) => {
      if (
        world.kind === 'boneyard'
        && worldKey === `boneyard:${world.runId}`
      ) {
        return resolveNativeCollisionAdjustedPosition(
          rng,
          requestedPosition,
          NATIVE_GOLEM_PLACEMENT_RADIUS,
          (position) => canPlaceBoneyardBody(
            position,
            boneyardBodyBounds!,
            boneyardCollision!,
            NATIVE_GOLEM_PLACEMENT_RADIUS,
          ),
        )
      }
      if (world.kind !== 'hub') {
        return { position: requestedPosition, rng }
      }
      const region = world.participants[playerId]?.region
      if (region === undefined || worldKey !== `hub:${region}`) {
        return { position: requestedPosition, rng }
      }
      return resolveNativeCollisionAdjustedPosition(
        rng,
        requestedPosition,
        NATIVE_GOLEM_PLACEMENT_RADIUS,
        (position) => isHubRegionTraversable(
          region,
          position,
          NATIVE_GOLEM_PLACEMENT_RADIUS,
        ),
      )
    },
    phasingDestination: (playerId, origin, direction) => {
      for (let distance = 80; distance <= 270; distance += 10) {
        const candidate = {
          x: origin.x + direction.x * distance,
          y: origin.y + direction.y * distance,
        }
        if (world.kind === 'boneyard') {
          if (canPlaceBoneyardBody(
            candidate,
            boneyardBodyBounds!,
            boneyardCollision!,
            PLAYER_CHARACTER_RADIUS,
          )) return candidate
          continue
        }
        const region = world.participants[playerId]?.region
        if (region !== undefined && isHubRegionTraversable(
          region,
          candidate,
          PLAYER_CHARACTER_RADIUS,
        )) return candidate
      }
      return null
    },
    lineObstruction: (worldKey, start, end) => (
      world.kind === 'boneyard'
      && worldKey === `boneyard:${world.runId}`
      && firstBoneyardLineObstruction(
        start,
        end,
        world.bounds,
        boneyardCollision!,
      ) !== null
    ),
    players: Object.fromEntries(playerEntities.identities.map(({ playerId }, index) => {
      const character = resolvedPlayers[playerId]
      const weaponType = playerEntities.economies[index]!.equipment.weapon?.equipmentType
      const progression = playerEntities.progressions[index]!
      const skillBook = playerEntities.skillBooks[index]!
      const statBook = playerEntities.statBooks[index]!
      const runtime = playerEntities.skillRuntimes[index]!
      const derived = playerSkillDerivedStatsAt(playerEntities, playerId)
      if (!character) throw new Error(`secondary authority lost player ${playerId}`)
      if (derived === null) throw new Error(`secondary authority lost skill state ${playerId}`)
      const offensiveFactors = {
        damage: derived.offensiveDamageFactor,
        equipment: runtime.equipmentModifiers,
        globalFlatDamage: derived.offensiveDamageFlat,
        globalManaReduction: derived.offensiveManaCostReduction,
        manaCostWaived: progression.hagathaRuntime.reverieActive,
        manaCost: derived.offensiveManaCostFactor,
      }
      return [playerId, {
        alive: progression.lifeState === 'alive',
        actionTimeFactor: playerMovementScale(progression),
        weaponKind: weaponType === 'wand' || weaponType === 'staff' ? weaponType : null,
        belt: playerEntities.belts[index]!,
        character,
        coldSlowFactor: Math.fround(Math.max(0, 0.5 / (
          1 + effectiveSkillNumericValue(skillBook, statBook, 39, 'mSlowdown') / 100
        ))),
        currentMana: progression.currentMana,
        eligible: playerEntityCanCast(playerEntities, playerId)
          && progression.pendingOffer === null,
        enhancedEffects,
        explosiveShieldDamage: effectiveSkillNumericValue(
          skillBook,
          statBook,
          54,
          'mAbsorb',
        ) * effectiveSkillNumericValue(skillBook, statBook, 55, 'mDamage') / 100,
        explosiveShieldRawManaCost: rankedSkillNumericValue(
          skillBook,
          statBook,
          55,
          'mManaCost',
        ),
        fireBurnDamage: resolveNativeSkillDamageValue(
          22,
          effectiveSkillNumericValue(skillBook, statBook, 22, 'mDamage'),
          offensiveFactors,
        ),
        focusInstantRechargeChancePercent: derived.focusInstantRechargeChancePercent,
        freezeDurationMultiplier: 1 + effectiveSkillNumericValue(
          skillBook,
          statBook,
          39,
          'mSlowdown',
        ) / 100,
        golemIron: (skillBook.effectiveRanks[75] ?? 0) > 0,
        golemRawManaCost: rankedSkillNumericValue(
          skillBook,
          statBook,
          75,
          'mManaCost',
        ),
        golemReflectFactor: effectiveSkillNumericValue(skillBook, statBook, 75, 'mReflect') / 100,
        input: postStaffInputs[playerId] ?? createIdlePlayerCharacterInput(),
        maximumMana: progression.maximumMana,
        magicStormDurationBonusTicks: Math.trunc(effectiveSkillNumericValue(
          skillBook,
          statBook,
          28,
          'mDuration',
        ) * 100),
        magicStormFrequencyFactor: 1 + effectiveSkillNumericValue(
          skillBook,
          statBook,
          28,
          'mSpeed',
        ) / 100,
        magicStormRawManaCost: rankedSkillNumericValue(
          skillBook,
          statBook,
          28,
          'mManaCost',
        ),
        maximumGolem: nativeEquipmentHasFeature(runtime.equipmentModifiers, 'maximumGolem'),
        maximumLeviathan: nativeEquipmentHasFeature(
          runtime.equipmentModifiers,
          'maximumLeviathan',
        ),
        maximumMagicStorm: nativeEquipmentHasFeature(
          runtime.equipmentModifiers,
          'maximumMagicStorm',
        ),
        maximumRingOfFire: nativeEquipmentHasFeature(
          runtime.equipmentModifiers,
          'maximumRingOfFire',
        ),
        maximumRingOfIce: nativeEquipmentHasFeature(
          runtime.equipmentModifiers,
          'maximumRingOfIce',
        ),
        manaRecoveryPerTick: derived.manaRecoveryPerTick,
        offensiveFactors,
        secondaryRechargeFactor: derived.secondaryRechargeFactor,
        skillBook,
        worldKey: gameWorldKey(world, playerId),
      }]
    })),
    registerWorldPainter: worldManagerOrder.register,
    sceneryTargets: (worldKey, center, radius) => (
      world.kind === 'boneyard'
      && worldKey === `boneyard:${world.runId}`
        ? world.earthquakeSceneryTargets.filter((target) => {
            const x = target.position.x - center.x
            const y = target.position.y - center.y
            return x * x + y * y < radius * radius
          })
        : []
    ),
    teleportDestination: (_playerId, rng) => {
      if (world.kind === 'boneyard') {
        const boneyardWorld = world
        const worldKey = `boneyard:${boneyardWorld.runId}`
        const bodies = [
          ...Object.values(resolvedPlayers).map(({ position }) => ({
            position,
            radius: PLAYER_CHARACTER_RADIUS,
          })),
          ...boneyardWorld.enemies.actors.flatMap((actor) => (
            boneyardEnemyActorFlags(actor) !== 0
              ? [{
                  position: actor.position,
                  radius: boneyardEnemyCollisionRadius(actor),
                }]
              : []
          )),
          ...boneyardWorld.enemies.maggots.flatMap((actor) => (
            actor.lifeState === 'alive'
              ? [{ position: actor.position, radius: actor.collisionRadius }]
              : []
          )),
          ...secondaryAbilities.actors.flatMap((actor) => (
            actor.kind === 'golem'
            && actor.worldKey === worldKey
              ? [{ position: actor.position, radius: actor.radius }]
              : []
          )),
        ]
        return resolveBoneyardNativeTeleport(rng, {
          bodies,
          bounds: boneyardBodyBounds!,
          collision: boneyardCollision!,
        })
      }
      return { position: { x: 0, y: 0 }, rng }
    },
    targetExists: createNativeSecondaryTargetMembership(world),
    target: (worldKey, targetId) => (
      world.kind === 'boneyard'
      && worldKey === `boneyard:${world.runId}`
        ? boneyardNativeSecondaryTarget(world.enemies, targetId)
        : null
    ),
    targets: (worldKey, center, radius) => (
      world.kind === 'boneyard'
      && worldKey === `boneyard:${world.runId}`
        ? boneyardNativeSecondaryTargets(world.enemies, center, radius)
        : []
    ),
    tick,
  }
}

function reconcileNativeSecondaryManaReserves(
  source: NativeSecondarySimulationState,
  playerEntities: PlayerEntityStore,
): NativeSecondarySimulationState {
  let changed = false
  const players = { ...source.players }
  for (const { playerId } of playerEntities.identities) {
    const player = players[playerId]
    const progression = playerProgressionAt(playerEntities, playerId)
    const skillBook = playerSkillBookAt(playerEntities, playerId)
    if (!player || !progression || !skillBook) continue
    const reservedMana = nativeSecondaryManaReserve(player, {
      maximumMana: progression.maximumMana,
      skillBook,
    })
    if (reservedMana === player.reservedMana) continue
    players[playerId] = { ...player, reservedMana }
    changed = true
  }
  return changed ? { ...source, players } : source
}

function filterManaDelta(
  extensions: GameSimulationExtensions,
  tick: number,
  playerId: string,
  currentMana: number,
  maximumMana: number,
  delta: number,
  source: GameSimulationManaFilterInput['source'],
): number {
  return finiteModMutation(extensions.filterMana({
    currentMana,
    delta,
    maximumMana,
    playerId,
    source,
    tick,
  }), 'filtered mana delta')
}

function applyFilteredManaDelta(
  source: PlayerEntityStore,
  playerId: string,
  requestedDelta: number,
  mutationSource: GameSimulationManaFilterInput['source'],
  tick: number,
  extensions?: GameSimulationExtensions,
  divergenceMessage?: string,
): PlayerEntityStore {
  const progression = playerProgressionAt(source, playerId)
  if (!progression) return source
  const delta = extensions
    ? filterManaDelta(
        extensions,
        tick,
        playerId,
        progression.currentMana,
        progression.maximumMana,
        requestedDelta,
        mutationSource,
      )
    : requestedDelta
  if (delta < 0) {
    const underflow = -delta > progression.currentMana
    const next = underflow
      ? failPlayerEntityBoast(source, playerId, 'mana-underflow', extensions)
      : source
    const debit = tryDebitPlayerEntityMana(next, playerId, -delta)
    if (debit.accepted) return debit.store
    if (!extensions && divergenceMessage) throw new Error(divergenceMessage)
    return next
  }
  return delta > 0 ? restorePlayerEntityMana(source, playerId, delta) : source
}




function effectiveSkillNumericValue(
  skillBook: PlayerSkillBookComponent,
  statBook: PlayerStatBookComponent,
  skillId: number,
  property: string,
): number {
  const rank = skillBook.effectiveRanks[skillId] ?? 0
  if (rank < 1) return 0
  const configured = statBook.entries[skillId]?.numericProperties[property]
  if (configured === undefined) return 0
  const value = typeof configured === 'number'
    ? configured
    : configured[Math.min(rank, configured.length - 1)]
  if (value === undefined || !Number.isFinite(value)) {
    throw new RangeError(`skill ${skillId} has no finite ${property} value at rank ${rank}`)
  }
  return value
}

function rankedSkillNumericValue(
  skillBook: PlayerSkillBookComponent,
  statBook: PlayerStatBookComponent,
  skillId: number,
  property: string,
): number {
  const rank = Math.max(0, skillBook.effectiveRanks[skillId] ?? 0)
  const configured = statBook.entries[skillId]?.numericProperties[property]
  if (configured === undefined) return 0
  const value = typeof configured === 'number'
    ? configured
    : configured[Math.min(rank, configured.length - 1)]
  if (value === undefined || !Number.isFinite(value)) {
    throw new RangeError(`skill ${skillId} has no finite ${property} value at rank ${rank}`)
  }
  return value
}

function activateGameSimulationBeltSlot(
  state: GameSimulationState,
  playerId: PlayerId,
  slot: number,
  aim: Vector2 | null,
  extensions?: GameSimulationExtensions,
): GameSimulationInventoryActionResult {
  if (!Number.isInteger(slot) || slot < 0 || slot >= PLAYER_BELT_SLOT_COUNT
    || !gameSimulationPlayerCanEditBooks(state, playerId)) {
    return { accepted: false, modConsumption: null, reason: 'service-unavailable', state }
  }
  const belt = playerBeltAt(state.playerEntities, playerId)
  const economy = playerEconomyAt(state.playerEntities, playerId)
  const entry = belt?.[slot] ?? null
  if (!belt || !economy || entry === null) {
    return { accepted: false, modConsumption: null, reason: 'ineligible-item', state }
  }
  if (entry.kind === 'skill') {
    const skillBook = playerSkillBookAt(state.playerEntities, playerId)
    if (!skillBook || (skillBook.effectiveRanks[entry.skillId] ?? 0) < 1) {
      return { accepted: false, modConsumption: null, reason: 'ineligible-item', state }
    }
    const category = nativeSkillCategory(entry.skillId)
    if (category === 1) {
      const selected = selectGameSimulationPlayerPrimarySkill(state, playerId, entry.skillId)
      return selected === null
        ? { accepted: false, modConsumption: null, reason: 'service-unavailable', state }
        : { accepted: true, modConsumption: null, reason: null, state: selected }
    }
    if (category === 3) {
      const selected = selectGameSimulationPlayerConcentration(state, playerId, entry.skillId)
      return selected === null
        ? { accepted: false, modConsumption: null, reason: 'service-unavailable', state }
        : { accepted: true, modConsumption: null, reason: null, state: selected }
    }
    if (
      category !== 2
      || !isNativeSecondaryAbilityId(entry.skillId)
      || state.run.phase !== 'active'
      || state.world.kind !== 'boneyard'
    ) return { accepted: false, modConsumption: null, reason: 'service-unavailable', state }
    return activateGameSimulationBeltSkill(
      state,
      playerId,
      entry.skillId,
      slot,
      aim,
      extensions,
    )
  }
  const item = nativeBeltEntryItem(entry, economy)
  if (!item) return { accepted: false, modConsumption: null, reason: 'item-not-found', state }
  if (item.nativeTypeId === 7001) {
    return applyGameSimulationHubAction(
      state,
      playerId,
      { itemId: item.id, type: 'consume' },
      extensions,
    )
  }
  if (item.nativeTypeId === 7008) {
    const skillBook = getPlayerSkillBook(state, playerId)
    const result = equipEligibleInventorySackContents(
      economy,
      item.id,
      {
        creativityRank:
          skillBook.permanentRanks[NATIVE_EQUIPMENT_LEVEL_REDUCTION_SKILL_ID] ?? 0,
        playerLevel: getPlayerProgression(state, playerId).level,
      },
    )
    const actionFeedback = {
      accepted: result.accepted,
      action: 'activate-belt-slot',
      skillBookOutcome: null,
      dowsingPitch: null,
      reason: result.reason,
      sequence: (economy.actionFeedback?.sequence ?? 0) + 1,
      transferDirection: null,
      transferGesture: null,
      unforgeOutcome: null,
    } as const
    return {
      accepted: result.accepted,
      modConsumption: null,
      reason: result.reason,
      state: {
        ...state,
        playerEntities: replacePlayerEconomy(state.playerEntities, playerId, {
          ...result.state,
          actionFeedback,
          revision: Math.max(result.state.revision, economy.revision + 1),
        }),
      },
    }
  }
  if (item.equipmentType !== null) {
    if (findInventoryItem(economy.backpack, item.id)) {
      const slots = nativeBeltEquipmentSlots(
        item,
        economy.ownedPerkSelectors.includes(19),
      )
      const target = slots.find((candidate) => equipmentAt(economy, candidate) === null)
        ?? slots[0]
      if (target) {
        return applyGameSimulationHubAction(
          state,
          playerId,
          { itemId: item.id, slot: target, type: 'equip' },
          extensions,
        )
      }
    }
    return { accepted: true, modConsumption: null, reason: null, state }
  }
  return { accepted: false, modConsumption: null, reason: 'ineligible-item', state }
}

function isNativeSecondaryAbilityId(skillId: number): skillId is NativeSecondaryAbilityId {
  return NATIVE_SECONDARY_ABILITY_IDS.some((id) => id === skillId)
}

function activateGameSimulationBeltSkill(
  state: GameSimulationState,
  playerId: PlayerId,
  skillId: NativeSecondaryAbilityId,
  slot: number,
  aim: Vector2 | null,
  extensions?: GameSimulationExtensions,
): GameSimulationInventoryActionResult {
  const playerEntities = failPlayerEntityBoast(
    state.playerEntities,
    playerId,
    'secondary-cast',
    extensions,
  )
  const resolvedPlayers = playerCharacterRecords(playerEntities)
  const world = state.world
  if (world.kind !== 'boneyard') {
    return { accepted: false, modConsumption: null, reason: 'service-unavailable', state }
  }
  const flashes = createNativeScreenFlashWriter(state.screenFlashes, state.tick)
  const worldManagerOrder = createNativeWorldManagerOrder(state.worldManagerOrder)
  const input = { ...createIdlePlayerCharacterInput(), aim }
  const secondaryResult = activateNativeSecondaryBeltSkill(
    state.secondaryAbilities,
    playerId,
    skillId,
    slot,
    createNativeSecondaryTickContext(
      world,
      withBoneyardGateCollision(world.collision, world.gateLeaves),
      resolvedPlayers,
      playerEntities,
      { [playerId]: input },
      state.primarySpells,
      state.secondaryAbilities,
      worldManagerOrder,
      null,
      state.tick,
      state.enhancedEffects,
      flashes.write,
    ),
  )
  const outcomes = applySecondaryPlayerOutcomes(
    playerEntities,
    resolvedPlayers,
    secondaryResult.state,
    state.secondaryAbilities,
    secondaryResult,
    state.tick,
    extensions,
  )
  const affectsEnemies = secondaryResult.targetHeadingChanges.length > 0
    || secondaryResult.dampenedCasterTargetIds.length > 0
    || secondaryResult.dispelledShieldTargetIds.length > 0
    || secondaryResult.removedProjectileIds.length > 0
  const combat = affectsEnemies
    ? resolveBoneyardNativeSecondaryCombat(
        world.enemies,
        secondaryResult,
        state.tick,
        undefined,
        undefined,
        worldManagerOrder.register,
        [],
        state.enhancedEffects,
      )
    : null
  return {
    accepted: true,
    modConsumption: null,
    reason: null,
    state: {
      ...state,
      playerEntities: outcomes.playerEntities,
      secondaryAbilities: outcomes.secondaryAbilities,
      screenFlashes: flashes.state(),
      worldManagerOrder: worldManagerOrder.state(),
      world: combat === null ? world : {
        ...world,
        enemies: combat.enemies,
        enemyEvents: retainBoneyardEnemyEvents(world.enemyEvents, combat.events, state.tick),
      },
    },
  }
}

function equipmentAt(economy: HubEconomyState, slot: EquipmentSlot): HubInventoryItem | null {
  switch (slot) {
    case 'amulet': return economy.equipment.amulet
    case 'hat': return economy.equipment.hat
    case 'ring-0': return economy.equipment.rings[0]
    case 'ring-1': return economy.equipment.rings[1]
    case 'ring-2': return economy.equipment.rings[2]
    case 'robe': return economy.equipment.robe
    case 'weapon': return economy.equipment.weapon
  }
}

function interactWithBoneyardGoodie(
  state: GameSimulationState,
  playerId: PlayerId,
  player: PlayerCharacterState,
): GameSimulationInventoryActionResult {
  if (
    state.run.phase !== 'active'
    || state.world.kind !== 'boneyard'
    || getPlayerProgression(state, playerId).lifeState !== 'alive'
  ) {
    return { accepted: false, modConsumption: null, reason: 'service-unavailable', state }
  }
  const goodie = nearestBoneyardGoodie(state.world.loot.goodies, player)
  if (!goodie) {
    return { accepted: false, modConsumption: null, reason: 'invalid-target', state }
  }
  const consumed = consumePlayerEntityWizardKey(state.playerEntities, playerId)
  if (!consumed.accepted) {
    const feedback = boneyardGoodieKeyNeeded(state.world.loot, goodie.id, playerId, state.tick)
    const world = feedback.store === state.world.loot && feedback.event === null
      ? state.world
      : {
          ...state.world,
          loot: feedback.store,
          lootEvents: feedback.event === null
            ? state.world.lootEvents
            : retainBoneyardLootEvents(state.world.lootEvents, [feedback.event], state.tick),
        }
    return {
      accepted: false,
      modConsumption: null,
      reason: 'item-not-found',
      state: world === state.world ? state : { ...state, world },
    }
  }
  return {
    accepted: true,
    modConsumption: null,
    reason: null,
    state: {
      ...state,
      playerEntities: consumed.store,
      world: {
        ...state.world,
        loot: activateBoneyardGoodie(state.world.loot, goodie.eid, playerId),
      },
    },
  }
}

function traderForAction(action: HubInventoryAction): HubTraderId | null {
  switch (action.type) {
    case 'buy-fomentius': return 'fomentius'
    case 'buy-hagatha': return 'hagatha'
    case 'close-hagatha': return 'hagatha'
    case 'remove-hagatha': return 'hagatha'
    case 'transfer': return 'luthacus'
    case 'buy-dowsing':
    case 'dowse': return 'shlorio'
    case 'activate-belt-slot':
    case 'acknowledge-college-intro-dialogue':
    case 'acknowledge-npc-hint':
    case 'bind-belt-item':
    case 'buy-teacher-spell':
    case 'close-dowsing':
    case 'consume':
    case 'dye':
    case 'open-dye':
    case 'close-dye':
    case 'equip':
    case 'interact-goodie':
    case 'move-inventory-item':
    case 'read-librarian-book':
    case 'read-skill-book':
    case 'rename-sack':
    case 'select-boast':
    case 'unforge':
    case 'unequip': return null
  }
}

function failPlayerEntityBoast(
  source: PlayerEntityStore,
  playerId: string,
  producer: NativeBoastFailureProducer,
  extensions?: GameSimulationExtensions,
): PlayerEntityStore {
  const economy = playerEconomyAt(source, playerId)
  if (economy === null) return source
  const boast = failBoast(economy.npc.boast, producer, gameBoastResolver(extensions))
  return boast === economy.npc.boast
    ? source
    : replacePlayerEconomy(source, playerId, {
        ...economy,
        npc: Object.freeze({ ...economy.npc, boast }),
        revision: economy.revision + 1,
      })
}

function succeedPlayerEntityBoast(
  source: PlayerEntityStore,
  playerId: string,
  completedWave: number,
  extensions?: GameSimulationExtensions,
): PlayerEntityStore {
  const economy = playerEconomyAt(source, playerId)
  if (economy === null) return source
  const boast = succeedBoast(
    economy.npc.boast,
    completedWave,
    gameBoastResolver(extensions),
  )
  return boast === economy.npc.boast
    ? source
    : replacePlayerEconomy(source, playerId, {
        ...economy,
        npc: Object.freeze({ ...economy.npc, boast }),
        revision: economy.revision + 1,
      })
}

function gameBoastResolver(extensions?: GameSimulationExtensions): BoastResolver {
  return gameBoastResolverFromMod(extensions?.resolveBoast)
}

function gameBoastResolverFromMod(resolveModBoast?: BoastResolver): BoastResolver {
  return (selection) => resolveNativeBoast(selection) ?? resolveModBoast?.(selection) ?? null
}

function isHubNpcAction(action: HubInventoryAction): boolean {
  return action.type === 'acknowledge-npc-hint'
    || action.type === 'buy-teacher-spell'
    || action.type === 'read-librarian-book'
    || action.type === 'select-boast'
}

function inventoryItemHasMagicalEffects(item: HubInventoryItem): boolean {
  if (item.modItemContent !== undefined) return true
  return item.nativeEffects !== undefined
    ? item.nativeEffects.length > 0
    : item.recipeIndex !== null && nativeEquipmentRecipeEffects(item.recipeIndex).length > 0
}

function hubServiceAvailable(
  state: GameSimulationState,
  playerId: string,
): boolean {
  if (state.run.phase !== 'hub' || state.world.kind !== 'hub') return false
  const participant = state.world.participants[playerId]
  return participant !== undefined && participant.transition === null
}

const GRAVESTONE_SOURCE_IDS = new WeakMap<
  readonly PrimarySpellTarget[],
  ReadonlySet<string>
>()

/**
 * Gravestone source ids that Earth boulders and Weld build 1006 ignore while
 * traversing. The scenery list only changes identity when scenery is
 * destroyed or retired, so the set is memoized per list instead of rebuilt
 * every tick.
 */
function gravestoneSourceIds(
  scenery: readonly PrimarySpellTarget[],
): ReadonlySet<string> {
  const cached = GRAVESTONE_SOURCE_IDS.get(scenery)
  if (cached) return cached
  const ids: ReadonlySet<string> = new Set(scenery
    .filter(({ kind }) => kind === 'gravestone')
    .map(({ id }) => id))
  GRAVESTONE_SOURCE_IDS.set(scenery, ids)
  return ids
}

function spawnAcceptedPlayerRescueWaves(
  source: NativeSecondarySimulationState,
  world: BoneyardWorldState,
  playerEntities: PlayerEntityStore,
  playerIds: readonly string[],
  register: RegisterNativeWorldPainter,
): NativeSecondarySimulationState {
  let state = source
  for (const playerId of playerIds) {
    const character = playerCharacterAt(playerEntities, playerId)
    if (character === null) continue
    state = spawnNativePlayerRescueShockwave(state, {
      lightRegistration: playerLightingAt(playerEntities, playerId)!.lightRegistration,
      ownerId: playerId, position: character.position, worldKey: `boneyard:${world.runId}`,
    }, register)
  }
  return state
}

/** All admitted direct damage callers propagate authoritative loss and rescue results here. */
export function damageGameSimulationPlayer(
  source: GameSimulationState,
  playerId: string,
  amount: number,
  tick: number,
): GameSimulationState {
  const result = damagePlayerEntityWithResult(source.playerEntities, playerId, amount, tick)
  if (source.world.kind !== 'boneyard') {
    // Stock Hub admits no harmful contact; preserve authored mod HP semantics without a combat scene birth.
    return result.store === source.playerEntities ? source : { ...source, playerEntities: result.store }
  }
  let world = result.hagathaCharmsLost
    ? recordPlayerCharmLossFeedback(source.world, result.store, [playerId], tick)
    : source.world
  if (!result.cheatDeathTriggered) {
    return result.store === source.playerEntities ? source : { ...source, playerEntities: result.store, world }
  }
  const order = createNativeWorldManagerOrder(source.worldManagerOrder)
  const flashes = createNativeScreenFlashWriter(source.screenFlashes, tick)
  world = recordPlayerCheatDeathFeedback(world, result.store, [playerId], tick, flashes.write)
  const secondaryAbilities = spawnAcceptedPlayerRescueWaves(source.secondaryAbilities, world,
    result.store, [playerId], order.register)
  return { ...source, playerEntities: result.store,
    secondaryAbilities, world,
    screenFlashes: flashes.state(), worldManagerOrder: order.state() }
}

function recordPlayerCharmLossFeedback(
  source: BoneyardWorldState,
  playerEntities: PlayerEntityStore,
  playerIds: readonly string[],
  tick: number,
): BoneyardWorldState {
  let world = source
  for (const playerId of playerIds) {
    const character = playerCharacterAt(playerEntities, playerId)
    if (character === null) continue
    const feedback = emitPlayerCharmLossFeedback(world.enemies, { playerId, position: character.position, tick })
    world = { ...world, enemies: feedback.store,
      enemyEvents: retainBoneyardEnemyEvents(world.enemyEvents, [feedback.event], tick) }
  }
  return world
}

function recordPlayerCheatDeathFeedback(
  source: BoneyardWorldState,
  playerEntities: PlayerEntityStore,
  playerIds: readonly string[],
  tick: number,
  writeScreenFlash: WriteNativeScreenFlash,
): BoneyardWorldState {
  let world = source
  for (const playerId of playerIds) {
    const character = playerCharacterAt(playerEntities, playerId)
    if (character === null) continue
    const feedback = emitPlayerCheatDeathFeedback(world.enemies, {
      playerId, position: character.position, tick, worldKey: `boneyard:${world.runId}`,
    }, writeScreenFlash)
    world = { ...world, enemies: feedback.store,
      enemyEvents: retainBoneyardEnemyEvents(world.enemyEvents, [feedback.event], tick) }
  }
  return world
}

function retainBoneyardEnemyEvents(
  previous: readonly BoneyardEnemySemanticEvent[],
  emitted: readonly BoneyardEnemySemanticEvent[],
  tick: number,
): readonly BoneyardEnemySemanticEvent[] {
  const minimumTick = tick - BONEYARD_ENEMY_EVENT_RETENTION_TICKS
  const retained = [...previous, ...emitted]
    .filter((event) => event.tick >= minimumTick)
    .sort((left, right) => left.eventId - right.eventId)
  for (let index = 1; index < retained.length; index += 1) {
    if (retained[index]!.eventId === retained[index - 1]!.eventId) {
      throw new Error(`duplicate Boneyard enemy event ID ${retained[index]!.eventId}`)
    }
  }
  let excess = retained.length - BONEYARD_ENEMY_EVENT_LANE_CAPACITY
  if (excess <= 0) return retained
  // Ordinary combat traffic must not evict an accepted player notice before
  // its next snapshot. Keep the same total bound even under status-only pressure.
  const prioritized = retained.filter(event => {
    if (excess > 0 && event.type !== 'player-charm-lost' && event.type !== 'player-cheat-death') {
      excess -= 1
      return false
    }
    return true
  })
  return excess > 0 ? prioritized.slice(excess) : prioritized
}

function retainBoneyardLootEvents(
  previous: readonly BoneyardLootEvent[],
  emitted: readonly BoneyardLootEvent[],
  tick: number,
): readonly BoneyardLootEvent[] {
  const minimumTick = tick - NATIVE_LOOT_EVENT_RETENTION_TICKS
  const retained = [...previous, ...emitted].filter((event) => event.tick >= minimumTick)
  return retained.length <= BONEYARD_ENEMY_EVENT_LANE_CAPACITY
    ? retained
    : retained.slice(-BONEYARD_ENEMY_EVENT_LANE_CAPACITY)
}

function economyOwnedRecipeIndexes(economy: HubEconomyState): readonly number[] {
  const equipment = [
    economy.equipment.amulet,
    economy.equipment.hat,
    ...economy.equipment.rings,
    economy.equipment.robe,
    economy.equipment.weapon,
  ]
  const flatten = (item: HubInventoryItem): readonly HubInventoryItem[] => [
    item,
    ...(item.contents ?? []).flatMap(flatten),
  ]
  return Object.freeze([...new Set([
    ...economy.backpack,
    ...economy.storage,
    ...equipment.filter((item): item is HubInventoryItem => item !== null),
  ].flatMap(flatten).flatMap(({ recipeIndex }) => recipeIndex === null ? [] : [recipeIndex]))])
}

function economyContainsHealthPotion(economy: HubEconomyState): boolean {
  const contains = (item: HubInventoryItem): boolean => item.nativeTypeId === 7001
    && item.nativeSubtype === 0
    || ((item as NativeLootItem).contents ?? []).some(contains)
  return economy.backpack.some(contains)
}

function countTutorialHealthPotions(items: readonly HubInventoryItem[]): number {
  return items.reduce((total, item) => (
    total
    + (item.nativeTypeId === 7001 && item.nativeSubtype === 0 ? item.quantity : 0)
    + countTutorialHealthPotions(item.contents ?? [])
  ), 0)
}

function triggerHagathaLastWord(
  playerEntities: PlayerEntityStore,
  secondaryAbilities: NativeSecondarySimulationState,
  sourceWorld: BoneyardWorldState,
  playerId: PlayerId,
  tick: number,
  worldManagerOrder: NativeWorldManagerOrder,
  enhancedEffects: boolean,
  lethalObserver?: BoneyardEnemyLethalObserver,
): Readonly<{
  secondaryAbilities: NativeSecondarySimulationState
  world: BoneyardWorldState
}> {
  const character = playerCharacterAt(playerEntities, playerId)
  if (character === null) return { secondaryAbilities, world: sourceWorld }
  const triggered = triggerNativePlayerMindblast(secondaryAbilities, {
    directDamage: NATIVE_HAGATHA_LAST_WORD_DAMAGE,
    element: character.config.element,
    level: NATIVE_HAGATHA_LAST_WORD_DAMAGE * 2,
    lightRegistration: worldManagerOrder.register('actor'),
    ownerId: playerId,
    position: character.position,
    registerWorldPainter: worldManagerOrder.register,
    presentationScale: NATIVE_HAGATHA_LAST_WORD_PRESENTATION_SCALE,
    worldKey: `boneyard:${sourceWorld.runId}`,
  })
  let enemies = sourceWorld.enemies
  const events: BoneyardEnemySemanticEvent[] = []
  const targets = boneyardNativeSecondaryTargets(
    enemies,
    character.position,
    triggered.directRadius,
  ).filter((target) => {
    const x = target.position.x - character.position.x
    const y = target.position.y - character.position.y
    return x * x + y * y
      < triggered.directRadius * triggered.directRadius + target.radius * target.radius
  })
  for (const target of targets) {
    const nativeTypeId = enemies.actors.find(({ id }) => id === target.id)?.config.nativeTypeId
    const economy = playerEconomyAt(playerEntities, playerId)
    const amount = triggered.directDamage * (
      nativeTypeId === undefined || economy === null
        ? 1
        : nativeHagathaBossDamageFactor(economy.ownedPerkSelectors, nativeTypeId)
    )
    const damaged = damageBoneyardEnemy(enemies, {
      enhancedEffects,
      actorId: target.id,
      amount,
      hasMagicDamage: true,
      lethalObserver,
      registerWorldPainter: worldManagerOrder.register,
      sourcePlayerId: playerId,
      tick,
    })
    if (damaged.accepted) {
      enemies = damaged.store
      events.push(...damaged.events)
    }
  }
  return Object.freeze({
    secondaryAbilities: triggered.state,
    world: enemies === sourceWorld.enemies
      ? sourceWorld
      : {
          ...sourceWorld,
          enemies,
          enemyEvents: retainBoneyardEnemyEvents(sourceWorld.enemyEvents, events, tick),
        },
  })
}

function archiveHagathaLastWordGroundLoot(
  playerEntities: PlayerEntityStore,
  sourceWorld: BoneyardWorldState,
  playerId: PlayerId,
  sourceRng: NativeRngState,
): Readonly<{
  playerEntities: PlayerEntityStore
  rng: NativeRngState
  world: BoneyardWorldState
}> {
  const retained = nativeHagathaLastWordLoot(sourceWorld.loot)
  if (retained.actorIds.length === 0) {
    return { playerEntities, rng: sourceRng, world: sourceWorld }
  }
  const goldActorIds = sourceWorld.loot.actors.filter(({ nativeTypeId }) => (
    nativeTypeId === 2012
  )).map(({ id }) => id)
  const sackActorIds = sourceWorld.loot.actors.filter(({ nativeTypeId }) => (
    nativeTypeId === 2013
  )).map(({ id }) => id)
  let removedActorIds = [...goldActorIds]
  if (retained.gold > 0) {
    playerEntities = creditPlayerEntityLootGold(playerEntities, playerId, retained.gold)
  }
  let rng = sourceRng
  if (retained.items.length > 0) {
    const suffix = drawNativeInteger(rng, NATIVE_HAGATHA_LAST_WORD_SACK_SUFFIXES.length)
    rng = suffix.state
    const character = playerCharacterAt(playerEntities, playerId)
    const economy = playerEconomyAt(playerEntities, playerId)
    if (character !== null && economy !== null) {
      const archived = archiveHagathaLastWordItems(
        economy,
        retained.items,
        `${character.config.displayName}'s ${NATIVE_HAGATHA_LAST_WORD_SACK_SUFFIXES[suffix.value]!}`,
      )
      if (archived.accepted) {
        playerEntities = replacePlayerEconomy(playerEntities, playerId, archived.state)
        removedActorIds = [...removedActorIds, ...sackActorIds]
      }
    }
  }
  return Object.freeze({
    playerEntities,
    rng,
    world: removedActorIds.length === 0
      ? sourceWorld
      : {
          ...sourceWorld,
          loot: removeBoneyardLootActors(sourceWorld.loot, removedActorIds),
        },
  })
}

function triggerMindblowingRing(
  playerEntities: PlayerEntityStore,
  secondaryAbilities: NativeSecondarySimulationState,
  sourceWorld: GameWorldState,
  playerId: PlayerId,
  level: number,
  tick: number,
  worldManagerOrder: NativeWorldManagerOrder,
  enhancedEffects: boolean,
  lethalObserver?: BoneyardEnemyLethalObserver,
): Readonly<{
  actorIds: readonly number[]
  secondaryAbilities: NativeSecondarySimulationState
  world: GameWorldState
}> {
  const runtime = playerSkillRuntimeAt(playerEntities, playerId)
  const character = playerCharacterAt(playerEntities, playerId)
  if (
    runtime === null
    || character === null
    || !nativeEquipmentHasFeature(runtime.equipmentModifiers, 'mindblast')
  ) {
    return { actorIds: [], secondaryAbilities, world: sourceWorld }
  }
  const firstActorId = secondaryAbilities.nextActorId
  const triggered = triggerNativePlayerMindblast(secondaryAbilities, {
    element: character.config.element,
    level,
    lightRegistration: worldManagerOrder.register('actor'),
    ownerId: playerId,
    position: character.position,
    registerWorldPainter: worldManagerOrder.register,
    worldKey: gameWorldKey(sourceWorld, playerId),
  })
  let world = sourceWorld
  if (world.kind === 'boneyard' && triggered.directDamage > 0) {
    const targets = boneyardNativeSecondaryTargets(
      world.enemies,
      character.position,
      triggered.directRadius,
    ).filter((target) => {
      const x = target.position.x - character.position.x
      const y = target.position.y - character.position.y
      return x * x + y * y
        < triggered.directRadius * triggered.directRadius + target.radius * target.radius
    })
    for (const target of targets) {
      const damaged = damageBoneyardEnemy(world.enemies, {
        enhancedEffects,
        actorId: target.id,
        amount: triggered.directDamage,
        hasMagicDamage: true,
        lethalObserver,
        registerWorldPainter: worldManagerOrder.register,
        sourcePlayerId: playerId,
        tick,
      })
      if (!damaged.accepted) continue
      world = {
        ...world,
        enemies: damaged.store,
        enemyEvents: retainBoneyardEnemyEvents(world.enemyEvents, damaged.events, tick),
      }
    }
  }
  return Object.freeze({
    actorIds: Object.freeze(Array.from(
      { length: triggered.state.nextActorId - firstActorId },
      (_, index) => firstActorId + index,
    )),
    secondaryAbilities: triggered.state,
    world,
  })
}

function grantSharedGameSimulationExperience(
  state: GameSimulationState,
  playerId: PlayerId,
  amount: number,
  resolveModBoast?: BoastResolver,
): GameSimulationState {
  const participantIds = state.levelUpBarrier?.participantIds
    ?? levelUpParticipantIds(state)
  const granted = grantSharedPlayerEntityExperience(
    state.playerEntities,
    playerId,
    amount,
    participantIds,
    state.gameRng,
  )
  if (granted.milestone === null) {
    return { ...state, gameRng: granted.rng, playerEntities: granted.store }
  }
  const automatic = assignAutomaticSkillChoices(
    granted.store,
    participantIds,
    granted.rng,
    resolveModBoast,
  )
  const pendingPlayerIds = pendingOfferPlayerIds(automatic.store, participantIds)
  if (pendingPlayerIds.length === 0) {
    throw new Error('shared level milestone did not create a player offer')
  }
  const existing = state.levelUpBarrier
  const levelUpBarrier = existing === null
    ? createLevelUpBarrier(
        state.nextLevelUpBarrierId,
        playerId,
        granted.milestone.experience,
        granted.milestone.level,
        participantIds,
        pendingPlayerIds,
        state.run.phase === 'active' ? state.run.runId : null,
      )
    : Object.freeze({
        ...existing,
        milestoneExperience: granted.milestone.experience,
        milestoneLevel: granted.milestone.level,
        pendingPlayerIds,
        sourcePlayerId: playerId,
      })
  return {
    ...state,
    levelUpBarrier,
    nextLevelUpBarrierId: existing === null
      ? state.nextLevelUpBarrierId + 1
      : state.nextLevelUpBarrierId,
    gameRng: automatic.rng,
    playerEntities: automatic.store,
  }
}

function assignAutomaticSkillChoices(
  source: PlayerEntityStore,
  playerIds: readonly string[],
  sourceRng: NativeRngState,
  resolveModBoast?: BoastResolver,
): Readonly<{ rng: NativeRngState; store: PlayerEntityStore }> {
  let rng = sourceRng
  let store = source
  for (const playerId of [...new Set(playerIds)].sort()) {
    const economy = playerEconomyAt(store, playerId)
    const offer = playerProgressionAt(store, playerId)?.pendingOffer
    if (
      !economy
      || !boastUsesRandomSkillChoices(
        economy.npc.boast,
        gameBoastResolverFromMod(resolveModBoast),
      )
      || !offer
      || offer.automaticChoiceIndex !== undefined
    ) continue
    const choice = drawNativeInteger(rng, offer.options.length)
    rng = choice.state
    const selected = setPlayerEntityAutomaticSkillChoice(store, playerId, choice.value)
    if (selected === null) {
      throw new Error(`automatic native skill choice diverged for ${playerId}`)
    }
    store = selected
  }
  return Object.freeze({ rng, store })
}

function levelUpParticipantIds(state: GameSimulationState): readonly string[] {
  const requested = state.run.phase === 'active'
    ? state.run.eligiblePlayerIds
    : state.playerEntities.identities.map(({ playerId }) => playerId)
  return stableExistingPlayerIds(state.playerEntities, requested)
}

function stableExistingPlayerIds(
  playerEntities: PlayerEntityStore,
  requested: readonly string[],
): readonly string[] {
  return Object.freeze([...new Set(requested)]
    .filter((playerId) => playerEntityIndex(playerEntities, playerId) >= 0)
    .sort())
}

function pendingOfferPlayerIds(
  playerEntities: PlayerEntityStore,
  participantIds: readonly string[],
): readonly string[] {
  return Object.freeze(participantIds.filter((playerId) => {
    const progression = playerProgressionAt(playerEntities, playerId)
    return progression !== null
      && (progression.pendingOffer !== null || progression.pendingLevels.length > 0)
  }))
}

function createLevelUpBarrier(
  barrierId: number,
  sourcePlayerId: string,
  milestoneExperience: number,
  milestoneLevel: number,
  participantIds: readonly string[],
  pendingPlayerIds: readonly string[],
  runId: string | null,
): PlayerLevelUpBarrierState {
  return Object.freeze({
    barrierId,
    milestoneExperience,
    milestoneLevel,
    participantIds: Object.freeze([...participantIds]),
    pendingPlayerIds: Object.freeze([...pendingPlayerIds]),
    runId,
    sourcePlayerId,
  })
}

function removeLevelUpBarrierParticipant(
  barrier: PlayerLevelUpBarrierState | null,
  playerId: string,
): PlayerLevelUpBarrierState | null {
  if (barrier === null || !barrier.participantIds.includes(playerId)) return barrier
  const participantIds = Object.freeze(barrier.participantIds.filter((id) => id !== playerId))
  const pendingPlayerIds = Object.freeze(barrier.pendingPlayerIds.filter((id) => id !== playerId))
  if (participantIds.length === 0 || pendingPlayerIds.length === 0) return null
  return Object.freeze({
    ...barrier,
    participantIds,
    pendingPlayerIds,
    sourcePlayerId: barrier.sourcePlayerId === playerId
      ? participantIds[0]!
      : barrier.sourcePlayerId,
  })
}

function clearPlayerEntityMindstars(source: PlayerEntityStore): PlayerEntityStore {
  let playerEntities = source
  for (const { playerId } of source.identities) {
    playerEntities = setPlayerEntityMindstar(playerEntities, playerId, false)
  }
  return playerEntities
}

export function stepGameSimulation(
  source: GameSimulationState,
  inputs: PlayerCharacterInputs,
  elapsedSeconds: number,
): GameSimulationState {
  let state = {
    ...source,
    accumulatorSeconds: source.accumulatorSeconds + elapsedSeconds,
  }
  while (state.accumulatorSeconds >= GAME_FIXED_TICK_SECONDS) {
    state = stepGameSimulationTick({
      ...state,
      accumulatorSeconds: state.accumulatorSeconds - GAME_FIXED_TICK_SECONDS,
    }, inputs)
  }
  return state
}

export function stepSinglePlayerGameSimulation(
  source: GameSimulationState,
  movement: Vector2,
  elapsedSeconds: number,
  playerId = DEFAULT_PLAYER_ID,
): GameSimulationState {
  return stepGameSimulation(
    source,
    { [playerId]: { ...createIdlePlayerCharacterInput(), movement } },
    elapsedSeconds,
  )
}

function spawnPlayerForWorld(
  world: GameWorldState,
  config: PlayerCharacterConfig,
): PlayerCharacterState {
  switch (world.kind) {
    case 'hub': return createPlayerCharacter(config, hubSpawnPoint())
    case 'boneyard': return spawnPlayerCharacterInBoneyard(config, world)
  }
}

# 2026-08-16 — Native loot selection, ground actors, pickup, and reward credit

## 2026-10-14 — Local admission/ownership integration

The independent named-eligibility and finite-capacity retention corrections are
composed without changing either ownership boundary. Each participant has two
ephemeral callbacks: reservation advances its own projected pickup economy;
named ownership replays accepted pending items from the unchanged original
economy. Only accepted pickups enter that list, and rejected carriers remain in
the live direct-ground scan. Neither callback enters a save or protocol record.

Eight public-simulation catch-up cases exercise direct and nested named items,
full and near-full root inventory, and both item orders. With eligibility alone,
the corrected fixture has six expected carrier-loss failures and two passing
admitted controls. The combined source passes all eight. Goodies run before
carriers within one loot tick; the fixture deliberately leaves one loot tick of
catch-up so pickup at tick 248 precedes selection at tick 249 within one public
step. It does not assert a reversed same-tick native order. A rejected nested
bundle can still coexist with a later native Goodie bundle carrying the same
recipe; direct ground items and successfully admitted nested items exclude it.

Independent integration review additionally caught backpack fixture IDs colliding
with equipped starter items. Both the public integration fixture and the earlier
24-scenario world ownership fixture now use IDs starting at 100 and explicitly
assert `hubEconomyInventoryIsValid`. The valid public test replayed against
unchanged clean eligibility source `62d3b21f` still has six expected retention
failures and two admitted controls; the composed public/world suites pass 57
tests. The earlier invalid-ID runs are preserved and superseded for acceptance.

The exact clean `f3c5277f` production build and two-client admission browser journey
completed successfully; all collected host/client/wire error arrays were empty.
Its teardown returned naturally after an unusually long delay, with remaining
owned processes absent afterward. A job-wait MCP request timed out during that
interval; no second cancellation or alternate cleanup route was needed. This
final follow-up changes only test data and this ledger. The successful product
build/browser proof remains bound to the unchanged production source at
`f3c5277f`, not mislabelled as a later test-only revision, and gameplay is not
repeated merely to change that label. Final test TypeScript, focused lint and
registered loot checks are recorded with the local handoff.

Earlier test-development failures remain separate diagnostics: the first used
pre-clone object identity, and the second incorrectly expected pickup before
Goodie in the same loot tick. Final registered tests preserve the actual carrier
identity and recovered ordering. This integration changes no runtime algorithm
beyond retaining both reviewed callbacks. Frost's independently reviewed target
cache is included byte-for-byte; its earlier performance and save replay evidence
is not rerun or broadened into a browser-FPS claim. Exact integration build,
focused suites and bounded browser acceptance are recorded separately. Required
M5 full gate and publication remain held.

## 2026-10-14 — Named-item availability and direct ground-carrier exclusion

### Reopened boundary and native evidence

The Smartest Ring availability question reopens the shared named-item exclusion
predicate, not loot rarity or guaranteed chest rewards. Retail 0.72.5
`03a834566ce70fd8088f4cf9ee6693157130d8aec28c092cb814d6221231f1e3`
was read through the existing M2 read-only Ghidra replica wrapper. Fresh raw
instructions agree with `0x005CB050`: common recipes bypass exclusion;
Rare/Epic recipes search recursive profile inventory/equipment and storage.
With a nonnull world, it additionally scans the world's live type-2013 actors,
requiring a nonnull item at `+0x148` whose direct recipe UID at `+0x18` matches.
It does not recurse into the contents of a ground Item_Sack. This differs from
the recursive inventory search and must not be widened by a shared flattener.

All eleven direct xrefs belong to three functions: five in enemy item factory
`0x0046A360`, five in named selector `0x0046BDE0`, and one in Dowsing candidate
filter `0x00554A10`. The first two use the arena/world argument; Dowsing uses
null. The existing complete 47-recipe catalog is retained, including Epic row
39 Smartest Ring. No recipe identity, rarity, level, effects or RNG algorithm
is being re-extracted or changed by this reopening.

The pre-repair Website world callers supplied only participant-owned recipes, omitting
the direct ground-carrier scan. The old closure recorded inventory exclusion
without draining this world-dependent branch. A live uncollected ordinary
named drop can therefore remain eligible again. This is separate from the
unreproduced historical empty-chest occurrence and does not justify making a
second owned Smartest Ring eligible.

### Membership and local implementation

Independent world-level reproduction also exposed a same-tick ownership gap:
the world removes picked-up carriers before processing enemy death rewards,
but the simulation inserts the returned items into economy only afterward.
The native predicate reads live profile ownership at each call. An ephemeral
economy-owned resolver now projects that participant's pending Sack
items through the existing sequential `insertLootInventoryItem` admission rule
before returning recipe indexes. Rejected full-backpack inserts do not become
owned. The same boundary covers multi-tick Goodie catch-up; direct ground
contents remain nonrecursive. This adds no persisted state or protocol field.
Existing rejected-pickup carrier loss is a separate transfer issue and is not
silently altered by this eligibility correction.

| Member | Current disposition | Required proof |
| --- | --- | --- |
| All 47 Rare/Epic recipes across six classes | locally implemented; release gate pending | each row excluded by an existing direct carrier, eligible after removal |
| Recursive backpack, nested Sack, equipment and storage ownership | verified-already-at-parity | preserve existing collection and kernel ownership tests |
| Ordinary enemy selection modes and native random-item script | locally implemented; release gate pending | world-ground identity reaches the common selector; generated placeholders remain eligible |
| Goodie selector 10 | locally implemented; release gate pending | direct ground recipe exhausts a one-remaining pool; no new carrier or duplicate |
| Ground Item_Sack contents, generated items, other carrier families | verified-already-at-parity / negative controls | no recursive ground scan and no false named exclusion |
| Dowsing null-world path | verified-already-at-parity | no world scan added to its owned-item predicate |
| Approved Dire associated-item pools | out-of-system, explicit Website extension | preserve credited-player missing-first selection and exhausted-pool duplicate fallback |
| Same-death ordinary/script ordering | recovered and locally implemented; release gate pending | native queues Die script before synchronous ordinary loot; script observes admitted ordinary carrier, not allocator-rejected proposal |
| Same-tick and multi-tick pickup-to-owned transition | locally implemented; release gate pending | 24 cases cover receiving participant, nested items, full backpack and sequential admission order |
| Nondefault arena level limits and selector-99 global gate | out-of-system for this predicate repair; prior recovered-pending-port findings retained | no speculative authored-script integration or special global semantics |

Native death owner `0x00481A39` queues the Die trigger through `0x00686E70`,
then `0x00481A43` calls ordinary loot synchronously; ordinary carrier registration
at `0x0063F6D0` completes before return. The Website now admits ordinary carriers
before evaluating the queued linked script. Full and near-full world-ID tests
preserve allocation rejection, item IDs, painter order and shared RNG state.

Independent source review completed after reproducing and fixing the ownership
transition gap. Its 7,896 individual-recipe/mode/arena/seed comparisons passed,
as did the 8 same-tick and 16 catch-up/admission-order scenarios. Direct-ground
exclusion covers all 47 recipes; controls retain nonrecursive ground bundles,
generated items, non-2013 carriers, explicit item scripts and approved Dire pools.
Final exact-revision build and browser acceptance are recorded outside this
source ledger. No historical report occurrence, clean-stock runtime, required
M5 full gate or publication is claimed by this local implementation.


## 2026-10-14 — Finite web inventory rejection must retain the ground carrier

### Reopened boundary and evidence

A separate public simulation regression on released `6a1827785167d83f6c7f7defcac17fd9a61b06dc`
filled all 2048 root backpack entries with real items, spawned one eligible
Sack, and stepped the authoritative simulation. `insertLootInventoryItem`
rejected the transfer; the backpack stayed unchanged but the carrier vanished.
The earlier full-inventory coverage proved overflow beyond the 88 visible cells,
not rejection at the finite replication ceiling or a full compatible stack.
That admission/retirement contract was missing.

M2 immutable retail bytes were independently decoded on 2026-10-14 using the
existing Capstone installation: 4,723,200 bytes, SHA-256
`03a834566ce70fd8088f4cf9ee6693157130d8aec28c092cb814d6221231f1e3`, preferred
base `0x00400000`. Instructions `005E6D80..005E6D91` pass the carried item and
two true flags to `0055FF20`, then `005E6DA0` clears the Sack item pointer.
`0055FFD1..0055FFE5` adds a matching Potion quantity and destroys the incoming
item; `0055FFA5..0055FFF9` searches Item_None (`7000`); `0056001E..00560051`
replaces that cell; otherwise `0055FFFB..00560007` appends to the list.
No 2048-entry or 9999-quantity rejection branch exists there. This confirms
retail ownership transfer, not a fresh retail runtime or a native finite cap.

### System boundary and membership before implementation

The correction owns only admission of an already materialized type-2013 ground
Sack into the selected participant's existing economy. A per-participant,
per-world-step reservation uses the actual sequential `insertLootInventoryItem`
rule before retirement and pickup feedback. The later authoritative insertion
keeps its current order. Rejected candidates retain their live carrier and item;
the next eligible participant can accept it in existing participant order.
No pickup pitch RNG, event, attribution, sound, or effect is emitted for a
rejection. Ground age, bounce, settling audio, and activation delay still advance.

| Member | Current disposition | Required focused acceptance |
| --- | --- | --- |
| Ordinary, named, Key, Potion and nested Item_Sack payloads | locally implemented and validated; release gate pending | root admission and recursive identity preservation |
| Full root inventory; repeated rejection; retry after freeing a slot | locally implemented and validated; release gate pending | same carrier/item survives, then transfers exactly once |
| Potion and mod-item compatible stacks, including full-stack rejection | locally implemented and validated; release gate pending | real insertion accepts stacking at root capacity and rejects quantity overflow |
| Near-full inventory and multiple same-tick carriers | locally implemented and validated; release gate pending | sequential reservation; rejected items consume no slot/ID |
| Participant order, full first participant, full peers | locally implemented and validated; release gate pending | first successful eligible participant alone receives the item |
| Visible-grid overflow and sparse root slots | verified-already-at-parity | preserve insertion past 88 cells and lowest available root slot |
| Gold, Orb and Bonus pickup families | verified-already-at-parity | unaffected by backpack capacity |
| Generation, named-recipe eligibility, native tables/assets, world allocation and Ether Drain destruction | out-of-system | unchanged owning contracts; no generated content or destruction policy edits |
| Save, protocol, 2048-entry replication and stack ceilings | out-of-system | retain current finite wire/save limits; no schema migration or ceiling expansion |

The finite limits are existing web representation constraints, not native
behavior. Keeping a rejected item on the ground is the bounded conservation
behavior at that web-only boundary, rather than claiming exact retail overflow
at arbitrarily large inventories. Native successful transfer remains unchanged.
The independent named-eligibility correction composes by projecting only accepted
pickups from the original economy baseline; retained carriers remain ground-owned.

### Local qualification and remaining release boundary

The dedicated 36-case admission matrix has 27 behavioral failures and nine
unchanged controls on the released baseline, then 36 passes on the candidate.
The 412-test neighboring simulation/world/economy suite and registered 212-test
loot suite pass without failures/skips. The configured test TypeScript check,
seven touched-source/helper lint checks, helper syntax checks and whitespace
review pass. The production frontend/host build and bundle budget pass.

The narrow `--pickup-admission-only` built-frontend/exact-source-host journey
enters Hub and Boneyard through real browser controls in two Mac Chrome contexts.
Its isolated authoritative fixture fills 2048 root cells, including one wearable
ring. The same rejected carrier remains on both clients from tick 2070 through
2170 with no pickup sound or event. An ordinary Inventory drag equips the ring,
frees root slot 0, and the retained carrier transfers exactly once as item 50000
by tick 2204. Both clients retire it; one normal bag pickup sound plays. Through
tick 2304 there is no duplicate or further inventory ID allocation. Host,
page, console, failed-response and both wire-decoder error arrays are empty.
Three reviewed screenshots show the visible retained ground Key, the full first
inventory page/ring, and the retired Key with its pickup notification.

The fixture is synthetic, with waves/enemies suppressed, not a user save or a
fresh retail run. Harness-only corrections preserved strict coupled world
ownership, advanced the injected economy revision, handled initially absent
action feedback, and used the complete audio asset path. All unsuccessful
invocations are retained separately; none changed production behavior or gates.
The built revision label is the original base `6a1827785167d83f6c7f7defcac17fd9a61b06dc`
because the repair was uncommitted during the build; exact runtime source hashes
and build fingerprints bind the local receipt. No claim of a released clean-base
build is made. The coordinator still owns integrated canonical validation,
publication, deployment and live acceptance. This entry does not claim those.

## 2026-10-08 — Report 102: empty chest investigation

### Evidence and current disposition

An opened chest with no visible reward is not sufficient evidence of a lost
web item: retail contains an intentional empty-inventory path. The reported
video does not expose its Goodie seed, selected reward, complete owned-recipe
set, arena item limits, or authority/allocator state. This investigation does
not claim to have reproduced that particular occurrence, and no guaranteed-
loot fallback is justified by the available evidence.

The original report and its nearby discussion were rechecked on October 8 at
07:06 UTC; its tentative stock comparison remained unedited and unwithdrawn.
The original 3,806,341-byte clip has SHA-256
`f3d87c54c129409f5acf14ed4125e9f4cd976ece63e1a641ddcd3e4e161ab284`.
Private report text and media remain in the user's retained archive.

Fresh M5 instruction extraction used the unchanged 0.72.5 retail PE with
SHA-256 `03a834566ce70fd8088f4cf9ee6693157130d8aec28c092cb814d6221231f1e3`,
preferred image base `0x00400000`, and the maintained LLVM objdump with SHA-256
`83b32f39e5475ee168927eb1509c82978e08e0100ec8c6fafeca588d9960773c`.
The extracted windows are `0x0046BDE0..0x0046C300` and
`0x0061F4C0..0x00620020`. No injected or clean-stock runtime was launched.

### Recovered causal thread

- Goodie timer 250 chooses its saved seed modulo 18. At `0x0061FB9A`, the
  named-item branch passes mode 4 into `0x0046BDE0`.
- Mode 4 admits Rare and Epic definitions, checks ownership/scenario exclusion
  through `0x005CB050`, and compares recipe levels with arena `+0x8F0C` and
  `+0x8F10`. The stock catalog has 47 named definitions, all Rare/Epic. Its
  random-equipment placeholder lane is limited to modes 0/1, so mode 4 has
  no generated-item fallback when the eligible named pool is empty.
- At `0x0046C27D..0x0046C293`, an out-of-range selection becomes a null recipe
  passed to the existing clone helper. The preexisting native factory evidence
  establishes the null result. This is not a guarantee to choose a duplicate.
- At `0x0061FEF3..0x0061FEFC`, the Goodie asks for the resulting inventory
  count; a nonpositive count jumps to `0x00620001`, destroys the temporary
  Item_Sack, and returns. Only a positive count reaches ground-Sack creation.
- The current web selector 10 already returns no item for an empty unowned
  named-recipe pool. `materializeGoodie` likewise returns without spawning a
  carrier when `contents.items.length === 0`. An already-open chest therefore
  need not contain loot in either implementation.

### Newly exposed membership gaps

The older eighteen-row closure omitted a special native selector rewrite.
`0x0061FA1A..0x0061FA36` compares global `0x008203C4` with 50 and, only above
that threshold, rewrites the selector to 99 when the saved seed modulo 887
is zero. The same routine contains a no-item audio branch at `0x0061FEA4`
that plays registry `+0x145C` through SoundStream `0x0040AF70`. The retained
native audio catalog identifies that slot as registry 149,
`sounds/YouGetNothing__Stream.wav`, SHA-256
`325a044a456a239e61662a7ffabee7ebf5d90c86d949ea335a128a6b413aa3b1`.
The complete 100-byte selector table at `0x00620048` and all nine destination
pointers at `0x00620024` were extracted on M5. Their full mapping is:

| Selector rows | Destination |
| --- | --- |
| 0..3 | `0x0061FA4F` |
| 4..7 | `0x0061FAC7` |
| 8..9 | `0x0061FB38` |
| 10 | `0x0061FB9A` |
| 11..12 | `0x0061FBBF` |
| 13..16 | `0x0061FC2D` |
| 17 | `0x0061FC79` |
| 18..98 | `0x0061FEEC` (not produced by the ordinary modulo-18/99 selector) |
| 99 | `0x0061FEA4` (`YouGetNothing` audio, no inserted item) |

A complete disassembly search for the direct global operand found five
references: increments at `0x0046DCD4` in Arena load `0x0046DC60` and
`0x004FD6D6` in ChatContent load `0x004FD6A0`; comparisons at `0x0047F4AB`,
`0x00500259`, and the Goodie branch `0x0061FA1A`. These establish two writers,
not a complete semantic name, lifetime, or persistence contract. Those remain
unestablished; they are not inferred from the sound name. The current web
always uses `rewardSeed % 18` and has no selector-99 path. Consequently this
omitted stock path cannot itself explain the current web clip.

The native named selector also reads arena level limits, whereas current
`selectGoodieEquipment` uses the fixed interval 0..100. This is a separate
contract difference for nondefault authored limits; it cannot by itself make
the current web return empty more often than the corresponding restricted
native pool. No level-limit change is made as part of classifying the video.

### Scoped membership and validation

| Member | Disposition | Evidence |
| --- | --- | --- |
| Existing reward rows 0..17, Potion stacking/UIDs, phases 100/200/250 | verified-already-at-parity for the preserved tested contract | Four existing focused cases passed on exact `14f6ae3c0a230075e25d653b8b646ed916264deb` on M5 |
| Selector 10 with all 47 authored recipes owned, no fallback carrier | verified-already-at-parity for default item limits | Fresh native branches above; existing exhaustion test passes |
| Special selector rewrite to 99 and its no-item/audio ownership | recovered-pending-port; deferred discrepancy | Rewrite, full switch table and sound identity proved; global lifetime/persistence pending, web path absent |
| Native arena item limits versus current fixed 0..100 Goodie filter | recovered-pending-port | Native direct field reads and current source differ; not a proved cause of this report |
| The reporter's exact empty outcome | unresolved occurrence, not a completed parity disposition | No seed or continuation/authority state supplied |

M5 focused verification at 07:19 UTC passed exactly four existing tests: the
native item-mode/ownership filter, all eighteen ordinary Goodie rows, forced
Potion insertion/UID consumption, and activation/materialization phases. It
was a scoped diagnostic run, not a new canonical gate or browser gameplay
acceptance. No runtime code, loot balance, or completion reaction changed.

Thirteen new video samples at requested times 0.05, 0.25, 0.5, 0.75, 1, 1.25,
1.5, 1.75, 2, 2.25, 2.5, 2.75 and 3 seconds were decoded through the installed
M5 Chrome with every completed seek position checked against the request.
The 0.05-second sample is black; the following samples show the closed chest
with its key/lock indicator and the opening progression. Earlier retained
1–15-second samples include the later open chest and inventory inspection
without an obvious visible reward. This is sampled visual evidence, not a
frame-complete or audio analysis. It does not reveal the authoritative reward
or establish inventory ownership. The final media job exited zero at 07:26 UTC
with no page errors; invalid earlier samples were excluded from the result.

An opened chest can legitimately be empty when the named-reward pool is
exhausted by owned or direct-ground recipes. Paired current-client controls cover
both the last eligible recipe and that same recipe already on the ground: the
latter produces no duplicate item or empty Sack. This explains the reported
outcome and ownership mechanism without identifying the original hidden seed.
The separate selector-99 omission and nondefault item-limit difference do not
justify a guaranteed-reward reroll or change this empty-pool contract.


## 2026-09-24 — Report 21: Item Charm probability investigation

### Report and recovered cause

Report `1552393115346665573` asks whether Item Charm is broken after two runs
without items; follow-up `1552393156924936284` explicitly allows bad luck.
Neither message supplies a save, kill count, wave history, or recorded RNG.
This investigation must not turn that anecdote into an inferred drop-table
regression or change stock balance to guarantee items.

Fresh retail instruction recovery agrees with the existing loot implementation:
Item Charm really writes a 0.75 multiplier to the Item **roll bound**, but the
native integer generator is not uniform. Its mask/remainder mapping makes the
charm much weaker than a naive reciprocal-bound calculation suggests. In the
ordinary wave-five-and-later branches, the isolated candidate probability is
unchanged under uniform masked input words; which particular seeds win changes.
That is inherited stock behavior, not a newly invented browser restriction.

### Evidence and system boundary

The retail 0.72.5 executable is 4,723,200 bytes, SHA-256
`03a834566ce70fd8088f4cf9ee6693157130d8aec28c092cb814d6221231f1e3`, preferred
base `0x00400000`. Fresh M2 read-only Ghidra replicas ran through the existing
`/Users/jarrett/.local/bin/sdr-ghidra-headless` wrapper (SHA-256
`26015c74981f7bc23556808b42eed2801e09c554357b8da57c8480c2aa2f9da3`).
Complete decompiles/instruction listings for `0047C070`, `0067C360`, `00463380`,
`00401170`, and `0046A360`, raw constant bytes, complete direct xrefs, and an
instruction census of displacement `+80C` are retained only in task scratch.
No native runtime recording or replay of the reporter's actual runs is claimed.

Boundary: purchased Item Charm selector 3 from player-owned economy/finalized
modifier, through attributed hostile-death candidate selection and ordinary
Item materialization, replicated carrier pickup, persistence and removal.
The existing full loot ledger below remains authoritative for unchanged
factories, item tables, carrier presentation, audio and native RNG ownership.

| Member | Recovered source | Disposition and evidence |
| --- | --- | --- |
| Selector 3 absent/present; duplicate ownership; removal/restoration | Hagatha catalog row 3; Skills reset `0065F5B0`, finalize `0067C360`, serialize `0065EE80` | verified-already-at-parity; economic purchase, continuation/profile persistence, College inventory removal |
| Other purchased modifiers 4/9/23 and all 16 combinations | finalize `+808/+804/+810/+814`, existing native modifier catalog | verified-already-at-parity; full modifier combination and duplicate-ownership matrix |
| Item policies 0/1/2/3/4/5 | `0047C54D..0047C640` | verified-already-at-parity; all ordinary/reduced/increased/forced/disabled/default branches |
| Waves below five and five onward; same/different last Item wave | `00463380`, state `+8FF0/+9064` | verified-already-at-parity; full 4-way multiplier table and successful-Item history update |
| Source with/without valid participant slot, host/guest attribution | `0047C5E2..0047C615`, existing world reward adapter | verified-already-at-parity; credited guest modifier controls the live drop, not host ownership |
| Native Integer bound/mask/target residue and RNG consumption | `00401170`; `0047C61B..0047C629` | verified-already-at-parity; complete masked-word enumeration, candidate ordering and exact draw count |
| Disable mask, special suppression, emergency Potion, category competition | `0047C070`, existing complete six-category ledger | verified-already-at-parity; negative and normal-policy regressions plus existing six-category contracts |
| Item identity, rarity, owned-recipe exclusion, successful placement/history | `0046A360`, existing fully extracted recipe/random-equipment tables | verified-already-at-parity; real selected equipment reaches a Sack, both clients, and the credited guest inventory |
| Carrier replication, visible ground art, pickup/notification/retirement | existing Loot/Sack owner, both browsers, inventory | verified-already-at-parity; native Item identity, visible carrier, pickup, and both-client retirement |
| Full/profile persistence and only explicit charm removal | existing player economy/save ownership | verified-already-at-parity; purchased Item Charm persists in full continuation and retired profile; College removal clears it without refund |
| Goodie/script guaranteed items, keys, boss-specific recipe override | separate materializers and user-authorized identity extension | out-of-system for charm probability; not retuned |
| Other RNG callers and unrelated +80C stack/UI/skill-row offsets | full xref/census, CheckBox constructors and instruction types | out-of-system; no shared RNG implementation change |

The `+80C` float reset is `0065F758`; finalization reads/writes at
`0067C64E/0067C65A`, and the single drop-bound consumer is `0047C60A`.
The serializer addresses the field at `0065F3C5`. Stack storage at `005080EC`
and CheckBox/UI offsets are not additional charm modifiers. The raw-offset
census is a discovery aid, not a claim that equal offsets mean equal objects.

### Exact probability contract

The three Item policy bases are 30/60/15; the selector multiplies each by the
double 12 at `007DE9D8`, producing 360/720/180. Arena `00463380` multiplies
by 200 below wave five, always by 2, and by 2 again when the current wave
is not the last successful Item wave. Selector 3 multiplies the bound by the
double 0.75 at `007848B0`, with its finalized float32 store. The positive final
integer bound is passed to `Integer(bound)==1`. Forced policy bypasses this
eligibility roll; disabled/masked/suppressed Item never becomes a candidate.

`0040118B..00401199` chooses the smallest power of two M >= bound (minimum 2).
`004011C1..004011CA` shifts the generated word by six, masks with M-1, and
uses signed remainder; the source is nonnegative. For bounds in this task,
residues 1 and bound+1 win. These are candidate probabilities under uniform
masked words, before category competition, emergency preemption, recipe/scene
filters, placement and changing in-run seed history:

| Ordinary Item policy | Bound without / with charm | M without / with | Isolated probability without / with |
| --- | --- | --- | --- |
| Wave <5, no Item yet this wave | 288000 / 216000 | 524288 / 262144 | 1/262144 / 1/131072 |
| Wave <5, successful Item this wave | 144000 / 108000 | 262144 / 131072 | 1/131072 / 1/65536 |
| Wave >=5, no Item yet this wave | 1440 / 1080 | 2048 / 2048 | 1/1024 / 1/1024 |
| Wave >=5, successful Item this wave | 720 / 540 | 1024 / 1024 | 1/512 / 1/512 |

Reduced policy doubles these bounds; increased policy halves them, preserving
the same early-versus-later conclusion. Policy 5 uses the ordinary Item base.
A reduced bound must not be described as a guaranteed 33-percent drop increase.
The charm does not upgrade rarity, guarantee an item per run, or make Gold,
Potions and Orbs into equipment. Charms changing other candidate categories can
also change which candidate wins; an isolated odds table is not a per-kill or
per-run guarantee.

An unchanged-source conditional sweep of actor seeds 0..99999 at wave 10,
player level 12, last Item wave -1 and no eligible key produced 93/95 isolated
Item selections without/with the charm. With all ordinary candidate policies
it produced 85/88. These deterministic finite seed samples are not independent
run trials or a confidence interval. They confirm a live code path and changing
winning seeds, not a material drop-rate improvement or the reporter's cause.

### Implementation and validation plan

No gameplay, item table, RNG, rarity, save schema or charm description change
is justified by this evidence. Add regression assertions for the native mask
plateau, all Item-bound branches and RNG consumption, plus a maintained
production-browser journey through charmed/uncharmed attributed deaths,
replication/pickup, College removal and Boneyard inspection-only controls. Retain existing recovery and
cross-owner coverage. Run the full canonical M2 gate and then the exact built
browser journey. Preserve uncertainty about the two historical runs.


### Maintained acceptance and evidence limits

The investigation adds assertions to the existing native selector and save
version suites, and an `--item-charm-only` mode to the existing two-browser loot
harness. It changes no gameplay, RNG, item table, asset, save schema or public
charm description. The current focused run passed 301 loot/economy/simulation/
save tests; canonical final-tree acceptance is recorded below after completion.

Production-client browser command from `frontend` after building:

```sh
SDR_LOOT_BUILT=1 SDR_LOOT_SCREENSHOT_ROOT=/tmp/item-charm-acceptance \
  node --experimental-strip-types tools/smoke-loot-drops.mjs --item-charm-only
```

Both real browsers enter College and Boneyard; the host triggers Solomon's
ordinary speaking and opening-wave transition. A private fixture then fixes
wave ten, player level 75, a non-spawning director, and actor/shared RNG seeds.
It does not force Item policy or alter the production selector. With ordinary
policies and hostile seed 2535, giving the host a charm does not award an item
to an uncharmed guest kill; the guest's own charm produces one Elemental Robe.
Both clients receive the Sack, the guest collects it exactly once, the host's
inventory stays unchanged, and both clients retire the ground actor. Seed zero
still produces no item while charmed; removing the charm from the controlled
fixture restores seed 2535's miss. These are deterministic boundary witnesses,
not a random endurance run or a measured per-run drop probability.

The College journey purchases through the existing economy API, then removes
the charm through the actual inventory control while preserving gold and the
backpack. Boneyard inventory correctly exposes inspection only. Independent
save assertions cover purchase cost, no duplicate purchase, continuation and
profile retirement retaining the charm, explicit removal without a refund,
and a second restoration retaining the removal. No claim is made that an
in-run removal control should exist.

Initial browser fixtures violated existing ownership/lifecycle contracts:
removing Solomon/entrance while keeping waves disconnected both clients;
retaining the old director admitted unrelated scripted births; a ground Item
ID is not its newly assigned inventory ID; and Boneyard disallows charm removal.
The fixture was corrected to honor each existing contract. Protocol checks,
item identity allocation and scene permissions were not weakened or changed.

This report supplies no historical save or kill/wave sequence. The test and
native proof establish correct current execution and inherited RNG behavior;
they cannot identify the exact cause of the two reported zero-drop runs.
There are no new platform-limited implementation members. Native evidence is
static instruction/data recovery, not a new clean-stock runtime capture.


### Final M2 gate and browser receipt — 2026-09-24

Clean candidate `d748432d24a8b6fa28a9414a56e738a63626a4bf` completed the canonical
`/opt/homebrew/bin/bash ./scripts/validate.sh` with exit zero on M2. All
24 Website/backend integration tests and 3,775 frontend/desktop tests passed,
along with backend/frontend builds, formatting, lint/type/boundary checks,
production media policy and the complete renderer quality/mutation gate. Its
renderer report has no failures and no surviving mutants. The earlier focused
loot/economy/simulation/save run passed 301 tests, and the final three-test
save-version rerun includes the profile-retirement assertion. No production
logic, data, assets or balance bytes differ from base `f4a2469b`.

A fresh post-gate production Chrome `153.0.8010.53` run exited zero.
It repeated all four conditional death witnesses, both-client WebGL2/rendered
loot admission, one-time guest inventory pickup with preserved native item
effects, both-client Sack retirement, College removal without refund, and the
Boneyard inspection-only boundary. Host, console, page, HTTP/request and both
protocol error arrays were empty. The earlier same-source ground/inventory
captures were inspected; no visual retuning or clean-stock pixel comparison
is claimed. These results verify the current stock contract, not the exact
unrecorded two-run history in the report.

Disposable receipt hashes (recorded conclusions do not authorize retention):

- Full canonical gate: `dff2b0dc995d53289084174a2d4c2ce41509b802d7ce26146593784b32c6cb04`.
- Final two-browser receipt: `87d3456f9bcf36ea9006cc9cedffd7bb37d6c00d273a95141fcd757cd4e3680f`.
- Complete native instructions/constants/xrefs: `dc026e8fc6ecdc33382025d8c2ede6eac89f75213284edd612d8f93b80ba19b4`.
- Complete normalized field census: `ab6bd7455152f2ec137642eda611944612609f6934d8c9d980ce26b7df3b89be`.
- Native reset/serialization/UI disambiguation: `6b865690edc728793323481c7fecda15130f7842d34bc8b908b96db16ca67b91`.

This final documentation-only receipt leaves every runtime, test, tool and
build-input byte identical to the accepted candidate. Publication, completion
reactions and cleanup are recorded separately in the private archive status.
No manual deployment or independently verified live rollout is claimed.


## 2026-09-22 — Report 06: approved Dire faculty item pools

### Contract and evidence recorded before implementation

Report `06-dire-boss-item-set-drops`, original Discord message
`1551773398898573425`, requests one associated item when a Dire boss rolls an
Item. Its preserved attachment shows Bug-Master's Loop and the complete
five-piece outfit. The user explicitly approved implementing this extension.
This section records intentional design, not a claim that stock has boss sets.

Fresh SHA-256 verification of retail 0.72.5 (preferred base `0x00400000`):
`SolomonDark.exe` = `03a834566ce70fd8088f4cf9ee6693157130d8aec28c092cb814d6221231f1e3`;
`data/items.cfg` = `28e26243457b246ce48ed7f37d4c14820f9e4a67d1ddf5d328e3a0783a641963`.
This is static source evidence, reconciled with the existing instruction
recovery in this entry; no injected observation is represented as stock play.

The causal trace remains `Badguy` retirement `0x004819D0` -> category selector
`0x0047C070` -> Item selection `0x0046A360` -> named clone `0x004699B0` ->
Sack 2013 -> pickup `0x005E6B50` / inventory insertion `0x0055FF20`.
The ordinary named pool has 47 definitions, seven sets and all six equipment
classes; generated equipment uses the existing 110 placeholder rows.
Entry 301's fully extracted twelve generated sources contain all 36 Dire
faculty recipes. Every one has Gold 5, Item 3, Orb/Potion/Powerup 4 and
specificItem 4: forced Item plus policy-5 supplemental Gold. Policy 5
suppresses the primary Gold candidate; an eligible Key can still compete.
Native faculty death waits 250 ticks before its sole reward.
The native catalogs contain no boss-to-item-set association table.

Fresh `items.cfg` inspection identifies the report's Ring of Fire necklace as
**Theptoplasmar Amulet**, recipe 3 (`FX_ADDSKILL "Ring of Fire" +1`), which
belongs to Arcanus Spectrum, not Burning Man. Burning Man supplies the two
fire garments and `FX_MAXRINGOFFIRE`; Tempest Kit is the complete Air set.
These identities and effects are reused, without inventing or renaming items.

### Boundary and membership inventory

Boundary: generated Dire faculty Item identity selection and its existing
host-owned death, ground carrier, pickup, replication and inventory lifecycle.
Associations are approved Website design; authored items and downstream rules
remain native. Resolve by generated source SHA, DIREFACULTY token and recipe
UID, so a custom actor name or unrelated recipe cannot opt into this feature.

| Member | Source / complete membership | Disposition / acceptance |
| --- | --- | --- |
| Dire Sirmin, all 12 sources | Outfit recipes 11 Cap, 12 Robe, 13 Wand, 14 Loop, 15 Pan-Dimensional Strangler | `out-of-system` stock association; approved extension implemented; all source/member assertions and built Mac pickup/ItemInfo journey pass |
| Dire Lucritius, all 12 sources | Burning Man recipes 20 Hat, 21 Robe, plus Ring of Fire recipe 3 Theptoplasmar Amulet | `out-of-system` stock association; approved extension implemented; all source/member assertions and built Mac pickup/ItemInfo journey pass |
| Dire Aliss, all 12 sources | Tempest recipes 16 Cloudcover Hood, 17 Ozone Cape, 18 Lightning Rod, 19 Storm Choker | `out-of-system` stock association; approved extension implemented; all source/member assertions and built Mac pickup/ItemInfo journey pass |
| Remaining Arcanus members 0,1,2,4,5; Combinator 6..10; Frostburn 22..24; Fete of Clay 25..28; standalone 29..46 | All remaining named rows, six random classes, 110 placeholders | `verified-already-at-parity`; ordinary selection unchanged, retained exhaustive loot tests |
| Gold, Key, Orb, Potion, Powerup, no-drop, suppression and supplemental Gold | selector policies 0..5 and disable bits, source-slot gate, emergency precheck | `verified-already-at-parity`; override consulted only inside selected Item materialization; deterministic comparison of all other results and RNG |
| Ordinary enemies, non-Dire bosses, tutorial, Goodies, scripted drops and mod-authored content | independent source admission and existing reward paths | `out-of-system` new association; retain stock selection and explicit mod rewards |
| Faculty birth/death and reward retirement; save/reload and run reset | entry 301; source SHA/UID already saved in encounter and actor config | `verified-already-at-parity`; no additional mutable drop-progress or network/save schema |
| Named clothing, carrier placement, first pickup, full inventory, equipment and set effects | existing clone/store, protocol, inventory and effects catalog | `verified-already-at-parity`; reuse same live item and existing identity/effects, verify all 12 pool items |

### Intentional selection rule

Only after an admitted enemy Item outcome, select one named item from its
associated pool using the existing shared deterministic RNG. Prefer recipes
not currently owned by the credited player; once the entire pool is owned,
allow a repeat from that pool so an Item outcome still yields an item. This
exhaustion rule intentionally differs from stock's empty unique-item pool.
No persisted collection history or pity timer is added. Reuse canonical set
membership and named cloning, preserving colors, rarity, FX and existing set
completion. All associated recipes have native minimum level zero.

### Validation contract

Mac regression first, then each of the 12 item identities and 36 source/boss
combinations; ownership/exhaustion, deterministic replay, ordinary/non-Item
behavior and explicit scripts. Real built Chrome host/guest journey: enter
Boneyard, kill each generated Dire actor, wait its actual death lifecycle,
observe and decode one associated Sack, collect it once into authoritative
inventory, and select its native ItemInfo panel. Inventory insertion assigns
a fresh player-owned ID while preserving the recipe and item properties. Keep page, console and failed-response
arrays empty. Run the complete canonical Mac gate on the publication candidate.

### Implementation and preliminary Mac receipt

The implementation adds one generated-source/UID association lookup, threads
an optional Item pool through the authoritative reward boundary, and uses the
existing named clone only after the stock Item branch wins. Scripted items
never consult that pool. No dependency, asset, protocol, save field, boss clock
or equipment effect was added or changed.

At base `ed0a2d598f1df5ac51f9c335e453c7d7041fcb5a`, changed-file SHA-256
manifests matched between the assigned WSL worktree and Mac acceptance path
`/Users/jarrett/codex-acceptance/soggy-20260922-r06`. Mac Node 22.17.0 ran
the failing regression (expected Loop recipe 14, stock selected recipe 9),
then passed all 163 loot tests and 10 faculty encounter tests. Production
frontend/host builds and the game bundle budget passed.

Mac Chrome 153, two isolated 1600x900 WebGL2 contexts, real host and built
frontend: `SDR_LOOT_BUILT=1 node --experimental-strip-types
tools/smoke-loot-drops.mjs --dire-boss-drops-only` exited zero on 2026-09-22.
Source SHA was `2118053783606f5ef9dc848671d6eecd8e87aa0a3610c8c2119f08452e15a22f`.
Each of twelve actual faculty deaths retained all 250 dying ticks, produced
one associated enemy Sack plus supplemental Gold, replicated to both clients,
and credited the recipe exactly once to the collecting player (zero guest
duplicates). Collection order was Sirmin 11,13,12,14,15; Lucritius 21,3,20;
Aliss 16,19,18,17. Every collected piece opened its native ItemInfo panel.
The Ring of Fire amulet panel retained its original Arcanus set membership;
Bug-Master and Burning Man panels showed the stock effects and set rows.
Console, page and failed-response arrays were empty. Receipt stdout SHA-256:
`706164170af1f55f06ffa29e43bd858813e3b3c9df137a0783f74daf19307d6a`. Disposable screenshots/logs are removed after publication.

The browser fixture stages a cap-level party to avoid unrelated level-up
modals, preserves the encounter/transition/wave ownership trio, and resolves
the new inventory ID assigned by normal pickup. It does not bypass death,
selection, shared RNG, ground pickup, replication or ItemInfo. The authored
recipe policies are unmodified. Final publication repeats the full canonical
Mac gate and this journey on the exact rebased, receipt-updated commit; the
outcome records that final commit and gate identity without a receipt-edit loop.

## 2026-09-05 — Drop-rate audit and early-wave Wizard Key correction

### Report and evidence

A player reported one Wizard Key in each of four consecutive runs. The audit
compares the complete death-drop candidate program, its RNG, modifiers and
key schedule. It does not infer a per-run probability without the runs' wave
history, eligible kills, unopened chests and mod configuration.

The earlier audit omitted the key formula's signed clamp and asserted one
key-winning seed copied from that formula. It skipped instruction verification
of the decompiler's signed-mask expression, the forced-Potion clear/append
branch, and supplemental Gold after nonzero-slot dispatch. The September 4 Gold correction
also incorrectly removed the nonpositive-bound success branch from the shared
candidate helper. Both claims are superseded by the instructions below.

- Candidate base: Website `f9d736bf`; the public `deployment.json` returned
  `9005eb9933b01a4f5cd12dee59077752153425e1` during this audit. The loot kernel,
  loot store, RNG and world reward caller are identical between those trees.
  The key formula dates to `2caee0e9` (initial loot implementation); its body
  has not changed since. The nonpositive-bound regression began in `a2197bf4`.
- Retail 0.72.5 was hashed again: 4,723,200 bytes, SHA-256
  `03a834566ce70fd8088f4cf9ee6693157130d8aec28c092cb814d6221231f1e3`, preferred
  base `0x00400000`. Evidence is static instructions and PE data, not an
  injected runtime or clean-stock play recording.
- Read-only Mod Loader tooling revision `08bfba9ef367f7b863848030d0a289dc31e33192`,
  wrapper SHA-256 `b02530616ecc07c2e5be468d481778e84eeab35c4032a70005a51920973e9d49`;
  `decompile_targets.py`, `dump_function_instructions.py` and
  `refs_to_addr_decompile.py`, canonical `SolomonDark/SolomonDark.exe` replica
  pool. Targets: `0x0047C070`, `0x00401120`, `0x00401170`, `0x00463500`,
  `0x00468440`, `0x00463380`, `0x0046DC60`. Constants were independently read
  from the matching PE's sections at the operand addresses.
- Baseline Mac `npm --prefix frontend run test:loot`: 58 passed. Those tests
  therefore did not detect either discrepancy. New tests use independent
  instruction-derived outcomes at the established public loot interfaces.

### Boundary and membership

Boundary: hostile death-drop admission, ordered category selection, key
eligibility/scheduling, and their private/shared RNG contracts. Existing
materializers and world lifetime remain the downstream owners documented in
this entry. Dispositions below specify the corrected implementation contract;
the validation receipt records when that contract is proved.

| Member | Native source | Disposition / proof |
| --- | --- | --- |
| Shared death selector and source admission | sole caller `0x004819D0`, call `0x00481A43`; Maggot/Cocoon early returns in `0x0047C070` | `verified-already-at-parity`; source retirement and non-drop-child tests |
| Base hostile construction seed | `0x00473390`, write `actor+0x1C0`; `0x00401120` seed and `0x00401170` draw | `verified-already-at-parity`; shared `Integer(10000000)` |
| Skeleton action, Archer action/aim seed, Mage action and cast seed replacements | `0x00473980`, `0x00473B40`, `0x00478290`, `0x00490860` | `exact-ported`; all four draws use shared `Integer(1000000)`, and the second Mage draw survives for death |
| Wizard Key: disabled, below threshold, no unopened chest, eligible, early clamp and later five-wave bands | `0x00463500`; `0x0047C312..0x0047C367` | `exact-ported`; independent winning/losing seeds, each eligibility branch and band boundary |
| Key initial band and all three advances, terminal band, run reset | load `0x0046DC60` called only by `Arena_Create`; key dispatch `0x00468440` called only by selector | `verified-already-at-parity`; shared `Integer(8)+5`, `Integer(11)+15`, `Integer(11)+30`, `Integer(21)+50`, no advance above 40 |
| Orb policies 0/1/2/3/4/5 and disable bit 3 | selector; bounds 8/16/4; Arena no-op virtual `0x0042E260` | `exact-ported`; retain all policy outcomes and restore nonpositive-bound success |
| Gold policies 0/1/2/3/4/5, bit 0, special suppression, policy-5 supplemental Gold | selector; bases 11/22/5.5 times 2 | `exact-ported`; shared-helper correction; existing bonus and materialization tests |
| Item policies 0/1/2/3/4/5, bit 5, suppression, first/next item and early wave | selector; bases 30/60/15 times 12; `0x00463380` (vtable references `0x00785A70`, `0x0078C2C0`) | `exact-ported`; shared-helper correction; existing recipe/equipment and last-success tests |
| Potion policies 0/1/2/3/4/5, bit 1, scene-forced health and shared subtype | selector; bases 50/100/25 times 8 | `exact-ported`; policy 3 always appends; special scene clears preceding candidates before append; powerups remain later candidates |
| Powerup policies 0/1/2/3/4/5, bit 2, level exclusions, all seven level bands | selector, `0x0047C740..0x0047C880` | `exact-ported`; shared-helper correction and complete level-table tests |
| Emergency Potion shared precheck, all admission failures and success | `0x0047C1B7..0x0047C2F0`; preceding population decrement in `0x004819D0` | `exact-ported`; post-death global population, return on successful gate even when admission fails, density/inventory tests |
| Ordered competing candidates, counts 1..6, slot-0-only non-Key/non-Orb dispatch | `0x0047C89E..0x0047CA74` | `exact-ported`; preserve chosen category and policy-5 supplemental Gold even when its primary dispatch is suppressed |
| Item Charm 3, Gold Charm 4, Scatter Curse 9, Arcane Attractor Charm 23 | final progression fields `+0x804/+0x808/+0x80C/+0x810/+0x814` | `verified-already-at-parity`; modifiers and owner tests; none directly multiplies the key bound |
| Key Sack, pickup, inventory insertion, chest key consumption and unopened count | existing materializer/Goodie inventory below | `verified-already-at-parity`; browser journey must reach this path from enemy selection |
| Gold/Item/Potion/Orb/Bonus materializers, all 18 Goodie reward rows, explicit script actions | existing inventory and September 4 materializer audit | `verified-already-at-parity`; retained loot suite and complete browser family journey |
| Mod-authored rewards and independent boss scripted rewards | explicit content/script owners | `out-of-system`; not stock random death-drop rates; no stock per-run guaranteed-key producer found |

There is no browser limitation in this boundary and no unextracted probability
table. The shared selector serves every hostile class admitted by the existing
death path; no enemy-specific rate patch is introduced.

The final seed-writer sweep falsified the old report's assertion that scheduler
draws also use ten million. Fresh decompilation and call operands recover
`1000000` (`0xF4240`) in all four scheduler writers above; only Badguy
construction uses `10000000` (`0x989680`). The existing web Skeleton and Mage
callbacks reused the construction bound. Archer already used one million but
drew from the separate steering state. All scheduled seed requests now use the
world's shared seed callback with the action bound, including Archer's retained
aim seed. The earlier statistical sweep explicitly models constructor seeds;
scheduled actors have a different weighted seed population. No claim of an
exact per-run probability is based on that constructor-only model.

### Exact rates and RNG interpretation

`Arena+0x8FF0` is the arena wave level; `+0x905C` is the next eligible key
threshold and `+0x9060` the unopened-Goodie count. The native key bound is:

```text
(max(0, trunc((arenaLevel - 20) / 5)) + 10) * 100
```

`0x0047C32D..0x0047C338` computes the signed quotient, then `SETS`, `DEC`,
`AND` clamps it at zero. The double constant at `0x007DE908` is 100.
The key roll is exactly private `Integer(bound) == 2`; it has no automatic
success branch. Eligible waves through 24 therefore use bound 1000, waves
25..29 use 1100, 30..34 use 1200, and subsequent bands continue identically.
The old web bound was 700/800/900 during eligible waves 5..15.

`Integer` masks to the next power of two (minimum 2), then takes a remainder.
It does not perform uniform rejection sampling. For bound 1000, residues 2
and 1002 both win: the isolated key-candidate probability is approximately
1/512, not 1/1000. For bounds 1100..2000 it is approximately 1/1024. These
are candidate probabilities before emergency preemption and category competition.
Charms can affect competition with a key candidate without directly changing
its bound. The initial 5..12 key threshold is uniform; subsequent 11- and
21-wide threshold bands inherit the same modulo bias. A drop advances the
threshold immediately, regardless of whether its Key is picked up.

For the five other candidates the compiled branch is `trunc(bound) <= 0 ||
Integer(trunc(bound)) == 1`. Nonpositive bounds append without consuming a
private word (`JLE` at `0x0047C434`, `0x0047C528`, `0x0047C61B`,
`0x0047C6BF`, `0x0047C872`). A positive fractional bound truncating to zero
has the same behavior. Stock charm values do not reach that boundary; the
regression therefore is not an explanation for ordinary key streaks.

Forced Potion policy 3 always appends a Potion candidate. When scene field
`+0x1CD0` is nonzero, `0x0047C674` first calls the candidate-list clear helper
`0x004014E0`. The jump at `0x0047C66E` bypasses only that clear, not the
append at `0x0047C679`. The later Powerup remains able to compete. Disabled
Potions do not clear earlier candidates. The old web code suppressed forced
Potions in an ordinary scene and did not clear candidates in the special scene.

The nonzero-source-slot check suppresses Gold/Item/Potion/Powerup primary
materialization, but the policy-5 supplemental Gold block at
`0x0047CA79..0x0047CAD6` lies after that check. It still executes when an
eligible category was selected, including one whose primary dispatch was
suppressed. Current web hostile rewards use source slot zero, so this latter
correction closes the native kernel contract without explaining player streaks.

`0x004819D0` decrements `DAT_0081984C` and marks `actor+0x1AC` before calling
the selector at `0x00481A43`. The world adapter passed its pre-death count for
the first reward, counting the dying actor once too many. Each reward must
subtract itself and earlier rewards from the pre-death population. A stock
80-actor crowd becomes 79 before the emergency check and cannot satisfy
`>79`; an 81-actor crowd becomes 80 and can. The local mask-2 census already
excludes the source actor; Maggots participate in that spatial query but cancel
their constructor's global Badguy count (entry 254).

Ordinary Orb/Gold/Item/Potion bounds are 8/22/360/400 before Arena item
adjustment. Reduced policies double them; increased policies halve them.
Item additionally multiplies by 200 below wave 5, always by 2, and by another
2 when the current wave differs from the last successful Item wave.
Powerup bases are 75,77,82,92,102,117,137 for participant level bands
2..10,11..15,16..20,21..25,26..30,31..35,36+; level 1 and multiples of
five are excluded unless forced. Policy scaling is followed by times 9.
Final charm bound multipliers are Item .75, Gold .75, Orb .5, Powerup
float32 .8. Gold Charm separately multiplies quantity by 1.25; Scatter
separately multiplies Orb value by 1.25.

Arcane Attractor (selector 23) affects enemy power-ups. The private integer
draw masks to a power of two, takes the remainder against the truncated
bound and tests for 1. For an ordinary eligible roll the resulting rates
before competition with other drops are:

| Player level | No charm | With charm |
| --- | ---: | ---: |
| 1 and multiples of 5 | 0 | 0 |
| 2–29, excluding multiples of 5 | 1/512 | 1/512 |
| 31–74, excluding multiples of 5 | 1/1024 | 1/512 |

For example, level 12 bounds 693 and 554 both use 1,024 possible masked
values and each has two successes. At level 37 the bound changes from
1,233 to 986, reducing the mask range from 2,048 to 1,024. Forced and
disabled policies take their own branches. These rates describe the
candidate roll, not a guaranteed pickup per kill. Skill choice, a random
learned rank and quadruple damage share the selected power-up category.

Inventory Books of Skill (7012 subtypes 2 and 3) come from a separate
Goodie contents roll. Selectors 11 and 12 give three books. This branch
uses the Goodie's reward seed and does not read Arcane Attractor.

Independent C++ instruction replay on Mac (clang, `-ffp-contract=off`) gives
seed 236 first results `Integer(800)=2`, `Integer(1000)=802`; seed 311 gives
202 and 2. These are deterministic regression witnesses. A sweep of all
10,000,000 possible base hostile seeds, weighted by their preimages under
shared `Integer(10000000)`, covers 16,777,216 source values. With an eligible
key, wave 10, participant level 12, ordinary policies, no charms, and last
Item wave -1, stock selects 29,443 Keys versus the old formula's 30,078.
That is a 2.16% relative difference in this conditional selection model,
not a measured per-run change or a new September increase. The emergency
precheck has a 1/16 gate; an independence approximation gives about one key
per 608 eligible kills in this setup. Actual run odds depend on the changing
wave, gate, remaining chests, private seed writers and shared RNG history.

### Implementation and validation contract

Correct the shared selector, preserve the materializers and all callers, and
replace the previously wrong seed/zero-bound expectations. Test through
`rollNativeEnemyLoot`, key scheduling helpers, `materializeBoneyardEnemyLoot`,
and the existing real-host browser loot journey. First capture failing Mac
regressions, then run the complete Mac gate and built Chrome journey with
empty page/console/failed-response arrays. Record quality measurements for
the changed production scope and distinguish unavailable measurements.

Target structure: `native-loot-selection.ts` owns the private candidate list,
category bounds/order and candidate RNG result. `native-loot.ts` retains the
shared emergency gate, materialization, key schedule and script entry points.
The existing `rollNativeEnemyLoot` callers stay at that public boundary; direct
selection-table tests move to observable selection behavior. No compatibility
export or parallel candidate implementation remains.

The seed owner is extracted to `boneyard-enemy-loot-seed.ts`; the existing enemy
store only routes construction/action requests to it. The loot store retains
the authoritative shared RNG, with the requested bound supplied by the world
callback. The action-bound constant is shared with Archer volley validation.
The large pre-existing enemy store is not otherwise reorganized during this
rate correction; its existing file-size debt must be reported separately.

The broadened tests separate selection from materialization and share one
fixture in `tools/native-loot-test-fixture.ts`; both suites and the loot-store
suite are included in the existing TypeScript test project. The source-metrics
tool also needed its object-property callable range corrected: an arrow-valued
property was reported at its key, outside the old arrow-only range. Its focused
regression fails before that one-line correction and passes afterward.

Two complete Mac attempts reached the broad Boneyard suite but timed out in
the host/supervisor network cases under default file concurrency (three, then
five timeouts). The same 1,926-test batch passed with file concurrency 2 in
131.8 seconds, including those network cases and the new population boundary.
The repository's Boneyard test command now uses that supported Node option;
test predicates and deadlines are unchanged. The final complete gate is still
required after this test-runner correction.

### Final Mac audit receipt — 2026-09-05

The candidate was rebased onto Website
`36aba60e297fd5eb7ad9d3dd53fae5dc332cc58e`, preserving the intervening
InventoryScreen and hat-atlas fixes. Twenty changed source/test/document files
were compared by SHA-256 between the isolated local worktree and both detached
Mac candidates. The final chest-only Gold count refinement and this receipt
were transferred and compared again after their respective checks.

The six corrected contracts are the early key clamp, action-seed range/shared
owner, nonpositive candidate bounds, forced-Potion clear/append behavior,
nonzero-slot supplemental Gold, and the post-death global population input.
Other category bases, charm multipliers, key bands, candidate ordering and
modulo bias remain the recovered stock rules. Ordinary new runs receive fresh
16-byte random seeds through `materializeDefaultBoneyard`; their loot stores
and key thresholds are recreated. There is no stock one-key-per-run guarantee.

- `npm --prefix frontend run test:loot`: **73 passed**. The real-world
  population regression additionally covers 80 versus 81 initial actors and
  two simultaneous deaths, with native precheck streams `0,1` and `1,0,1`.
  The source-writer test observes all three scheduler families, all requested
  bounds, and the retained Archer aim/death seed.
- The production TypeScript build, expanded TypeScript test project, frontend
  lint/import boundaries, and final diff whitespace check passed on Mac.
- Full command: `/opt/homebrew/bin/bash ./scripts/validate.sh`. The final
  run passed 22 Python/backend contracts, every ordinary frontend/desktop
  group (including all **1,926 Boneyard tests**), both production builds,
  bundle/media checks, and the renderer's static/coverage/GPU checks. It
  **exited 1 at the pre-existing strict renderer mutation gate**: 544 generated
  mutants, 385 killed, 129 compile errors, one timeout, and 29 survivors.
  All survivors alter renderer diagnostic names/labels, matching the baseline
  already recorded in [`renderer-quality.md`](../renderer-quality.md).
  No renderer label assertions, exclusions, or threshold changes were added.
- The drop-specific Stryker campaign generated **368 mutants** across the
  complete candidate/seed owners and the changed orchestration/script/carrier
  functions: **241 killed, 127 compile errors, zero survivors, timeouts or
  uncovered mutants**. A separate census-expression campaign killed both
  arithmetic mutants. These use the configured accurate TypeScript checker;
  compile errors are reported separately from killed mutants. The three
  measured owner sources remained byte-identical after the rebase.
- Built Mac Chrome journey:
  `SDR_LOOT_BUILT=1 node --experimental-strip-types tools/smoke-loot-drops.mjs
  --key-drops-only`. A real Skeleton death with seed 311 at wave 7 produced
  Key actor 1 and advanced the threshold to 17. Both clients received its
  type-7012/subtype-1 identity. Two deaths below the next threshold produced
  one Key; the host collected it, used the real **Unlock locked chest** button,
  and consumed it. The Goodie exhausted and produced visible Gold (75
  source-`goodie` Gold actors remained at capture). Host and guest ended with
  zero Keys. Page errors, console errors and failed responses were all empty.
- The complete built loot journey also passed on the rebased candidate:
  Gold, Potion/Item/Goodie Sacks, both Orbs, generated Ring/Robe inventory
  insertion, Bonus pickup/fade, audio, bitmap messages and first-retirement
  contention. Both clients stayed ready after terminal Bonus fade. All three
  error arrays were empty. Screenshots were inspected; the Key's ground view
  is partly occluded by native scenery, while its pickup notification and
  opened-chest reward are visible. This is browser proof against instruction
  and data evidence, not a claim of a clean-stock playthrough capture.

Istanbul measured every statement, branch, function and line in these complete
logic modules at **100%**. ESLint/SonarJS/estree-halstead and the repository's
CRAP calculator reported:

| Module | Lines | Max cyclomatic | Max cognitive | Max Halstead Difficulty | Max CRAP |
| --- | ---: | ---: | ---: | ---: | ---: |
| `native-loot.ts` | 830 | 20 | 19 | 54.678 | 20 |
| `native-loot-selection.ts` | 138 | 11 | 11 | 41.283 | 11 |
| `boneyard-enemy-loot-seed.ts` | 37 | 7 | 3 | 21.667 | 7 |

Those modules contain no explicit `any`/`unknown`; jscpd found zero duplicate
blocks. Knip found no issues in the new selection/seed modules, but its
production-only graph still reports **15 pre-existing unused exports and four
types** in the legacy loot kernel, including exported test/RE interfaces.
That is a remaining finding, not a claimed dead-code-gate pass. The existing
enemy store (7,677 lines) and remaining loot store (1,413 lines) retain their
file-size debt; this change moves seed ownership out and routes existing
callers directly. Whole-store complexity, coverage and CRAP were not claimed
for those legacy callers. The census field has its real-world regression and
two-mutant proof rather than a fabricated whole-world metric.

At the initial handoff the corrections were uncommitted, unpushed and
undeployed. Source candidates were retained for review at:

- `/home/user/.codex-worktrees/solomon-website-loot-rates-20260905-root`
- `/Users/jarrett/codex-acceptance/loot-rates-20260905-root`
- `/Users/jarrett/codex-acceptance/loot-rates-20260905-root-gate`

Task-owned RE replays, logs, captures, reports, dependencies, build output and
temporary mutation sandboxes were removed on both machines. Exact-path checks
confirmed the local/Windows scratch directories are absent and that the Mac
task prefix contains only the two retained source candidates, with no ignored
build/test artifacts. No process referencing either task path remained.
No Mod Loader files, shared primary checkout changes, other task worktrees or
production sessions were modified.

### Main publication verification — 2026-09-05

The user authorized `push to main` after the audit and renderer-gate limitation
were reported. Implementation commit `54fa8ccd3984739fe9de56b8081a05b6120a73ac`
rebases the focused changes onto `e223eb9bccd51099143195ea70cd08331555383a`.
The intervening Dark Cloud/Boast work and the analyzer's TSX support were
preserved. All twenty candidate files matched between the local worktree and
both clean detached Mac worktrees.

The new Mac canonical run passed 22 Python/backend tests, all ordinary
frontend/desktop suites (including 73 loot tests and 1,922 Boneyard tests),
lint, TypeScript checks, both builds, bundle/media policy, and the renderer's
static, coverage and GPU checks. The built key/chest and complete loot-family
journeys both passed again with empty page-error, console-error and
failed-response arrays. Key seed 311 at wave 7 produced one Key from two
deaths, advanced the threshold to 17, and the host consumed the collected Key
to exhaust the chest. Both clients ended with zero Keys; the captured chest
reward contained 76 remaining source-`goodie` Gold actors.

The duplicate renderer mutation campaign was stopped before completion. All
18 renderer source, test, probe and mutation-configuration files are
byte-identical to the completed audit above; its 29 reviewed diagnostic-label
survivors remain the documented exception. The updated verification guidance
and explicit publication request permit carrying that result forward. The
new invocation therefore is **not** reported as a passing full gate or as a
fresh complete mutation receipt. No configured gate or assertion was weakened.
The drop-specific production sources also remained byte-identical to their
completed zero-survivor campaigns.

Publication uses a normal fast-forward push with remote SHA verification.
After that verification, all three task worktrees, the local task branch,
and task-owned temporary artifacts are removed. Deployment and live production
verification are separate from this publication request.

## 2026-09-04 — Reopened Gold batch placement

The earlier closure skipped the temporary-list owner and validated a shared-RNG
sequence copied from the web implementation. Its claim that Gold placement was
exact is superseded here. The reported chest is a shared materializer defect.

### Evidence and causal model

- User capture: `SDB - Gold Chest Dump.mp4`, 1920x1080, 11.021533 seconds,
  SHA-256 `3fee6b58081f6d59823db6e2399f9233c8beae7bf62abaa42d204bdbd17b8394`.
  This is web symptom evidence, not a clean-stock recording.
- Exact baseline `132774b6992fc766c255e319cdbbdcddeef8135b`, isolated Mac
  reproduction through `activateBoneyardGoodie` and `stepBoneyardLootStore`:
  seed `gold-chest-repro`, reward selector 13, origin `(100,200)`, distant opener,
  ticks 0 through 249: **33 Gold actors, 500 total, one position `(100,225)`**.
- Retail 0.72.5, preferred image base `0x00400000`, executable SHA-256
  `03a834566ce70fd8088f4cf9ee6693157130d8aec28c092cb814d6221231f1e3`.
  Fresh read-only Ghidra replica decompilation and instruction dumps cover
  `0x0046AA90`, `0x00645910`, `0x00645820`, `0x00410470`, `0x005238C0`,
  `0x005E12C0`, `0x005E13C0`, `0x005E66B0`, and Puppet ctor `0x006287D0`.
  Tool provider is read-only Mod Loader revision
  `08bfba9ef367f7b863848030d0a289dc31e33192`; wrapper SHA-256
  `b02530616ecc07c2e5be468d481778e84eeab35c4032a70005a51920973e9d49`.

`Arena_CreateGold` constructs each Gold **before** deciding that chunk's amount.
The constructor spends `Integer(100000)`, `Float(360)`, and signed `Float(20)`
(four words). It then draws `Float(3)+1` and searches at mask `0x404`.
Only after placement does it randomize the amount when the original request is
greater than 25. The previous web code reversed these two RNG stages.

The materializer appends each positioned Gold to both its owned batch list and
Region's temporary list at `+0x360` (`0x0046AC89..0x0046AC9D`). Mask bit `0x400`
asks `0x00645820` to test that list in order. Every earlier Gold uses its Puppet
radius 15; the candidate uses its sampled radius. `0x00410470` tests strict
ellipse overlap with summed X radii and separately float32-scaled Y radii
(`0.800000011920929`). The batch therefore expands as each earlier Gold blocks
the origin. This is placement before animation, not outward tick movement.

The instruction audit also recovers the exact float spills: `GMath` ctor
`0x004100D0` copies the authored float32 **3.141592502593994** from
`0x007DE8A8` to `0x00B4027C` (one float32 step below `f32(Math.PI)`);
`0x00410500` rounds the degree-to-radian
conversion before sine/cosine. Ring sample count is
`trunc(f32(2*pi32*(ring+radius))/(2*ring))`; the direction-times-radius products
round before adding the origin. Ring growth rounds the multiply-add once.
Ellipse deltas, summed radii, reciprocal radii, normalized deltas, and the sum
of squared normalized deltas each follow the explicit `FSTP float` boundaries
in `0x00410470`. The strict threshold remains one.

The ordinary collision query is still mask 4 scenery/contours. Live players
and enemies are not members of the temporary batch. The old web `avoidActors`
branch incorrectly substituted those bodies for the missing Gold list.
The native registration loop removes each Gold from `+0x360` before registering
it with the world; a completed batch does not remain a placement reservation.
Keep the list local to one materialization, including empty requests.

The residual caller audit also preserves literal script amount `-1` as the
ordinary random-amount sentinel (`0x0046AACE..0x0046AAD1`). Other nonpositive
amounts produce no actors. The web script adapter previously treated `-1` as
an empty request even though its ordinary enemy input already represented the
same sentinel with `null`.

An independent C++ instruction replay (Mac clang, `-ffp-contract=off`) at seed
991, origin `(100,200)`, requested amount 137 yields eight actors in registration
order `[8,2,3,1,6,4,5,7]`, amounts `[14,25,7,9,25,7,25,25]`, delays
`[3,7,7,0,8,8,17,1]`, and final RNG indices `(29,5)`. Exact float32 positions
and the first eight final RNG words are retained in the regression test. This
is an instruction replay, not an observed clean-stock runtime capture.

Ring sampling, Y scale, cumulative growth, stable Y ordering, the unused stack
Gold constructor, zero-delay fills, delayed pickup admission, seventeen scatter
updates, painter-local extra coins, settlement audio, and persistent ground
lifetime retain their native owners. The host alone chooses positions; clients
render the replicated coordinates. Distribution does not guarantee navigation
connectivity through every grave arrangement and does not prove reduced lag.

### Boundary and membership

Boundary: Gold batch construction, placement reservations, RNG ordering, and
registration, with its existing scenery-placement interface.
Dispositions reflect the implemented cutover; the final Mac receipt is below.

| Member | Native source | Disposition and proof contract |
| --- | --- | --- |
| Gold tiers 0, 1, 2, 3; ordinary amount, explicit <=25 and >25, nonpositive script requests | `0x0046AA90`, `0x005E12C0`, `0x005E13C0` | `exact-ported`; totals, constructor-before-chunk draws, separation, sorting, delays, empty-request RNG tests |
| Enemy Gold, forced Gold and policy-5 supplemental Gold | shared Gold virtual slot; selector `0x0047C070` | `exact-ported`; shared batch separation and existing policy coverage |
| Goodie selectors 13, 14, 15, 16, all three chest subtypes | `0x0061F4C0` -> shared Gold slot | `exact-ported`; each selector/subtype materializes separated Gold after phase 250 |
| Fixed/random scripted Gold and Miniboss Die Gold reward | existing action materializers -> shared Gold slot | `exact-ported`; script and boss regression assertions |
| Earlier batch Gold, open origin, blocked origin, later rings, strict tangency, batch teardown | `0x00645910`, `0x00645820`, `0x00410470` | `exact-ported`; geometry, obstacle and independent-batch assertions |
| Key (both placement passes), explicit/random Item, enemy Item and Potion, scripted Potion, Goodie Sack | xrefs `0x00468440`, `0x00469FE0`, `0x0046A0F0`, `0x0046A360`, `0x0046AE20`, `0x00466B50`, `0x0061F4C0` | `verified-already-at-parity`; mask-4 scenery search preserved, existing family assertions |
| Shared radial-search callers for spawn/teleport/movement/secondary effects | remaining xrefs `0x00465440`, `0x00466E80`, `0x0052BB60`, `0x0054CC50` | `out-of-system`; these do not construct a Gold batch; their distinct masks and placement owners are unchanged |
| Gold scatter render/tick, pickup credit/audio, snapshot codecs and retirement | `0x005E66B0`, `0x0060FFE0`, existing protocol/renderer owners | `verified-already-at-parity`; existing lifecycle tests and two-client browser acceptance |

The complete radial-search census has 15 call sites in 12 functions;
`0x00645820` has exactly two callers, both inside `0x00645910`. Gold creation is
virtual, with table references at `0x00785A78` and `0x0078C2C8`. There are no
authored scatter-radius variants or platform-blocked members in this boundary.

### Implementation and validation contract

Keep Gold batch occupancy inside the native materializer. Separate cohesive
item construction from the oversized loot kernel. Remove the obsolete dynamic
body substitution from the world placement adapter and update its callers.
`native-loot-items.ts` now owns item factories and Goodie contents;
`boneyard-world-placement.ts` owns world placement/movement geometry, with
callers updated directly and no re-export shims. The Goodie recipe selector
no longer carries unused generic selection modes. The candidate-selection
change made alongside this cutover is superseded by the September 5
instruction audit above: native nonpositive bounds append without a roll.

Use meaningful public materialization/store tests, the complete Mac gate, and
Mac Chrome with two real clients: open a chest, observe spread around obstacles,
compare host/guest positions, collect the full reward, and capture error arrays.

### Initial Mac validation receipt, before publication — 2026-09-04

- Candidate base: `132774b6992fc766c255e319cdbbdcddeef8135b`. All 12 changed
  files were SHA-256 compared between the isolated local worktree and
  `/Users/jarrett/codex-acceptance/gold-chest-placement-20260904-root/Website`
  before validation and again after the final browser runs. Node `22.17.0`,
  npm `10.9.2`, pinned repository dependencies, Mac Chrome/WebGL2.
- `/opt/homebrew/bin/bash ./scripts/validate.sh`: passed on the final code,
  including backend contracts/integration, formatting, frontend lint/import
  boundaries, all supported test suites, desktop tests, production builds,
  bundle budget and production media policy.
- Focused kernel/store tests: **41 passed**. Node's coverage reporter measured
  **100% lines, branches and functions** in both `native-loot.ts` and
  `native-loot-items.ts`. This includes every chest selector/subtype, native
  constructor/RNG ordering, exact instruction-replay positions, obstacle
  clearance, strict ellipse tangency, batch teardown, boss rewards, script
  sentinels, all item modes and the real input boundaries.
- Production browser command: `SDR_LOOT_BUILT=1 node
  --experimental-strip-types tools/smoke-loot-drops.mjs --gold-placement-only`.
  The map uses the existing host seed seam with 16 zero bytes; the Goodie seed
  is `gold-chest-repro`. Observers remain outside pickup range during capture.
  The ordinary chest produced 27 distinct actors carrying 500 Gold over
  `131.1043701171875 x 98.2314453125` world units. A source deliberately placed
  on grave geometry produced 32 distinct actors carrying 500 Gold over
  `157.5179443359375 x 119.22030639648438` units. Every actor cleared scenery,
  both clients matched the host's quantized positions, and all 500 Gold in
  each case was collected from valid player positions. Page errors, console
  errors and failed responses were all empty.
- The complete built `smoke-loot-drops.mjs` journey also passed: Gold,
  Potion/Item/Goodie Sacks, both Orbs, Bonus presentation/expiry, pickup effects,
  bitmap messages and audio. In the contention case, host Gold changed
  `510 -> 511` and guest Gold remained `500`, preserving one retirement and
  one credit. Both clients remained ready after terminal Bonus fade.
- The final chest/grave and family screenshots were inspected. These are
  browser evidence; the stock oracle for this correction is the reviewed
  retail instructions/data plus the independent C++ instruction replay.
  Lag impact and global navigation connectivity were not benchmarked or
  inferred from these position/pickup results.
- The reorganized production files have 989, 409, 994 and 519 total lines
  respectively (`native-loot`, `native-loot-items`, `boneyard-world`, and
  `boneyard-world-placement`). Other world-geometry helpers moved without
  behavioral changes; their existing world/integration tests passed. An
  additional LCOV run of the world tests exercised placement-adapter
  construction 7,858 times. V8 coverage of the real chest/grave browser
  journey recorded 2,005 adapter constructions and 1,746 collision-callback
  executions, with every recorded range of both functions covered.
- Unmeasured gates: separate statement coverage (not exposed by the Node
  reporter), cyclomatic/cognitive complexity, Halstead Difficulty, CRAP,
  mutation survival, and automated dead-code/duplication analysis. The
  repository configures no analyzers for those metrics; no dependencies,
  exclusions or suppressions were added to manufacture a result.
- At the initial handoff, this was an uncommitted isolated candidate with no
  push or deployment; the local and Mac source worktrees were retained for review. Task-owned captures,
  native replay source/binary, patches, logs, dependencies and build outputs
  were removed; the user's original video remains untouched.


## Reported smell and parity question

- Reported web behavior: enemy death retires the actor and grants XP, but the
  Boneyard owns no Gold, Potion, Item, Powerup, or health/mana Orb actors. There
  is consequently no drop selection, ground presentation, pickup audio,
  authoritative contention, inventory transfer, or reward effect.
- Stock behavior to recover: one actor-private six-category death selector
  materializes one of four ground actor classes, while Goodies and explicit
  Boneyard actions enter the same materializers. Each actor then owns its native
  art, clock, strict-radius pickup, sound, credit, and teardown.
- Reproduction scenes: the default generated Boneyard's eight wave families,
  every Goodie selector, two players competing for one drop, all four Hagatha
  drop modifiers, run reset, and a full inventory.
- Falsifiers: a uniform picker, client-side roll, nearest-player arbitration,
  despawning Gold/Sacks, magnetized non-Orb loot, one RNG domain, item-icon
  ground art, or a category-only screenshot would disprove parity.

## Evidence and provenance

| Retail artifact | 4,723,200-byte `SolomonDarkAbandonware/SolomonDark.exe`, SHA-256 `03a834566ce70fd8088f4cf9ee6693157130d8aec28c092cb814d6221231f1e3`, reverified 2026-08-16 | same preserved retail 0.72.5 image as the current web ledger | high |
| Live retail pair | Mod Loader `tests/fixtures/webgame/loot-goldens.json`, reviewed SHA-256 `dabdd9cdd87dc78b4b800477d2765a1afd63f86da22cf19427b5eb077cc6be26` | 100 deaths retain complete private/shared RNG boundaries; outcomes are 84 none, 10 Orb, 6 Gold; three Orb trajectories and the farther-host first-retirement case are live | high |
| Static instructions | `0x0047C070`, `0x0046A360`, `0x0046AA90`, `0x0046AE20`, `0x005E62E0`, `0x005E66B0`, `0x005E6B50`, `0x006039C0`, `0x0061F4C0`, placement `0x00645910/0x00645820`, item transfer `0x0055FF20`, random FX `0x0057A000/0x00579E90`, message insert/update/draw `0x005CA7C0/0x005D7EF0/0x005CF000`, plus the Goodie writer chain `0x00646D00 -> 0x00552A10/0x005601B0 -> 0x005F0E50`, decompiled read-only from Ghidra replica slot 6 | fixes candidate order, two RNG domains, collision placement, materializers, motion/lifetimes, full-inventory transfer, generated-equipment metadata, notification lifecycle, recursive key consumption, Goodie unlock geometry/rows, and pickup/application | high |
| Static presentation | `0x0060FC10`, `0x0060FFE0`, `0x006104F0`, `0x006105F0`, `0x0061A260`, atlas manifests | drains every Orb/Gold/Sack/Bonus record and frame branch | high |
| Static modifiers | `Skills_FinalizePass 0x0067C360` | Item Charm `0.75`, Gold Charm amount `1.25`/bound `0.75`, Scatter Curse Orb bound `0.5`/value `1.25`, Arcane Attractor `0.800000011920929` | high |
| Audio registry | Mod Loader `native-audio-events.md` and stock WAV hashes | Gold, Sack/Potion, and Orb drop/pickup cues have distinct registry ownership | high |
| Web baseline | Website `origin/main` `6826e62`; `boneyard-enemy-store.ts`, `boneyard-world.ts`, protocol 29, inventory/economy modules | XP rewards and participant-owned inventory exist, but no ground-loot owner or replicated family exists | high |

Injected-loader captures are supporting runtime evidence; the decision tables,
render functions, assets, and modifiers are independently instruction/data
derived from the clean retail image.

## System boundary and membership inventory

Native system: from enemy death, Goodie timer, or explicit drop action through
selection/materialization, authoritative ground lifetime, presentation,
pickup, credit, and scene teardown. The dispositions below are the publication
contract; no row may remain unproved when the receipt is finalized.

| Member (class/variant/scene/branch) | Native source | Closure disposition | Required proof |
| --- | --- | --- | --- |
| Skeleton, Archer, Mage seed rewrites and all other hostile constructor seeds | `0x00473390`, `0x00473980`, `0x00473B40`, `0x00478290`, `0x00490860` | `exact-ported` | constructor/scheduler seed-order tests |
| Enemy early exits, null recipe, disable mask, special suppression, emergency health potion | `0x0047C070` | `exact-ported` | one assertion per branch |
| key -> Orb -> Gold -> Item -> Potion -> Powerup candidate order and biased choice weights for counts 1..6 | `0x0047C070`, private `Integer` | `exact-ported` | live-golden replay plus forced table cases |
| eight shipped web wave families | common hostile death path | `exact-ported` | each family emits one selector source; Coffin child Maggots do not |
| GoodImp, Crow, Maggot, Cocoon | native family death census | `out-of-system` (not drop-bearing hostile members; Maggot/Cocoon explicitly return early) | negative family tests |
| Gold tiers 0/1/2/3, sentinel/explicit amount, >25 chunking, policy 5 | `0x0046AA90`, `0x005E13C0` | `exact-ported` | every tier, total, and randomized chunk invariant |
| health and mana Orb, Scatter value branch | `0x005E1220` | `exact-ported` | kind weights, float32 endpoints, value scaling |
| health/mana enemy Potions | `0x0046AE20` | `exact-ported` | subtype 0/1 and scene-force branch |
| named definition Item, 110-placeholder random equipment, all six equipment classes/selectors | `0x0046A360`, `0x004699B0`, `0x004645B0` | `exact-ported` at loot identity/art/transfer boundary | candidate, ownership filter, class bias, selector/icon/color tests |
| Wizard Key and next-key level bands | load `0x0046DC60`, gate `0x00463500`, materializer `0x00468440` | `exact-ported` | initial shared `Integer(8)+5`, unopened count, bands 15..25/30..40/50..70, Item_Misc subtype 1 carrier/credit test |
| Bonus skill point, random learned rank, DAMAGE x4 | `0x005E2D90`, `0x005D5910` | `exact-ported` | each kind, eligibility, effect, modal/barrier test |
| Goodie selectors 0..17 and phases 0/1/2 | `0x0061F4C0` | `exact-ported` from the activation edge through materialization | all eighteen rows, timer 100/200/250, phase/art/teardown tests |
| Goodie unlock, recursive Wizard Key consumption, and unopened counter | Region `MyCollider` `0x00646D00`, key check/remove `0x00552A10`/`0x005601B0`, activation `0x005F0E50` | `exact-ported` | local-player facing probe at +25, strict radius 50, nearest eligible Goodie, nested key removal, no-key negative case |
| explicit/random Item, Gold, Potion, Key actions and drop limit/enable actions | IDs 1008,1015,1016,1017,1018,1059,1086,1087; helpers `0x00469FE0`, `0x00466D20`, `0x00466D90`, `0x00466DF0`, `0x00462690`, `0x00466B50`, `0x0046A0F0`, `0x00463520` | `exact-ported` materializer/range/mask API; arbitrary script predicate execution is `out-of-system` with the geometry-only importer | all six action materializers plus limit/mask contract tests |
| Solomon Dig direct reward and implicit wave-end reward | eight live Dig trials and Bonus xref census | `out-of-system` (stock has neither producer) | zero-producer tests |
| Orb pull/capture/decay | `0x005E62E0` | `exact-ported` | three recorded trajectories, strict boundaries, 1024..1250 lifetime |
| Gold scatter/persistence/pickup | `0x005E66B0` | `exact-ported` | 17 half-unit scatter updates through 8.5, strict 37.5 stock radius, no despawn |
| Potion/Item/Key/nested Sack bounce/pickup | `0x005E6B50`, inventory insertion `0x0055FF20` | `exact-ported` | float32 bounce, recursive identity, potion stacking, and native hidden overflow beyond the 88 visible cells |
| Bonus lifetime/pickup | `0x006039C0` | `exact-ported` | 1200 countdown plus 101-update float32 fade (retire update 1300), strict 25-unit stock radius |
| world allocation IDs 1..2047/full field | `0x0063E750`, `0x0063F6D0` | `exact-ported` | fail without eviction/replacement |
| first valid retirement across host/guests | loader live golden plus retail slot facts | `exact-ported` | simultaneous two-client deterministic order, no nearest arbitration |
| Orb/Gold/Sack/Bonus/Goodie art and painter branches | render functions above | `exact-ported` | per-record render-plan tests and inspected browser frame |
| drop/pickup sound families | registry 2,25,26,68,69,185,186 | `exact-ported` | exact WAV hashes, pitch/gain, once-only event consumption |
| scene exit, new run, disconnect, snapshot gaps | world/run authority | `exact-ported` | complete retirement and no stale replay |

No member is `blocked-by-platform`: Canvas/WebGL, Web Audio, the authoritative
Node host, and the existing inventory/skill state can represent every recovered
mechanism. Retail's process-global RNG starting position is replaced only at
the run-input boundary by one host-owned native RNG seeded from the authoritative
Boneyard seed; all subsequent words, private actor seeds, bounds, float32
rounding, and draw order inside this system remain native.

## Native ownership thread

- Owner and construction: `Badguy_Ctor` draws `Integer(10000000)` into
  `actor+0x1C0`; three Skeleton-family schedulers replace it. Death constructs
  a private 0xE8-byte RNG from that value. Category materializers continue on
  the active shared stream and register actors in the world allocator.
- State transitions: ground actors are preselected outcomes. Orb decays after
  900 ticks; Gold/Sack persist; Bonus begins its fade after the 1200 countdown
  and retires on update 1300; Goodie phases at exact timers 100/200/250.
- Downstream consumers: strict center-distance pickup applies participant-owned
  Gold, HP/MP, inventory object, or Bonus effect, emits feedback/audio, and
  retires the actor once.
- Siblings: Goodie, explicit Boneyard actions, Hagatha selectors 3/4/9/23,
  Item recipe/random-equipment stores, inventory stacking, skill offers, and
  run teardown all share this boundary.
- Multiplayer: only the host rolls. Clients receive stable IDs/state and send
  movement through the existing host simulation; canonical participant order,
  not client proximity ranking, decides simultaneous valid pickups.

## Recovered behavioral contract

- Candidate and amount tables are the complete tables in Mod Loader
  `native-loot-selector.md`; they are inputs to code, not prose approximations.
- Pickup factor is 1.25. Orb pull/capture radii are 75/25 and motion is exactly
  1.5 units per 100 Hz actor tick. Gold/Sack capture is 37.5; Bonus is 25.
- Sack bounce starts `height=-25`, `velocity=0.10000000149011612`, then
  `height+=velocity; velocity*=1.5` until positive, where both clamp to zero.
- Gold/Sack have no despawn. Bonus stays full-alpha through its 1200 countdown,
  then subtracts float32 `0.009999999776482582` for 101 updates and retires on
  update 1300. Orb untouched life is value-dependent and uses float32
  subtraction `0.0020000000949949026`.
- Render art is BadGuys Orb 434..435, Gold 188..201/73/83, Sack 33/67/436..445,
  Bonus 7/61/122..157, Goodie break 377..380, and DeadHawg Goodie 145..147.
- Inventory objects preserve native type/subtype/recipe/selector/icon/color and
  potion stack count. Ground Sacks draw the carrier family, never the inventory
  icon as a replacement shell.
- Key eligibility is authoritative arena state. The next threshold begins at
  shared `Integer(8)+5`, requires at least one unopened Goodie, and advances to
  random bands 15..25, 30..40, then 50..70 after successful key drops.
- Goodie timer 100 is part of shared loot entropy: the BadGuys-52 flash and all
  twenty BadGuys 377..380 `Anim_Bouncer` children consume their native
  constructor/customization draw program before any later reward selection.

## 2026-08-20 residual closure

- Emergency Potion density is not a 500-radius query. `0x0047C070` passes a
  500-unit diameter to `0x00642280`, which halves it; the strict mask-2 census
  therefore counts other hostile actors within radius 250 and excludes the
  dying actor. Both the global `>79` and local `>49` thresholds remain strict.
- Carrier placement is the shared `0x00645910` radial search. Potion and Item
  use one radius-15, mask-4 pass; Key uses two; Gold draws `Float(3)+1` and uses
  mask `0x404`, adding the actor-overlap ellipse from `0x00645820`. A blocked
  ring starts at a shared `Float(360)`, uses
  `trunc(pi*(searchRadius+baseRadius)/searchRadius)` angular samples, scales Y
  by float32 `0.800000011920929`, and grows successive rings by the cumulative
  `(1+Float(1))` factor.
- `Arena_CreateGold` constructs each actor before placement, increments a
  cumulative delay by `trunc(100*(Float(0.04)+0.009999999776482582))` after
  chunks six onward, constructs one otherwise-unused stack Gold (spending its
  four constructor words), stable-sorts actors by world Y, then assigns every
  remaining zero delay as `trunc(100*Float(0.25))`. Those draws, the sort, and
  the delays are authoritative state rather than decorative scatter.
- Explicit Gold is not clamped upward: a post-multiplier total at or below zero
  emits no actors, while the unused sorter-probe constructor still spends its
  four shared words.
- `0x0057A000` has three separate target pools: row `+0x28` for Wielding,
  `+0x28 || category==3` for Ingenious, and every enabled row 8..79 for the
  dynamic skill affix. Advanced rows 72..79 remain gated by their eight native
  unlock bytes. The item level byte begins at zero, becomes 8 for a two-affix
  item, and selector 8 raises it to at least the target row's compiled minimum
  level. Dynamic affixes use the native skill name, not a numeric placeholder.
  The two-affix path exists only above requested level 18 and short-circuits
  `Integer(2)==1`, then `Integer(5)==3`, then `Integer(10)==3`; lower levels
  spend none of those words. Wearable halving applies only in the switch
  branches that contain the compiled half-and-round block.
- Random Hat/Robe colors use the exact nine-row palette
  `(red, orange, yellow, pale-green, cyan, blue, magenta, .4 gray, .8 gray)`,
  optional signed per-channel `Float(.1)`, optional `*1.85`, clamping, then an
  80-percent luminance blend with weights
  `.3086000085/.6093999743/.0820000023`; layer two remains native white.
- Living equipment uses the same item-owned selectors and colors as death;
  it is not permanently baked into the wizard's element skin. The equipped
  path `0x0054BA80 -> 0x00538B80` invokes Hat/Robe/Staff item painters. Hat
  selectors choose Clothes primary `316 + 24*s` and secondary `412 + 24*s`;
  Robe selectors choose dynamic primary `868 + 120*s` and secondary
  `1228 + 120*s`, while the shared fixed banks remain
  `1612/2428` primary and `2020/2836` secondary. Staff selectors choose
  Clothes `5..10` and preserve the item-owned back/front attachment pass;
  Wand uses Clothes record 15 at the same recovered endpoints. The starter
  Hat/Robe use selector zero with the descriptor element palette, generated
  Hat/Robe items use their serialized two-color state, and an empty weapon
  slot owns neither shaft nor Staff orb.
- Ground Sack pickup calls `0x0055FF20` with forced insertion. It stacks a
  matching Potion, replaces the first Item_None cell when one exists, and
  otherwise appends past the 88 visible cells. The actor still retires; dropping
  the item merely because the web grid is full is not native behavior.
- Gold pickup creates two additive BadGuys-83 fades (gold `.05` loss and white
  `.1` loss); Orb pickup creates the normal scale-1.5 BadGuys-15 `.05` fade.
  Orb's `gotorb` playback rate is fixed `1`; Gold and Sack alone consume the
  signed `.1` pickup-pitch draw. The shared notification manager starts at
  lifetime `1.5`, loses float32 `.005` per update (300 updates), rises from
  offset `-18`, merges an active `GOLD` suffix above lifetime one, and draws the
  extracted body bitmap font at native screen center/Y 67 with its black +2
  shadow and per-message color. The decompiled draw uses the offset only in
  `1-max(0,offset)/250`; ordered text rows, not another Y translation, own the
  vertical stack.

## Nearby-system findings

- `Skills_FinalizePass 0x0067C360` is the missing exact writer for all four
  purchased drop modifiers; the current Hub catalog descriptions were not
  enough to implement them.
- The previously unnamed Goodie activation edge is not an authored script or
  damage predicate. Region `MyCollider` owns it: local-player class 101 probes
  25 units along facing with a strict radius-50 nearest query, recursively
  consumes one Wizard Key, and activates the unopened Goodie. There is no
  keyboard-interact input in this path.
- The existing `HubInventoryItem` representation already owns native type,
  subtype, recipe and icon identity. Random Hat/Robe drops additionally require
  their live two-color state instead of falling back to the starter element
  palette.
- Native report updated: Mod Loader
  `docs/reverse-engineering/native-loot-selector.md` now owns the complete
  presentation/modifier/membership closure.

## Confidence and open questions

- Confirmed: every selector/category/amount row, actor seed lifecycle, Goodie
  row, ground clock, pickup radius, art record, audio cue, purchased modifier,
  credit owner, and non-producer named above.
- Inferred: none used for implementation constants. The web-only starting seed
  for the one authoritative shared stream remains the declared run-input policy.
- Unknowns: none inside the declared boundary. Downstream equipment-FX
  application remains the separately documented equipment system, not a silent
  loot row.

## Web implementation consequence

- Correct owner: a pure native loot kernel plus one authoritative Boneyard loot
  store under `core-server`; the renderer and audio director consume replicated
  outcomes and never roll.
- Shared model: hostile actors retain their current native loot seed; world
  state retains the shared loot RNG, actor allocator, Goodie states, drops,
  events, and last successful Item level.
- Participant state: economy/progression helpers apply one serialized pickup;
  no client-local currency or inventory mutation is accepted.
- Protocol: compact Loot/Goodie entity registrations, recursively validated
  item identity/effects/colors, and one ordered loot event lane are carried by
  wire version 31 after the authoritative gameplay-pause lane is composed.
- Obsolete path: enemy death's XP-only terminal output is extended at its owner;
  no renderer inference or CSS pickup substitute is added.
- Living presentation: the player renderer resolves Hat/Robe/Staff/Wand from
  replicated `economy.equipment`, selects the extracted native banks, applies
  item primary/secondary tints before world/secondary material tint, and
  mirrors that exact composed pose into the native-red hit redraw. Death keeps
  its separate nine-layer and bouncer owners. No item identity or palette is
  inferred from the element after a generated item is equipped.

## Validation contract

- Focused tests: replay the reviewed live cases; exhaust category weights,
  policies, modifiers, amounts, all Goodie selectors, four ground families,
  all Bonus kinds, strict boundaries, collision order, capacity, and teardown.
- Protocol tests: reject every unknown kind/cue/shape, round-trip keyframes and
  deltas, retire once, and reset baselines between runs.
- Renderer/audio tests: assert every atlas membership row, frame/phase branch,
  lighting/painter lane, WAV hash, and once-only semantic event.
- Playwright: two real clients enter a deterministic Boneyard, witness all five
  requested families in the native renderer, collect them, inspect Gold,
  potion/item inventory, HP/MP, Bonus effect, audio plays, first-retirement,
  screenshots, and empty page/console/network error arrays.
- The executable acceptance harness is
  `npm --prefix frontend run smoke:game:loot-drops`; it uses two isolated
  browser contexts and the real local host, not a DOM-only renderer fixture.
- Final gates: exact-tree `./scripts/validate.sh` and the focused browser journey
  must pass on the Mac mini before publication is accepted; production is a
  separate post-push SHA/service/browser verification.

## Implementation validation receipt

Closed on 2026-08-20.

### Implemented ownership

- `core-kernels/native-loot.ts` and `native-random-equipment.ts` own the pure
  selector, materializers, collision search, two RNG domains, all stock item
  identities, exact generated FX, action helpers, and Goodie rows.
- `core-server/boneyard-loot-store.ts`, `boneyard-world.ts`,
  `boneyard-enemy-store.ts`, and `game-simulation.ts` own seed writers, ground
  clocks, Goodie activation/effects, canonical multiplayer pickup, participant
  credit, Bonus application, and run teardown.
- `protocol/boneyard-loot-replication.ts`,
  `boneyard-goodie-replication.ts`, `entity-replication.ts`, and
  `game-protocol.ts` carry fail-closed compact state plus the ordered event
  lane at protocol 30. Recursive item trees retain generated selectors, FX,
  colors, and hidden overflow.
- `renderer/native-loot-assets.ts`, `native-loot-presentation.ts`,
  `native-loot-view.ts`, the Boneyard renderer, `NativeLootBitmapText.tsx`, and
  the audio owner consume replicated outcomes. They do not roll or credit.
- `tools/smoke-loot-drops.mjs` is the two-client real-host acceptance journey;
  `scripts/validate.sh` includes the 40-test focused loot family.

### Exact-tree and Mac acceptance

The implementation was rebased onto Website `dd4f87e`, producing
`2caee0e91e2e4ae7a55a04a716126a56b013e336`; the native report was rebased
onto Mod Loader `190a1573`, producing
`4307dfa6d8da2fa0eb28c3437de8843d4a302885`. Both were clean and exactly
`0 1` relative to their then-current `origin/main`. Linux
`./scripts/validate.sh` exited zero: 24 backend contracts, 40 loot tests, 972
Boneyard tests, 5 level-up tests, 6 diagnostics tests, 14 Hub UI tests, 5
desktop tests, both production builds, bundle budget, and media policy passed.
The complete Mod Loader CI-safe static suite passed `489/489`.

The commits were transferred to the Mac mini as verified Git bundles. Website
bundle SHA-256 was
`555c6aa4b73391b6fc178aa2c0c7533f2043f927230a75b872086a4a9dbb80c7`;
Mod Loader bundle SHA-256 was
`b1af0b6b6d8c0b47dd95795d3a858372390a33bd10be7483d09e650337fac663`.
The clean detached trees were
`/Users/jarrett/codex-acceptance/loot-drops-native-parity-20260820/website`
and `.../mod-loader` on arm64 macOS 26.4.1, Node 22.17.0, npm 10.9.2,
.NET 10.0.302, and Chrome 151.0.7922.138.

Mac `./scripts/validate.sh` exited zero on that exact Website commit. Its log
SHA-256 is
`d7fcbdf7a7cfa293ef2ef904a9e9ab95865414778f3c25b023af5bc89b6e937b`.
All five loot-specific Mod Loader contracts passed on the exact evidence tree.

The follow-up Mac toolchain pass replaced that earlier generic-gate caveat.
Python.org's signed and notarized universal2 Python 3.12.10 package was
installed at `/usr/local/bin/python3.12`; its verified package SHA-256 is
`8373e58da4ea146b3eb1c1f9834f19a319440b6b679b06050b1f9ee3237aa8e4`.
Pillow 12.2.0, matching CI, was installed in that interpreter's user site.
Fresh-process probes confirmed both `zip(strict=...)` and
`Image.get_flattened_data()`. Apple's `/usr/bin/python3` remains 3.9.6 and is
not the validation interpreter.

The first newly enabled broad run exposed one macOS-only test expectation:
the harness intentionally canonicalized temporary paths while the assertion
compared `/private/var/...` with macOS's `/var/...` alias. Mod Loader
`452a021448a11204a958e3f631fc474fec58fe8c` made that assertion compare the
canonical path. The same pass found that the concurrently landed gameplay-
pause layout additions had not refreshed the class-loadout fixture's required
whole-layout provenance hash; `8128d34298b4e0035d5b6f55cd95a1b1a0f85d56`
restored the established provenance contract without changing captured class
data.

The final verified bundle SHA-256 is
`f48ce3c5636d5ba34377df5f271035e3d9e3d8884ab4f86c132087dce94c6684`.
Its clean detached Mac tree is
`/Users/jarrett/codex-acceptance/loot-drops-native-parity-20260820/mod-loader-python312-final-8128d342`.
On that exact tree, `tests/re/run_static_re_tests.py --ci` passed `489/489`;
the log SHA-256 is
`b299086e06d4e442bf3efee5ca26a816322c066419452a596dba5408346023c8`.
The broader `tests/run_python_suite.py` passed all `87/87` runnable modules
and `795` tests, with the declared eight machine-dependent modules excluded;
its log SHA-256 is
`f65840fd8a8a85431dee685df3aa8cb53aa452d8a88cd45bdabedc55c19a37b0`.

Mac `npm --prefix frontend run smoke:game:loot-drops` exited zero with two
isolated Chrome contexts and one real authoritative host. The WebGL2 frame
contained one 10-Gold actor, a Health Potion Sack, a Pentaclostic Ring Sack,
health and mana Orbs, and Damage x4. Collection credited Gold `10000 -> 10010`,
stacked the Potion to quantity 2, inserted the named Item, restored both
resources, armed Damage x4, allocated exact pickup-effect counts `2/1/1`, and
played drop-bag, drop-coins, drop-potion, goto-orb, pickup-bag, and pickup-coin
at counts `1/1/1/2/2/1`. Bitmap-font messages for `10 GOLD`, `Health Potion`,
`Pentaclostic Ring`, and `DAMAGE x4` all used the extracted mask atlas.
A seventh contested Gold actor retired once and credited canonical player 1;
player 2 remained at 10000. Page, console, and failed-response arrays were
empty. The log SHA-256 is
`951349dbc103393d0b972e9c51827114074be68d31c10ff62d0ea8142b3facca`.
Visual inspection confirmed all requested families in the native light field;
visible/collected screenshot SHA-256 values are
`6d63c71fa429e9fc498d00eebcefac4329af31579cab4250398766b2c77b2e98`
and `940d0eff84762f257f6adc6cb8e20a149d00386d70bf664ae39d7a90252b7757`.
No task-owned browser, Vite, host, or listener remained.

### Publication and production

Website `2caee0e` and Mod Loader `4307dfa6` reached `main` by fast-forward.
GitHub Actions Website run `32380162505` and Mod Loader run `32380161527`
completed successfully. The configured deployment worker independently
validated and deployed exact Website SHA `2caee0e`. Production retained
rollback `/opt/solomon-dark-revived.rollback-pre-2caee0e91e2e-20260820T143031Z`
and SQLite backup
`/var/backups/solomon-dark-revived/pre-2caee0e91e2e-20260820T143031Z/sdr.db`.
Website, game supervisor, and Caddy were active with zero restarts; live and
backup SQLite integrity checks returned `ok`; supervisor health returned
`solomon-dark/30`, zero sessions, and zero lobbies.

Public and loopback root/`/game` returned 200 and all four index bodies were
byte-identical at SHA-256
`0cc1fb0c97cd3fca8bab8faf362722994c4067f29a26db81af2cd02fd04b50ed`.
Public `Game-CDLDwlc0.js` and `BoneyardScene-BHfOqnXS.js` matched the deployed
files at SHA-256
`caca0e6e2fe607798e8158d62088d7c1bd2f9a70fa7256236385bbc44d9c0b42`
and `34c0fcaadda2093c2d428faab8e39ee95892be6449ae3f56956145414cfe232d`.
The public bundle contained the loot entity/event code, and all seven public
loot WAVs matched their recorded stock hashes.

A public provisioned `wss://solomondarker.com/game-sessions/...` authority
completed protocol 30 and moved player X from `950.64` to
`951.9544100084901`. A separate Mac public-browser journey used three real
clients, entered shared Hub and Boneyard, crossed the authored gate, rendered
WebGL2 at resolution 1, and returned `status: ok` with empty errors; pings were
30--49 ms. Its log SHA-256 is
`1bcc0c219eea9210c9b00e9d84c71229fad3ecdd2409287c18910868508d08f9`.
The final supervisor sample again reported zero sessions/lobbies. Production
behavior is coupled to the deterministic loot proof by the exact deployed SHA
and byte-matched runtime chunks; no debug mutation was added to production.
The Mac-toolchain follow-up also reached publication. Mod Loader path and
provenance corrections `452a0214` and `8128d342` reached `main`; GitHub Actions
run `32385457541` completed successfully. Website receipt `4755003` reached
`main`; run `32385476579` completed successfully, and the deployment worker
validated and deployed exact SHA
`47550034e7f3c1484ee4fe0c41c279c3b569b00a`. Production retained rollback
`/opt/solomon-dark-revived.rollback-pre-47550034e7f3-20260820T152335Z` and
database backup
`/var/backups/solomon-dark-revived/pre-47550034e7f3-20260820T152335Z/sdr.db`.
Website, game supervisor, and Caddy were active with zero restarts; both live
and backup SQLite integrity checks returned `ok`; supervisor health returned
`solomon-dark/31` with zero sessions and zero lobbies. Public and loopback
root/`/game` returned 200, and all four bodies were byte-identical at SHA-256
`480b42b4c6b92512085fbcb9f3c778a52095fcd6cea49dd9e013aa2d8b3a1d5c`.
No loot implementation, evidence, validation, publication, or production gap
remains open.

## 2026-08-22 enemy-equipment drop source re-audit

### Reported smell and parity question

- Reported concern: verify that ordinary enemy deaths can drop equippable Items,
  specifically rings and clothing, rather than only Gold, Potions, Orbs, or
  scripted rewards.
- Stock question: does `Badguy` retirement enter the Item lane, which equipment
  families can that lane materialize, and does the exact live item survive the
  Sack/pickup/inventory boundary?
- Falsifiers: an Item branch reachable only from a script action; a ground Sack
  with no held item identity; a random-equipment factory that omits a compiled
  class; or pickup that renders an item but does not insert it into authoritative
  inventory.

### Evidence and causal trace

- The preserved 4,723,200-byte PE32 retail image is still
  `SolomonDarkAbandonware/SolomonDark.exe`, SHA-256
  `03a834566ce70fd8088f4cf9ee6693157130d8aec28c092cb814d6221231f1e3`,
  preferred image base `0x00400000`. The preserved 14,755-byte
  `data/items.cfg` is SHA-256
  `28e26243457b246ce48ed7f37d4c14820f9e4a67d1ddf5d328e3a0783a641963`.
- Native `Badguy` retirement reaches the common selector `0x0047C070`; its Item
  candidate dispatches through `Arena_SelectAndDropItem (0x0046A360)`. A named
  recipe is cloned by `0x004699B0`; one of the 110 ordinary placeholder rows
  dispatches random equipment through `0x004645B0`. Both results are held by a
  type-2013 Sack and transferred as the same live item by `0x005E6B50 ->
  0x0055FF20`.
- The authored catalog remains 47 named definitions across all six compiled
  equipment classes: 13 Rings, 9 Amulets, 4 Staffs, 6 Hats, 7 Robes, and 8
  Wands. Random equipment independently reaches the same six classes, so it
  does not require a matching authored recipe.
- Current Website `stepDyingActor` emits one reward with the actor-private loot
  seed for every drop-bearing hostile retirement. `boneyard-world.ts` passes
  each reward to `materializeBoneyardEnemyLoot`; `rollNativeEnemyLoot` enters
  `selectEnemyItem`; the resulting source-`enemy` Sack is owned by
  `BoneyardLootStore`; and `game-simulation.ts` inserts its held item through
  `insertPlayerEntityLootItem` after the first authoritative pickup.
- Exact ordinary-policy replay, without a forced category or script action,
  uses actor seed `110` at Arena level 10 with last successful Item level 10.
  Shared native RNG seeds `3,6,1,9,7,17` respectively produce Hat, Robe, Staff,
  Wand, Ring, and Amulet carriers. This is a deterministic reachability proof,
  not a claim that ordinary Item drops are frequent.

The earlier browser receipt used explicit script action `drop-item` for its
Pentaclostic Ring. That proved named-item Sack rendering, pickup, replication,
audio, and inventory credit, but by itself did not prove the enemy-selector
source. The implementation causal path is present; this re-audit tightens the
regression and browser evidence at that source boundary.

### System boundary and membership disposition

Native system: the Item member of enemy death selection, from private category
eligibility through shared recipe/random-equipment materialization, Sack
ownership, replication, pickup, and inventory insertion.

| Equipment member | Native identity and authored/random membership | Disposition | Exact web owner/proof |
| --- | --- | --- | --- |
| Hat clothing | type 7005; 6 authored recipes; random selectors 0..3; class weight 2/8 | `verified-already-at-parity` | `native-loot.ts` type/selector/color materialization; protocol and inventory renderer accept Hat identity |
| Robe clothing | type 7006; 7 authored recipes; random selectors 0..2; class weight 2/8 | `verified-already-at-parity` | `native-loot.ts` type/selector/color materialization; living equipment and inventory renderers consume the serialized colors |
| Staff | type 7004; 4 authored recipes; random selectors 0..5; class weight 1/8 | `verified-already-at-parity` | source-`enemy` Sack retains type, selector, FX, and weapon identity through pickup |
| Wand | type 7011; 8 authored recipes; random selectors 0..5; class weight 1/8 | `verified-already-at-parity` | source-`enemy` Sack retains type, selector, FX, and weapon identity through pickup |
| Ring | type 7002; 13 authored recipes; random selectors 0..11; class weight 1/8 | `verified-already-at-parity` | source-`enemy` Sack retains type, selector, FX, and ring-slot identity through pickup |
| Amulet | type 7003; 9 authored recipes; random selectors 0..11; class weight 1/8 | `verified-already-at-parity` | source-`enemy` Sack retains type, selector, FX, and amulet-slot identity through pickup |
| Named recipe versus generated placeholder | `0x004699B0` clone versus `0x004645B0` synthesized item | `verified-already-at-parity` | recipe identity/rarity and generated selector/colors/FX remain distinct on the wire and in inventory |
| Eight shipped hostile wave families | common reward handoff from Skeleton, Archer, Mage, Imp, Zombie, Wraith, Demon, and Coffin | `verified-already-at-parity` | every terminal reward enters the same world-owned materializer; Coffin Maggots remain the recorded non-drop-bearing child exception |

No member is `blocked-by-platform`; the browser host, replication schema,
WebGL carrier painter, and authoritative inventory can represent every member.
The native selector probability remains deliberately low at early Arena levels,
especially before level 5, so a short play sample with no equipment is not a
failure by itself.

### Validation contract and implementation consequence

- Add a deterministic ordinary-policy regression that reaches all six equipment
  classes through `rollNativeEnemyLoot`, asserting source `enemy`, type-2013
  Sack ownership, native type, selector, and generated identity.
- Change the browser loot journey's Item proof from scripted recipe materialization
  to enemy-selector generated Ring and Robe carriers; collect both through the
  real authoritative host and assert inventory, bitmap messages, Sack audio,
  replication, and empty browser error arrays.
- Retain the existing category, recipe, random-FX, protocol, ground-art,
  pickup, and full-inventory coverage. Run the canonical exact-tree gate plus
  the focused browser journey before finalizing this receipt.
- No behavior change or native-report rewrite is justified by the audit so far;
  `Mod Loader/docs/reverse-engineering/native-loot-selector.md` and
  `native-items-equipment-and-loot.md` already own the recovered native facts.

### Mac-only acceptance findings

- The first diagnostic candidate at Website base
  `52146891c6ac00cd25face69628c1250b826969f` passed the complete canonical
  gate on `Jarretts-Mac-mini.local` (`arm64`, macOS 26.6.2, Node 22.17.0,
  npm 10.9.2, .NET 10.0.302). The focused loot group passed 44/44 and the
  complete Boneyard group passed 1339/1339 before the remaining gates and
  production build also exited zero.
- The first two-client Chrome 151 journey completed the gameplay assertions
  through contention but correctly failed its final error audit. Five revision
  polls returned 404 from the acceptance-only Vite development server at
  `/deployment.json?current=52146891...`; there were no page exceptions.
  Production is not missing this resource: `vite.config.ts` emits
  `deployment.json` during the production build, and `Program.cs` serves it.
- The focused smoke had fallen behind the repository's established browser
  fixture contract. It must intercept `**/deployment.json*` in each isolated
  context and return the requested current full revision with `no-store`, as
  the existing secondary-ability and skeleton acceptance journeys do. This
  keeps the steady-revision contract real and leaves changing-revision/reload
  behavior owned by `smoke-game-deployment-restart.mjs`; suppressing 404s or
  weakening the error audit is not acceptable.
- After that harness correction, rerun both the complete canonical gate and the
  two-client loot journey on the same Mac tree. Only the second clean run may
  finalize the browser receipt below.
- The corrected-resource run then produced a clean gameplay receipt with empty
  error arrays, but exposed a separate teardown defect after printing JSON.
  The original context -> browser -> host order retired Chrome but left the
  host and Vite listeners; moving the host first retired its listener but then
  left Chrome blocked in `browser.close()`. That second run falsified the idea
  that implicit browser-owned context closure was sufficient on headless macOS.
  The resolved ownership order is host -> both explicit contexts -> browser ->
  Vite: clients can acknowledge the host close, context closure retires the
  two page/session owners, and browser close can finish before the asset server
  disappears. A final zero-exit run with no task-owned process/listener residue
  must prove that order rather than relying on the printed JSON alone.

### Latest-main Mac browser receipt

- While the first Mac candidate was running, Website `origin/main` advanced to
  `05c5116f711b2d62b88ac561e2ea4b628f313a62`. The final candidate was rebuilt
  from that exact head at
  `/Users/jarrett/codex-acceptance/enemy-equipment-loot-final-20260822.Pgzb30/website`;
  the intervening enemy pathfinding/world commits leave the terminal
  reward-to-loot handoff intact. The four focused files were byte-identical to
  the local isolated latest-main worktree before acceptance.
- Mac Chrome 151 ran `npm --prefix frontend run smoke:game:loot-drops` with two
  isolated browser contexts and the real authoritative host. It exited zero
  after emitting source-`enemy` type-2013 carriers for generated
  `Channeling Ring` (type 7002) and `Channeling Robe` (type 7006), then
  collecting both into authoritative backpack IDs 15 and 16. The WebGL2
  renderer was live; the two bitmap notifications each contained fourteen
  extracted-atlas glyphs.
- Sack drop audio totaled two, Sack pickup audio totaled three including the
  Potion, Gold/Orb/Bonus effects retained their exact counts, and the contested
  Gold actor credited canonical player 1 once while player 2 remained
  unchanged. Console-error, failed-response, and page-error arrays were all
  empty.
- The zero-exit run also proved the corrected teardown order: no process whose
  command referenced the acceptance root remained, and no task Vite listener
  remained on port 5173. Receipt log SHA-256 is
  `a9b5c7d02207b23c086626172a34af35e8d77a9211a1053a32904394e4dd8074`.
- Visual inspection of the 1600 x 900 Mac screenshots confirmed the stock Sack
  shells among the seven-family ground layout and, after collection, the
  visible `CHANNELING RING` and `CHANNELING ROBE` bitmap rows above the wizard.
  Visible/collected screenshot SHA-256 values are
  `5733aff7fd03844a59873cfc6e8f96f0c43b96242f6e7dca643fa6cb21d55586`
  and `67fb6fcb89f8feea723f8289b2e5cbbeec00bbc0e48962f65cb6bce838ea7fd3`.
- The complete latest-main canonical Mac gate then exited zero: 17 Website/
  backend contracts; 44 loot tests; the 233-test prerequisite group; 1,350
  Boneyard tests; weather 9, parties 43, level-up 11, diagnostics 7, Hall 17,
  Hub UI 21, and desktop 5; both builds; bundle budget; and production media
  policy all passed. Its log SHA-256 is
  `4974420e93459b06c50126d0e49bee3e00f42c00a7a9674af9df04f500996413`.
  Because recording this result changes the ledger file itself, the final
  handoff additionally requires one unchanged-command Mac repetition on the
  receipt-updated tree; that last result is reported with the working-tree
  identity rather than creating an infinite validation/receipt-edit loop.
- Publication fetches are rechecked immediately before push. If `origin/main`
  advances, the focused commit is rebased and the complete Mac gate/browser
  proof is repeated. The final handoff owns that last candidate's exact base,
  commit, acceptance path, and hashes so recording a moving publication SHA in
  this ledger cannot itself invalidate the proven tree.

## 2026-09-21 — Named clothing materialization after the fourth party soak

The fourth Windows/Mac party soak in Fleet session `6a583nbx` ended at
`2026-09-20T23:57:02.369Z` when both clients rejected
`frame.players.player-1.economy.backpack[4] named equipment identity is inconsistent`
and closed with code 4008. The retained archive is
`/tmp/solomon-party-wave100-fourth-6a583nbx/archive-8d305ab3-cba2-441c-87d1-36ed392b2247.json`.
Its `lastAliveByPlayer.player-1` retains Cloudcover Hood recipe 16, selector 3,
records `[37,41]`, and colors `[0x19ffff,null]`. Both owner checkpoints precede
this pickup. The shared named-loot constructor reproduces that item exactly;
snapshot copying and save serialization did not corrupt it.

The source recipe declarations were being copied directly into live clothing.
The decoder correctly rejected unresolved colors, and the living/death
equipment presenter would also reject them. Ten of the 47 named recipes fail
the same producer-to-decoder probe: indices `6,7,11,12,16,17,20,21,40,46`.
The new complete-family regression failed all ten cases in the canonical
`./scripts/validate.sh` run `job_20260921T010356Z_2288cc26a3`, whose loot group
reported 120 tests, 110 passed, 10 failed. This reopens the earlier named
recipe color closure; the previous browser receipt exercised generated items.

### Fresh stock evidence and native membership

Evidence comes from direct retail disassembly, not a modded runtime:

- `SolomonDarkAbandonware/SolomonDark.exe`, SHA-256
  `03a834566ce70fd8088f4cf9ee6693157130d8aec28c092cb814d6221231f1e3`.
- `SolomonDarkAbandonware/data/items.cfg`, SHA-256
  `28e26243457b246ce48ed7f37d4c14820f9e4a67d1ddf5d328e3a0783a641963`.
- Existing source reports remain under `Mod Loader/docs/reverse-engineering/`:
  `native-items-equipment-and-loot.md`, `native-loot-selector.md`, and
  `native-hub-and-economy.md`. The instruction findings below correct the
  incomplete default/clone descriptions in those earlier reports.

`ItemRecipe_Ctor 0x00573410` initializes primary RGBA to `(1,1,1,0)` and
secondary to `(1,1,1,1)` through `0x0040F9C0`. Missing primary therefore means
random color at materialization; missing secondary means opaque white.
Named clone `0x004699B0` resolves zero-alpha colors with `0x004630E0`, primary
before secondary, then desaturates both by float32 `0.8` through `0x0040FC60`
and stores the resulting float4s in the live item at `+0x88/+0x98`.

| Named garment recipes | Resolved primary / trim, packed for the existing web protocol |
| --- | --- |
| 1 Arcanoric Robe | `191919 / C6E0E0` |
| 5 Sublunarous Hat | `191919 / C1A8C1` |
| 6 Combinator's Cap; 7 Combinator's Cape | `C0C0C0 / FFFFFF` |
| 11 Bug-Master's Cap; 12 Bug-Master's Robe | `8F618F / FFFFFF` |
| 16 Cloudcover Hood; 17 Ozone Cape | `98C6C6 / FFFFFF` |
| 20 Burning Hat; 21 Burning Robe | `723F3F / FFFFFF` |
| 25 Potter's Apron | `89B789 / E3EEE3` |
| 40 Yzmar's Handicap; 46 Robe of Thaumic Unperturbability | Random primary / `FFFFFF` |

The random-color helper uses the active shared RNG at `[0x00818B08]`:
`Integer(9)` chooses the palette; `Integer(2)` gates three signed `Float(.1)`
jitters. It consumes 2 or 8 words. Its call to clamp `0x0040F770` at
`0x004632BA` writes a temporary whose result is discarded; the original color
is returned at `0x004632BF`. The named caller must retain out-of-range jitter
until desaturation. The separate random-equipment factory owns its additional
brightness draw; the named clone does not consume that draw.

Independent instruction-oracle values for recipes 40/46 are: initial seed 1
gives `A1CCD0` in 8 words; seed 3 gives `4C4C73` in 2 words; seed 42 gives
`B08CA9` in 8 words. Seed 1's source RGB exceeds one and catches premature
clamping. One initial candidate-selection word followed by seed-1 color
materialization gives `A47EA0` after 9 total words. These are static opcode
oracles, not claimed live captures.

Fixed script helper `0x00469FE0` calls the clone at `0x0046A026` before point
resolution at `0x0046A055` and carrier placement at `0x0046A061`. The web
enemy, Goodie, and fixed-script paths now all return the shared RNG after
materialization. Fixed scripts use that state for placement. With seed 1,
origin `(100,200)` blocked and its first ring candidate accepted, a random
named garment has primary `A1CCD0`, position
`(114.96372985839844,200.833984375)`, and 9 total consumed words.

### Web correction and validation boundary

The named-loot producer now materializes two numeric garment colors and keeps
named recipe identity separate from generated level/effects. No protocol or
save validator was loosened; malformed unresolved colors remain rejected.
All 47 recipes have producer/pickup/decoder regression coverage. The 13 named
garments additionally cover full snapshots, delta/keyframes, storage, nested
Sacks, equip appearance, both dye channels, checkpoint envelopes, and exact
save restoration. Seeded tests pin the native color and RNG oracles above.

The random-equipment helper extraction preserves the existing generated-item
behavior: a diagnostic over 1,000 ordinary-only enemy-item generations, seeds
1..1000 with `item:3/specificItem:1`, produced identical item/output-RNG SHA-256
before and after:
`29b7097162f6ca65249cf5b76339183fbbba3479a1464b97bcdd40155e851a6b`.
The corrected named-family diagnostic admits all 47 recipes. Complete final
canonical validation and a new live party soak remain separate acceptance
steps; this static correction does not itself establish wave-100 success.

### Separate Dowsing follow-up

Dowsing's existing offer model also omits materialized colors, but it is not
the natural-loot path that ended this soak. Native `0x0055FE59` selects and
clones all accepted offers first (`0x00554AC8`), including random colors, then
the separate `0x0055FE80..0x0055FE89` loop assigns their prices. The web loop
currently interleaves selection/pricing and creates a plain recipe item on
purchase. A separate correction must persist realized offer colors, preserve
them on purchase, and fix RNG ordering across offer creation, save, and wire
ownership. No Dowsing schema or behavior changes are included here.


## 2026-10-05 — Report65 shared notification ABI reopening

Report65's accepted native-only phase0621 extends the actual shared notification
membership beyond loot. Its exact findings and per-CALL inventory are in
[entry175](<175-2026-08-23-hagatha-charm-and-curse-gameplay-effect-parity-reopening.md#actual-m5-native-phase-0621-2026-10-05>).
No product change or final parity claim is made in this reopening.

Original PE SHA-256 remains
`03a834566ce70fd8088f4cf9ee6693157130d8aec28c092cb814d6221231f1e3`.
The accepted 266240-byte export SHA-256 is
`47e940329a7f8976d13fac8617cf3412bdc4792ea2b75a2bb618d34d867e8372`.
Native and SSH exited zero; automatic owned-process/root/lease cleanup ended
before M2 interpretation, and the parent independently verified release.
These are exact instructions/captured data with qualified owner reconciliation,
not stock runtime, new media decoding or current browser acceptance.

The complete original .text linear pass found ten CALLs to notification
insertion005CA7C0 and no preferred-address byte candidates in any PE section.
The actual current/retained consumers are Cheat Death, skill-book rank+1,
three Bonus kinds, Gold pickup, Sack/item-drop name, mana overload, one
script/Trigger helper and a GameplayAction_Dispatch notification branch.
The latter two still need exact opcode/content/visibility/reachability proof.
Mana-overload gameplay was retained, but all current producer paths need a
notification sweep before its text is called covered. All actual shared
consumers must receive a supported final disposition before delivery.

Insertion005CA7C0 ends at005CABC8; the adjacent005CABD0..005CAD28 is the true
manager-list step and is already fully captured. The old005D7EF0 attribution
is a Game tick owner, not the list-step body. No completed range or census
needs replay merely to fix that label. The native list uses qword pressure/loss
operands around005CAC18/005CAC1E/005CAC93; preserve exact load widths and close
their values before using the existing float32 recipe as an arithmetic oracle.

The previously stated claim that offset enters only the scale expression and
never screen-Y is **reopened**. Full draw005CF000..005CF47D uses Fonts
`DAT_008199A0+0xE7D98` (Fonts wrapper group3, the menu/dialog face), white/black shadow and caller
color. It rounds row+20 via00747360 and passes the float result at argument+20
of004F5620, next to zero atargument+1C, at both005CF2B8 and005CF3B0. Those
stack-slot observations alone do not prove a screen coordinate or another
argument meaning. Worker and parent found only4F5620 function-index metadata,
not its ABI body. The smallest missing callee window is004F5620..004F5710.
Until that actual body is read under a separate future grant, neither retain
the old assertion as proved nor add a guessedY translation.

Draw also requires an existing local Game+1358 actor, local actor+160==0 and
combat/statusHUD Game+1AC4!=0. The last field already belongs to Tutorial's
stage13-close visibility contract (entry186). Reconcile the shared message
painter with the established HUD/lifecycle projection across local death,
Tutorial, Hub/Boneyard, pause, reconnect and teardown instead of inventing a
new timer or per-message special case.

Current NativeLootMessagePresentation.consumeText is the reusable notification
owner. Before a shared change, preserve GOLD merge/pressure, arbitrary item
names, all three Bonus colors, skill-book IDs/feedback cursors, and the newly
proved rescue/overload/script consumers. A new replicated notice cannot silently
collide with independent positive Loot/enemy event IDs or negative book IDs.
Current source/native comparison and actual text acceptance remain pending.


### Actual separately granted details phase0738 — coordinates and scale

The four-window/13-span details phase exited native/SSH zero and automatically
released its owned M5 root/groups/lease at2026-10-05T07:41:13.232670+00:00,
before interpretation. The 184320-byte export SHA-256 is
`f0a2eac907842b33e875ae1cd116f9b5900b09ece7ae0212c1e46d7051c392a9`.
It binds the same original retail PE and LLVM identities as phase0621. Neither
phase is browser, media or live acceptance; both clocks are closed.

Fresh4F5620 bodySHA
`0a127a044861bcc4b5d155efd9de52bb718dbf691a5cd8fcfe22ad4500b3caf2`
ends atRET004F570A with cleanup0x24. It saves font+4, selects alignment0,
forwards the by-value28-byte String plus both scalar floats unchanged to
0043BCD0, and restores the previous alignment. The verified retained
`Decompiled Game/reverse-engineering/pseudo-source/ui/0043BCD0__ExactText_Render.c`
body, also owned by existing UI-kit entry183, subtracts measured half-width
from the first float for alignment0 and advances the second float by font
line-height on wrap. That combined instruction/retained-body evidence establishes
the X/Y roles; the conclusion is not based solely on argument-slot numbers.

The native notification uses X0 and rounded row offset as Y relative to its
shared centered pen/origin. Captured draw translates the GUI origin by half
viewport width and50, adds17 to the render pen, and draws black at+2 before
caller color. Thus the owner must preserve row-position movement alongside
scale; the old only-scale/no-Y statement is superseded. Use the existing
bitmap text baseline/origin contract to reproduce this transform, including
native integer coordinate rounding; do not patch a fixedCSS top per source.

The actual format at0079B788 is `_s(%.2f)%s`. Native first computes/stores the
float scale, formats it to two decimals, and the common ExactText parser reads
that directive back asfloat32. Current continuous CSS scale omits this authored
formatting quantization. This is a shared change for every enumerated notice.

The typed captured operands close the arithmetic: qword00785358 is
0.4000000059604645, qword007847B0 is0.02500000037252903 and qword00785078 is
0.004999999888241291. These are exactly promoted float32 values, not guessed
ideal decimal doubles. Keep native operation/store order and lifetime/removal
boundaries. Dword007847A0 is1.5, dword0079B4B0 is-18, qword007DE850 is250,
and qword00785AB0 is17. Existing float32 pressure factors already represent
those values; new precision changes are not justified merely by the qword load.

The remaining two legacy script CALLs are now identified. Helper006847F0 searches
for opcode0x435 labels; failure emits red `(1,0,0,1)` text
`LABEL NOT FOUND :%s:` at00684901. The helper body ends at00684952; later
functions inside its bounded diagnostic are neighbors, not that owner.
GameplayAction_Dispatch's captured indirect-JMP uses index`opcode-0x3E9` and
base0068AEB8. The first original table entry bytes`b29d6800` target00689DB2,
which constructs white `(1,1,1,1)` notification from String operand0 and calls
insertion00689E07. This is opcode1001. Only that captured notification branch
is interpreted; unrelated action cases are not new work.

Their current supported disposition follows the existing Bonedit compatibility
boundary in entry051: default maps use the owned survival director; generic
native Trigger/TimeLine/CodeLine graphs are retained opaque rather than executed
as a new VM. These two native producers are out-of-system for current runtime
admission, with their presentation contracts still recorded for any future
compatible producer. Do not invent a script source to exercise them. Gold,
item-name, all three Bonuses, book-rank, Cheat Death and mana-overload remain
actual current shared-system consumers needing final per-member acceptance.

The final retained reconciliation clarifies two boundaries without another
native read. The manager step's actual return in the accepted0621 text is
`0x005CAD23`; the captured range through`0x005CAD28` also contains padding.
Mod Loader `native-player-death-spectator.md`, its Local death transition and
field table, assigns Player`+0x160` to the death/alternate-animation drive
written by`0x00534120`. It is distinct from the earlier lethal-pending flag.
The existing Tutorial combat-HUD projection in entry186 changes at stage13
close, corresponding to the captured Game`+0x1AC4` visibility gate. Reuse
those established owners for notification visibility, preserving book/loot
pause and run teardown. Current product rendering remains unchanged here.

### M2 closed-member source checkpoint

The one existing manager now keeps domain-qualified keys for Loot, book,
participant rescue and secondary overload, preserving original upstream IDs,
GOLD merging, list pressure and stored-float lifetime. Its sampled scale follows
native float storage, two-decimal formatting and float32 parsing. Equal numeric
IDs from independent lanes cannot select the wrong active row or React key.

Hub and Boneyard now share one glyph renderer. It uses the existing body-font
planner's measured center and explicit baseline with the recovered scale;
row Y is rounded relative to origin50/pen17. A separate black glyph pass at
Y+2 precedes foreground, preserving the shadow offset independently of scale.
Fixed flex rows and continuous CSS scaling are removed. The glyph planner
requires positive scale; zero-scale/zero-alpha rows produce no pixels and are
omitted from that planner without changing manager state. Existing local
death-drive and Tutorial HUD projections control display; the manager retains
its fixed tick/pause clock and existing scene teardown.

The shared change covers Gold, item/Sack names, all three Bonuses, book rank,
rescue and overload. The two documented legacy CodeLine sources keep their
existing out-of-system admission boundary. Current rendering and interface
tests are authored but unrun; this is an implementation checkpoint, not native
pixel, sound or all-mode acceptance.

### Report65 built glyph acceptance boundary

The 2017 M5 check built clean5e496225 successfully and decoded the unchanged
second report clip through installed macOS AVFoundation (1600x900,8.026s,
stereo48kHz PCM). At original7.0s, CHEAT DEATH! is visible at screen center
above the player, using the recovered body bitmap text and fading native row.
The real built client received the rescue notice with page/console/response
errors empty. Its helper waited for the aria parent span to become visible and
timed out: that span contains baseline-positioned absolute glyphs and has zero
flow width by the existing NativeUiText contract. This is insufficient evidence
of missing ink. Measure the foreground glyphs' real rectangles/visibility and
record their union, body-font/baseline attributes, shadowY+2 and actual screenshot;
preserve the baseline renderer. Text and sound acceptance remain separately
pending until those observations and the output recording complete.

### Report65 original-comparison falsifier: wrapper group3 is menu, not body

Actual2315 M5 configuredALL passed42 Python/4195 Node tests and unchanged
renderer gates (100% coverage;603 killed/198 compile errors/2 timeouts/24
equivalent ignored; no failures). The actual built screenshot nevertheless
falsified the font attribution above: at1600x900 the web notice's foreground
rectangles occupied109x11px (745..854,Y57..68), while the original second
clip shows the larger serif face centered aroundX800 with its top near50.
This is a real presentation defect, not a reason to accept a passing unit tally.

Retained Mod Loader native-presentation-ui-fonts-and-loader.md wrapper table
explicitly maps group3 to offset0xE7D98, records216..307/header[24,6,28].
Its native-items-equipment-and-loot.md notification contract selects that
same group at005CF000. Maintained tools/extract-native-ui-kit.py maps Fonts
group3 to Website font menu; body is group0/header[13,3,28]. The previous
phrase body group3 was wrong. No new native read or replacement font is needed.
Use the existing menu face for every shared current notice. Preserve the
recovered baseline67, centered measurement, two-decimal scale and Y+2 shadow.
For CHEAT DEATH! at scale1, the retained glyph advances total203 (two AT
kerning adjustments−2 each); visible atlas rectangles span202x20 at
X698.5..900.5/Y49..69. The original compressed pixels can omit low-alpha
edge rows; the DOM rectangle is an atlas-frame measurement, not a claimed
202x20 solid-ink block. The real4b captured109x11 frame is the regression red.

The same browser run captured all four actual source starts in order with
pitches1/0.800000011920929/0.5/1 and gain1, with emptyerror arrays. It then
failed a helper expectation that a second100000-damage hit36ticks later was
fully ignored. Protection was0.9100000858306885, so damage attenuation allowed
about9000 damage: the native contract is a fadingfraction, not4seconds of
absolute invulnerability. Check no duplicate accepted birth immediately at
fraction1, before yielding the host clock; keep the fraction/retirement tests.
OutputPCM/pause/teardown remained unrun after that helper failure. All owned
phase groups/native registration/export/roots/exactlease were actually closed.

### Report65 corrected built text and sound acceptance

The actual0110 cached-source M5 check admitted clean c62fd2d0, cloned the
maintained AA27 Git cache read-only into an owned bare repository, fetched a
146213-byte original-commit delta and verified HEAD/tree/clean status. The
clean production build and realclient/host cue journey passed. At1600x900 the
foreground atlas rectangles were exactlyX698.5..900.5/Y49..69 (202x20),
menu group3, baseline placement and black Y+2 shadow. Visual review against
the unchanged original second clip confirms the serif face, center and row
geometry; different combat/flash phases are not claimed identical pixels.
The prior109x11 body-face screenshot remains the actual regression red.

Sound acceptance is separate: actualbuffer starts were flash-spell three times
at1/0.800000011920929/0.5, then flash once at1; all gains were1. The lossless
actual browser output capture was stereo48kHz PCM,262144bytes, peak32767,
RMS9954.845742131507. This proves real audible output in the browser graph,
not physical-speaker/loopback hardware. SourceWAVs remain byte-identical to
the recovered native assets. Original mixed-combat/AAC comparison produced
normalized first-difference correlation0.08830049269220153 at3.55s; this
weak supporting result does not establish waveform equivalence and is not
used as an acceptance threshold. No synthetic substitute sound is introduced.

The same journey held the host at tick1023/protection0.5525004267692566 and
notice opacity0.780001 while paused, then resumed and observed retirement by
tick1300 after trigger844. Charge stayed0, the immediate repeated contact
created no second wave/event, the notice vanished, and realowner leave released
the renderer. Page/console/HTTPerror arrays were empty. All15 stage groups and
12 M2 transport groups were drained; exactlease released01:12:49.355578.
Only known same40-byte Crashpad settingsmtime changed. The owned detached
worktree/private tools/cache are retained for finalvalidation and removed after
publication. The earlier4b configuredALL42Python/4195Node/qualitypass remains
qualified; the exact deliverycandidate still requires its finalunchangedALL,
normalpublication/liveverification and allownedcleanup.


## 2026-10-07 — Report 94 notification scale-distance is not screen Y

Current original message 1557199659129114636 and its retained video show new notifications
overlapping health/mana/concentration. The shared NativeWorldNotifications
component adds `message.offset` to its screen position. This misreads the
already-recovered manager's scale-distance lane as vertical motion: each new
row begins at -18 and therefore draws 18px above the accepted native origin.

The retained retail contract in Mod Loader native-items-equipment-and-loot.md,
manager 0x00808878 / insertion 0x005CA7C0 / draw 0x005CF000, explicitly establishes
that the distance lane affects scale only. Each row remains at the shared
center/origin and separates through its own scale and alpha. Existing Fonts
group 3, baseline 67, shadow Y+2 and the life/merge/stack rules above remain valid.
No fresh stock playback or change to native timing is claimed.

Boundary: every member rendered through NativeWorldNotifications (loot,
book, combat and secondary sources), including first frame, current row,
receding rows and Hub SkillBookFeedback. Remove the erroneous Y translation;
retain the same scale, alpha, visibility and lifetime inputs. The reporter's
suggested slower fade is unnecessary for this recovered placement correction.

Actual rendered-JSX regression fails on the unchanged component at the newborn
Mana Potion row. Candidate acceptance will include representative names,
multiple ages and stacked rows, plus the combined built/live HUD journey.

All 63 focused notification, Inventory presentation and render-contract tests
pass, including actual React-rendered newborn/older/stacked rows. This verifies
the correction's component contract; real built/live HUD overlap acceptance and
the full combined gate remain pending.


## 2026-10-08 — Report94 shared notification clipping and UI-scale recovery

The October8 recurrence screenshot (1557547475471175730) shows Gold text
touching the selected concentration artwork. The original and follow-up
messages were freshly reread without edits or withdrawal. The earlier
bar-only browser measurement did not cover the complete HUD or UI-scale
setting; it is preserved as historical acceptance, not proof against this
new occurrence.

The October7 conclusion that the row distance is never screen Y relied on an
older Mod Loader note and contradicted the October5 captured callee evidence
above. Fresh bounded instruction reads on M5 of the unchanged retail 0.72.5
PE (SHA256 `03a834566ce70fd8088f4cf9ee6693157130d8aec28c092cb814d6221231f1e3`)
resolve the missing upstream clip owner, with no injected runtime or clean-stock
playback claim. At005CF092..005CF0C4, the GUI origin becomes half viewport
width and Y50. The005CF0CD..005CF0FC call to00420EC0 supplies
`(-width/2,0,width,height)`. The actual clip setter00420EC0 adds the current
GUI X/Y origin at00420F02..00420F11 and installs the resulting rectangle;
therefore no notification pixel may draw above viewport Y50. The subsequent
pen addition is17, yielding baseline67 before the row offset. Both shadow
and foreground pass rounded row+0x20 as the second coordinate to004F5620;
its forwarded centered ExactText contract is unchanged. Typed qword operands
are0.5,-0.5,50,0,17,2,250 at the respective captured addresses. This restores
the October5 row-motion conclusion and supersedes the October7 no-Y assertion.

The React owner omitted that native clip entirely. The Boneyard also scales
GameHud with the user UI-scale setting while leaving world notifications
unscaled, so increasing UI scale moves/largens the HUD into the unscaled
notification area. The correction must apply one shared notification scale
and clip to every source and both consumers, preserving the manager's exact
row movement, scale quantization, alpha, merge/pressure, visibility and clocks.
No arbitrary lower offset, slower timer or message-specific exception is needed.

Boundary/membership: all Loot Gold/item/Sack/three Bonuses, book-rank, combat
rescue and secondary overload messages; newborn/settled/receding stacked rows;
Boneyard and Hub SkillBookFeedback; UI-scale75..150%; tutorial/death visibility;
pause, resume and teardown. Legacy CodeLine sources retain their documented
out-of-system admission boundary. Existing manager/lifetime and upstream
producers are verified-already-at-parity; the two display consumers and shared
clip/scale/position paths are recovered-pending-port. The previous pass failed
to trace the clip setter and did not verify all HUD members at nondefault scale.

Instruction output hashes: draw005CF000
`fbfca7715e301e9113637039d118958385a853940acc1fb3db882385ee6241f0`;
centered text004F5620 `2c3fe13529100bb091534539fb432a5622f029777065262ab9c1a4d24fd9327d`;
clip00420EC0 `b437ae24f11c549a252ab21515660ad9d1801d0439a24402722b35cf57408585`.
Current regression, built browser, canonical gate, publication and live
verification remain pending.


The shared-consumer sweep also found Hub book notices anchored to the centered
1600x900 modal stage rather than the complete gameplay viewport. On a portrait
viewport that adds the menu's vertical centering offset to the native Y50
clip. HubScene and GameHud already receive the full fixedViewport. Hub world
notices must use that same full viewport and display scale; the separate
Skill improved modal retains its centered authored stage. This is the same
notification coordinate owner, not a change to book acquisition or dialog layout.


### October 8 current component and built pickup acceptance

The expected-red missing-clip regression failed before the port, and its green
candidate passed. Final composed `932cf0e3` then passed the expanded React/SSR
notification regression and production build, including Hub full-viewport
portrait/ultrawide ownership. The shared renderer, Boneyard scale/clip and Hub
viewport members above are now exact-ported for the recovered presentation
contract; existing source/lifetime rules remain verified-already-at-parity.

Four actual built-client/private-host pickup journeys passed at UI-scale 75,
100, 125 and 150 percent on `932cf0e3`, ending 06:37:49 UTC. Native clip tops were
37.5, 50, 62.5 and 75 pixels; complete HUD bottoms, including selected-skill art,
were 32.0625, 42.75, 53.4375 and 64.125. No visible notification glyph crossed the
clip or HUD; rounded row motion, constant measured widths 128.25/171/213.75/
256.5 pixels, fading and about 3000 ms removal were observed. Page, console,
request, response, host and transport error arrays were empty at every scale.
Newborn 75/150 captures were visually reviewed: the native clip removes the
initial overlap while the authored message subsequently descends into view.

The fixture is an isolated resumed task save with a nearby stock mana-potion
sack and cleared enemy store, entered through normal Last Game and collected
with normal keyboard input. User/original saves were untouched. This is not
an exact historical-user-save reproduction or new stock-video playback.
Unchanged manager tests cover stacked rows and source/lifetime transitions;
these four journeys need not be repeated absent relevant source changes.
Canonical gate, publication, managed deployment and live acceptance remain
pending and are distinct from these successful focused/built observations.


## October 8 composed canonical acceptance

Runtime/test candidate `cde84b13acd8bd95dfccd153be65bc0a59d0511f` passed the
unchanged complete M5 `scripts/validate.sh` at 07:46:07 UTC: 45 Python tests
and 4,414 Node executions across 22 batches, with no failures, skips or
cancellations. Configured renderer coverage is 100%; mutation acceptance
records 603 killed, 198 compile errors, two nonterminating timeouts, no
survivors, and the existing documented equivalents. Quality failures are empty.

The initial acceptance runner put HOME on an external volume without Unix
ownership, causing two native launchd fixture bootstrap errors. Matching the
maintained worker's real HOME corrected that test setup; source/build/cache/tmp
remained external and temporary test registrations were removed. No volume
security setting, test omission, product change or lowered gate was used.
Later acceptance/investigation edits are documentation only. Normal publication,
managed deployment and scoped live checks remain separate pending steps.

Scope: Report 94 shared notification presentation; Report 102 remains an unresolved occurrence with no gameplay change.

## 2026-10-14 — Composition with qualified UI, Flame, and Sack ordering

The isolated composition retains reviewed candidate `4307752c` (Flame, Dowsing,
Player Card, candle pivot, and item frames), `e51032bf` (Sack addressed-cell
ordering), and `00c1f17e` (ground named ownership, finite pickup admission, and
resolver-local target reuse). Original candidates and their evidence remain
unchanged. This composition introduces no new native behavior, audio tuning,
Mortuary geometry, save migration beyond the already reviewed Flame slice,
or WASM decision.

The shared production boundary is `game-simulation.ts`: both finite-capacity
reservation/accepted-ownership callbacks and Flame factory registration, view
bounds, and Hub finalization must survive together. The projection cache stays
resolver-local; channel geometry owns its independent path and RNG. Sack cell
ordering must preserve inventory validity and named ownership before later
ground admission. The combined test registrations must retain all tests from
both input branches. Ledger 123 keeps both native Flame and target-cache entries.

Required new qualification is exact-source union review, affected simulation,
combat, inventory/loot, presentation/protocol and UI regression suites, app/test
types, maintained lint, and a production build. Reuse closed per-slice visual
proofs when their rendering bytes remain identical; do not repeat them solely
to relabel the revision. Any newly discovered runtime intersection needs its
own discriminating test. The canonical M5 gate, source-only transfer, hosted
publication, and production acceptance remain pending under their existing hold.
No full report closure is implied by successful local composition.

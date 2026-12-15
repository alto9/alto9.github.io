# Agent workflow

Forge orchestrates work through a **delivery spine** and a **calendar cadence**. Agents and skills live in the superrepo `.cursor/` harness. Product truth lives in each submodule `.ai/`. Shareable internal narrative lives in Google Drive **Forge Ops**, grouped by product (`kube9/`, `control9/`) plus `_shared/` for the operator guide. Ignore riffsync, forge, docs site, and alto9.com for Drive portfolios. Google resource ids stay in gitignored `.env`.

## Delivery spine

```mermaid
flowchart TD
    subgraph Planning
        PO[Product Owner Owen] --> Arch[Architect Archie]
        Arch --> PM[Project Manager Mary]
    end
    subgraph Execution
        PM --> TW[Technical Writer Ted]
        TW --> Eng[Engineer Edgar]
        Eng --> QA[Quality Analyst Quinn]
    end
```

**Planning:** Vision → Architecture → Roadmap  
**Execution:** Refine tickets → Implement → Review

Marketing Manager (Marge) joins **Ideate** for portfolio messaging. Release Manager (Rick) owns ship dates and validation. Harness Engineer (Harold) keeps `.cursor/` trimmed.

## Calendar cadence (orthogonal)

Google Calendar is the **work queue** for standing role work. You run **`/calendar-run`** on an event. Mary seeds series with **`/schedule-cadences`**.

```mermaid
flowchart LR
  Cal[Google Calendar event] --> Run["/calendar-run"]
  Run --> Agent[Owning agent]
  Agent --> Drive[Forge Ops Drive docs]
  Agent --> Ai[".ai and tracker"]
```

| Skill | Purpose |
|-------|---------|
| `/calendar-run` | Fetch event, parse `role:` / `skill:`, load Drive docs, dispatch agent |
| `/schedule-cadences` | Bootstrap recurring series (standup, weekly reviews, audits) |
| `/manage-marketing-calendar` | Marge Sheet modes (also via calendar-run) |

Templates: `.cursor/skills/reference/cadence-event-templates.md`.  
Env keys: `.env.example` + `.cursor/skills/reference/forge-env.md`.  
Roles registry: `.cursor/forge/roles.json`.

### Agenda creation

1. **Bootstrap once** — ask Mary to seed cadences.
2. **Recurrence** — Calendar repeats events; you run `/calendar-run`.
3. **Follow-ons** — Rick/Marge/Mary create dated events during real work (releases, campaigns).
4. **Ad-hoc** — ask for a one-off or run an agent in chat.

### Marketing Campaigns Sheet

Marge owns the **Marketing Campaigns** spreadsheet (campaign SoT). Phase A: she emits structured Sheet patches (Drive MCP cannot edit cells yet). Schema and readiness: `.cursor/skills/marketing/resources/`.

## Ideate (`/ideate`)

Large initiatives. Creates `.cursor/.tmp/<session>/` for research and open questions. Product Owner runs a strategic gate; Architect fans out domain SMEs; Marketing Manager contributes positioning notes. Contracts changes land in submodule worktrees under `.worktrees/` as `.ai`-only Change Requests, then Project Manager packages the roadmap.

## Intake (`/intake`)

Small feature or defect expected to become a **single issue**. Product Owner, Architect, and Technical Writer work inline (no tmp folder). Questions are asked and answered in chat; output is written onto the issue.

## Phase: Product Owner (Owen)

Maintains `.ai/vision.json` and `.ai/project.json`. Owns **Product Voice** (`.cursor/rules/product-voice.mdc`). Blocking strategic gate during Ideate. Drive: Product Brief, Competitive Brief, Priority Snapshot.

## Models

See `.cursor/skills/reference/model-policy.md`.

- **Think** (`inherit`, strong parent): Product Owner, Architect, Quality Assurance
- **Standard** (`inherit`): Project Manager, Technical Writer, Engineer, Marketing Manager, Release Manager, Harness Engineer
- **Fast** (`fast`): domain SMEs via `Task(subagent_type="*-sme")` (not `generalPurpose`)

## Phase: Architect (Archie)

Owns `knowledge_map.json` structure and coherence. Invokes domain SMEs as real Task agents (`business-logic-sme`, `data-sme`, …) with `model: fast`:

| SME | Scope |
|-----|-------|
| Runtime | Configuration, startup, lifecycle, execution |
| Business logic | Domain model, stories, errors |
| Data | Model, persistence, consistency |
| Interface | Input, presentation, interaction |
| Integration | APIs, external systems, messaging |
| Operations | Build, deploy, observability, security |
| Schemas | JSON Schema contracts when mapped |

## Phase: Project Manager (Mary)

Packages milestones and epic-level issues after Ideate (`/plan-roadmap`). Facilitates standup and sprint workload audits. Seeds Forge calendar cadences. Uses the submodule’s configured provider (GitHub or GitLab).

## Phase: Technical Writer (Ted) (`/refine`)

Refines issue bodies and acceptance criteria. May complete `.ai` contracts in a **contracts** worktree. Does **not** create feature branches. Weekly docs refresh cadence via calendar.

## Phase: Engineer (Edgar) (`/build-from-github`, `/build-from-review`)

Implements in a **build** worktree under `{superrepo}/.worktrees/{repoRef}/…`. Leaves the active submodule checkout on `main`. Opens or updates a Change Request (PR or MR).

## Phase: Quality Analyst (Quinn) (`/review`)

Formal review of a Change Request. Optional board status updates. Does **not** merge. Owns Quality Gates Drive doc.

## Release Manager (Rick)

Release cut and T-2 validation Calendar events. Release Checklist and Release Notes Draft in Drive.

## Harness Engineer (Harold)

Weekly harness friction review. Owns writing mechanics in `persona.mdc`. No harness ADR stack. Anti-bloat: delete or shrink, never accumulate lore.

## Anti-bloat rules

1. Drive docs are living and few; overwrite current state.
2. Agents never paste full Drive docs into `.cursor/` or `.ai/`.
3. Retrospectives stay short provider comments.
4. No harness ADR folder.
5. `roles.json` logical pointers only; Google ids only in `.env`.
6. No Google calendar/Drive identifiers in git.

## Worktrees

```text
{superrepo}/.worktrees/
  {repoRef}/
    contracts-{session}/
    build-issue-{N}/
    pr-{N}-review/
```

Record paths in `.cursor/.tmp/<session>/worktrees.md`. Prefer the shipped `worktree-workspace` utility over ad-hoc bash.

## SetupSubmodule

LLM-callable skill. When agents start work in a submodule missing `vision.json`, `project.json`, or the knowledge map tree, they run SetupSubmodule to add the structure with honest placeholders (no invented product facts).

## Provider rules

- Detect provider from the submodule remote (`detect-provider`).
- Do not hardcode `gh` or `pull/N/head` in orchestration skills.
- Never run `gh` / `glab` in a sandboxed terminal.

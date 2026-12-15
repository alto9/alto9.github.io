# Forge Studio

::: info Status
v4 — Superrepo harness for VS Code & Cursor
:::

## Overview

**Forge Studio** initializes a git **superrepo** for AI development. It configures submodules, a central `.worktrees/` folder, and installs a project-local agent harness under `.cursor/`. Product contracts remain in each submodule’s `.ai/` tree. Shareable internal docs live in Google Drive (Forge Ops); cadence work runs from Google Calendar via `/calendar-run`.

## Key features

### Initialize Superrepo

Command Palette → **Forge: Initialize Superrepo**. Edit submodule remotes/paths, set the worktrees location, then apply. Stages: Submodules → Worktrees → Configuration → Harness.

### Project-local harness

Agents and skills install into `{superrepo}/.cursor/`, not `~/.cursor/`. Re-run **Forge: Update Harness** to replace managed files from the extension bundle.

### Staged agent workflow

**Product Owner (Owen) → Architect (Archie + SMEs) → Project Manager (Mary) → Technical Writer (Ted) → Engineer (Edgar) → Quality Analyst (Quinn)**, with Marketing Manager (Marge) on ideation, Release Manager (Rick) on ships, and Harness Engineer (Harold) on harness trim.

Delivery slash skills: `/ideate`, `/intake`, `/refine`, `/build-from-github`, `/build-from-review`, `/review`.

Cadence slash skills: `/calendar-run`, `/schedule-cadences`, `/manage-marketing-calendar`.

### GitHub and GitLab

Provider is detected per submodule remote. Orchestration skills use shared vocabulary (Issue, Change Request, Review, Board) and call GitHub or GitLab adapters.

### Branch and quality discipline

- **Refine**: Technical Writer improves issue text and `.ai` contracts; no feature branches.
- **Build**: Engineer works in a disposable worktree under `.worktrees/`, then opens a Change Request.
- **Review**: Quality Analyst submits a formal review; humans merge.

## Installation

### Marketplace

1. Open VS Code or Cursor.
2. Extensions (`Ctrl/Cmd + Shift + X`).
3. Search for **Forge Studio** (`alto9.forge-studio`).
4. Install.

### Quick start

1. Open the superrepo root folder.
2. Command Palette → **Forge: Initialize Superrepo**.
3. Confirm submodules and `.worktrees`, then initialize.
4. Copy `.env.example` → `.env` and set `FORGE_CALENDAR_ID` / Drive ids.
5. Ask Mary to `/schedule-cadences`, then use `/calendar-run` day to day.
6. Use `/ideate`, `/intake`, `/refine`, `/build-from-github`, `/review` for delivery.

## Links

- [Workflow details](/forge/workflow)
- [GitHub repository](https://github.com/alto9/forge)
- [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=alto9.forge-studio)

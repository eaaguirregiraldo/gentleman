# Skill Registry

This file lists all available AI agent skills for the project. It is automatically generated and updated by the `sdd-init` skill.

## User-Level Skills (from ~/.config/opencode/skills/)

### go-testing
- **Description**: Go testing patterns for Gentleman.Dots, including Bubbletea TUI testing.
- **Triggers**: When writing Go tests, using teatest, or adding test coverage.

### sdd-apply
- **Description**: Implement tasks from the change, writing actual code following the specs and design.
- **Triggers**: When the orchestrator launches you to implement one or more tasks from a change.

### sdd-archive
- **Description**: Sync delta specs to main specs and archive a completed change.
- **Triggers**: When the orchestrator launches you to archive a change after implementation and verification.

### sdd-design
- **Description**: Create technical design document with architecture decisions and approach.
- **Triggers**: When the orchestrator launches you to write or update the technical design for a change.

### sdd-explore
- **Description**: Explore and investigate ideas before committing to a change.
- **Triggers**: When the orchestrator launches you to think through a feature, investigate the codebase, or clarify requirements.

### sdd-init
- **Description**: Initialize Spec-Driven Development context in any project. Detects stack, conventions, and bootstraps the active persistence backend.
- **Triggers**: When user wants to initialize SDD in a project, or says "sdd init", "iniciar sdd", "openspec init".

### sdd-propose
- **Description**: Create a change proposal with intent, scope, and approach.
- **Triggers**: When the orchestrator launches you to create or update a proposal for a change.

### sdd-spec
- **Description**: Write specifications with requirements and scenarios (delta specs for changes).
- **Triggers**: When the orchestrator launches you to write or update specs for a change.

### sdd-tasks
- **Description**: Break down a change into an implementation task checklist.
- **Triggers**: When the orchestrator launches you to create or update the task breakdown for a change.

### sdd-verify
- **Description**: Validate that implementation matches specs, design, and tasks.
- **Triggers**: When the orchestrator launches you to verify a completed (or partially completed) change.

### skill-creator
- **Description**: Creates new AI agent skills following the Agent Skills spec.
- **Triggers**: When user asks to create a new skill, add agent instructions, or document patterns for AI.

## Project-Level Skills

None found.

## Project Conventions

Source: `AGENTS.md`

- **Stack**: Angular (Frontend), FastAPI (Backend), SQLite (DB)
- **Architecture**: Monorepo (`frontend/`, `backend/`), API-first
- **Commits**: Conventional commits (feat:, fix:, chore:)
- **Testing**: Pytest for backend, Angular testing for frontend

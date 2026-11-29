# TouchDesigner Mind Map

Vault project folder: `~/Documents/IdeaVault/skylab/projects/touch-designer-mindmap/` (pointer note only).

This project uses Spec Kit, so planning lives in this repo, an exception to the
vault rule: principles in `.specify/memory/constitution.md`, specs/plans/tasks in `specs/`.
Read the constitution before any spec or implementation work.

- React and other library practices: look them up via the Context7 MCP before planning or coding.
- Components minimal (render only; logic in `src/hooks/`, maths in `src/lib/`), following the
  `frontend-component-style` skill.
- Constants in `src/constants/`, visual values as tokens in `src/styles/tokens.css`; nothing inline.
- No automated tests for now; gates are type-check + build.
- Icons: `lucide-react` only; label icon-only buttons on the button, not the icon.

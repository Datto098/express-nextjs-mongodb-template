# AI Usage & Coding Rules

To maintain a professional and clean codebase, all AI assistants and developers must adhere to the following rules:

## No Emojis in Code and Documentation
- **DO NOT** use emojis such as 🏗, 🚀, 🛠, 📌, or any other decorative icons in:
    - Code comments.
    - Commit messages.
    - Documentation (README.md, Skills, etc.).
    - Component labels or UI placeholders.
- Maintain a clean, text-based professional style using Markdown headers and lists for organization.

## State Verification & Dependencies
- **Vibe-Checked Logic**: AI must never assume technical state; always use `view_file` or `list_dir` before editing to ensure context is 100% accurate.
- **Dependency Guard**: Before installing any library, AI must check `package.json` (backend/frontend) to ensure no similar utility already exists.
- **Config Awareness**: Refer to existing `.env.example` or config files before proposing new environment variables or API integrations.

## Execution Integrity
- **No Ghost Code**: Absolutely no placeholders like `// TODO: implement logic`. AI must provide a complete solution or explicitly list it as an open task in the `plans/` file.
- **Atomic Changes**: Keep edits focused. Do not "clean up" or refactor code outside the scope of the current task unless specifically requested.

## Mandatory Planning & Todo Workflow
For every new feature request or bug fix, the AI assistant MUST:
1. Create a plan file in `plans/feature-name.md` or `plans/bug-fix-name.md`.
2. **Assumptions First**: If a request is vague, list the technical assumptions (e.g., choice of library, architecture) at the top of the plan for user confirmation.
3. Provide a detailed **Todo List** (using `[ ]` syntax) outlining every step of the implementation.
4. **Incremental Validation**: Update the Todo list after each task and, where possible, run a validation command (build, lint, or curl) to ensure stability.
5. Keep the plan updated as work progresses for clear tracking and management.

# AI AI Usage & Coding Rules

To maintain a professional and clean codebase, all AI assistants and developers must adhere to the following rules:

## No Emojis in Code and Documentation
- **DO NOT** use emojis such as 🏗, 🚀, 🛠, 📌, or any other decorative icons in:
    - Code comments.
    - Commit messages.
    - Documentation (README.md, Skills, etc.).
    - Component labels or UI placeholders.
- Maintain a clean, text-based professional style using Markdown headers and lists for organization.

## Coding Standard
- Follow the patterns defined in the `.agents/skills/` directory.
- Ensure all new features are documented without the use of decorative emojis.
- Use standard Markdown alerts (Note, Tip, Important) for highlighting information instead of icons.

## Mandatory Planning & Todo Workflow
For every new feature request or bug fix, the AI assistant MUST:
1. Create a plan file in `plans/feature-name.md` or `plans/bug-fix-name.md`.
2. Inside that file, provide a detailed **Todo List** (using `[ ]` syntax) outlining every step of the implementation.
3. Update the Todo list as the work progresses.
4. This ensures clear tracking and management of tasks for the user.

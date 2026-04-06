# Modern Full-Stack Template (Express + Next.js + Ant Design)

A professional-grade, AI-optimized full-stack project template featuring a Node.js Express backend and a Next.js 15+ frontend with Ant Design 6.x.

## Project Architecture

The project is organized as a monorepo to ensure seamless communication between the backend and frontend services.

- `backend/`: Node.js Express server with MongoDB (Mongoose) integration.
- `frontend/`: Next.js application using TypeScript, App Router, and Ant Design 6.x.
- `.agents/`: Specialized AI Agent configuration, including "Skills" and "Rules" for project-specific automation.
- `plans/`: Centralized task tracking for human-AI collaboration.

## Technology Stack

### Backend
- **Framework**: Express.js (Node.js)
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **File Management**: Multer for local uploads
- **Validation**: Joi/Zod integration

### Frontend
- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **UI Library**: Ant Design 6.x (Custom-themed with Inter Font)
- **API Client**: Axios with centralized configuration
- **Registry**: @ant-design/nextjs-registry for SSR styling

## AI-Human Collaboration Workflow

To maintain a professional project lifecycle, this repository implements a mandatory AI-Human planning workflow.

### The Planning Cycle
1. **Request**: The user provides a feature requirement or a bug report.
2. **Plan Creation**: The AI assistant creates a plan file in the `plans/` directory (e.g., `plans/new-feature.md`).
3. **Todo List**: The plan file contains a detailed checkbox-based Todo list.
4. **Execution**: The AI assistant executes the tasks and updates the Todo list in real-time.
5. **Deduction**: This ensures transparency, task traceability, and clear progress reporting for the human lead.

> [!IMPORTANT]
> **No Emoji Policy**: Decorative emojis are strictly forbidden in the codebase, commit messages, and documentation to maintain a text-focused premium aesthetic.

## Setup & Configuration

### Backend Setup
1. Navigate to `/backend`.
2. Copy `.env.example` to `.env` and configure your MongoDB URL and JWT Secret.
3. Run `npm install`.
4. Run `npm run dev` (Starts on Port 3000).

### Frontend Setup
1. Navigate to `/frontend`.
2. Copy `.env.example` to `.env.local` and ensure `NEXT_PUBLIC_API_URL` points to your backend.
3. Run `npm install`.
4. Run `npm run dev` (Starts on Port 3001).

## Project Rules
Refer to [.agents/rules.md](file:///c:/works/Coding/expressjs-mongodb-template/.agents/rules.md) for detailed coding standards and AI behavioral instructions.

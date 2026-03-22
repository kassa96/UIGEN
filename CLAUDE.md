# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run setup          # First-time setup: install deps, generate Prisma client, run migrations
npm run dev            # Dev server on localhost:3000 (Next.js + Turbopack)
npm run build          # Production build
npm run lint           # ESLint (extends next config)
npm test               # Run all tests (vitest)
npx vitest run src/lib/__tests__/file-system.test.ts  # Run a single test file
npx prisma generate    # Regenerate Prisma client after schema changes
npx prisma migrate dev # Create/apply migrations after schema changes
npm run db:reset       # Reset database (destructive)
```

## Architecture

UIGen is an AI-powered React component generator. Users describe components in a chat interface, Claude generates code via tool calls, and the result renders in a live preview iframe.

**Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Prisma/SQLite, Vercel AI SDK, Anthropic Claude.

### Core Data Flow

1. User submits prompt in chat → `/api/chat` endpoint
2. Claude (Haiku 4.5) streams a response with tool calls (`str_replace_editor`, `file_manager`)
3. Tool calls modify a **virtual file system** (in-memory, no disk writes)
4. Preview iframe renders the generated components via Babel JSX transformation
5. Projects persist to SQLite for authenticated users; sessionStorage for anonymous users

### Key Abstractions

- **VirtualFileSystem** (`src/lib/file-system.ts`): In-memory tree structure supporting CRUD, path normalization, serialization. Central to the entire app — AI tools, editor, and preview all operate on this.
- **ChatContext** (`src/lib/contexts/chat-context.tsx`): Wraps Vercel AI SDK's `useChat`, passes file system state to the API, handles tool call results.
- **FileSystemContext** (`src/lib/contexts/file-system-context.tsx`): Manages virtual FS state, selected file, and processes AI tool calls into file operations.
- **AI Tools** (`src/lib/tools/`): `str-replace.ts` (view/create/edit files) and `file-manager.ts` (rename/delete). These define the Zod schemas the AI model calls.
- **MockLanguageModel** (`src/lib/provider.ts`): Falls back to static demo responses when `ANTHROPIC_API_KEY` is not set.

### Layout

The UI is a resizable split-pane: chat (left, 35%) and preview/code editor (right, 65%). Code view splits into file tree (30%) + Monaco editor (70%).

### Auth

JWT-based auth with HTTP-only cookies (7-day expiry). Anonymous users can work immediately; their projects migrate to their account on sign-up/sign-in. Protected API routes: `/api/projects`, `/api/filesystem`.

### Component Library

Uses shadcn/ui (New York style) with Radix UI primitives. Components live in `src/components/ui/`. Config in `components.json`. The `@/` path alias maps to `src/`.

### AI System Prompt

Defined in `src/lib/prompts/generation.tsx`. Instructs the AI to generate React + Tailwind components with `/App.jsx` as the entry point and `@/` import alias for cross-file imports.

## Database

The database schema is defined in `prisma/schema.prisma` — always reference it to understand the structure of stored data.

## Code Style

- Use comments sparingly. Only comment complex, non-obvious logic.

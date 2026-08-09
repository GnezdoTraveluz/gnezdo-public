import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    plugins: [react(), tsconfigPaths()],
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: ['./vitest.setup.ts'],
        // Default vitest excludes `node_modules` / `dist` / `.git` / `.cache`,
        // but NOT agent worktrees under `.claude/worktrees/`. Those are
        // short-lived parallel-agent workspaces — files inside get glob-
        // matched when CI runs `vitest run`, then fail to resolve `@/...`
        // aliases because each worktree is its own checkout. Pin them out
        // so the test run only sees the active source tree.
        exclude: [
            '**/node_modules/**',
            '**/dist/**',
            '**/.{idea,git,cache,vscode}/**',
            '**/.next/**',
            // Agent-parallel worktrees: never run their tests in CI.
            '**/.claude/worktrees/**'
        ]
    }
});

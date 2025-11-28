# Repository Guidelines

## Project Structure & Module Organization
The Next.js app lives in `topsalonreact`. Core source files sit under `src`, with route handlers in `src/app`, reusable presentation in `src/components`, and shared helpers in `src/lib`. Static assets ship from `public`, while high-resolution salon media lives under `TopSalonMedia`; keep additions optimized and respect existing folder naming. Build artifacts like `.next` and `node_modules` are generated—do not commit changes there.

## Build, Test, and Development Commands
Run `npm install` inside `topsalonreact` before contributing. Use `npm run dev` for a hot-reloading local server (Turbopack). `npm run build` produces the production bundle, and `npm run start` serves the optimized output. When troubleshooting, clear `.next` with `rm -rf .next` only if necessary and re-run the build.

## Coding Style & Naming Conventions
Author components in TypeScript with consistent static typing; keep props typed explicitly and export React components with PascalCase names. Follow the two-space indentation and double-quoted strings established in the existing files. Use the `@/` path alias for modules under `src` and colocate component-specific hooks or utilities next to their consumers. Tailwind utility classes plus the custom `ts-*` tokens in `src/app/globals.css` drive styling—extend tokens there before scattering hard-coded colors.

## Testing Guidelines
Automated testing is not yet configured. When introducing logic-heavy utilities in `src/lib`, include lightweight unit coverage (e.g., Vitest or Jest) in a colocated `*.test.ts` file and document the command in your PR until standardized. For UI work, describe manual verification steps (viewport, browser) and attach screenshots or clips demonstrating changes.

## Commit & Pull Request Guidelines
Use concise, imperative commit subjects (e.g., `Add hero marquee autoplay toggle`), and group related work per commit. PRs should explain the “why” and “what” up top, link any tracking issue, and include before/after visuals when updating UI or media. Call out asset additions in `TopSalonMedia` and mention any config adjustments so reviewers can validate deployment settings.

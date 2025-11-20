# GitHub Copilot Rules for `@repo/ui` React Projects
## Scope & Baseline
- Treat `@repo/ui` as the single source of truth for shared design primitives. Copilot suggestions that recreate these primitives should be rejected in favour of imports.
- Assume React + Vite + Tailwind + Radix UI + TypeScript as the default stack. Generated code must compile under the workspace TypeScript configuration (`@repo/typescript-config`).
- Prefer composition with existing exports over adding third-party UI libraries or bespoke one-off components. Additions require the design-system maintainers’ approval and documentation updates.
- Generated code must remain compatible with server-side rendering (no direct `window` usage unless guarded) and respect monorepo workspace constraints (`pnpm`, path aliases, lint rules).
- Treat `@repo/ui` as the single source of truth for shared design primitives.
- Assume React + Vite + Tailwind + Radix UI as the default stack.
- Import from the narrowest public barrel: `@repo/ui/components/ui`, `@repo/ui/forms`, `@repo/ui/common`, etc. Never deep-import from `dist/` or private file paths.
- Maintain path aliases (`#/lib/utils`, `#/components/ui/...`) to preserve tree-shaking and keep TypeScript hints aligned.
- When adding new components, wire them into the appropriate `index.ts` barrel before use and export types alongside components where helpful.
- Do not create circular dependencies when adding barrels; rely on existing modular boundaries (`common`, `layout`, `forms`, `nbars`, `hooks`).
- Use the table below as a quick lookup for valid import locations:

| Use case | Preferred import | Notes |
| --- | --- | --- |
| UI primitives (Button, Dialog, etc.) | `@repo/ui/components/ui` | Use named exports; access variants via helper exports (e.g., `buttonVariants`). |
| Composite form fields | `@repo/ui/forms` | Includes validation wiring, aria props, and special casing (card numbers, etc.). |
| Layout scaffolding | `@repo/ui/layout` | Provides `AppLayout`, `AuthenticatedLayout`, `Main`, `Section`, and supporting types. |
| Navigation bars & sidebars | `@repo/ui/nbars/sidebar` | Handles responsive state with context; avoid reimplementing. |
| Utility helpers | `@repo/ui/lib` or `#/lib/utils` | Gives access to `cn`, formatting helpers, etc. |
| Theme utilities | `@repo/ui/common/theme` | Exporting `ThemeProvider`, `ThemeSwitch`, constants. |

### Import prompts for Copilot
- “Import the Button and AlertDialog components from `@repo/ui/components/ui` and compose them with existing variants.”
- “Use `@repo/ui/forms` for FormField, not ad-hoc label/input pairs.”
- Import from the narrowest public barrel: `@repo/ui/components/ui`, `@repo/ui/forms`, `@repo/ui/common`, etc. Never deep-import from `dist/` or private file paths.
- Maintain path aliases (`#/lib/utils`, `#/components/ui/...`) to preserve tree-shaking and keep TypeScript hints aligned.
- Use the `cn` helper from `#/lib/utils` for class merging; do not hand-roll string concatenation or `clsx` imports.
- Extend visual states with `cva` variants (see `buttonVariants`) instead of ad‑hoc conditionals. When introducing new variants, co-locate them with the component and export both the component and `*Variants` helper.
- Preserve existing `data-slot` attributes—they drive theming hooks, QA selectors, and global CSS overrides. Copilot should keep any `data-slot` present in snippet context.
- Wrap application roots with `ThemeProvider` from `#/common/theme` and surface the `ThemeSwitch` when theme control is required. Honour the stored theme preference in localStorage (`vite-ui-theme`).
- Tailwind colors must leverage the `@theme inline` variables defined in `tools/tailwind/style.css`. Avoid hard-coded hex values except where variants require brand accents already defined.
- Dark/light/brand themes depend on the root class names (`.dark`, `.monday`, `.blue`, `.royal`, `.emerald`). Copilot completions must add theme-aware classes (e.g., `bg-background`, `text-foreground`) instead of raw palette values.

**Example:**

```tsx
import { Button, buttonVariants } from '@repo/ui/components/ui'

export const CTA: React.FC = () => (
	<Button className={cn('mt-4', buttonVariants({ size: 'lg' }))}>
		Upgrade now
	</Button>
)
```
- Extend visual states with `cva` variants (see `buttonVariants`) instead of ad‑hoc conditionals.
- Preserve existing `data-slot` attributes—they drive theming hooks and QA selectors.
- Prefer the wrapped Radix primitives in `@repo/ui/components/ui`. Do not import Radix directly unless adding a new wrapper; new wrappers must forward `ref`, `className`, and `data-slot` props.
- Reuse helper variants such as `buttonVariants` when styling links or custom triggers. For non-button elements, use `<Slot>` or `asChild` where the component provides it (e.g., `Button`).
- Place bespoke primitives under `src/components/ui/custom/` and expose them through the `custom` barrel. Document custom components in Storybook to ensure discoverability.
- When combining primitives, prefer composition (wrapping in layout/utility components) rather than extending with long class lists.
- All exported components must be typed with explicit props interfaces or type aliases; avoid implicit `any`.

### Authoring workflow (Copilot should follow these steps)
1. Scaffold the component under the appropriate folder (`components/ui`, `components/ui/custom`, `forms`, etc.).
2. Import shared utilities (`cn`, `cva`, existing primitives) instead of re-creating logic.
3. Export via the relevant `index.ts` barrel.
4. Add or update stories/examples/tests where applicable.
- Prefer the wrapped Radix primitives in `@repo/ui/components/ui`. Do not import Radix directly unless adding a new wrapper.
- Reuse helper variants such as `buttonVariants` when styling links or custom triggers.
- Consume layout scaffolding (`AuthLayout`, `AppLayout`, `AuthenticatedLayout`, `Main`, `Section`) via `@repo/ui/layout`. These components already wire up skip links, spacing, and responsive behaviour.
- For sidebars and navigation, rely on `SidebarProvider`, `AppSidebar`, `SidebarTrigger`, `SideBarMainLayout`, and helpers from `@repo/ui/nbars/sidebar`; avoid duplicating responsive state logic or cookie storage.
- Use the types in `@repo/ui/layout/types` (`SidebarData`, `NavGroup`, `NavItem`) to keep nav data structures consistent and type-safe.
- Copilot should default to the existing keyboard shortcuts (⌘/Ctrl + B for sidebar, ⌘/Ctrl + K for search) when proposing UI hints/tooltips.

**Example snippet:**

```tsx
import { AuthenticatedLayout } from '@repo/ui/layout'
import { sidebarData } from '@repo/ui/nbars/sidebar/data/sidebar-data'

export default function AppShell() {
	return (
		<AuthenticatedLayout sidebarData={sidebarData} sidebarDefaultOpen>
			<DashboardRoutes />
		</AuthenticatedLayout>
	)
}
```
- Consume layout scaffolding (`AuthLayout`, `AppLayout`, `AuthenticatedLayout`, `Main`, `Section`) via `@repo/ui/layout`.
- For sidebars and navigation, rely on `SidebarProvider`, `AppSidebar`, `SidebarTrigger`, and friends from `@repo/ui/nbars/sidebar`; avoid duplicating responsive state logic.
- Use React Hook Form primitives exported from `@repo/ui/components/ui/form` for controlled inputs. Copilot should wire `Form`, `FormField`, `FormItem`, `FormControl`, and `FormMessage` together.
- For higher-level fields (`FormField`, `SelectField`, `SwitchField`, etc.), import from `@repo/ui/forms` to get labels, error handling, and accessibility wiring for free.
- Maintain aria attributes and label associations when composing new form elements. Error messages should use `FormMessage` or the pre-built field components.
- When building custom field wrappers, expose `...field` props returned by `useController`/`Controller` and keep input sanitisation (e.g., card numbers) consistent with existing implementations.

**Example form usage:**

```tsx
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@repo/ui/components/ui/form'
import { Input } from '@repo/ui/components/ui/input'

<Form {...formMethods}>
	<form onSubmit={formMethods.handleSubmit(onSubmit)} className="space-y-6">
		<FormField
			control={formMethods.control}
			name="email"
			render={({ field }) => (
				<FormItem>
					<FormLabel>Email</FormLabel>
					<FormControl>
						<Input type="email" placeholder="you@example.com" {...field} />
					</FormControl>
					<FormMessage />
				</FormItem>
			)}
		/>
	</form>
</Form>
```
- Use React Hook Form primitives exported from `@repo/ui/components/ui/form` for controlled inputs.
- For higher-level fields (`FormField`, `SelectField`, `SwitchField`, etc.), import from `@repo/ui/forms` to get labels, error handling, and accessibility wiring for free.
- Consume shared providers (`SearchProvider`, `SidebarProvider`, `ThemeProvider`) instead of recreating context logic. Copilot completions should wrap pages in the relevant providers when necessary.
- Honour built-in keyboard shortcuts (⌘/Ctrl + K for search, ⌘/Ctrl + B for sidebar) and ensure new UI doesn’t block them. Avoid global key listeners that interfere with these handlers.
- Use exported hooks (`useSearch`, `useIsMobile`, `useDialogState`) for state queries. Avoid re-implementing viewport detection or dialog toggling logic.
- Guard browser-only APIs behind `useEffect` or environment checks to maintain SSR compatibility.
## State, Context & Shortcuts
- Consume shared providers (`SearchProvider`, `SidebarProvider`, `ThemeProvider`) instead of recreating context logic.
- Preserve focus rings, aria props, and motion preferences as implemented in the wrappers. Never remove `outline` utilities or `aria-*` attributes.
- Keep skip links active (`SkipToMain`) whenever a layout hides navigation behind drawers or overlays.
- Ensure Copilot-generated content uses semantic HTML (`<button>` for actions, `<a>` for navigation) and associates labels with inputs (`htmlFor`, `aria-labelledby`).
- Animations should respect user preference (`prefers-reduced-motion`). Reuse existing motion utilities or Radix state-driven classes instead of new custom animations.
## Accessibility & UX
- Preserve focus rings, aria props, and motion preferences as implemented in the wrappers.
- Run `pnpm --filter @repo/ui lint`, `pnpm --filter @repo/ui typecheck`, and `pnpm --filter @repo/ui build` before shipping changes that alter behaviour.
- Prefer adding Storybook stories (`pnpm --filter @repo/ui storybook`) for new or modified components. Copilot can scaffold stories mirroring existing patterns in `packages/ui/.storybook` (if present).
- When generating tests, use the repo’s chosen framework (React Testing Library + Vitest if configured). Snapshot tests should be theme-aware.
- Keep skip links active (`SkipToMain`) whenever a layout hides navigation behind drawers or overlays.

- Add or update stories/examples when introducing new UI; run `pnpm --filter @repo/ui storybook` locally if needed.
- Validate changes with `pnpm --filter @repo/ui lint`, `pnpm --filter @repo/ui typecheck`, and `pnpm --filter @repo/ui build`.
- Update documentation or this ruleset if you expand the design system surface area, including release notes in `packages/ui` if applicable.
- Ensure new exports are documented in `README` or the appropriate package docs and follow semantic versioning when publishing.
- Update documentation or this ruleset if you expand the design system surface area.

- Deep imports into `packages/ui/src/**` outside public barrels.
- Direct Radix usage without a corresponding wrapper in `@repo/ui`.
- Tailwind class strings built without `cn`, or variant logic bypassing `cva`.
- Components that ignore existing providers (sidebar, search, theme) and duplicate their state.
- Raw CSS files or side-effectful modules added to `@repo/ui` without flagging `sideEffects`.
- Adding runtime-only hooks/components to `lib` or `utils` folders intended for universal usage.
- Copying shadcn snippets verbatim without applying local theming/slot conventions.
- Introducing third-party UI kits that clash with the design system (e.g., Material UI, Chakra UI).
- Raw CSS files or side-effectful modules added to `@repo/ui` without flagging `sideEffects`.

- Look for similar patterns in the `packages/ui` source before generating new code.
- Prefer extending variants, slots, or helper components rather than reimplementing primitives.
- Surface any ambiguity to reviewers and propose rule updates to keep Copilot aligned.
- Include comments such as “// Copilot: follow .github/copilot-rules.md” near prompts if guidance is being ignored, and escalate by updating this file when patterns evolve.
- Surface any ambiguity to reviewers and propose rule updates to keep Copilot aligned.

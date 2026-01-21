# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Design OS is a product planning and design tool that helps users define product vision, structure data models, design UI, and export production-ready components for implementation. This is NOT the end product codebase - it's a planning tool that generates handoff packages.

**Important Context:** There are two distinct contexts when working in Design OS:
1. **Design OS Application** - The React app in `src/` that provides the planning interface
2. **Product Design** - The screen designs and exports the user creates, living in `src/sections/[section-name]/`, `src/shell/`, and `product/`

Refer to `agents.md` for comprehensive agent directives and planning flow details.

## Development Commands

```bash
# Start development server (runs on port 3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint the codebase
npm run lint
```

## Architecture Overview

### File Structure Philosophy

Design OS uses Vite's `import.meta.glob` for dynamic file loading, enabling a file-based architecture:

- **Product definitions** live in `product/` (markdown, JSON) - these are portable
- **UI components** live in `src/` - these include both the Design OS app and user's screen designs
- **Export packages** are generated to `product-plan/` and `product-plan.zip`

### Key Architectural Patterns

**Data Loading System (`src/lib/*-loader.ts`)**
- Uses `import.meta.glob` to load markdown and JSON files at build time
- Parsing functions extract structured data from markdown (e.g., `parseProductOverview`, `parseSpec`)
- Loaders are stateless utilities - they read from Vite's static imports
- Pattern: `const files = import.meta.glob('/product/*.md', { query: '?raw', eager: true })`

**Component Organization**
- `src/components/` - Design OS app UI (pages, cards, layouts)
- `src/components/ui/` - shadcn/ui components for Design OS app
- `src/sections/[section-id]/` - User's screen design components (exportable)
- `src/shell/` - User's application shell components (exportable)

**Routing**
- Uses React Router (browser router)
- Route definitions in `src/lib/router.tsx`
- Main routes: `/` (product), `/data-model`, `/design`, `/sections`, `/sections/:sectionId`, `/shell/design`, `/export`

**Type System**
- `src/types/product.ts` - Product-level types (overview, roadmap, data model, design system)
- `src/types/section.ts` - Section-level types (spec, screen designs, screenshots)
- User's product types live in `product/sections/[section-id]/types.ts`

### The Planning Flow Sequence

Design OS follows a structured sequence (see `agents.md` for details):

1. **Product Vision** → `product/product-overview.md`
2. **Roadmap** → `product/product-roadmap.md` (defines sections)
3. **Data Model** → `product/data-model/data-model.md`
4. **Design Tokens** → `product/design-system/{colors,typography}.json`
5. **Application Shell** → `product/shell/spec.md` + `src/shell/components/`
6. **For Each Section:**
   - Shape spec → `product/sections/[id]/spec.md`
   - Sample data → `product/sections/[id]/data.json`
   - Screen designs → `src/sections/[id]/[Component].tsx`
   - Screenshots → `product/sections/[id]/*.png`
7. **Export** → Generates `product-plan/` directory

### Export System

The `/export-product` command (`.claude/commands/design-os/export-product.md`) generates a complete handoff package:

**Key transformations:**
- Import paths: `@/...` → relative paths
- Components copied from `src/` → `product-plan/`
- Types and data copied alongside components
- Generates ready-to-use prompts and instructions
- Creates zip file at project root: `product-plan.zip`

**Export structure:**
```
product-plan/
├── prompts/                    # Copy/paste prompts for coding agents
├── instructions/               # Implementation guides
│   ├── one-shot-instructions.md
│   └── incremental/            # Milestone-by-milestone
├── design-system/              # Tokens, colors, fonts
├── data-model/                 # Types and sample data
├── shell/                      # Shell components
└── sections/                   # Section components + tests.md
```

## Important Technical Details

### Tailwind CSS v4

Design OS uses Tailwind CSS v4 (not v3):
- No `tailwind.config.js` file exists or should be created
- Uses `@tailwindcss/vite` plugin
- Configuration via CSS and Vite config only
- Always use built-in Tailwind utility classes and colors

### Design System Separation

- **Design OS UI**: Always uses stone/lime palette and DM Sans typography
- **Product screen designs**: Use design tokens defined in `product/design-system/` (when available)
- Don't mix the two - screen designs should use the user's product tokens

### Slugification

Section IDs are generated using a custom slugify function (`src/lib/product-loader.ts:28`):
- Converts " & " to "-and-" (preserves semantic meaning)
- Example: "Projects & Tasks" → "projects-and-tasks"

### Component Props Pattern

All exportable screen design components must:
- Accept data via props (never import data directly)
- Accept callbacks via props (e.g., `onEdit`, `onCreate`, `onDelete`)
- Be self-contained and portable
- Not include navigation chrome (shell handles that)

### Dynamic Module Loading

Screen designs use lazy loading:
```typescript
const modules = import.meta.glob('/src/sections/*/*.tsx')
// Returns: Record<string, () => Promise<{ default: Component }>>
```

Use `React.lazy()` and `Suspense` when rendering these components.

## Common Development Patterns

### Adding a New Page Component

1. Create component in `src/components/[Name]Page.tsx`
2. Add route in `src/lib/router.tsx`
3. Follow existing patterns: use `AppLayout`, `PhaseNav`, etc.

### Creating Screen Design Components

Screen designs go in `src/sections/[section-id]/` with:
- Exportable components in `components/` subdirectory
- Preview wrapper at root (e.g., `InvoiceList.tsx`)
- Use props-based data and callbacks
- Apply product design tokens when available
- Support light/dark mode with `dark:` variants
- Use responsive Tailwind classes (`sm:`, `md:`, `lg:`, `xl:`)

### Parsing Markdown Files

Follow the pattern in existing loaders:
- Use regex to extract sections: `/## SectionName\s*\n+([\s\S]*?)(?=\n## |\n#[^#]|$)/`
- Parse bullet lists by checking `trimmed.startsWith('- ')`
- Handle optional sections gracefully (return `null` or empty arrays)

### Testing File Existence

Use the `has*` utility functions:
```typescript
hasProductOverview()  // in product-loader.ts
hasSectionSpec(id)    // in section-loader.ts
hasDataModel()        // in data-model-loader.ts
```

## Things to Avoid

- Do NOT create `tailwind.config.js` - we use Tailwind v4
- Do NOT use custom CSS - stick to Tailwind utilities
- Do NOT define custom colors - use Tailwind's built-in colors
- Do NOT create files unless absolutely necessary - prefer editing existing files
- Do NOT add emojis unless explicitly requested
- Do NOT import data directly in exportable components - use props
- Do NOT include navigation in section screen designs - shell handles it
- Do NOT redesign screen components during export - transform paths only

## Skills & Commands

Design OS includes Claude Code skills (`.claude/commands/design-os/` and `.claude/skills/`):
- `/product-vision` - Define product overview
- `/product-roadmap` - Create sections roadmap
- `/data-model` - Define data model
- `/design-tokens` - Set color and typography tokens
- `/design-shell` - Create application shell
- `/shape-section` - Define section spec
- `/sample-data` - Generate sample data for section
- `/design-screen` - Create screen designs
- `/screenshot-design` - Capture screenshots
- `/export-product` - Generate complete handoff package

When users invoke these, follow the instructions in the corresponding markdown files.

## Implementation Notes

### When Working on Design OS Application

You're modifying the planning tool itself:
- Use stone/lime palette consistently
- Follow "Refined Utility" aesthetic (see `agents.md`)
- Max content width: 800px
- Minimal borders, subtle shadows, generous padding

### When Creating Screen Designs

You're creating the user's product UI:
- Use product design tokens from `product/design-system/`
- Follow the spec in `product/sections/[id]/spec.md`
- Make components props-based and exportable
- Include empty state handling
- Support light and dark modes
- Make it mobile responsive

### When Exporting

Follow the detailed steps in `.claude/commands/design-os/export-product.md`:
- Transform import paths
- Generate test instructions (`tests.md`) for each section
- Create ready-to-use prompts
- Generate milestone instructions
- Package everything in `product-plan/`

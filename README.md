# React Monorepo

A modern monorepo setup using pnpm workspaces and Turborepo for building scalable React applications with shared packages and design systems.

## 📦 Workspace Structure

```
mono/
├── apps/
│   └── docs/               # Storybook documentation app
├── packages/
│   ├── ui/                 # Shared UI components library
│   ├── utils/              # Shared utility functions
│   └── mds/                # Design system documentation
├── tools/
│   ├── eslint/             # Shared ESLint configuration
│   ├── prettier/           # Shared Prettier configuration
│   ├── tailwind/           # Shared Tailwind CSS configuration
│   └── typescript/         # Shared TypeScript configuration
└── package.json            # Root workspace configuration
```

## 🚀 Quick Start

### Prerequisites

- **Node.js**: >= 22.10.0
- **pnpm**: 10.13.1

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd mono

# Install dependencies
pnpm install

# Build all packages
pnpm build
```

## 📚 Available Scripts

### Development

```bash
# Run development mode for all apps
pnpm dev

# Run Storybook documentation
pnpm storybook

# Watch mode for continuous development
pnpm dev
```

### Building

```bash
# Build all packages and apps
pnpm build

# Clean all build artifacts and dependencies
pnpm clean
```

### Code Quality

```bash
# Lint all packages
pnpm lint

# Lint and auto-fix issues
pnpm lint:fix

# Format all code
pnpm format

# Format and auto-fix
pnpm format:fix

# Type check all packages
pnpm typecheck
```

### Other Commands

```bash
# Add a new UI component (uses shadcn/ui)
pnpm ui-add <component-name>

# Analyze unused dependencies
pnpm knip
```

## 📦 Packages

### [@repo/ui](./packages/ui)
Shared React component library with:
- UI components (buttons, forms, dialogs, etc.)
- Layout components (headers, navigation bars)
- Form components with TanStack Form integration
- Error handling components
- Custom hooks and utilities

### [@repo/utils](./packages/utils)
Utility functions and helpers:
- TanStack Query utilities
- TanStack Router helpers
- Date utilities (date-fns)
- Type utilities (Zod schemas)

### Tools Packages

- **@repo/eslint-config**: Shared ESLint configuration
- **@repo/prettier-config**: Shared Prettier configuration
- **@repo/tailwind-config**: Shared Tailwind CSS configuration
- **@repo/typescript-config**: Shared TypeScript configuration

## 🏗️ Technology Stack

- **Build System**: [Turborepo](https://turbo.build)
- **Package Manager**: [pnpm](https://pnpm.io) with workspaces
- **Framework**: [React](https://react.dev) with TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com) v4
- **UI Components**: [Radix UI](https://www.radix-ui.com)
- **Forms**: [TanStack Form](https://tanstack.com/form)
- **Routing**: [TanStack Router](https://tanstack.com/router)
- **State Management**: [TanStack Query](https://tanstack.com/query)
- **Documentation**: [Storybook](https://storybook.js.org)
- **Build Tool**: [Vite](https://vitejs.dev)

## 🔧 Configuration

### Turborepo

The monorepo uses Turborepo for efficient task orchestration. See `turbo.json` for pipeline configuration.

### pnpm Workspaces

Workspace configuration is defined in `pnpm-workspace.yaml`. Dependencies are managed using the catalog feature for version consistency.

### Package Catalog

All shared dependencies are defined in the catalog section of `pnpm-workspace.yaml` to ensure version consistency across packages.

## 🏃 Development Workflow

1. **Make changes** to any package in `packages/` or `tools/`
2. **Build dependencies**: Turborepo automatically builds dependent packages
3. **Test locally**: Use the docs app to test components
4. **Lint and format**: Run `pnpm lint:fix` and `pnpm format:fix`
5. **Type check**: Run `pnpm typecheck` before committing

## 📖 Documentation

- Component documentation is available through Storybook: `pnpm storybook`
- Each package has its own README with detailed documentation
- API reference and examples are included in package READMEs

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines.

## 📄 License

This monorepo is private and not licensed for public use.

## 🔗 Related Links

- [Turborepo Documentation](https://turbo.build/repo/docs)
- [pnpm Workspaces](https://pnpm.io/workspaces)
- [TanStack Documentation](https://tanstack.com)
- [Radix UI](https://www.radix-ui.com)

---

Built with ❤️ using modern web technologies

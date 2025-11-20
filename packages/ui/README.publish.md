# @repo/ui

A comprehensive React UI component library built with TypeScript, Radix UI, and Tailwind CSS.

## Installation

```bash
npm install @repo/ui
# or
yarn add @repo/ui
# or
pnpm add @repo/ui
```

## Usage

```tsx
import { Button } from '@repo/ui/components/ui';
import { AppLayout } from '@repo/ui/layout';
import { DatePicker } from '@repo/ui/common';

function App() {
  return (
    <AppLayout>
      <Button>Click me</Button>
      <DatePicker />
    </AppLayout>
  );
}
```

## Available Exports

- `@repo/ui` - Main entry point with all exports
- `@repo/ui/components/ui` - UI components (buttons, inputs, etc.)
- `@repo/ui/layout` - Layout components
- `@repo/ui/header` - Header components
- `@repo/ui/forms` - Form components
- `@repo/ui/dialogs` - Dialog components
- `@repo/ui/common` - Common utilities and components
- `@repo/ui/theme` - Theme configuration
- `@repo/ui/hooks` - Custom React hooks
- `@repo/ui/nbars` - Navigation bar components
- `@repo/ui/pages` - Page templates
- `@repo/ui/errors` - Error pages
- `@repo/ui/loaders` - Loading components
- `@repo/ui/empty` - Empty state components

## Peer Dependencies

This library requires the following peer dependencies:

```json
{
  "react": "^19.x",
  "react-dom": "^19.x",
  "tailwindcss": "^3.x",
  "next-themes": "^0.x",
  "@tanstack/react-router": "^1.x"
}
```

## Tailwind Configuration

To use this library, you need to configure Tailwind CSS in your project:

```js
// tailwind.config.js
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@repo/ui/dist/**/*.{js,ts,jsx,tsx}',
  ],
  // ... rest of your config
};
```

## TypeScript

This package includes TypeScript definitions.

## License

MIT

## Repository

[GitHub](https://github.com/Hemath-life/packages)

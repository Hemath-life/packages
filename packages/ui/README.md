# @repo/ui

A comprehensive React component library for building modern, accessible user interfaces with TypeScript, Tailwind CSS, and Radix UI.

## 📦 Installation

This package is part of the monorepo workspace. It's automatically available to apps within the workspace.

```bash
# In your app's package.json
{
  "dependencies": {
    "@repo/ui": "workspace:*"
  }
}
```

## 🎯 Features

- ✅ **TypeScript First**: Full type safety with TypeScript
- 🎨 **Tailwind CSS**: Utility-first styling with Tailwind v4
- ♿ **Accessible**: Built on Radix UI primitives
- 📱 **Responsive**: Mobile-first design approach
- 🔧 **Customizable**: Flexible component APIs
- 🎭 **Form Support**: Integrated with TanStack Form
- 🌍 **i18n Ready**: Internationalization support
- 🎪 **Documented**: Comprehensive Storybook documentation

## 📚 Available Components

### Layouts

```typescript
import {
  AppLayout,
  AuthLayout,
  AuthenticatedLayout,
  Main,
  Section,
} from '@repo/ui/layout';
```

- **AppLayout**: Main application layout wrapper
- **AuthLayout**: Layout for authentication pages
- **AuthenticatedLayout**: Protected layout for authenticated users
- **Main**: Main content container
- **Section**: Reusable section component

### Headers

```typescript
import { PageHeader, SimpleHeader, FormHeader } from '@repo/ui/header';
import type { HeaderAction } from '@repo/ui/header';
```

- **PageHeader**: Full-featured page header with actions
- **SimpleHeader**: Minimal header for simple pages
- **FormHeader**: Header optimized for form pages

### Forms

```typescript
import {
  FormField,
  FormSection,
  SelectField,
  AreaField,
  CheckboxField,
  SwitchField,
  PasswordInput,
  DateField,
  ProfileDropdown,
  SelectDropdown,
} from '@repo/ui/forms';
```

Form components with built-in validation and TanStack Form integration:

- **FormField**: Generic form field wrapper
- **FormSection**: Group related form fields
- **SelectField**: Dropdown select input
- **AreaField**: Textarea input
- **CheckboxField**: Checkbox input
- **SwitchField**: Toggle switch input
- **DateField**: Date picker input
- **PasswordInput**: Password input with show/hide
- **ProfileDropdown**: User profile dropdown
- **SelectDropdown**: Advanced select dropdown

### Dialogs

```typescript
import {
  BaseDialog,
  FormDialog,
  ConfirmationDialog,
  ViewDialog,
  FileUploadDialog,
  SearchDialog,
} from '@repo/ui/dialogs';
import type {
  BaseDialogProps,
  FormDialogProps,
  ConfirmationDialogProps,
  ViewDialogProps,
  FileUploadDialogProps,
  SearchDialogProps,
  SearchItem,
} from '@repo/ui/dialogs';
```

- **BaseDialog**: Base dialog component
- **FormDialog**: Dialog with form support
- **ConfirmationDialog**: Confirmation prompt dialog
- **ViewDialog**: Read-only view dialog
- **FileUploadDialog**: File upload dialog
- **SearchDialog**: Searchable dialog

### Common Components

```typescript
import { /* components */ } from '@repo/ui/common';
```

Utility components for common UI patterns.

### Assets

```typescript
import { /* i18n utilities */ } from '@repo/ui/assets/i18n';
```

Internationalization utilities and helpers.

## 🚀 Usage

### Basic Example

```typescript
import { PageHeader } from '@repo/ui/header';
import { FormField, FormSection } from '@repo/ui/forms';
import { AppLayout } from '@repo/ui/layout';

function MyPage() {
  return (
    <AppLayout>
      <PageHeader
        title="My Page"
        actions={[
          {
            label: 'Save',
            onClick: () => console.log('Save clicked'),
          },
        ]}
      />
      <FormSection title="User Details">
        <FormField
          name="username"
          label="Username"
          placeholder="Enter username"
        />
        <FormField
          name="email"
          label="Email"
          type="email"
          placeholder="Enter email"
        />
      </FormSection>
    </AppLayout>
  );
}
```

### Dialog Example

```typescript
import { ConfirmationDialog } from '@repo/ui/dialogs';

function DeleteButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Delete</button>
      <ConfirmationDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete Item"
        description="Are you sure you want to delete this item?"
        onConfirm={() => {
          // Handle deletion
          setOpen(false);
        }}
      />
    </>
  );
}
```

### Form Example

```typescript
import { useForm } from '@tanstack/react-form';
import { FormField, SelectField, SwitchField } from '@repo/ui/forms';

function MyForm() {
  const form = useForm({
    defaultValues: {
      name: '',
      role: '',
      active: true,
    },
    onSubmit: async ({ value }) => {
      console.log(value);
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <FormField name="name" label="Name" required />
      <SelectField
        name="role"
        label="Role"
        options={[
          { value: 'admin', label: 'Admin' },
          { value: 'user', label: 'User' },
        ]}
      />
      <SwitchField name="active" label="Active" />
      <button type="submit">Submit</button>
    </form>
  );
}
```

## 📖 Package Exports

The package provides granular exports for tree-shaking optimization:

```typescript
// Import everything
import * from '@repo/ui';

// Import specific modules
import { ... } from '@repo/ui/components';
import { ... } from '@repo/ui/components/ui';
import { ... } from '@repo/ui/lib';
import { ... } from '@repo/ui/forms';
import { ... } from '@repo/ui/header';
import { ... } from '@repo/ui/layout';
import { ... } from '@repo/ui/dialogs';
```

## 🎨 Styling

Components use Tailwind CSS for styling. Ensure your app has Tailwind CSS configured:

```typescript
// tailwind.config.js
import uiConfig from '@repo/tailwind-config';

export default {
  ...uiConfig,
  content: [
    './src/**/*.{ts,tsx}',
    '../../packages/ui/src/**/*.{ts,tsx}',
  ],
};
```

## 🔧 Development

```bash
# Install dependencies
pnpm install

# Run in development mode
pnpm dev

# Build the package
pnpm build

# Type check
pnpm typecheck

# Lint
pnpm lint

# Format
pnpm format
```

## 📦 Build Output

The package builds to the `dist/` directory with:
- TypeScript declaration files (`.d.ts`)
- Compiled JavaScript (ESM)

## 🧪 Testing with Storybook

View all components in Storybook:

```bash
# From the root of the monorepo
pnpm storybook
```

Stories are located in `apps/docs/src/stories/`.

## 🎯 Best Practices

1. **Import from specific paths**: Use granular imports for better tree-shaking
   ```typescript
   // Good
   import { FormField } from '@repo/ui/forms';
   
   // Avoid
   import { FormField } from '@repo/ui';
   ```

2. **Use TypeScript types**: Import and use provided types
   ```typescript
   import type { HeaderAction } from '@repo/ui/header';
   ```

3. **Follow composition patterns**: Build complex UIs by composing simple components

4. **Leverage layout components**: Use provided layouts for consistent structure

5. **Accessibility**: All components follow accessibility best practices

## 🐛 Known Issues

- Components require React 18+
- Tailwind CSS v4 is required
- Some components require TanStack Form and TanStack Router peer dependencies

## 🤝 Contributing

See [CONTRIBUTING.md](../../CONTRIBUTING.md) for contribution guidelines.

## 📄 License

Private package - not licensed for public use.

## 🔗 Related Packages

- [@repo/utils](../utils) - Utility functions and helpers
- [@repo/tailwind-config](../../tools/tailwind) - Tailwind CSS configuration
- [@repo/typescript-config](../../tools/typescript) - TypeScript configuration

---

For more information, visit the [Storybook documentation](../../apps/docs).

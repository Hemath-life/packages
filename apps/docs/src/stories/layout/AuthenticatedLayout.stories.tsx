import type { Meta, StoryObj } from "@storybook/react-vite";
import { AuthenticatedLayout } from "@repo/ui/layout";

const meta: Meta<typeof AuthenticatedLayout> = {
  title: "Layouts/AuthenticatedLayout",
  component: AuthenticatedLayout,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "High-level application layout with sidebar, header, and content area. Use the Themes toolbar to preview light, dark, blue, royal, and emerald.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    return (
      <AuthenticatedLayout>
        <main className="p-6 space-y-6">
          <section className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">
              Authenticated Layout
            </h1>
            <p className="text-muted-foreground">
              This is a showcase of the layout shell. Use the theme switcher in
              the Storybook toolbar to try light, dark, blue, royal, and
              emerald.
            </p>
          </section>
        </main>
      </AuthenticatedLayout>
    );
  },
};

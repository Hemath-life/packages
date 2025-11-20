// WHAT THIS IS
// — A preview of the Sign In page exactly as it looks in the product.
// — Safe to click around. It does not connect to real accounts.
// — Use this to review layout, wording, spacing, and overall clarity.

import { SignIn } from "@repo/ui/pages";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";

// RouterShell is a tiny “frame” that lets links render without errors in Storybook.
// You don’t need to do anything with it—it's just here so the screen looks correct.
function RouterShell({ children }: { children: React.ReactNode }) {
  const root = createRootRoute({ component: () => <>{children}</> });
  const index = createRoute({
    getParentRoute: () => root,
    path: "/",
    component: () => <div />,
  });
  const routeTree = root.addChildren([index]);
  const router = createRouter({ routeTree });
  return <RouterProvider router={router} />;
}

const meta: Meta<typeof SignIn> = {
  title: "Pages/Auth/SignIn",
  component: SignIn,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "This is the Sign In page people see before entering the app.\n\nUse this preview to check:\n• Headline and helper text tone\n• Field labels and spacing\n• Primary button label\n• Footer links (Terms, Privacy)\n• Behavior on smaller screens\n\nThis preview is interactive but does not perform real authentication.",
      },
    },
  },
  decorators: [
    (Story) => (
      <RouterShell>
        <Story />
      </RouterShell>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof meta>;

// Default view of the Sign In page
export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "What to look for: Title, helper text, field clarity, button label, and legal links. Try reducing the viewport width to see how the card adapts.",
      },
    },
  },
};

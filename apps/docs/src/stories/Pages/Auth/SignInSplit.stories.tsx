import type { Meta, StoryObj } from "@storybook/react-vite";
import { SignIn2 } from "@repo/ui/pages";
import {
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";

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

const meta: Meta<typeof SignIn2> = {
  title: "Pages/Auth/SignInSplit",
  component: SignIn2,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Split-screen Sign In with a visual panel and a form panel. Use this to review balance between imagery and form, copy tone, and small-screen behavior.",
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

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Check the visual-to-form balance, copy tone, and how the layout adapts when the window becomes narrow.",
      },
    },
  },
};

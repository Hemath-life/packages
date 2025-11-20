import type { Meta, StoryObj } from "@storybook/react-vite";
import { SignUp } from "@repo/ui/pages";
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
  const signIn = createRoute({
    getParentRoute: () => root,
    path: "/sign-in",
    component: () => <div />,
  });
  const routeTree = root.addChildren([index, signIn]);
  const router = createRouter({ routeTree });
  return <RouterProvider router={router} />;
}

const meta: Meta<typeof SignUp> = {
  title: "Pages/Auth/SignUp",
  component: SignUp,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The Sign Up page where new users create an account. Use this to review copy, field clarity, password requirements, and the link to Sign In.",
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
          "Review the title, any helper text, password field clarity, and the link to Sign In. Try a narrow viewport to check responsiveness.",
      },
    },
  },
};

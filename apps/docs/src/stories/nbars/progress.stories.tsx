import type { Meta, StoryObj } from "@storybook/react-vite";
import { NavigationProgress } from "@repo/ui/loaders";
import { Main, AuthenticatedLayout } from "@repo/ui/layout";
import {
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
  Link,
  Outlet,
} from "@tanstack/react-router";
import { HeaderNav } from "@repo/ui/nbars";

// Minimal demo app to drive NavigationProgress via TanStack Router state.
function createDemoRouter(delayMs = 0) {
  const rootRoute = createRootRoute({
    component: () => (
      <AuthenticatedLayout>
        {/* Top progress bar (react-top-loading-bar) */}
        <NavigationProgress />
        {/* App header */}
        <HeaderNav fixed variant="title-first" />
        {/* Main content area */}
        <Main>
          <div className="mx-auto max-w-2xl space-y-4 p-4">
            <nav className="flex gap-3">
              <Link to={("/" as any)} className="underline">
                Home
              </Link>
              <Link to={("/slow" as any)} className="underline">
                Slow Page
              </Link>
            </nav>
            <Outlet />
          </div>
        </Main>
      </AuthenticatedLayout>
    ),
  });

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => (
      <div>
        <h2 className="text-xl font-semibold">Home</h2>
        <p className="text-sm text-muted-foreground">
          Navigate to Slow Page to see the top progress bar animate during
          navigation.
        </p>
      </div>
    ),
  });

  const slowRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/slow",
    // Simulate network work so router state is 'pending'
    loader: async () => {
      if (delayMs > 0) {
        await new Promise((r) => setTimeout(r, delayMs));
      }
      return null;
    },
    component: () => (
      <div>
        <h2 className="text-xl font-semibold">Slow Page</h2>
        <p className="text-sm text-muted-foreground">
          This page used a loader with a small delay to trigger the progress
          bar during navigation.
        </p>
      </div>
    ),
  });

  const routeTree = rootRoute.addChildren([indexRoute, slowRoute]);
  return createRouter({ routeTree });
}

const meta: Meta<typeof NavigationProgress> = {
  title: "Navbar/NavigationProgress",
  component: NavigationProgress,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Top loading bar that reflects TanStack Router navigation state. Demonstrated inside the app header layout. It starts when the router status is 'pending' and completes when idle.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {
  name: "Idle (no navigation)",
  render: () => {
    const router = createDemoRouter(0);
    return <RouterProvider router={router} />;
  },
};

export const PendingOnNavigate: Story = {
  name: "Shows during pending navigation",
  render: () => {
    const router = createDemoRouter(1200);
    return <RouterProvider router={router} />;
  },
};

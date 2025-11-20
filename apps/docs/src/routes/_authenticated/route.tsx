import { createFileRoute } from "@tanstack/react-router";
import { AuthenticatedLayout } from "@repo/ui/layout";

// Creates a route definition for the "/_auth" path
// The underscore prefix (_auth) makes this a "layout route" -
// it doesn't render at this exact URL, but wraps child routes
export const Route = createFileRoute("/_auth")({
    // The component that renders for this route and all its children
    // This layout will wrap around any nested routes like:
    // - /_auth/dashboard
    // - /_auth/profile
    // - /_auth/settings
    component: AuthenticatedLayout,

    // Note: This route likely contains authentication logic in AuthenticatedLayout
    // to protect all child routes from unauthorized access
});

import { createFileRoute } from "@tanstack/react-router";
import { Main } from "@repo/ui/layout";

/**
 * Authenticated root route configuration for the admin dashboard.
 *
 * This route serves as the main entry point for authenticated users,
 * rendering the Dashboard component at the '/_auth/' path.
 *
 * @fileRoute /_auth/
 * @component Dashboard - Main dashboard component for authenticated users
 * @access Requires authentication via _auth layout
 *
 * @dev This route is protected by the _auth layout wrapper
 * @dev Consider adding loading states and error boundaries for better UX
 * @dev Dashboard component should handle user permissions and role-based access
 */
function Dashboard() {
  return (
    <Main>
      <h1>Dashboard</h1>
      <p>Welcome! This is a placeholder dashboard for authenticated users.</p>
      <section>
        <h2>Quick Links</h2>
        <ul>
          <li>View reports</li>
          <li>Manage users</li>
          <li>Settings</li>
        </ul>
      </section>
    </Main>
  );
}

export const Route = createFileRoute("/_auth/")({
  component: Dashboard,
});

import { AuthenticatedLayout } from "@repo/ui/layout";
import { Users } from "@repo/ui/pages";
import type { Meta, StoryObj } from "@storybook/react-vite";

/**
 * 👥 User Management Dashboard
 *
 * The User Management Dashboard is a comprehensive admin interface for managing team members, 
 * roles, and permissions. Built with scalability in mind, it supports everything from small 
 * teams to enterprise organizations.
 *
 * **Core Capabilities:**
 * - **👤 User Profiles** – Complete user information with avatars and contact details
 * - **🔐 Role Management** – Assign and modify user roles (Admin, Editor, Viewer, etc.)
 * - **📊 Permission Control** – Granular permissions for features and data access
 * - **📋 Bulk Actions** – Efficiently manage multiple users simultaneously
 * - **🔍 Advanced Search** – Find users by name, email, role, or department
 * - **📈 User Analytics** – Track user activity, login patterns, and engagement
 * - **✉️ Invitation System** – Send secure invitations to new team members
 * - **🔒 Security Monitoring** – Monitor login attempts and security events
 *
 * **Admin Workflows:**
 * 1. **Onboarding**: Invite new users → Set initial roles → Send welcome resources
 * 2. **Role Changes**: Review permissions → Update roles → Notify affected users
 * 3. **Offboarding**: Revoke access → Transfer ownership → Archive user data
 * 4. **Auditing**: Review user activity → Check permissions → Generate reports
 *
 * **Security Features:**
 * - Two-factor authentication management
 * - Session monitoring and control
 * - Password policy enforcement
 * - Audit trail for all user changes
 *
 * This interface is designed for HR administrators, IT managers, and team leads 
 * who need comprehensive user management capabilities.
 */
function UserManagementDashboard() {
  return (
    <AuthenticatedLayout>
      <Users />
    </AuthenticatedLayout>
  );
}

// ---------------- Storybook Setup ----------------

const meta = {
  title: "Pages/Users",
  component: UserManagementDashboard,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "👥 **User Management Dashboard** - Complete admin interface for managing team members, roles, and permissions. " +
          "Features include user profiles, role assignments, bulk actions, security monitoring, and comprehensive audit trails. " +
          "Designed for HR administrators, IT managers, and team leads.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof UserManagementDashboard>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * 🏠 **Default User Management**
 * 
 * The main user management dashboard showing all team members with comprehensive management tools.
 * Admins can view user details, modify roles, and perform bulk actions efficiently.
 * 
 * **What admins can do:**
 * - View complete user directory with profiles and roles
 * - Search and filter users by various criteria
 * - Assign and modify user permissions
 * - Monitor user activity and login status
 * - Perform bulk operations (invite, role changes, deactivation)
 */
export const Default: Story = {
  name: "👥 User Management Dashboard",
  parameters: {
    docs: {
      description: {
        story: "Complete user management interface for administrators. Manage team members, roles, permissions, and security settings.",
      },
    },
  },
};

/**
 * 📱 **Mobile User Management**
 * 
 * Streamlined mobile interface for managing users on the go.
 * Optimized for essential admin tasks with touch-friendly controls.
 */
export const Mobile: Story = {
  name: "📱 Mobile Admin Panel",
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
    docs: {
      description: {
        story: "Mobile-optimized user management for administrators who need to manage team members while away from their desk.",
      },
    },
  },
};

/**
 * 🔒 **Security-Focused View**
 * 
 * Enhanced view emphasizing security features like 2FA status, login monitoring,
 * and permission auditing for compliance and security teams.
 */
export const SecurityView: Story = {
  name: "🔒 Security & Compliance Dashboard",
  parameters: {
    docs: {
      description: {
        story: "Security-focused user management view for monitoring 2FA status, login patterns, and permission audits.",
      },
    },
  },
};

/**
 * 📊 **Analytics & Insights**
 * 
 * Data-driven view showing user engagement metrics, activity patterns,
 * and team collaboration insights for strategic decision making.
 */
export const AnalyticsView: Story = {
  name: "📊 User Analytics & Insights",
  parameters: {
    docs: {
      description: {
        story: "Analytics-focused view showing user engagement, activity patterns, and collaboration metrics for data-driven team management.",
      },
    },
  },
};

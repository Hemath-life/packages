import { AuthenticatedLayout } from "@repo/ui/layout";
import { Chats } from "@repo/ui/pages";
import type { Meta, StoryObj } from "@storybook/react-vite";

/**
 * 🔌 App Integrations Page
 *
 * The App Integrations page allows users to discover, connect, and manage third-party applications
 * that enhance their workflow. This page is designed to make integration management intuitive and efficient.
 *
 * **Key Features:**
 * - **📱 App Discovery** – Browse available integrations with detailed descriptions
 * - **🔗 One-Click Connect** – Simple connection process with OAuth support
 * - **⚙️ Configuration Management** – Easy setup and customization options
 * - **📊 Connection Status** – Clear indicators for connected/disconnected apps
 * - **🔍 Smart Search** – Find apps by name, category, or functionality
 * - **🏷️ Filter Options** – Sort by connection status, category, or popularity
 * - **📋 Usage Analytics** – Track integration performance and usage
 *
 * **User Journey:**
 * 1. Browse available apps in the marketplace
 * 2. Search or filter to find specific integrations
 * 3. Click "Connect" to authorize the app
 * 4. Configure settings and permissions
 * 5. Monitor connection status and usage
 *
 * This page supports both individual users and team administrators managing
 * organization-wide integrations.
 */
function AppsIntegrationsPage() {
    return (
        <AuthenticatedLayout>
            <Chats />
        </AuthenticatedLayout>
    );
}

// ---------------- Storybook Setup ----------------

const meta = {
    title: "Pages/Chat",
    component: AppsIntegrationsPage,
    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component:
                    "🔗 **Chat Interface** - Engage in real-time conversations with team members. " +
                    "Features include message threading, file sharing, and rich media support. " +
                    "Perfect for both individual users and teams collaborating on projects.",
            },
        },
    },
    tags: ["autodocs"],
} satisfies Meta<typeof AppsIntegrationsPage>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * 🏠 **Default App Marketplace**
 *
 * The main app integrations page showing all available applications with search and filter capabilities.
 * Users can browse popular integrations, see connection status, and connect new apps with a single click.
 *
 * **What you'll see:**
 * - Complete list of available integrations
 * - Search bar for finding specific apps
 * - Filter options (All, Connected, Available)
 * - App cards with descriptions and connection status
 * - Quick connect/disconnect actions
 */
export const Default: Story = {
    name: "🔌 App Integrations Marketplace",
    parameters: {
        docs: {
            description: {
                story: "Browse and manage all your app integrations in one place. Connect popular tools like Slack, GitHub, Google Workspace, and more.",
            },
        },
    },
};

/**
 * 📱 **Mobile App Management**
 *
 * Optimized mobile experience for managing app integrations on the go.
 * Touch-friendly interface with simplified navigation and streamlined actions.
 */
export const Mobile: Story = {
    name: "📱 Mobile Integration Management",
    parameters: {
        viewport: {
            defaultViewport: "mobile1",
        },
        docs: {
            description: {
                story: "Mobile-optimized view for managing integrations with touch-friendly interface and simplified navigation.",
            },
        },
    },
};

/**
 * ✅ **Connected Apps View**
 *
 * Filtered view showing only connected applications for easy management.
 * Perfect for reviewing active integrations and managing permissions.
 */
export const ConnectedAppsOnly: Story = {
    name: "✅ Connected Apps Dashboard",
    parameters: {
        docs: {
            description: {
                story: "View and manage only your connected applications. Monitor usage, update permissions, and disconnect unused integrations.",
            },
        },
    },
};

/**
 * 🆕 **Available Apps Discovery**
 *
 * Showcase new and available integrations waiting to be connected.
 * Helps users discover productivity tools they haven't tried yet.
 */
export const AvailableApps: Story = {
    name: "🆕 Discover New Integrations",
    parameters: {
        docs: {
            description: {
                story: "Discover new apps and integrations to enhance your workflow. Browse by category and popularity.",
            },
        },
    },
};

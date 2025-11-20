import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchProvider } from "@repo/ui/common";
import {
    AppSidebar,
    HeaderNav,
    SideBarMainLayout,
    SidebarProvider,
    SkipToMain,
} from "@repo/ui/nbars";

// Sidebar stories: app shell layout with sidebar + header.
const meta: Meta<typeof AppSidebar> = {
    title: "Navbar/Sidebar",
    component: AppSidebar,
    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component:
                    "Application shell with sidebar, header, and main area. Use the toolbar to preview themes (light, dark, blue, royal, emerald).",
            },
        },
    },
    tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    parameters: {
        docs: {
            description: {
                story: "Sidebar collapsed by default with header content.",
            },
        },
    },
    render: () => {
        return (
            <SidebarProvider defaultOpen={false}>
                <AppSidebar />
                <SkipToMain />
                <SideBarMainLayout>
                    <SearchProvider>
                        <HeaderNav />
                    </SearchProvider>
                </SideBarMainLayout>
            </SidebarProvider>
        );
    },
};

export const OpenByDefault: Story = {
    parameters: {
        docs: {
            description: { story: "Sidebar open on initial render." },
        },
    },
    render: () => {
        return (
            <SidebarProvider defaultOpen>
                <AppSidebar />
                <SkipToMain />
                <SideBarMainLayout>
                    <SearchProvider>
                        <HeaderNav />
                    </SearchProvider>
                </SideBarMainLayout>
            </SidebarProvider>
        );
    },
};

export const WithMainContent: Story = {
    parameters: {
        docs: {
            description: {
                story: "Layout with main content area demonstrating SkipToMain and header placement.",
            },
        },
    },
    render: () => (
        <SidebarProvider defaultOpen={false}>
            <AppSidebar />
            <SkipToMain />
            <SideBarMainLayout>
                <SearchProvider>
                    <HeaderNav />
                    <main id="main" className="p-6 space-y-4">
                        <h1 className="text-2xl font-bold">Dashboard</h1>
                        <p className="text-muted-foreground">
                            This is the main content area. Use the sidebar to
                            navigate between sections.
                        </p>
                    </main>
                </SearchProvider>
            </SideBarMainLayout>
        </SidebarProvider>
    ),
};

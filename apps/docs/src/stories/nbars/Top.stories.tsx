import { AppLayout, Main, Section } from "@repo/ui/layout";
import {
    TopBar,
    FloatingTopBar,
    StickyTopBar,
    StaticTopBar,
    GlassTopBar,
    ReusableLogo,
    type NavLink,
    type TopBarAction,
} from "@repo/ui/nbars";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { User, LogIn, UserPlus } from "lucide-react";

// Sample data for stories
const sampleNavLinks: NavLink[] = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
];

const sampleActions: TopBarAction[] = [
    {
        label: "Sign In",
        href: "/auth/signin",
        variant: "outline",
        icon: <LogIn className="h-4 w-4" />,
    },
    {
        label: "Get Started",
        href: "/auth/signup",
        variant: "default",
        icon: <UserPlus className="h-4 w-4" />,
    },
];

const meta: Meta<typeof TopBar> = {
    title: "Navbar/TopBar (Reusable)",
    component: TopBar,
    tags: ["autodocs"],
    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component:
                    "A highly reusable TopBar component system with multiple variants and full customization options. Supports floating, sticky, static, and glass variants with configurable logos, navigation links, and actions.",
            },
        },
    },
    argTypes: {
        navLinks: {
            control: "object",
            description: "Array of navigation links",
            table: {
                type: { summary: "NavLink[]" },
                defaultValue: { summary: "[]" },
            },
        },
        actions: {
            control: "object",
            description: "Array of action buttons",
            table: {
                type: { summary: "TopBarAction[]" },
                defaultValue: { summary: "[]" },
            },
        },
        showThemeToggle: {
            control: "boolean",
            description: "Show theme toggle button",
            table: {
                defaultValue: { summary: "true" },
            },
        },
        showMobileMenu: {
            control: "boolean",
            description: "Show mobile hamburger menu",
            table: {
                defaultValue: { summary: "true" },
            },
        },
        variant: {
            control: { type: "select" },
            options: ["fixed", "sticky", "static"],
            description: "Positioning variant",
            table: {
                defaultValue: { summary: "fixed" },
            },
        },
        rounded: {
            control: "boolean",
            description: "Apply rounded corners",
            table: {
                defaultValue: { summary: "true" },
            },
        },
        bordered: {
            control: "boolean",
            description: "Show border",
            table: {
                defaultValue: { summary: "true" },
            },
        },
        blur: {
            control: "boolean",
            description: "Apply backdrop blur effect",
            table: {
                defaultValue: { summary: "false" },
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default TopBar Story
export const Default: Story = {
    args: {
        navLinks: sampleNavLinks,
        actions: sampleActions,
        showThemeToggle: true,
        showMobileMenu: true,
        variant: "fixed",
        rounded: true,
        bordered: true,
        blur: false,
    },
    render: (args) => (
        <AppLayout>
            <TopBar {...args} />
            <Main>
                <Section className="mt-20 pt-8">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-3xl font-bold mb-6">
                            Default TopBar
                        </h1>
                        <p className="text-lg mb-4">
                            This is the default TopBar configuration with
                            standard fixed positioning, rounded corners, and
                            border styling.
                        </p>
                        <div className="space-y-4 text-muted-foreground">
                            <p>Features demonstrated:</p>
                            <ul className="list-disc list-inside space-y-2">
                                <li>Configurable navigation links</li>
                                <li>Action buttons (Sign In, Get Started)</li>
                                <li>Theme toggle switch</li>
                                <li>Mobile responsive menu</li>
                                <li>Fixed positioning</li>
                            </ul>
                        </div>
                        <div className="h-[100vh] flex items-center justify-center border rounded-lg mt-8">
                            <div className="text-center">
                                <h3 className="text-xl font-semibold mb-2">
                                    Scroll Test Area
                                </h3>
                                <p className="text-muted-foreground">
                                    The TopBar remains fixed at the top while
                                    scrolling
                                </p>
                            </div>
                        </div>
                    </div>
                </Section>
            </Main>
        </AppLayout>
    ),
};

// Floating TopBar Story
export const Floating: Story = {
    args: {
        navLinks: sampleNavLinks,
        actions: sampleActions,
        showThemeToggle: true,
        variant: "fixed",
        rounded: true,
        bordered: true,
        blur: true,
        className:
            "top-6 inset-x-4 bg-background/80 backdrop-blur-sm border border-border max-w-screen-xl mx-auto rounded-full",
    },
    render: (args) => (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-900 dark:to-slate-800">
            <FloatingTopBar {...args} />
            <Main>
                <Section className="pt-24">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-3xl font-bold mb-6">
                            Floating TopBar
                        </h1>
                        <p className="text-lg mb-4">
                            A floating navbar with glassmorphism effect, perfect
                            for modern landing pages.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                            <div className="p-6 bg-white/50 dark:bg-black/20 backdrop-blur-sm rounded-xl border border-white/20">
                                <h3 className="font-semibold mb-2">Features</h3>
                                <ul className="space-y-1 text-sm">
                                    <li>• Floating appearance</li>
                                    <li>• Backdrop blur effect</li>
                                    <li>• Rounded corners</li>
                                    <li>• Semi-transparent background</li>
                                </ul>
                            </div>
                            <div className="p-6 bg-white/50 dark:bg-black/20 backdrop-blur-sm rounded-xl border border-white/20">
                                <h3 className="font-semibold mb-2">
                                    Use Cases
                                </h3>
                                <ul className="space-y-1 text-sm">
                                    <li>• Landing pages</li>
                                    <li>• Portfolio sites</li>
                                    <li>• Marketing pages</li>
                                    <li>• Modern web apps</li>
                                </ul>
                            </div>
                        </div>
                        <div className="h-[80vh] mt-12"></div>
                    </div>
                </Section>
            </Main>
        </div>
    ),
};

// Sticky TopBar Story
export const Sticky: Story = {
    args: {
        navLinks: [
            { label: "Dashboard", href: "/dashboard" },
            { label: "Analytics", href: "/analytics" },
            { label: "Reports", href: "/reports" },
            { label: "Settings", href: "/settings" },
        ],
        actions: [
            {
                label: "Profile",
                onClick: () => alert("Profile clicked"),
                variant: "ghost",
                icon: <User className="h-4 w-4" />,
            },
        ],
        showThemeToggle: true,
        variant: "sticky",
        rounded: false,
        bordered: true,
        className:
            "top-0 inset-x-0 bg-background/60  backdrop-blur-md   border-b border-border",
    },
    render: (args) => (
        <div className="min-h-screen">
            <StickyTopBar {...args} />
            <Main>
                <Section className="pt-4">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-3xl font-bold mb-6">
                            Sticky TopBar
                        </h1>
                        <p className="text-lg mb-4">
                            Perfect for dashboards and admin interfaces where
                            the navbar should stick to the top when scrolling.
                        </p>

                        <div className="space-y-8 mt-8">
                            {Array.from({ length: 10 }, (_, i) => (
                                <div key={i} className="p-6 border rounded-lg">
                                    <h3 className="text-xl font-semibold mb-2">
                                        Section {i + 1}
                                    </h3>
                                    <p className="text-muted-foreground">
                                        This is content section {i + 1}. Scroll
                                        down to see how the sticky navbar
                                        behaves. It will stick to the top of the
                                        viewport once it reaches it.
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </Section>
            </Main>
        </div>
    ),
};

// Static TopBar Story
export const Static: Story = {
    args: {
        navLinks: sampleNavLinks,
        actions: sampleActions,
        showThemeToggle: false,
        variant: "static",
        rounded: false,
        bordered: false,
        className: "relative inset-x-0 bg-transparent",
    },
    render: (args) => (
        <div className="min-h-screen">
            <StaticTopBar {...args} />
            <Main>
                <Section>
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-3xl font-bold mb-6">
                            Static TopBar
                        </h1>
                        <p className="text-lg mb-4">
                            A static navbar that flows with the document,
                            perfect for simple layouts where you don't need
                            fixed positioning.
                        </p>

                        <div className="mt-8 space-y-6">
                            <div className="p-6 bg-muted rounded-lg">
                                <h3 className="font-semibold mb-2">
                                    When to use Static TopBar:
                                </h3>
                                <ul className="space-y-1 text-sm">
                                    <li>• Simple landing pages</li>
                                    <li>• Documentation sites</li>
                                    <li>• Blogs</li>
                                    <li>
                                        • When you don't want overlapping
                                        content
                                    </li>
                                </ul>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {Array.from({ length: 6 }, (_, i) => (
                                    <div
                                        key={i}
                                        className="p-4 border rounded-lg"
                                    >
                                        <h4 className="font-medium mb-2">
                                            Card {i + 1}
                                        </h4>
                                        <p className="text-sm text-muted-foreground">
                                            Sample content to demonstrate static
                                            layout behavior.
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </Section>
            </Main>
        </div>
    ),
};

// Glass TopBar Story
export const Glass: Story = {
    args: {
        navLinks: sampleNavLinks,
        actions: sampleActions,
        showThemeToggle: true,
        variant: "fixed",
        rounded: true,
        bordered: true,
        blur: true,
        shadow: true,
        className:
            "top-4 inset-x-4 bg-background/60 backdrop-blur-md border border-white/20 shadow-lg max-w-screen-xl mx-auto rounded-2xl",
    },
    render: (args) => (
        <div
            className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900"
            style={{
                backgroundImage: `
                    radial-gradient(circle at 25% 25%, rgba(147, 197, 253, 0.3) 0%, transparent 50%),
                    radial-gradient(circle at 75% 75%, rgba(196, 181, 253, 0.3) 0%, transparent 50%)
                `,
            }}
        >
            <GlassTopBar {...args} />
            <Main>
                <Section className="pt-24">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-3xl font-bold mb-6">
                            Glass TopBar
                        </h1>
                        <p className="text-lg mb-4">
                            Premium glassmorphism design with enhanced blur,
                            shadows, and transparency effects.
                        </p>

                        <div className="mt-8 space-y-8">
                            <div className="p-8 bg-white/30 dark:bg-black/20 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl">
                                <h3 className="text-xl font-semibold mb-4">
                                    Glass Design Features
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="font-medium mb-2">
                                            Visual Effects
                                        </h4>
                                        <ul className="text-sm space-y-1 text-muted-foreground">
                                            <li>• Strong backdrop blur</li>
                                            <li>
                                                • Semi-transparent background
                                            </li>
                                            <li>
                                                • Subtle border with
                                                transparency
                                            </li>
                                            <li>• Drop shadow for depth</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-medium mb-2">
                                            Perfect For
                                        </h4>
                                        <ul className="text-sm space-y-1 text-muted-foreground">
                                            <li>• Premium applications</li>
                                            <li>• Creative portfolios</li>
                                            <li>• Modern SaaS platforms</li>
                                            <li>• Design-focused websites</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {Array.from({ length: 6 }, (_, i) => (
                                    <div
                                        key={i}
                                        className="p-6 bg-white/20 dark:bg-black/10 backdrop-blur-sm rounded-xl border border-white/20"
                                    >
                                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl mb-4"></div>
                                        <h4 className="font-semibold mb-2">
                                            Feature {i + 1}
                                        </h4>
                                        <p className="text-sm text-muted-foreground">
                                            Glass morphism cards blend
                                            seamlessly with the glass navbar
                                            design.
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </Section>
            </Main>
        </div>
    ),
};

// Custom Logo Story
export const CustomLogo: Story = {
    args: {
        logo: (
            <ReusableLogo
                text="MyBrand"
                className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent"
            />
        ),
        navLinks: sampleNavLinks,
        actions: sampleActions,
        showThemeToggle: true,
        variant: "fixed",
        rounded: true,
        bordered: true,
    },
    render: (args) => (
        <AppLayout>
            <TopBar {...args} />
            <Main>
                <Section className="mt-20 pt-8">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-3xl font-bold mb-6">
                            Custom Logo Example
                        </h1>
                        <p className="text-lg mb-4">
                            Demonstrates how to use a custom logo with gradient
                            text styling.
                        </p>
                        <div className="p-6 border rounded-lg">
                            <h3 className="font-semibold mb-2">
                                Logo Options:
                            </h3>
                            <ul className="space-y-1 text-sm text-muted-foreground">
                                <li>• Text-based logos</li>
                                <li>• Image logos</li>
                                <li>• SVG logos</li>
                                <li>• Custom React components</li>
                            </ul>
                        </div>
                    </div>
                </Section>
            </Main>
        </AppLayout>
    ),
};

// No Theme Toggle Story
export const NoThemeToggle: Story = {
    args: {
        navLinks: sampleNavLinks,
        actions: sampleActions,
        showThemeToggle: false,
        showMobileMenu: true,
    },
    render: (args) => (
        <AppLayout>
            <TopBar {...args} />
            <Main>
                <Section className="mt-20 pt-8">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-3xl font-bold mb-6">
                            No Theme Toggle
                        </h1>
                        <p className="text-lg mb-4">
                            TopBar without theme toggle button for applications
                            with fixed themes.
                        </p>
                    </div>
                </Section>
            </Main>
        </AppLayout>
    ),
};

import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@repo/ui/components/ui/button";
import { Badge } from "@repo/ui/components/ui/badge";
import { ViewDialog } from "@repo/ui/dialogs";

/**
 * ViewDialog is designed for displaying read-only content with optional scrolling.
 * Perfect for showing details, previews, or any content that doesn't require user interaction.
 */
const meta: Meta = {
    title: "Components/Dialogs/ViewDialog",
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    argTypes: {
        title: {
            control: { type: "text" },
            description: "Dialog title",
        },
        description: {
            control: { type: "text" },
            description: "Optional dialog description",
        },
        size: {
            control: { type: "select" },
            options: ["sm", "md", "lg", "xl", "full"],
            description: "Dialog size",
        },
        showCloseButton: {
            control: { type: "boolean" },
            description: "Show close button in top-right corner",
        },
        scrollable: {
            control: { type: "boolean" },
            description: "Enable scrolling for long content",
        },
        maxHeight: {
            control: { type: "text" },
            description: "Maximum height CSS class",
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Basic view dialog with simple content
 */
export const Default: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);

        return (
            <>
                <Button onClick={() => setOpen(true)}>View Details</Button>
                <ViewDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Item Details"}
                    description={args.description}
                    size={args.size || "md"}
                    showCloseButton={args.showCloseButton !== false}
                    scrollable={args.scrollable !== false}
                    maxHeight={args.maxHeight}
                >
                    <div className="space-y-4">
                        <div>
                            <h3 className="text-lg font-semibold">Overview</h3>
                            <p className="text-muted-foreground">
                                This is a simple view dialog that displays
                                read-only information. It's perfect for showing
                                details without requiring user interaction.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-2">
                                Status
                            </h3>
                            <Badge variant="default">Active</Badge>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-2">
                                Properties
                            </h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <strong>Created:</strong> 2024-01-15
                                </div>
                                <div>
                                    <strong>Modified:</strong> 2024-01-20
                                </div>
                                <div>
                                    <strong>Type:</strong> Document
                                </div>
                                <div>
                                    <strong>Size:</strong> 2.5 MB
                                </div>
                            </div>
                        </div>
                    </div>
                </ViewDialog>
            </>
        );
    },
    args: {
        title: "Item Details",
        description: "View detailed information about this item.",
        size: "md",
        showCloseButton: true,
        scrollable: true,
        maxHeight: "max-h-[80vh]",
    },
};

/**
 * View dialog with long scrollable content
 */
export const LongContent: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);

        return (
            <>
                <Button onClick={() => setOpen(true)}>View Long Article</Button>
                <ViewDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Article Preview"}
                    description={args.description}
                    size="lg"
                    showCloseButton={true}
                    scrollable={true}
                    maxHeight="max-h-[70vh]"
                >
                    <div className="space-y-6">
                        <div>
                            <h1 className="text-2xl font-bold mb-4">
                                The Future of Web Development
                            </h1>
                            <p className="text-muted-foreground mb-4">
                                Published on January 15, 2024 • 5 min read
                            </p>
                        </div>

                        <div className="prose max-w-none">
                            <h2 className="text-xl font-semibold mb-3">
                                Introduction
                            </h2>
                            <p className="mb-4">
                                Web development has evolved significantly over
                                the past decade. From simple static websites to
                                complex web applications, the landscape
                                continues to change at a rapid pace.
                            </p>

                            <h2 className="text-xl font-semibold mb-3">
                                Current Trends
                            </h2>
                            <p className="mb-4">
                                Today's web development focuses on performance,
                                accessibility, and user experience. Modern
                                frameworks and tools have made it easier to
                                build sophisticated applications that run
                                smoothly across all devices.
                            </p>

                            <h2 className="text-xl font-semibold mb-3">
                                Key Technologies
                            </h2>
                            <ul className="list-disc list-inside mb-4 space-y-1">
                                <li>
                                    React and Next.js for frontend development
                                </li>
                                <li>TypeScript for type safety</li>
                                <li>Tailwind CSS for styling</li>
                                <li>GraphQL for API development</li>
                                <li>
                                    Serverless computing for backend services
                                </li>
                            </ul>

                            <h2 className="text-xl font-semibold mb-3">
                                Looking Ahead
                            </h2>
                            <p className="mb-4">
                                The future of web development looks bright with
                                emerging technologies like WebAssembly,
                                Progressive Web Apps, and AI-powered development
                                tools.
                            </p>

                            {/* Generate more content for scrolling */}
                            {Array.from({ length: 10 }, (_, i) => (
                                <div key={i} className="mb-4">
                                    <h3 className="text-lg font-medium mb-2">
                                        Section {i + 1}
                                    </h3>
                                    <p>
                                        Lorem ipsum dolor sit amet, consectetur
                                        adipiscing elit. Sed do eiusmod tempor
                                        incididunt ut labore et dolore magna
                                        aliqua. Ut enim ad minim veniam, quis
                                        nostrud exercitation ullamco laboris
                                        nisi ut aliquip ex ea commodo consequat.
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </ViewDialog>
            </>
        );
    },
    args: {
        title: "Article Preview",
        description: "Read the full article content.",
    },
};

/**
 * Full screen view dialog
 */
export const FullScreen: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);

        return (
            <>
                <Button onClick={() => setOpen(true)}>View Full Screen</Button>
                <ViewDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Dashboard Overview"}
                    description={args.description}
                    size="full"
                    showCloseButton={true}
                    scrollable={true}
                >
                    <div className="h-full space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-card p-6 rounded-lg border">
                                <h3 className="text-lg font-semibold mb-2">
                                    Total Users
                                </h3>
                                <p className="text-3xl font-bold text-blue-600">
                                    12,543
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    +12% from last month
                                </p>
                            </div>
                            <div className="bg-card p-6 rounded-lg border">
                                <h3 className="text-lg font-semibold mb-2">
                                    Revenue
                                </h3>
                                <p className="text-3xl font-bold text-green-600">
                                    $45,231
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    +8% from last month
                                </p>
                            </div>
                            <div className="bg-card p-6 rounded-lg border">
                                <h3 className="text-lg font-semibold mb-2">
                                    Orders
                                </h3>
                                <p className="text-3xl font-bold text-purple-600">
                                    3,847
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    +15% from last month
                                </p>
                            </div>
                        </div>

                        <div className="bg-card p-6 rounded-lg border">
                            <h3 className="text-lg font-semibold mb-4">
                                Recent Activity
                            </h3>
                            <div className="space-y-3">
                                {Array.from({ length: 8 }, (_, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center justify-between py-2 border-b border-border last:border-b-0"
                                    >
                                        <div>
                                            <p className="font-medium">
                                                User Action {i + 1}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                Description of the action taken
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium">
                                                2 hours ago
                                            </p>
                                            <Badge variant="outline">
                                                Completed
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </ViewDialog>
            </>
        );
    },
    args: {
        title: "Dashboard Overview",
        description: "Complete dashboard view with all metrics and activity.",
    },
};

/**
 * View dialog without close button
 */
export const NoCloseButton: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);

        return (
            <>
                <Button onClick={() => setOpen(true)}>
                    View (No Close Button)
                </Button>
                <ViewDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Modal Content"}
                    description={args.description}
                    size="md"
                    showCloseButton={false}
                    scrollable={false}
                >
                    <div className="space-y-4">
                        <p>
                            This dialog doesn't have a close button in the
                            corner. Users can still close it by clicking outside
                            or pressing Escape.
                        </p>
                        <div className="flex justify-end">
                            <Button onClick={() => setOpen(false)}>
                                Close
                            </Button>
                        </div>
                    </div>
                </ViewDialog>
            </>
        );
    },
    args: {
        title: "Modal Content",
        description: "This modal has no close button in the header.",
        showCloseButton: false,
    },
};

/**
 * Non-scrollable content
 */
export const NonScrollable: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);

        return (
            <>
                <Button onClick={() => setOpen(true)}>Fixed Height</Button>
                <ViewDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Fixed Content"}
                    description={args.description}
                    size="md"
                    showCloseButton={true}
                    scrollable={false}
                    maxHeight="h-96"
                >
                    <div className="space-y-4">
                        <p>
                            This content has a fixed height and won't scroll.
                            It's useful for content that should fit within a
                            specific area.
                        </p>
                        <div className="bg-muted p-4 rounded">
                            <p className="font-medium">Important Notice</p>
                            <p className="text-sm">
                                This is a fixed-height content area that
                                maintains its dimensions.
                            </p>
                        </div>
                    </div>
                </ViewDialog>
            </>
        );
    },
    args: {
        title: "Fixed Content",
        description: "This content has a fixed height.",
        scrollable: false,
    },
};

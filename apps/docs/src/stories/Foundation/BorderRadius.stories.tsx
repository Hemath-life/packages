import type { Meta, StoryObj } from "@storybook/react-vite";

/**
 * Radius Scale Component
 */
const RadiusScale = ({
    radiuses,
}: {
    radiuses: Array<{
        name: string;
        value: string;
        className: string;
        description: string;
    }>;
}) => {
    return (
        <div className="space-y-4">
            {radiuses.map(({ name, value, className, description }) => (
                <div
                    key={name}
                    className="flex items-center gap-4 p-4 border border-border rounded-lg"
                >
                    <div className="w-20 text-sm font-medium">{name}</div>
                    <div className="flex gap-4 items-center flex-1">
                        <div className={`w-16 h-16 bg-primary ${className}`} />
                        <div
                            className={`w-24 h-12 bg-secondary ${className}`}
                        />
                        <div className={`w-32 h-8 bg-accent ${className}`} />
                    </div>
                    <div className="text-right space-y-1 min-w-0">
                        <div className="text-sm font-medium">{value}</div>
                        <code className="text-xs text-muted-foreground block">
                            {className}
                        </code>
                        <p className="text-xs text-muted-foreground">
                            {description}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};

/**
 * Semantic Radius Examples
 */
const SemanticRadiusExamples = () => {
    const examples = [
        {
            name: "Small",
            className: "rounded-sm",
            value: "calc(var(--radius) - 4px)",
            description: "Small elements like badges, tags",
            element: (
                <div className="w-16 h-8 bg-primary rounded-sm flex items-center justify-center text-white text-xs">
                    Badge
                </div>
            ),
        },
        {
            name: "Medium",
            className: "rounded-md",
            value: "calc(var(--radius) - 2px)",
            description: "Standard buttons, inputs, cards",
            element: (
                <div className="w-24 h-10 bg-primary rounded-md flex items-center justify-center text-white text-sm">
                    Button
                </div>
            ),
        },
        {
            name: "Large",
            className: "rounded-lg",
            value: "var(--radius)",
            description: "Larger cards, modals, panels",
            element: (
                <div className="w-32 h-16 bg-primary rounded-lg flex items-center justify-center text-white">
                    Card
                </div>
            ),
        },
        {
            name: "Extra Large",
            className: "rounded-xl",
            value: "calc(var(--radius) + 4px)",
            description: "Heroes, major containers",
            element: (
                <div className="w-40 h-20 bg-primary rounded-xl flex items-center justify-center text-white">
                    Container
                </div>
            ),
        },
    ];

    return (
        <div className="grid gap-6 md:grid-cols-2">
            {examples.map(
                ({ name, className, value, description, element }) => (
                    <div key={name} className="space-y-3">
                        <div className="text-center">{element}</div>
                        <div className="text-center space-y-1">
                            <div className="font-medium text-sm">{name}</div>
                            <code className="text-xs bg-muted px-2 py-1 rounded">
                                {className}
                            </code>
                            <div className="text-xs text-muted-foreground">
                                {value}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {description}
                            </p>
                        </div>
                    </div>
                )
            )}
        </div>
    );
};

/**
 * Corner Variations Component
 */
const CornerVariations = () => {
    const corners = [
        {
            name: "All Corners",
            className: "rounded-lg",
            description: "Standard rounded corners",
        },
        {
            name: "Top Only",
            className: "rounded-t-lg",
            description: "Top corners only",
        },
        {
            name: "Bottom Only",
            className: "rounded-b-lg",
            description: "Bottom corners only",
        },
        {
            name: "Left Only",
            className: "rounded-l-lg",
            description: "Left corners only",
        },
        {
            name: "Right Only",
            className: "rounded-r-lg",
            description: "Right corners only",
        },
        {
            name: "Top Left",
            className: "rounded-tl-lg",
            description: "Top-left corner only",
        },
        {
            name: "Top Right",
            className: "rounded-tr-lg",
            description: "Top-right corner only",
        },
        {
            name: "Bottom Left",
            className: "rounded-bl-lg",
            description: "Bottom-left corner only",
        },
        {
            name: "Bottom Right",
            className: "rounded-br-lg",
            description: "Bottom-right corner only",
        },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-3">
            {corners.map(({ name, className, description }) => (
                <div key={name} className="text-center space-y-2">
                    <div
                        className={`w-16 h-16 bg-primary mx-auto ${className}`}
                    />
                    <div className="space-y-1">
                        <div className="text-sm font-medium">{name}</div>
                        <code className="text-xs bg-muted px-2 py-1 rounded">
                            {className}
                        </code>
                        <p className="text-xs text-muted-foreground">
                            {description}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};

const meta: Meta = {
    title: "Foundation/Border Radius",
    parameters: {
        layout: "padded",
        docs: {
            description: {
                component:
                    "Border radius foundation using Tailwind CSS with a custom CSS variable system for consistent rounded corners across components. Based on a 0.625rem (10px) base radius that can be customized globally.",
            },
        },
    },
    tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Complete border radius scale from sharp to fully rounded.
 * Shows all available radius values in the design system.
 */
export const Scale: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Border Radius Scale</h2>
                <p className="text-muted-foreground mb-6">
                    Complete border radius scale from sharp corners to fully
                    rounded. The system uses a base radius of{" "}
                    <code>--radius: 0.625rem</code> (10px) that can be adjusted
                    globally.
                </p>
                <RadiusScale
                    radiuses={[
                        {
                            name: "None",
                            value: "0",
                            className: "rounded-none",
                            description: "Sharp corners, no rounding",
                        },
                        {
                            name: "Small",
                            value: "0.125rem",
                            className: "rounded-sm",
                            description: "calc(var(--radius) - 4px) - 2px",
                        },
                        {
                            name: "Default",
                            value: "0.25rem",
                            className: "rounded",
                            description: "Standard 4px radius",
                        },
                        {
                            name: "Medium",
                            value: "0.375rem",
                            className: "rounded-md",
                            description: "calc(var(--radius) - 2px) - 6px",
                        },
                        {
                            name: "Large",
                            value: "0.5rem",
                            className: "rounded-lg",
                            description: "var(--radius) - 8px base radius",
                        },
                        {
                            name: "Extra Large",
                            value: "0.75rem",
                            className: "rounded-xl",
                            description: "calc(var(--radius) + 4px) - 12px",
                        },
                        {
                            name: "2XL",
                            value: "1rem",
                            className: "rounded-2xl",
                            description: "Large containers - 16px",
                        },
                        {
                            name: "3XL",
                            value: "1.5rem",
                            className: "rounded-3xl",
                            description: "Extra large elements - 24px",
                        },
                        {
                            name: "Full",
                            value: "9999px",
                            className: "rounded-full",
                            description: "Circular/pill shape",
                        },
                    ]}
                />
            </div>
        </div>
    ),
};

/**
 * Semantic radius usage for different component types.
 * Shows how to choose appropriate radius for different UI elements.
 */
export const Semantic: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Semantic Usage</h2>
                <p className="text-muted-foreground mb-6">
                    Recommended border radius values for different types of
                    components based on design system conventions.
                </p>
                <SemanticRadiusExamples />

                <div className="mt-8 bg-muted p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">
                        Usage Guidelines
                    </h3>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <h4 className="font-medium mb-2">
                                Small Elements (rounded-sm)
                            </h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                                <li>• Badges and tags</li>
                                <li>• Small buttons</li>
                                <li>• Status indicators</li>
                                <li>• Chips and pills</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-medium mb-2">
                                Standard Elements (rounded-md)
                            </h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                                <li>• Form inputs</li>
                                <li>• Regular buttons</li>
                                <li>• Small cards</li>
                                <li>• Dropdowns</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-medium mb-2">
                                Large Elements (rounded-lg)
                            </h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                                <li>• Content cards</li>
                                <li>• Modal dialogs</li>
                                <li>• Image containers</li>
                                <li>• Panel sections</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-medium mb-2">Special Cases</h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                                <li>• rounded-full: Avatars, icons</li>
                                <li>• rounded-xl: Hero sections</li>
                                <li>• rounded-none: Data tables</li>
                                <li>• rounded-2xl: Feature cards</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ),
};

/**
 * Corner-specific border radius controls.
 * Shows how to apply radius to specific corners only.
 */
export const Corners: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Corner Control</h2>
                <p className="text-muted-foreground mb-6">
                    Apply border radius to specific corners for complex layouts
                    and connected components.
                </p>
                <CornerVariations />

                <div className="mt-8 space-y-6">
                    <h3 className="text-lg font-semibold">
                        Connected Components Example
                    </h3>
                    <div className="border border-border rounded-lg overflow-hidden">
                        <div className="bg-muted p-3 border-b border-border">
                            <h4 className="font-medium text-sm">
                                Modal Header
                            </h4>
                        </div>
                        <div className="p-4 space-y-3">
                            <p className="text-sm">
                                This modal shows how connected components use
                                specific corner radius:
                            </p>
                            <ul className="text-sm text-muted-foreground space-y-1 pl-4">
                                <li>
                                    • Header: No bottom radius (connected to
                                    body)
                                </li>
                                <li>
                                    • Body: No radius (sandwiched between header
                                    and footer)
                                </li>
                                <li>
                                    • Footer: No top radius (connected to body)
                                </li>
                                <li>• Container: Full radius on all corners</li>
                            </ul>
                        </div>
                        <div className="bg-muted p-3 border-t border-border flex justify-end gap-2">
                            <button className="px-3 py-1 text-sm border border-border rounded-md">
                                Cancel
                            </button>
                            <button className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded-md">
                                Confirm
                            </button>
                        </div>
                    </div>

                    <div className="mt-6">
                        <h4 className="font-medium mb-3">
                            Button Group Example
                        </h4>
                        <div className="flex border border-border rounded-lg overflow-hidden">
                            <button className="px-4 py-2 bg-primary text-primary-foreground border-r border-border">
                                First
                            </button>
                            <button className="px-4 py-2 hover:bg-accent border-r border-border">
                                Middle
                            </button>
                            <button className="px-4 py-2 hover:bg-accent">
                                Last
                            </button>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                            Button group with radius only on outer corners using
                            container rounding and overflow hidden.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    ),
};

/**
 * Real-world usage examples in components.
 * Shows border radius applied in actual interface elements.
 */
export const Usage: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Usage Examples</h2>
                <p className="text-muted-foreground mb-6">
                    Real-world examples showing how border radius creates visual
                    hierarchy and improves user experience.
                </p>

                <div className="grid gap-8 lg:grid-cols-2">
                    {/* Card Layouts */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold">Card Layouts</h3>

                        {/* Simple Card */}
                        <div className="bg-card border rounded-lg p-6 space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white text-sm">
                                    JD
                                </div>
                                <div>
                                    <h4 className="font-medium">John Doe</h4>
                                    <p className="text-sm text-muted-foreground">
                                        Software Engineer
                                    </p>
                                </div>
                            </div>
                            <p className="text-sm">
                                This profile card uses rounded-lg for the
                                container and rounded-full for the avatar.
                            </p>
                        </div>

                        {/* Image Card */}
                        <div className="bg-card border rounded-lg overflow-hidden">
                            <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>
                            <div className="p-4 space-y-2">
                                <h4 className="font-medium">Image Card</h4>
                                <p className="text-sm text-muted-foreground">
                                    Card with image using overflow-hidden to
                                    maintain clean corners.
                                </p>
                                <div className="flex gap-2">
                                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-sm">
                                        Tag
                                    </span>
                                    <span className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-sm">
                                        Label
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Elements */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold">Form Elements</h3>

                        <div className="bg-card border rounded-lg p-6 space-y-4">
                            <h4 className="font-medium">Contact Form</h4>

                            <div className="space-y-3">
                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full px-3 py-2 bg-input border border-border rounded-md focus:ring-2 focus:ring-ring"
                                        placeholder="Enter your name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Message
                                    </label>
                                    <textarea
                                        className="w-full px-3 py-2 bg-input border border-border rounded-md h-20 resize-none focus:ring-2 focus:ring-ring"
                                        placeholder="Your message..."
                                    />
                                </div>

                                <div className="flex gap-2 pt-2">
                                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md flex-1">
                                        Send Message
                                    </button>
                                    <button className="px-4 py-2 border border-border rounded-md">
                                        Draft
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Status Indicators */}
                        <div className="space-y-3">
                            <h4 className="font-medium">Status Indicators</h4>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-xs rounded-full">
                                    ● Active
                                </span>
                                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 text-xs rounded-full">
                                    ● Pending
                                </span>
                                <span className="px-2 py-1 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 text-xs rounded-full">
                                    ● Inactive
                                </span>
                                <span className="px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                                    New Feature
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Elements */}
                    <div className="space-y-6 lg:col-span-2">
                        <h3 className="text-lg font-semibold">
                            Navigation Elements
                        </h3>

                        <div className="bg-card border rounded-lg">
                            <div className="p-4 border-b border-border">
                                <h4 className="font-medium">Settings Panel</h4>
                            </div>
                            <div className="p-2">
                                <nav className="space-y-1">
                                    <a
                                        href="#"
                                        className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground"
                                    >
                                        <div className="w-4 h-4 bg-primary rounded-sm"></div>
                                        General Settings
                                    </a>
                                    <a
                                        href="#"
                                        className="flex items-center gap-3 px-3 py-2 rounded-md bg-accent text-accent-foreground"
                                    >
                                        <div className="w-4 h-4 bg-primary rounded-sm"></div>
                                        Appearance
                                    </a>
                                    <a
                                        href="#"
                                        className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground"
                                    >
                                        <div className="w-4 h-4 bg-primary rounded-sm"></div>
                                        Privacy & Security
                                    </a>
                                </nav>
                            </div>
                        </div>

                        <div className="text-sm text-muted-foreground">
                            <strong>Radius Usage:</strong> Container
                            (rounded-lg), Navigation items (rounded-md), Icons
                            (rounded-sm), Status badges (rounded-full)
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ),
};

import type { Meta, StoryObj } from "@storybook/react-vite";

/**
 * Shadow Scale Component
 */
const ShadowScale = ({
    shadows,
}: {
    shadows: Array<{
        name: string;
        className: string;
        description: string;
        cssValue: string;
    }>;
}) => {
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {shadows.map(({ name, className, description, cssValue }) => (
                <div key={name} className="space-y-4">
                    <div
                        className={`w-full h-24 bg-card border rounded-lg flex items-center justify-center ${className}`}
                    >
                        <span className="text-sm font-medium text-card-foreground">
                            {name}
                        </span>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between items-start">
                            <h4 className="font-medium text-sm">{name}</h4>
                            <code className="text-xs bg-muted px-2 py-1 rounded">
                                {className}
                            </code>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            {description}
                        </p>
                        <details className="text-xs">
                            <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
                                CSS Value
                            </summary>
                            <code className="block mt-1 p-2 bg-muted rounded text-xs break-all">
                                {cssValue}
                            </code>
                        </details>
                    </div>
                </div>
            ))}
        </div>
    );
};

/**
 * Elevation Examples Component
 */
const ElevationExamples = () => {
    const elevations = [
        {
            level: "Level 0",
            className: "",
            description: "Base level - no elevation",
            element: "Base Surface",
        },
        {
            level: "Level 1",
            className: "shadow-sm",
            description: "Subtle elevation for small elements",
            element: "Button",
        },
        {
            level: "Level 2",
            className: "shadow",
            description: "Standard elevation for cards",
            element: "Card",
        },
        {
            level: "Level 3",
            className: "shadow-md",
            description: "Medium elevation for dropdowns",
            element: "Dropdown",
        },
        {
            level: "Level 4",
            className: "shadow-lg",
            description: "High elevation for dialogs",
            element: "Modal",
        },
        {
            level: "Level 5",
            className: "shadow-xl",
            description: "Very high elevation for overlays",
            element: "Popover",
        },
    ];

    return (
        <div className="relative">
            {/* Background pattern to show elevation */}
            <div className="absolute inset-0 bg-gradient-to-br from-muted/30 to-muted/10 rounded-lg"></div>

            <div className="relative p-8 space-y-8">
                {elevations.map(
                    ({ level, className, description, element }, index) => (
                        <div key={level} className="flex items-center gap-6">
                            <div className="w-20 text-sm font-medium">
                                {level}
                            </div>
                            <div
                                className={`w-32 h-16 bg-card border rounded-lg flex items-center justify-center ${className}`}
                                style={{
                                    transform: `translateY(-${index * 2}px)`,
                                }}
                            >
                                <span className="text-sm font-medium">
                                    {element}
                                </span>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm text-muted-foreground">
                                    {description}
                                </p>
                                <code className="text-xs bg-muted px-2 py-1 rounded mt-1 inline-block">
                                    {className || "no shadow"}
                                </code>
                            </div>
                        </div>
                    )
                )}
            </div>
        </div>
    );
};

/**
 * Colored Shadows Component
 */
const ColoredShadowExamples = () => {
    const coloredShadows = [
        {
            name: "Primary Shadow",
            className: "shadow-lg shadow-primary/25",
            description: "Brand-colored shadow for primary elements",
        },
        {
            name: "Success Shadow",
            className: "shadow-lg shadow-green-500/25",
            description: "Green shadow for success states",
        },
        {
            name: "Warning Shadow",
            className: "shadow-lg shadow-yellow-500/25",
            description: "Yellow shadow for warnings",
        },
        {
            name: "Error Shadow",
            className: "shadow-lg shadow-red-500/25",
            description: "Red shadow for error states",
        },
        {
            name: "Info Shadow",
            className: "shadow-lg shadow-blue-500/25",
            description: "Blue shadow for information",
        },
    ];

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {coloredShadows.map(({ name, className, description }) => (
                <div key={name} className="space-y-3">
                    <div
                        className={`w-full h-20 bg-card border rounded-lg flex items-center justify-center ${className}`}
                    >
                        <span className="text-sm font-medium">{name}</span>
                    </div>
                    <div className="text-center space-y-1">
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
    title: "Foundation/Shadows",
    parameters: {
        layout: "padded",
        docs: {
            description: {
                component:
                    "Shadow foundation using Tailwind CSS box-shadow utilities to create depth and elevation in the interface. Shadows help establish visual hierarchy and improve usability.",
            },
        },
    },
    tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Complete shadow scale from subtle to dramatic.
 * Shows all available shadow values for creating depth and elevation.
 */
export const Scale: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Shadow Scale</h2>
                <p className="text-muted-foreground mb-6">
                    Complete shadow scale from subtle to dramatic. Use shadows
                    to create visual hierarchy and indicate elevation levels in
                    your interface.
                </p>
                <ShadowScale
                    shadows={[
                        {
                            name: "None",
                            className: "shadow-none",
                            description: "No shadow - flush with background",
                            cssValue: "box-shadow: none",
                        },
                        {
                            name: "Small",
                            className: "shadow-sm",
                            description: "Subtle shadow for small elements",
                            cssValue:
                                "box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)",
                        },
                        {
                            name: "Default",
                            className: "shadow",
                            description: "Standard shadow for cards and panels",
                            cssValue:
                                "box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
                        },
                        {
                            name: "Medium",
                            className: "shadow-md",
                            description:
                                "Medium shadow for dropdowns and tooltips",
                            cssValue:
                                "box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
                        },
                        {
                            name: "Large",
                            className: "shadow-lg",
                            description: "Large shadow for modals and overlays",
                            cssValue:
                                "box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
                        },
                        {
                            name: "Extra Large",
                            className: "shadow-xl",
                            description:
                                "Extra large shadow for floating elements",
                            cssValue:
                                "box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
                        },
                        {
                            name: "2XL",
                            className: "shadow-2xl",
                            description: "Very large shadow for major overlays",
                            cssValue:
                                "box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25)",
                        },
                        {
                            name: "Inner",
                            className: "shadow-inner",
                            description: "Inward shadow for depressed elements",
                            cssValue:
                                "box-shadow: inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",
                        },
                    ]}
                />
            </div>
        </div>
    ),
};

/**
 * Elevation system showing how shadows create visual hierarchy.
 * Demonstrates the concept of material design elevation levels.
 */
export const Elevation: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Elevation System</h2>
                <p className="text-muted-foreground mb-6">
                    Use elevation to create visual hierarchy and indicate the
                    relative importance of elements. Higher elevation suggests
                    interactive or important content.
                </p>
                <ElevationExamples />

                <div className="mt-8 bg-muted p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">
                        Elevation Guidelines
                    </h3>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <h4 className="font-medium mb-2">
                                Low Elevation (0-2)
                            </h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                                <li>• Background surfaces</li>
                                <li>• Static content cards</li>
                                <li>• List items</li>
                                <li>• Form fields (resting state)</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-medium mb-2">
                                Medium Elevation (3-4)
                            </h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                                <li>• Interactive cards</li>
                                <li>• Dropdown menus</li>
                                <li>• Hover states</li>
                                <li>• Floating action buttons</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-medium mb-2">
                                High Elevation (5-6)
                            </h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                                <li>• Modal dialogs</li>
                                <li>• Navigation drawers</li>
                                <li>• Tooltips and popovers</li>
                                <li>• Context menus</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-medium mb-2">Best Practices</h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                                <li>• Use elevation consistently</li>
                                <li>• Don't skip elevation levels</li>
                                <li>• Consider dark theme adaptation</li>
                                <li>• Test accessibility contrast</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ),
};

/**
 * Colored shadows for branded and state-based elements.
 * Shows how to use colored shadows for emphasis and state indication.
 */
export const ColoredShadows: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Colored Shadows</h2>
                <p className="text-muted-foreground mb-6">
                    Use colored shadows sparingly for brand emphasis, state
                    indication, or creating unique visual effects. Colored
                    shadows work best with lower opacity values.
                </p>
                <ColoredShadowExamples />

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                    <div className="space-y-3">
                        <h3 className="font-medium">Implementation Example</h3>
                        <div className="bg-card border rounded-lg p-4 space-y-3">
                            <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-shadow">
                                Primary Button with Brand Shadow
                            </button>
                            <button className="w-full px-4 py-2 bg-green-600 text-white rounded-md shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/30 transition-shadow">
                                Success Button
                            </button>
                            <button className="w-full px-4 py-2 bg-red-600 text-white rounded-md shadow-lg shadow-red-500/25 hover:shadow-xl hover:shadow-red-500/30 transition-shadow">
                                Danger Button
                            </button>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <h3 className="font-medium">Usage Guidelines</h3>
                        <div className="text-sm text-muted-foreground space-y-2">
                            <p>
                                • Use colored shadows at 10-25% opacity for
                                subtlety
                            </p>
                            <p>
                                • Combine with corresponding background colors
                            </p>
                            <p>• Limit to 1-2 colored shadows per interface</p>
                            <p>
                                • Consider accessibility in high contrast modes
                            </p>
                            <p>• Test appearance across different themes</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ),
};

/**
 * Real-world shadow usage in components.
 * Shows practical applications of shadows in interface design.
 */
export const Usage: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Shadow Usage</h2>
                <p className="text-muted-foreground mb-6">
                    Real-world examples showing how shadows enhance usability
                    and create engaging interfaces.
                </p>

                <div className="grid gap-8 lg:grid-cols-2">
                    {/* Card Hover Effects */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold">
                            Interactive Cards
                        </h3>

                        <div className="space-y-4">
                            <div className="bg-card border rounded-lg p-6 shadow hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white">
                                        📊
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-medium">
                                            Analytics Dashboard
                                        </h4>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            View your site statistics and
                                            performance metrics.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-card border rounded-lg p-6 shadow hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center text-white">
                                        💬
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-medium">
                                            Team Chat
                                        </h4>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            Collaborate with your team in
                                            real-time.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <p className="text-xs text-muted-foreground">
                            Cards use <code>shadow</code> at rest and{" "}
                            <code>shadow-lg</code> on hover for interactive
                            feedback.
                        </p>
                    </div>

                    {/* Layered Interface */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold">
                            Layered Interface
                        </h3>

                        <div className="relative">
                            {/* Base layer */}
                            <div className="bg-card border rounded-lg p-6">
                                <h4 className="font-medium mb-4">
                                    Settings Panel
                                </h4>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm">
                                            Notifications
                                        </span>
                                        <button className="w-10 h-6 bg-primary rounded-full relative shadow-inner">
                                            <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1 shadow-sm"></div>
                                        </button>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm">
                                            Dark Mode
                                        </span>
                                        <button className="w-10 h-6 bg-muted rounded-full relative shadow-inner">
                                            <div className="w-4 h-4 bg-white rounded-full absolute left-1 top-1 shadow-sm"></div>
                                        </button>
                                    </div>
                                </div>

                                {/* Dropdown overlay */}
                                <div className="absolute top-16 right-6 bg-popover border rounded-lg p-3 shadow-lg w-48">
                                    <h5 className="font-medium text-sm mb-2">
                                        Notification Settings
                                    </h5>
                                    <div className="space-y-2 text-sm">
                                        <label className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                className="rounded"
                                            />
                                            Email notifications
                                        </label>
                                        <label className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                className="rounded"
                                            />
                                            Push notifications
                                        </label>
                                        <label className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                className="rounded"
                                            />
                                            SMS notifications
                                        </label>
                                    </div>
                                </div>

                                {/* Tooltip */}
                                <div className="absolute top-8 left-32 bg-foreground text-background px-2 py-1 rounded text-xs shadow-md">
                                    Click to toggle
                                    <div className="absolute -bottom-1 left-4 w-2 h-2 bg-foreground rotate-45"></div>
                                </div>
                            </div>
                        </div>

                        <p className="text-xs text-muted-foreground">
                            Layered interface: Base panel (no shadow), dropdown
                            (<code>shadow-lg</code>), tooltip (
                            <code>shadow-md</code>), toggle switches (
                            <code>shadow-inner</code>).
                        </p>
                    </div>

                    {/* Button States */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold">Button States</h3>

                        <div className="space-y-4">
                            <div>
                                <h4 className="text-sm font-medium mb-2">
                                    Elevation Changes
                                </h4>
                                <div className="flex gap-3">
                                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md shadow-sm hover:shadow-md active:shadow-sm transition-shadow">
                                        Normal
                                    </button>
                                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md shadow-md">
                                        Hover State
                                    </button>
                                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md shadow-sm">
                                        Active State
                                    </button>
                                </div>
                            </div>

                            <div>
                                <h4 className="text-sm font-medium mb-2">
                                    Floating Action Button
                                </h4>
                                <button className="w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center text-xl">
                                    +
                                </button>
                            </div>

                            <div>
                                <h4 className="text-sm font-medium mb-2">
                                    Pressed/Inset Buttons
                                </h4>
                                <div className="flex gap-3">
                                    <button className="px-4 py-2 bg-muted border rounded-md shadow-inner">
                                        Pressed
                                    </button>
                                    <button className="px-4 py-2 bg-muted border rounded-md shadow-inner">
                                        Toggle On
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Modal Example */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold">Modal Dialog</h3>

                        <div className="relative bg-muted/50 rounded-lg p-8 min-h-[200px] flex items-center justify-center">
                            <div className="bg-card border rounded-lg p-6 shadow-2xl max-w-sm w-full">
                                <h4 className="font-medium mb-2">
                                    Confirm Action
                                </h4>
                                <p className="text-sm text-muted-foreground mb-4">
                                    Are you sure you want to delete this item?
                                    This action cannot be undone.
                                </p>
                                <div className="flex gap-2 justify-end">
                                    <button className="px-3 py-1 text-sm border border-border rounded-md">
                                        Cancel
                                    </button>
                                    <button className="px-3 py-1 text-sm bg-red-600 text-white rounded-md shadow-sm hover:shadow-md transition-shadow">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>

                        <p className="text-xs text-muted-foreground">
                            Modal uses <code>shadow-2xl</code> to float above
                            the backdrop and establish clear hierarchy.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    ),
};

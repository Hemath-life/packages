import type { Meta, StoryObj } from "@storybook/react-vite";

/**
 * Spacing Scale Component
 */
const SpacingScale = ({
    spaces,
}: {
    spaces: Array<{
        name: string;
        value: string;
        className: string;
        pixels: string;
    }>;
}) => {
    return (
        <div className="space-y-4">
            {spaces.map(({ name, value, className, pixels }) => (
                <div
                    key={name}
                    className="flex items-center gap-4 p-3 border border-border rounded-lg"
                >
                    <div className="w-16 text-sm font-medium">{name}</div>
                    <div className="flex-1">
                        <div
                            className="bg-primary h-4 rounded"
                            style={{ width: pixels }}
                        />
                    </div>
                    <div className="text-right space-y-1">
                        <div className="text-sm font-medium">{value}</div>
                        <code className="text-xs text-muted-foreground">
                            {className}
                        </code>
                        <div className="text-xs text-muted-foreground">
                            ({pixels})
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

/**
 * Padding Examples Component
 */
const PaddingExamples = () => {
    const paddings = [
        { name: "p-0", value: "0", class: "p-0" },
        { name: "p-1", value: "0.25rem", class: "p-1" },
        { name: "p-2", value: "0.5rem", class: "p-2" },
        { name: "p-3", value: "0.75rem", class: "p-3" },
        { name: "p-4", value: "1rem", class: "p-4" },
        { name: "p-6", value: "1.5rem", class: "p-6" },
        { name: "p-8", value: "2rem", class: "p-8" },
        { name: "p-12", value: "3rem", class: "p-12" },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {paddings.map(({ name, value, class: className }) => (
                <div
                    key={name}
                    className="border border-border rounded-lg overflow-hidden"
                >
                    <div className="bg-muted p-2 text-xs font-medium text-center">
                        {name} ({value})
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-950/20">
                        <div
                            className={`bg-primary/20 border-2 border-primary border-dashed ${className} m-2`}
                        >
                            <div className="bg-accent h-8 rounded flex items-center justify-center text-xs">
                                Content
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

/**
 * Margin Examples Component
 */
const MarginExamples = () => {
    const margins = [
        { name: "m-0", value: "0", class: "m-0" },
        { name: "m-1", value: "0.25rem", class: "m-1" },
        { name: "m-2", value: "0.5rem", class: "m-2" },
        { name: "m-3", value: "0.75rem", class: "m-3" },
        { name: "m-4", value: "1rem", class: "m-4" },
        { name: "m-6", value: "1.5rem", class: "m-6" },
        { name: "m-8", value: "2rem", class: "m-8" },
        { name: "m-12", value: "3rem", class: "m-12" },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {margins.map(({ name, value, class: className }) => (
                <div
                    key={name}
                    className="border border-border rounded-lg overflow-hidden"
                >
                    <div className="bg-muted p-2 text-xs font-medium text-center">
                        {name} ({value})
                    </div>
                    <div className="bg-orange-50 dark:bg-orange-950/20 p-2">
                        <div
                            className={`bg-accent h-8 border-2 border-orange-400 border-dashed rounded flex items-center justify-center text-xs ${className}`}
                        >
                            Element
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

/**
 * Gap Examples Component
 */
const GapExamples = () => {
    const gaps = [
        { name: "gap-0", value: "0", class: "gap-0" },
        { name: "gap-1", value: "0.25rem", class: "gap-1" },
        { name: "gap-2", value: "0.5rem", class: "gap-2" },
        { name: "gap-4", value: "1rem", class: "gap-4" },
        { name: "gap-6", value: "1.5rem", class: "gap-6" },
        { name: "gap-8", value: "2rem", class: "gap-8" },
    ];

    return (
        <div className="grid gap-6 md:grid-cols-2">
            {gaps.map(({ name, value, class: className }) => (
                <div key={name} className="border border-border rounded-lg p-4">
                    <div className="text-sm font-medium mb-3 text-center">
                        {name} ({value})
                    </div>
                    <div className={`flex ${className}`}>
                        <div className="bg-primary/60 h-12 w-12 rounded flex items-center justify-center text-xs text-white">
                            1
                        </div>
                        <div className="bg-primary/60 h-12 w-12 rounded flex items-center justify-center text-xs text-white">
                            2
                        </div>
                        <div className="bg-primary/60 h-12 w-12 rounded flex items-center justify-center text-xs text-white">
                            3
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

const meta: Meta = {
    title: "Foundation/Spacing",
    parameters: {
        layout: "padded",
        docs: {
            description: {
                component:
                    "Spacing foundation using Tailwind CSS spacing scale based on 0.25rem (4px) increments for consistent layouts and component spacing.",
            },
        },
    },
    tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Complete spacing scale showing all available space values.
 * Based on Tailwind's default spacing scale with 4px base unit.
 */
export const Scale: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Spacing Scale</h2>
                <p className="text-muted-foreground mb-6">
                    Complete spacing scale based on 0.25rem (4px) increments.
                    Use these values consistently for margins, padding, gaps,
                    and positioning.
                </p>
                <SpacingScale
                    spaces={[
                        {
                            name: "0",
                            value: "0",
                            className: "m-0, p-0",
                            pixels: "0px",
                        },
                        {
                            name: "px",
                            value: "1px",
                            className: "m-px, p-px",
                            pixels: "1px",
                        },
                        {
                            name: "0.5",
                            value: "0.125rem",
                            className: "m-0.5, p-0.5",
                            pixels: "2px",
                        },
                        {
                            name: "1",
                            value: "0.25rem",
                            className: "m-1, p-1",
                            pixels: "4px",
                        },
                        {
                            name: "1.5",
                            value: "0.375rem",
                            className: "m-1.5, p-1.5",
                            pixels: "6px",
                        },
                        {
                            name: "2",
                            value: "0.5rem",
                            className: "m-2, p-2",
                            pixels: "8px",
                        },
                        {
                            name: "2.5",
                            value: "0.625rem",
                            className: "m-2.5, p-2.5",
                            pixels: "10px",
                        },
                        {
                            name: "3",
                            value: "0.75rem",
                            className: "m-3, p-3",
                            pixels: "12px",
                        },
                        {
                            name: "3.5",
                            value: "0.875rem",
                            className: "m-3.5, p-3.5",
                            pixels: "14px",
                        },
                        {
                            name: "4",
                            value: "1rem",
                            className: "m-4, p-4",
                            pixels: "16px",
                        },
                        {
                            name: "5",
                            value: "1.25rem",
                            className: "m-5, p-5",
                            pixels: "20px",
                        },
                        {
                            name: "6",
                            value: "1.5rem",
                            className: "m-6, p-6",
                            pixels: "24px",
                        },
                        {
                            name: "7",
                            value: "1.75rem",
                            className: "m-7, p-7",
                            pixels: "28px",
                        },
                        {
                            name: "8",
                            value: "2rem",
                            className: "m-8, p-8",
                            pixels: "32px",
                        },
                        {
                            name: "9",
                            value: "2.25rem",
                            className: "m-9, p-9",
                            pixels: "36px",
                        },
                        {
                            name: "10",
                            value: "2.5rem",
                            className: "m-10, p-10",
                            pixels: "40px",
                        },
                        {
                            name: "11",
                            value: "2.75rem",
                            className: "m-11, p-11",
                            pixels: "44px",
                        },
                        {
                            name: "12",
                            value: "3rem",
                            className: "m-12, p-12",
                            pixels: "48px",
                        },
                        {
                            name: "14",
                            value: "3.5rem",
                            className: "m-14, p-14",
                            pixels: "56px",
                        },
                        {
                            name: "16",
                            value: "4rem",
                            className: "m-16, p-16",
                            pixels: "64px",
                        },
                        {
                            name: "20",
                            value: "5rem",
                            className: "m-20, p-20",
                            pixels: "80px",
                        },
                        {
                            name: "24",
                            value: "6rem",
                            className: "m-24, p-24",
                            pixels: "96px",
                        },
                        {
                            name: "32",
                            value: "8rem",
                            className: "m-32, p-32",
                            pixels: "128px",
                        },
                    ]}
                />
            </div>
        </div>
    ),
};

/**
 * Padding examples showing internal spacing.
 * Demonstrates how padding affects element interior space.
 */
export const Padding: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Padding</h2>
                <p className="text-muted-foreground mb-6">
                    Padding controls the internal spacing of elements. The blue
                    dashed border shows the padding area.
                </p>
                <PaddingExamples />

                <div className="mt-8 bg-muted p-4 rounded-lg">
                    <h3 className="font-medium mb-2">Padding Directions</h3>
                    <div className="grid gap-2 text-sm">
                        <div>
                            <code>p-4</code> - All sides
                        </div>
                        <div>
                            <code>px-4</code> - Horizontal (left & right)
                        </div>
                        <div>
                            <code>py-4</code> - Vertical (top & bottom)
                        </div>
                        <div>
                            <code>pt-4</code> - Top only
                        </div>
                        <div>
                            <code>pr-4</code> - Right only
                        </div>
                        <div>
                            <code>pb-4</code> - Bottom only
                        </div>
                        <div>
                            <code>pl-4</code> - Left only
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ),
};

/**
 * Margin examples showing external spacing.
 * Demonstrates how margin affects space around elements.
 */
export const Margin: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Margin</h2>
                <p className="text-muted-foreground mb-6">
                    Margin controls the external spacing around elements. The
                    orange dashed border shows the margin area.
                </p>
                <MarginExamples />

                <div className="mt-8 bg-muted p-4 rounded-lg">
                    <h3 className="font-medium mb-2">Margin Directions</h3>
                    <div className="grid gap-2 text-sm">
                        <div>
                            <code>m-4</code> - All sides
                        </div>
                        <div>
                            <code>mx-4</code> - Horizontal (left & right)
                        </div>
                        <div>
                            <code>my-4</code> - Vertical (top & bottom)
                        </div>
                        <div>
                            <code>mt-4</code> - Top only
                        </div>
                        <div>
                            <code>mr-4</code> - Right only
                        </div>
                        <div>
                            <code>mb-4</code> - Bottom only
                        </div>
                        <div>
                            <code>ml-4</code> - Left only
                        </div>
                        <div>
                            <code>mx-auto</code> - Center horizontally
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ),
};

/**
 * Gap examples for flexbox and grid layouts.
 * Shows how gap creates space between child elements.
 */
export const Gap: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Gap</h2>
                <p className="text-muted-foreground mb-6">
                    Gap creates space between child elements in flexbox and grid
                    layouts without affecting the outer margins.
                </p>
                <GapExamples />

                <div className="mt-8 space-y-4">
                    <h3 className="font-medium">Grid Gap Example</h3>
                    <div className="border border-border rounded-lg p-4">
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-primary/60 h-16 rounded flex items-center justify-center text-white">
                                Item 1
                            </div>
                            <div className="bg-primary/60 h-16 rounded flex items-center justify-center text-white">
                                Item 2
                            </div>
                            <div className="bg-primary/60 h-16 rounded flex items-center justify-center text-white">
                                Item 3
                            </div>
                            <div className="bg-primary/60 h-16 rounded flex items-center justify-center text-white">
                                Item 4
                            </div>
                            <div className="bg-primary/60 h-16 rounded flex items-center justify-center text-white">
                                Item 5
                            </div>
                            <div className="bg-primary/60 h-16 rounded flex items-center justify-center text-white">
                                Item 6
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                            <code>grid grid-cols-3 gap-4</code> - 1rem gap
                            between all grid items
                        </p>
                    </div>
                </div>
            </div>
        </div>
    ),
};

/**
 * Real-world spacing usage examples.
 * Shows how to apply spacing in actual components and layouts.
 */
export const Usage: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Spacing Usage</h2>
                <p className="text-muted-foreground mb-6">
                    Examples of how to use spacing effectively in real
                    components and layouts.
                </p>

                <div className="grid gap-8 lg:grid-cols-2">
                    {/* Card Layout */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Card Layout</h3>
                        <div className="bg-card border rounded-lg p-6 space-y-4">
                            <h4 className="text-lg font-medium">Card Title</h4>
                            <p className="text-muted-foreground">
                                This card uses consistent padding (p-6) and
                                spacing between elements (space-y-4) for a
                                clean, organized layout.
                            </p>
                            <div className="flex gap-3 pt-2">
                                <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm">
                                    Primary
                                </button>
                                <button className="px-4 py-2 border border-border rounded-md text-sm">
                                    Secondary
                                </button>
                            </div>
                        </div>
                        <div className="text-xs text-muted-foreground space-y-1">
                            <div>
                                Card: <code>p-6 space-y-4</code>
                            </div>
                            <div>
                                Buttons: <code>flex gap-3 pt-2</code>
                            </div>
                            <div>
                                Button padding: <code>px-4 py-2</code>
                            </div>
                        </div>
                    </div>

                    {/* Form Layout */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Form Layout</h3>
                        <div className="bg-card border rounded-lg p-6 space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-3 py-2 bg-input border border-border rounded-md"
                                    placeholder="Enter your name"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    className="w-full px-3 py-2 bg-input border border-border rounded-md"
                                    placeholder="Enter your email"
                                />
                                <p className="text-xs text-muted-foreground">
                                    We'll never share your email.
                                </p>
                            </div>
                            <div className="pt-4">
                                <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md">
                                    Submit
                                </button>
                            </div>
                        </div>
                        <div className="text-xs text-muted-foreground space-y-1">
                            <div>
                                Form: <code>p-6 space-y-6</code>
                            </div>
                            <div>
                                Field groups: <code>space-y-2</code>
                            </div>
                            <div>
                                Input padding: <code>px-3 py-2</code>
                            </div>
                            <div>
                                Submit section: <code>pt-4</code>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Layout */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">
                            Navigation Layout
                        </h3>
                        <div className="bg-card border rounded-lg">
                            <div className="p-4 border-b border-border">
                                <h4 className="font-medium">Navigation Menu</h4>
                            </div>
                            <nav className="p-2 space-y-1">
                                <a
                                    href="#"
                                    className="block px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground text-sm"
                                >
                                    Dashboard
                                </a>
                                <a
                                    href="#"
                                    className="block px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground text-sm"
                                >
                                    Projects
                                </a>
                                <a
                                    href="#"
                                    className="block px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground text-sm"
                                >
                                    Settings
                                </a>
                            </nav>
                        </div>
                        <div className="text-xs text-muted-foreground space-y-1">
                            <div>
                                Header: <code>p-4</code>
                            </div>
                            <div>
                                Nav container: <code>p-2 space-y-1</code>
                            </div>
                            <div>
                                Nav items: <code>px-3 py-2</code>
                            </div>
                        </div>
                    </div>

                    {/* Content Layout */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">
                            Content Layout
                        </h3>
                        <div className="bg-card border rounded-lg p-8 space-y-6">
                            <div className="text-center space-y-4">
                                <h4 className="text-2xl font-bold">
                                    Feature Title
                                </h4>
                                <p className="text-lg text-muted-foreground max-w-md mx-auto">
                                    This content section uses generous padding
                                    and spacing for a more open, breathable
                                    design.
                                </p>
                            </div>
                            <div className="grid grid-cols-3 gap-6 pt-4">
                                <div className="text-center space-y-2">
                                    <div className="w-12 h-12 bg-primary rounded-full mx-auto"></div>
                                    <h5 className="font-medium">Feature 1</h5>
                                    <p className="text-sm text-muted-foreground">
                                        Description
                                    </p>
                                </div>
                                <div className="text-center space-y-2">
                                    <div className="w-12 h-12 bg-primary rounded-full mx-auto"></div>
                                    <h5 className="font-medium">Feature 2</h5>
                                    <p className="text-sm text-muted-foreground">
                                        Description
                                    </p>
                                </div>
                                <div className="text-center space-y-2">
                                    <div className="w-12 h-12 bg-primary rounded-full mx-auto"></div>
                                    <h5 className="font-medium">Feature 3</h5>
                                    <p className="text-sm text-muted-foreground">
                                        Description
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="text-xs text-muted-foreground space-y-1">
                            <div>
                                Container: <code>p-8 space-y-6</code>
                            </div>
                            <div>
                                Hero section: <code>space-y-4</code>
                            </div>
                            <div>
                                Features grid: <code>grid-cols-3 gap-6</code>
                            </div>
                            <div>
                                Feature items: <code>space-y-2</code>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ),
};

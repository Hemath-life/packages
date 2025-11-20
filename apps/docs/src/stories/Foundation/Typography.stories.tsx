import type { Meta, StoryObj } from "@storybook/react-vite";

/**
 * Typography Scale Component
 */
const TypographyScale = ({
    elements,
}: {
    elements: Array<{
        name: string;
        element: React.ReactNode;
        className: string;
        description: string;
    }>;
}) => {
    return (
        <div className="space-y-6">
            {elements.map(({ name, element, className, description }) => (
                <div key={name} className="space-y-2">
                    <div className="border-b border-border pb-2">{element}</div>
                    <div className="text-sm space-y-1">
                        <div className="flex justify-between items-center">
                            <span className="font-medium text-muted-foreground">
                                {name}
                            </span>
                            <code className="text-xs bg-muted px-2 py-1 rounded">
                                {className}
                            </code>
                        </div>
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
 * Font Weight Showcase
 */
const FontWeights = () => {
    const weights = [
        { name: "Thin", className: "font-thin", weight: "100" },
        { name: "Extra Light", className: "font-extralight", weight: "200" },
        { name: "Light", className: "font-light", weight: "300" },
        { name: "Normal", className: "font-normal", weight: "400" },
        { name: "Medium", className: "font-medium", weight: "500" },
        { name: "Semibold", className: "font-semibold", weight: "600" },
        { name: "Bold", className: "font-bold", weight: "700" },
        { name: "Extra Bold", className: "font-extrabold", weight: "800" },
        { name: "Black", className: "font-black", weight: "900" },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2">
            {weights.map(({ name, className, weight }) => (
                <div
                    key={name}
                    className="flex items-center justify-between p-3 border border-border rounded-lg"
                >
                    <span className={`text-lg ${className}`}>
                        Typography Sample
                    </span>
                    <div className="text-right text-sm">
                        <div className="font-medium">{name}</div>
                        <code className="text-xs text-muted-foreground">
                            {className}
                        </code>
                        <div className="text-xs text-muted-foreground">
                            ({weight})
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

/**
 * Text Colors Showcase
 */
const TextColors = () => {
    const colors = [
        {
            name: "Foreground",
            className: "text-foreground",
            description: "Primary text color",
        },
        {
            name: "Muted Foreground",
            className: "text-muted-foreground",
            description: "Secondary text",
        },
        {
            name: "Primary",
            className: "text-primary",
            description: "Primary brand text",
        },
        {
            name: "Secondary",
            className: "text-secondary-foreground",
            description: "Secondary text",
        },
        {
            name: "Accent",
            className: "text-accent-foreground",
            description: "Accent text",
        },
        {
            name: "Destructive",
            className: "text-destructive",
            description: "Error text",
        },
    ];

    return (
        <div className="space-y-4">
            {colors.map(({ name, className, description }) => (
                <div
                    key={name}
                    className="flex items-center justify-between p-3 border border-border rounded-lg"
                >
                    <div>
                        <p className={`text-lg ${className}`}>
                            The quick brown fox jumps over the lazy dog
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                            {description}
                        </p>
                    </div>
                    <code className="text-xs bg-muted px-2 py-1 rounded">
                        {className}
                    </code>
                </div>
            ))}
        </div>
    );
};

const meta: Meta = {
    title: "Foundation/Typography",
    parameters: {
        layout: "padded",
        docs: {
            description: {
                component:
                    "Typography foundation using Tailwind CSS with semantic text colors and responsive font scales that adapt automatically to themes.",
            },
        },
    },
    tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Heading scale showing all heading levels with semantic sizing.
 * Uses responsive typography that adapts to screen size.
 */
export const Headings: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Heading Scale</h2>
                <p className="text-muted-foreground mb-6">
                    Semantic heading levels with responsive typography that
                    maintains hierarchy across all devices.
                </p>
                <TypographyScale
                    elements={[
                        {
                            name: "Heading 1",
                            element: (
                                <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
                                    Heading Level 1
                                </h1>
                            ),
                            className: "text-4xl font-extrabold lg:text-5xl",
                            description: "Main page titles and hero headings",
                        },
                        {
                            name: "Heading 2",
                            element: (
                                <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
                                    Heading Level 2
                                </h2>
                            ),
                            className: "text-3xl font-semibold",
                            description:
                                "Section headings and major content divisions",
                        },
                        {
                            name: "Heading 3",
                            element: (
                                <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
                                    Heading Level 3
                                </h3>
                            ),
                            className: "text-2xl font-semibold",
                            description:
                                "Subsection headings and content groups",
                        },
                        {
                            name: "Heading 4",
                            element: (
                                <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
                                    Heading Level 4
                                </h4>
                            ),
                            className: "text-xl font-semibold",
                            description: "Minor headings and component titles",
                        },
                        {
                            name: "Heading 5",
                            element: (
                                <h5 className="scroll-m-20 text-lg font-semibold tracking-tight">
                                    Heading Level 5
                                </h5>
                            ),
                            className: "text-lg font-semibold",
                            description: "Small headings and labels",
                        },
                        {
                            name: "Heading 6",
                            element: (
                                <h6 className="scroll-m-20 text-base font-semibold tracking-tight">
                                    Heading Level 6
                                </h6>
                            ),
                            className: "text-base font-semibold",
                            description: "Smallest headings and micro-labels",
                        },
                    ]}
                />
            </div>
        </div>
    ),
};

/**
 * Body text styles for content and UI text.
 * Includes paragraph styles, leads, and utility text sizes.
 */
export const BodyText: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Body Text</h2>
                <p className="text-muted-foreground mb-6">
                    Body text styles for content, descriptions, and general text
                    elements.
                </p>
                <TypographyScale
                    elements={[
                        {
                            name: "Lead Text",
                            element: (
                                <p className="text-xl text-muted-foreground">
                                    This is a lead paragraph that introduces the
                                    main content with larger, more prominent
                                    text.
                                </p>
                            ),
                            className: "text-xl text-muted-foreground",
                            description:
                                "Introduction text and lead paragraphs",
                        },
                        {
                            name: "Large Paragraph",
                            element: (
                                <p className="text-lg">
                                    This is a large paragraph for important
                                    content that needs more emphasis than
                                    regular body text.
                                </p>
                            ),
                            className: "text-lg",
                            description:
                                "Emphasized paragraphs and important content",
                        },
                        {
                            name: "Regular Paragraph",
                            element: (
                                <p className="text-base">
                                    This is regular body text that forms the
                                    majority of content. It should be
                                    comfortable to read and well-spaced.
                                </p>
                            ),
                            className: "text-base",
                            description: "Standard body text and content",
                        },
                        {
                            name: "Small Text",
                            element: (
                                <p className="text-sm text-muted-foreground">
                                    This is small text used for secondary
                                    information, captions, and helper text.
                                </p>
                            ),
                            className: "text-sm text-muted-foreground",
                            description: "Secondary information and captions",
                        },
                        {
                            name: "Extra Small Text",
                            element: (
                                <p className="text-xs text-muted-foreground">
                                    This is extra small text for fine print,
                                    timestamps, and minimal details.
                                </p>
                            ),
                            className: "text-xs text-muted-foreground",
                            description: "Fine print and minimal details",
                        },
                    ]}
                />
            </div>
        </div>
    ),
};

/**
 * Font weight variations showing all available weights.
 * Demonstrates the complete range of font weights available.
 */
export const FontWeight: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Font Weights</h2>
                <p className="text-muted-foreground mb-6">
                    Complete range of font weights available in the design
                    system.
                </p>
                <FontWeights />
            </div>
        </div>
    ),
};

/**
 * Text color variations using semantic color tokens.
 * Shows how text colors adapt to different themes.
 */
export const TextColor: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Text Colors</h2>
                <p className="text-muted-foreground mb-6">
                    Semantic text colors that automatically adapt to the current
                    theme.
                </p>
                <TextColors />
            </div>
        </div>
    ),
};

/**
 * Typography usage examples in real components.
 * Demonstrates how to combine different typography styles effectively.
 */
export const Usage: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Typography Usage</h2>
                <p className="text-muted-foreground mb-6">
                    Examples of typography in real components and content
                    layouts.
                </p>

                <div className="grid gap-8 lg:grid-cols-2">
                    {/* Article Layout */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">
                            Article Layout
                        </h3>
                        <div className="bg-card border rounded-lg p-6 space-y-4">
                            <h1 className="scroll-m-20 text-2xl font-bold tracking-tight">
                                Article Title
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                Published on August 17, 2025
                            </p>
                            <p className="text-lg text-muted-foreground">
                                This is a lead paragraph that introduces the
                                article content with engaging and descriptive
                                text.
                            </p>
                            <h2 className="scroll-m-20 text-xl font-semibold tracking-tight">
                                Section Heading
                            </h2>
                            <p className="text-base leading-7">
                                This is regular body text that makes up the main
                                content. It should be comfortable to read and
                                provide good contrast against the background.
                            </p>
                            <p className="text-base leading-7">
                                Additional paragraphs continue the content with
                                consistent spacing and typography that maintains
                                readability across all devices.
                            </p>
                        </div>
                    </div>

                    {/* Interface Elements */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">
                            Interface Elements
                        </h3>
                        <div className="bg-card border rounded-lg p-6 space-y-6">
                            {/* Button with text */}
                            <div className="space-y-2">
                                <h4 className="text-sm font-medium">
                                    Button Labels
                                </h4>
                                <div className="flex gap-2">
                                    <button className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-md">
                                        Primary Action
                                    </button>
                                    <button className="px-4 py-2 border border-border text-sm font-medium rounded-md">
                                        Secondary Action
                                    </button>
                                </div>
                            </div>

                            {/* Form labels */}
                            <div className="space-y-2">
                                <h4 className="text-sm font-medium">
                                    Form Elements
                                </h4>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="w-full px-3 py-2 text-sm bg-input border border-border rounded-md"
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        We'll never share your email with anyone
                                        else.
                                    </p>
                                </div>
                            </div>

                            {/* Status indicators */}
                            <div className="space-y-2">
                                <h4 className="text-sm font-medium">
                                    Status Indicators
                                </h4>
                                <div className="space-y-1">
                                    <p className="text-sm text-green-600 dark:text-green-400">
                                        ✓ Success message
                                    </p>
                                    <p className="text-sm text-destructive">
                                        ✗ Error message
                                    </p>
                                    <p className="text-sm text-yellow-600 dark:text-yellow-400">
                                        ⚠ Warning message
                                    </p>
                                    <p className="text-sm text-blue-600 dark:text-blue-400">
                                        ℹ Information message
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ),
};

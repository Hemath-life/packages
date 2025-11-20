import type { Meta, StoryObj } from "@storybook/react-vite";

/**
 * Color Palette Component with OKLCH color values
 */
const ColorPalette = ({
    colors,
}: {
    colors: Array<{
        name: string;
        className: string;
        description?: string;
        oklch?: string;
    }>;
}) => {
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {colors.map(({ name, className, description, oklch }) => (
                <div key={name} className="space-y-2">
                    <div
                        className={`h-20 w-full rounded-lg border shadow-sm ${className}`}
                    />
                    <div className="space-y-1">
                        <h4 className="font-medium text-sm">{name}</h4>
                        <code className="text-xs text-muted-foreground">
                            {className}
                        </code>
                        {oklch && (
                            <code className="text-xs text-blue-600 dark:text-blue-400 block">
                                oklch({oklch})
                            </code>
                        )}
                        {description && (
                            <p className="text-xs text-muted-foreground">
                                {description}
                            </p>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

/**
 * Color Swatch Component for showing color variations with OKLCH values
 */
const ColorSwatch = ({
    name,
    colors,
}: {
    name: string;
    colors: Array<{ shade: string; className: string; oklch?: string }>;
}) => {
    return (
        <div className="space-y-3">
            <h3 className="font-semibold text-lg">{name}</h3>
            <div className="flex rounded-lg border overflow-hidden shadow-sm">
                {colors.map(({ shade, className, oklch }) => (
                    <div key={shade} className="flex-1 group">
                        <div className={`h-16 w-full ${className}`} />
                        <div className="p-2 bg-card border-t">
                            <p className="text-xs font-medium">{shade}</p>
                            <code className="text-xs text-muted-foreground block">
                                {className}
                            </code>
                            {oklch && (
                                <code className="text-xs text-blue-600 dark:text-blue-400 block mt-1">
                                    oklch({oklch})
                                </code>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

/**
 * Theme Showcase Component
 */
const ThemeShowcase = ({
    themeName,
    themeClass,
}: {
    themeName: string;
    themeClass: string;
}) => {
    return (
        <div className={`${themeClass} p-6 rounded-lg border space-y-4`}>
            <h3 className="text-lg font-semibold text-foreground">
                {themeName} Theme
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <div className="bg-primary h-8 rounded flex items-center justify-center">
                    <span className="text-primary-foreground text-xs">
                        Primary
                    </span>
                </div>
                <div className="bg-secondary h-8 rounded flex items-center justify-center">
                    <span className="text-secondary-foreground text-xs">
                        Secondary
                    </span>
                </div>
                <div className="bg-accent h-8 rounded flex items-center justify-center">
                    <span className="text-accent-foreground text-xs">
                        Accent
                    </span>
                </div>
                <div className="bg-muted h-8 rounded flex items-center justify-center">
                    <span className="text-muted-foreground text-xs">Muted</span>
                </div>
            </div>
            <div className="bg-card p-3 rounded border">
                <p className="text-card-foreground text-sm">
                    This is a card in the {themeName.toLowerCase()} theme
                    showing how colors adapt across different themes.
                </p>
            </div>
        </div>
    );
};

const meta: Meta = {
    title: "Foundation/Colors",
    parameters: {
        layout: "padded",
        docs: {
            description: {
                component:
                    "The color foundation uses Tailwind CSS v4 with OKLCH color space for better color accuracy and automatic theme application. Colors adapt to light/dark modes and custom theme variants automatically.",
            },
        },
    },
    tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Semantic colors that define the foundation of the design system.
 * These colors automatically adapt to the current theme using OKLCH color space for perceptual uniformity.
 */
export const Semantic: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Semantic Colors</h2>
                <p className="text-muted-foreground mb-6">
                    Core semantic colors using OKLCH color space that adapt
                    automatically to the current theme. OKLCH provides better
                    perceptual uniformity and wider color gamut support.
                </p>
                <ColorPalette
                    colors={[
                        {
                            name: "Background",
                            className: "bg-background",
                            description: "Primary background color",
                            oklch: "Light: 1 0 0 | Dark: 0.141 0.005 285.823",
                        },
                        {
                            name: "Foreground",
                            className: "bg-foreground",
                            description: "Primary text color",
                            oklch: "Light: 0.141 0.005 285.823 | Dark: 0.985 0 0",
                        },
                        {
                            name: "Primary",
                            className: "bg-primary",
                            description: "Primary brand color for CTAs",
                            oklch: "Light: 0.21 0.006 285.885 | Dark: 0.92 0.004 286.32",
                        },
                        {
                            name: "Primary Foreground",
                            className: "bg-primary-foreground",
                            description: "Text on primary backgrounds",
                            oklch: "Light: 0.985 0 0 | Dark: 0.21 0.006 285.885",
                        },
                        {
                            name: "Secondary",
                            className: "bg-secondary",
                            description: "Secondary actions and surfaces",
                            oklch: "Light: 0.967 0.001 286.375 | Dark: 0.274 0.006 286.033",
                        },
                        {
                            name: "Secondary Foreground",
                            className: "bg-secondary-foreground",
                            description: "Text on secondary backgrounds",
                            oklch: "Light: 0.21 0.006 285.885 | Dark: 0.985 0 0",
                        },
                        {
                            name: "Muted",
                            className: "bg-muted",
                            description:
                                "Subtle backgrounds and disabled states",
                            oklch: "Light: 0.967 0.001 286.375 | Dark: 0.274 0.006 286.033",
                        },
                        {
                            name: "Muted Foreground",
                            className: "bg-muted-foreground",
                            description: "Subtle text and icons",
                            oklch: "Light: 0.552 0.016 285.938 | Dark: 0.705 0.015 286.067",
                        },
                        {
                            name: "Accent",
                            className: "bg-accent",
                            description: "Accent color for highlights",
                            oklch: "Light: 0.967 0.001 286.375 | Dark: 0.274 0.006 286.033",
                        },
                        {
                            name: "Accent Foreground",
                            className: "bg-accent-foreground",
                            description: "Text on accent backgrounds",
                            oklch: "Light: 0.21 0.006 285.885 | Dark: 0.985 0 0",
                        },
                        {
                            name: "Destructive",
                            className: "bg-destructive",
                            description: "Error states and dangerous actions",
                            oklch: "Light: 0.577 0.245 27.325 | Dark: 0.704 0.191 22.216",
                        },
                    ]}
                />
            </div>
        </div>
    ),
};

/**
 * Component-specific colors for UI elements like cards, borders, and inputs.
 * These colors work seamlessly with the semantic color system using OKLCH values.
 */
export const CardColors: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Component Colors</h2>
                <p className="text-muted-foreground mb-6">
                    Specialized colors for specific UI components and
                    interactions with precise OKLCH definitions.
                </p>
                <ColorPalette
                    colors={[
                        {
                            name: "Card",
                            className: "bg-card border",
                            description: "Card backgrounds and containers",
                            oklch: "Light: 1 0 0 | Dark: 0.21 0.006 285.885",
                        },
                        {
                            name: "Card Foreground",
                            className: "bg-card-foreground",
                            description: "Text content within cards",
                            oklch: "Light: 0.141 0.005 285.823 | Dark: 0.985 0 0",
                        },
                        {
                            name: "Popover",
                            className: "bg-popover border",
                            description: "Floating elements and tooltips",
                            oklch: "Light: 1 0 0 | Dark: 0.21 0.006 285.885",
                        },
                        {
                            name: "Popover Foreground",
                            className: "bg-popover-foreground",
                            description: "Text within popovers",
                            oklch: "Light: 0.141 0.005 285.823 | Dark: 0.985 0 0",
                        },
                        {
                            name: "Border",
                            className: "bg-border",
                            description: "Default border color",
                            oklch: "Light: 0.92 0.004 286.32 | Dark: 1 0 0 / 10%",
                        },
                        {
                            name: "Input",
                            className: "bg-input border",
                            description: "Form input backgrounds",
                            oklch: "Light: 0.92 0.004 286.32 | Dark: 1 0 0 / 15%",
                        },
                        {
                            name: "Ring",
                            className: "bg-ring",
                            description: "Focus ring and selection states",
                            oklch: "Light: 0.705 0.015 286.067 | Dark: 0.552 0.016 285.938",
                        },
                    ]}
                />
            </div>
        </div>
    ),
};

/**
 * Chart colors for data visualization components.
 * Provides a consistent color palette for charts and graphs with theme-aware OKLCH values.
 */
export const ChartColors: Story = {
    render: () => (
        <div className="space-y-8">
            <ColorSwatch
                name="Chart Colors"
                colors={[
                    {
                        shade: "Chart 1",
                        className: "bg-chart-1",
                        oklch: "0.646 0.222 41.116",
                    },
                    {
                        shade: "Chart 2",
                        className: "bg-chart-2",
                        oklch: "0.6 0.118 184.704",
                    },
                    {
                        shade: "Chart 3",
                        className: "bg-chart-3",
                        oklch: "0.398 0.07 227.392",
                    },
                    {
                        shade: "Chart 4",
                        className: "bg-chart-4",
                        oklch: "0.828 0.189 84.429",
                    },
                    {
                        shade: "Chart 5",
                        className: "bg-chart-5",
                        oklch: "0.769 0.188 70.08",
                    },
                ]}
            />
            <div className="mt-6 space-y-4">
                <p className="text-muted-foreground">
                    Use these colors for data visualization. Each chart color is
                    designed to work well together and provide sufficient
                    contrast across all themes using OKLCH color space.
                </p>
                <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-medium mb-2">Theme Variations</h4>
                    <div className="text-sm text-muted-foreground space-y-1">
                        <p>
                            <strong>Light Theme:</strong> Standard vibrant
                            colors for clear data distinction
                        </p>
                        <p>
                            <strong>Dark Theme:</strong> Adjusted luminance for
                            dark backgrounds
                        </p>
                        <p>
                            <strong>Blue Theme:</strong> Harmonized with the
                            blue color scheme
                        </p>
                        <p>
                            <strong>Royal Theme:</strong> Complementary to the
                            royal blue and gold palette
                        </p>
                        <p>
                            <strong>Emerald Theme:</strong> Coordinated with the
                            emerald green base
                        </p>
                    </div>
                </div>
            </div>
        </div>
    ),
};

/**
 * Sidebar-specific colors for navigation and layout components.
 * These colors create consistent sidebar experiences across themes with OKLCH precision.
 */
export const SidebarColors: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Sidebar Colors</h2>
                <p className="text-muted-foreground mb-6">
                    Specialized color palette for sidebar and navigation
                    components with OKLCH values for precise theming.
                </p>
                <ColorPalette
                    colors={[
                        {
                            name: "Sidebar Background",
                            className: "bg-sidebar",
                            description: "Main sidebar background",
                            oklch: "Light: 0.985 0 0 | Dark: 0.21 0.006 285.885",
                        },
                        {
                            name: "Sidebar Foreground",
                            className: "bg-sidebar-foreground",
                            description: "Text and icons in sidebar",
                            oklch: "Light: 0.141 0.005 285.823 | Dark: 0.985 0 0",
                        },
                        {
                            name: "Sidebar Primary",
                            className: "bg-sidebar-primary",
                            description: "Active states and primary actions",
                            oklch: "Light: 0.21 0.006 285.885 | Dark: 0.488 0.243 264.376",
                        },
                        {
                            name: "Sidebar Primary Foreground",
                            className: "bg-sidebar-primary-foreground",
                            description: "Text on primary sidebar elements",
                            oklch: "Light: 0.985 0 0 | Dark: 0.985 0 0",
                        },
                        {
                            name: "Sidebar Accent",
                            className: "bg-sidebar-accent",
                            description: "Hover states and secondary actions",
                            oklch: "Light: 0.967 0.001 286.375 | Dark: 0.274 0.006 286.033",
                        },
                        {
                            name: "Sidebar Accent Foreground",
                            className: "bg-sidebar-accent-foreground",
                            description: "Text on accent sidebar elements",
                            oklch: "Light: 0.21 0.006 285.885 | Dark: 0.985 0 0",
                        },
                        {
                            name: "Sidebar Border",
                            className: "bg-sidebar-border",
                            description: "Sidebar borders and dividers",
                            oklch: "Light: 0.92 0.004 286.32 | Dark: 1 0 0 / 10%",
                        },
                        {
                            name: "Sidebar Ring",
                            className: "bg-sidebar-ring",
                            description: "Focus states within sidebar",
                            oklch: "Light: 0.705 0.015 286.067 | Dark: 0.552 0.016 285.938",
                        },
                    ]}
                />
            </div>
        </div>
    ),
};

/**
 * Theme variants showcase showing how colors adapt across different themes.
 * Demonstrates the power of OKLCH-based theming system.
 */
export const ThemeVariants: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Theme Variants</h2>
                <p className="text-muted-foreground mb-6">
                    Explore how the same semantic colors adapt across different
                    theme variants using OKLCH color space. Each theme maintains
                    accessibility and brand consistency while offering unique
                    visual experiences.
                </p>

                <div className="grid gap-6 lg:grid-cols-2">
                    <ThemeShowcase themeName="Light" themeClass="" />
                    <ThemeShowcase themeName="Dark" themeClass="dark" />
                    <ThemeShowcase themeName="Blue" themeClass="blue" />
                    <ThemeShowcase themeName="Royal" themeClass="royal" />
                    <ThemeShowcase themeName="Emerald" themeClass="emerald" />
                </div>

                <div className="mt-8 bg-muted p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">
                        Theme Characteristics
                    </h3>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <h4 className="font-medium mb-2 text-blue-600 dark:text-blue-400">
                                Blue Theme
                            </h4>
                            <p className="text-sm text-muted-foreground">
                                Deep blue UI with high-contrast text and softer
                                surfaces. Primary color: oklch(65% 0.20 255)
                            </p>
                        </div>
                        <div>
                            <h4 className="font-medium mb-2 text-yellow-600 dark:text-yellow-400">
                                Royal Theme
                            </h4>
                            <p className="text-sm text-muted-foreground">
                                Regal blue base with golden accents. Primary
                                gold: oklch(78% 0.17 90)
                            </p>
                        </div>
                        <div>
                            <h4 className="font-medium mb-2 text-green-600 dark:text-green-400">
                                Emerald Theme
                            </h4>
                            <p className="text-sm text-muted-foreground">
                                Calming green base with natural tones. Primary:
                                oklch(70% 0.17 150)
                            </p>
                        </div>
                        <div>
                            <h4 className="font-medium mb-2">OKLCH Benefits</h4>
                            <p className="text-sm text-muted-foreground">
                                Perceptual uniformity, wider gamut, and better
                                dark mode adaptation
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ),
};

/**
 * Usage examples showing how to apply colors in real components.
 * Demonstrates the automatic theme adaptation and semantic color usage with OKLCH precision.
 */
export const Usage: Story = {
    render: () => (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Usage Examples</h2>
                <p className="text-muted-foreground mb-6">
                    Examples of how to use OKLCH-based colors in real components
                    with automatic theme adaptation.
                </p>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Button Examples */}
                    <div className="space-y-4">
                        <h3 className="font-semibold">Buttons</h3>
                        <div className="space-y-2">
                            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors">
                                Primary Button
                            </button>
                            <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md font-medium hover:bg-secondary/80 transition-colors">
                                Secondary Button
                            </button>
                            <button className="px-4 py-2 bg-destructive text-white rounded-md font-medium hover:bg-destructive/90 transition-colors">
                                Destructive Button
                            </button>
                            <button className="px-4 py-2 border border-border bg-background text-foreground rounded-md font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                                Outline Button
                            </button>
                        </div>
                    </div>

                    {/* Card Example */}
                    <div className="space-y-4">
                        <h3 className="font-semibold">Cards</h3>
                        <div className="bg-card text-card-foreground border rounded-lg p-4 space-y-2 shadow-sm">
                            <h4 className="font-medium">OKLCH Color Card</h4>
                            <p className="text-muted-foreground text-sm">
                                This card uses semantic colors with OKLCH values
                                that automatically adapt to the current theme
                                for optimal contrast and accessibility.
                            </p>
                            <div className="pt-2">
                                <button className="text-primary hover:text-primary/80 text-sm font-medium transition-colors">
                                    Learn more
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Input Example */}
                    <div className="space-y-4">
                        <h3 className="font-semibold">Form Inputs</h3>
                        <div className="space-y-2">
                            <input
                                type="text"
                                placeholder="Enter text..."
                                className="w-full px-3 py-2 bg-input border border-border rounded-md focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
                            />
                            <input
                                type="text"
                                placeholder="Focused state with OKLCH ring"
                                className="w-full px-3 py-2 bg-input border border-border rounded-md ring-2 ring-ring transition-colors"
                            />
                        </div>
                    </div>

                    {/* Chart Example */}
                    <div className="space-y-4">
                        <h3 className="font-semibold">Data Visualization</h3>
                        <div className="flex gap-1 h-16">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div
                                    key={i}
                                    className={`flex-1 bg-chart-${i} rounded-sm flex items-end justify-center text-white text-xs font-medium pb-1`}
                                    style={{ height: `${20 + i * 8}%` }}
                                >
                                    {i}
                                </div>
                            ))}
                        </div>
                        <p className="text-muted-foreground text-xs">
                            Chart colors automatically adapt while maintaining
                            data clarity
                        </p>
                    </div>
                </div>

                <div className="mt-8 bg-muted rounded-lg p-4">
                    <h4 className="font-medium mb-2">
                        OKLCH Implementation Notes
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                        <li>
                            • Colors use OKLCH for perceptual uniformity across
                            themes
                        </li>
                        <li>
                            • Automatic contrast adjustment for accessibility
                            compliance
                        </li>
                        <li>• Wider color gamut support for modern displays</li>
                        <li>
                            • Better interpolation for smooth color transitions
                        </li>
                        <li>• Consistent lightness perception across hues</li>
                    </ul>
                </div>
            </div>
        </div>
    ),
};

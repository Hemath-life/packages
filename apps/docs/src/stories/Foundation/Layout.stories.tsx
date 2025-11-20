import type { Meta, StoryObj } from "@storybook/react-vite";

/**
 * Grid System Component
 */
const GridSystem = () => {
  const grids = [
    { name: "2 Columns", className: "grid-cols-2", cols: 2 },
    { name: "3 Columns", className: "grid-cols-3", cols: 3 },
    { name: "4 Columns", className: "grid-cols-4", cols: 4 },
    { name: "6 Columns", className: "grid-cols-6", cols: 6 },
    { name: "12 Columns", className: "grid-cols-12", cols: 12 },
  ];

  return (
    <div className="space-y-6">
      {grids.map(({ name, className, cols }) => (
        <div key={name} className="space-y-2">
          <h4 className="text-sm font-medium">{name}</h4>
          <div className={`grid ${className} gap-2`}>
            {Array.from({ length: cols }, (_, i) => (
              <div 
                key={i}
                className="bg-primary/20 border border-primary/40 rounded p-2 text-center text-xs"
              >
                {i + 1}
              </div>
            ))}
          </div>
          <code className="text-xs text-muted-foreground">{className}</code>
        </div>
      ))}
    </div>
  );
};

/**
 * Flexbox Examples Component
 */
const FlexboxExamples = () => {
  const flexExamples = [
    {
      name: "Horizontal Center",
      className: "flex justify-center items-center",
      description: "Center content horizontally and vertically"
    },
    {
      name: "Space Between",
      className: "flex justify-between items-center",
      description: "Distribute items with space between"
    },
    {
      name: "Space Around",
      className: "flex justify-around items-center",
      description: "Distribute items with space around each"
    },
    {
      name: "Start to End",
      className: "flex justify-start items-end",
      description: "Align items to start and end"
    },
    {
      name: "Column Layout",
      className: "flex flex-col gap-2",
      description: "Stack items vertically with gap"
    },
  ];

  return (
    <div className="space-y-6">
      {flexExamples.map(({ name, className, description }) => (
        <div key={name} className="space-y-2">
          <div className="flex justify-between items-center">
            <h4 className="text-sm font-medium">{name}</h4>
            <code className="text-xs bg-muted px-2 py-1 rounded">{className}</code>
          </div>
          <div className={`${className} bg-muted/30 border border-muted rounded-lg p-4 h-20`}>
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white text-xs">1</div>
            <div className="w-8 h-8 bg-secondary rounded flex items-center justify-center text-xs">2</div>
            <div className="w-8 h-8 bg-accent rounded flex items-center justify-center text-xs">3</div>
          </div>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      ))}
    </div>
  );
};

/**
 * Container Sizes Component
 */
const ContainerSizes = () => {
  const containers = [
    { name: "Container", className: "container", description: "Responsive max-width container" },
    { name: "Max Width SM", className: "max-w-sm", description: "384px max width" },
    { name: "Max Width MD", className: "max-w-md", description: "448px max width" },
    { name: "Max Width LG", className: "max-w-lg", description: "512px max width" },
    { name: "Max Width XL", className: "max-w-xl", description: "576px max width" },
    { name: "Max Width 2XL", className: "max-w-2xl", description: "672px max width" },
    { name: "Max Width 4XL", className: "max-w-4xl", description: "896px max width" },
    { name: "Max Width 6XL", className: "max-w-6xl", description: "1152px max width" },
  ];

  return (
    <div className="space-y-4">
      {containers.map(({ name, className, description }) => (
        <div key={name} className="space-y-2">
          <div className="flex justify-between items-center">
            <h4 className="text-sm font-medium">{name}</h4>
            <div className="text-right">
              <code className="text-xs bg-muted px-2 py-1 rounded">{className}</code>
              <p className="text-xs text-muted-foreground mt-1">{description}</p>
            </div>
          </div>
          <div className={`${className} bg-primary/10 border border-primary/20 rounded p-3 mx-auto`}>
            <div className="text-center text-sm">Content Area</div>
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * Responsive Breakpoints Component
 */
const ResponsiveBreakpoints = () => {
  const breakpoints = [
    { name: "Mobile", prefix: "", size: "< 640px", description: "Default (no prefix)" },
    { name: "Small", prefix: "sm:", size: "≥ 640px", description: "Small screens and up" },
    { name: "Medium", prefix: "md:", size: "≥ 768px", description: "Medium screens and up" },
    { name: "Large", prefix: "lg:", size: "≥ 1024px", description: "Large screens and up" },
    { name: "Extra Large", prefix: "xl:", size: "≥ 1280px", description: "Extra large screens and up" },
    { name: "2X Large", prefix: "2xl:", size: "≥ 1536px", description: "2X large screens and up" },
  ];

  return (
    <div className="space-y-4">
      {breakpoints.map(({ name, prefix, size, description }) => (
        <div key={name} className="flex items-center gap-4 p-3 border border-border rounded-lg">
          <div className="w-20 text-sm font-medium">{name}</div>
          <div className="w-16 text-center">
            <code className="text-xs bg-muted px-2 py-1 rounded">{prefix || "base"}</code>
          </div>
          <div className="w-24 text-sm text-muted-foreground">{size}</div>
          <div className="flex-1 text-sm text-muted-foreground">{description}</div>
        </div>
      ))}
    </div>
  );
};

const meta: Meta = {
  title: "Foundation/Layout",
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: "Layout foundation using Tailwind CSS grid, flexbox, and responsive utilities for creating structured, adaptive interfaces across all device sizes.",
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * CSS Grid system for complex layouts.
 * Shows how to create structured layouts with CSS Grid.
 */
export const Grid: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Grid System</h2>
        <p className="text-muted-foreground mb-6">
          CSS Grid system for creating complex, responsive layouts. Use grid for two-dimensional 
          layouts where you need precise control over rows and columns.
        </p>
        <GridSystem />
        
        <div className="mt-8 space-y-6">
          <h3 className="text-lg font-semibold">Advanced Grid Examples</h3>
          
          {/* Complex Grid Layout */}
          <div className="space-y-4">
            <h4 className="font-medium">Dashboard Layout</h4>
            <div className="grid grid-cols-4 grid-rows-3 gap-4 h-64">
              <div className="col-span-3 bg-primary/20 border border-primary/40 rounded-lg p-4 flex items-center justify-center">
                <span className="text-sm font-medium">Main Content (col-span-3)</span>
              </div>
              <div className="row-span-3 bg-secondary/20 border border-secondary/40 rounded-lg p-4 flex items-center justify-center">
                <span className="text-sm font-medium">Sidebar (row-span-3)</span>
              </div>
              <div className="col-span-2 bg-accent/20 border border-accent/40 rounded-lg p-4 flex items-center justify-center">
                <span className="text-sm font-medium">Widget 1 (col-span-2)</span>
              </div>
              <div className="bg-muted border rounded-lg p-4 flex items-center justify-center">
                <span className="text-sm font-medium">Widget 2</span>
              </div>
              <div className="col-span-3 bg-primary/10 border border-primary/20 rounded-lg p-4 flex items-center justify-center">
                <span className="text-sm font-medium">Footer (col-span-3)</span>
              </div>
            </div>
            <code className="text-xs text-muted-foreground">
              grid grid-cols-4 grid-rows-3 gap-4
            </code>
          </div>
        </div>
      </div>
    </div>
  ),
};

/**
 * Flexbox layouts for one-dimensional arrangements.
 * Shows various flexbox patterns and alignment options.
 */
export const Flexbox: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Flexbox Layouts</h2>
        <p className="text-muted-foreground mb-6">
          Flexbox for one-dimensional layouts and component alignment. Perfect for navigation bars, 
          button groups, and content distribution.
        </p>
        <FlexboxExamples />
        
        <div className="mt-8 space-y-6">
          <h3 className="text-lg font-semibold">Common Flexbox Patterns</h3>
          
          <div className="grid gap-6 md:grid-cols-2">
            {/* Navigation Bar */}
            <div className="space-y-2">
              <h4 className="font-medium">Navigation Bar</h4>
              <div className="flex justify-between items-center bg-card border rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white text-xs">L</div>
                  <span className="font-medium text-sm">Logo</span>
                </div>
                <nav className="flex gap-4">
                  <a href="#" className="text-sm hover:text-primary">Home</a>
                  <a href="#" className="text-sm hover:text-primary">About</a>
                  <a href="#" className="text-sm hover:text-primary">Contact</a>
                </nav>
                <button className="px-3 py-1 bg-primary text-primary-foreground rounded text-sm">
                  Sign In
                </button>
              </div>
              <code className="text-xs text-muted-foreground">
                flex justify-between items-center
              </code>
            </div>

            {/* Card Layout */}
            <div className="space-y-2">
              <h4 className="font-medium">Card with Actions</h4>
              <div className="bg-card border rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h5 className="font-medium text-sm">Card Title</h5>
                    <p className="text-xs text-muted-foreground">Subtitle</p>
                  </div>
                  <button className="text-xs text-muted-foreground">⋯</button>
                </div>
                <p className="text-sm">Card content goes here...</p>
                <div className="flex justify-end gap-2">
                  <button className="px-2 py-1 text-xs border border-border rounded">Cancel</button>
                  <button className="px-2 py-1 text-xs bg-primary text-primary-foreground rounded">Save</button>
                </div>
              </div>
              <code className="text-xs text-muted-foreground">
                flex justify-between, flex justify-end gap-2
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
};

/**
 * Container and width utilities for content constraints.
 * Shows different container sizes and content width options.
 */
export const Containers: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Containers & Widths</h2>
        <p className="text-muted-foreground mb-6">
          Container and width utilities to constrain content and create readable layouts. 
          Use containers to center content and control maximum widths.
        </p>
        <ContainerSizes />
        
        <div className="mt-8 bg-muted p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Container Guidelines</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="font-medium mb-2">When to Use Containers</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Main content areas</li>
                <li>• Article and blog content</li>
                <li>• Form layouts</li>
                <li>• Modal dialog content</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Container Best Practices</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Use mx-auto for centering</li>
                <li>• Add padding for mobile spacing</li>
                <li>• Consider reading comfort (45-75 characters per line)</li>
                <li>• Use responsive max-widths</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
};

/**
 * Responsive design with breakpoints.
 * Shows how to create adaptive layouts across different screen sizes.
 */
export const Responsive: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Responsive Design</h2>
        <p className="text-muted-foreground mb-6">
          Mobile-first responsive design using Tailwind's breakpoint system. Design for mobile first, 
          then enhance for larger screens.
        </p>
        <ResponsiveBreakpoints />
        
        <div className="mt-8 space-y-6">
          <h3 className="text-lg font-semibold">Responsive Examples</h3>
          
          <div className="space-y-6">
            {/* Responsive Grid */}
            <div className="space-y-3">
              <h4 className="font-medium">Responsive Grid</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {Array.from({ length: 8 }, (_, i) => (
                  <div key={i} className="bg-primary/20 border border-primary/40 rounded p-4 text-center text-sm">
                    Item {i + 1}
                  </div>
                ))}
              </div>
              <code className="text-xs text-muted-foreground">
                grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
              </code>
              <p className="text-xs text-muted-foreground">
                1 column on mobile, 2 on tablet, 3 on desktop, 4 on large screens
              </p>
            </div>

            {/* Responsive Navigation */}
            <div className="space-y-3">
              <h4 className="font-medium">Responsive Navigation</h4>
              <div className="bg-card border rounded-lg p-4">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 sm:gap-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white text-xs">L</div>
                    <span className="font-medium">Brand</span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                    <a href="#" className="text-sm hover:text-primary px-2 py-1 sm:p-0">Home</a>
                    <a href="#" className="text-sm hover:text-primary px-2 py-1 sm:p-0">Products</a>
                    <a href="#" className="text-sm hover:text-primary px-2 py-1 sm:p-0">About</a>
                    <a href="#" className="text-sm hover:text-primary px-2 py-1 sm:p-0">Contact</a>
                  </div>
                </div>
              </div>
              <code className="text-xs text-muted-foreground">
                flex-col sm:flex-row sm:justify-between sm:items-center
              </code>
              <p className="text-xs text-muted-foreground">
                Stacked on mobile, horizontal navigation on small screens and up
              </p>
            </div>

            {/* Responsive Typography */}
            <div className="space-y-3">
              <h4 className="font-medium">Responsive Typography</h4>
              <div className="bg-card border rounded-lg p-6 space-y-4">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                  Responsive Heading
                </h1>
                <p className="text-sm sm:text-base lg:text-lg text-muted-foreground">
                  This paragraph adjusts its size across different breakpoints for optimal readability.
                </p>
              </div>
              <code className="text-xs text-muted-foreground">
                text-2xl sm:text-3xl lg:text-4xl, text-sm sm:text-base lg:text-lg
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
};

/**
 * Real-world layout examples and patterns.
 * Shows complete layout implementations for common interface patterns.
 */
export const Usage: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Layout Usage</h2>
        <p className="text-muted-foreground mb-6">
          Complete layout examples showing how to combine grid, flexbox, and responsive utilities 
          for real-world interfaces.
        </p>
        
        <div className="space-y-8">
          {/* App Layout */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Application Layout</h3>
            <div className="border border-border rounded-lg overflow-hidden h-96">
              {/* Header */}
              <header className="bg-card border-b border-border p-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold">Dashboard</h4>
                  <div className="flex items-center gap-3">
                    <button className="w-8 h-8 bg-muted rounded-full"></button>
                    <span className="text-sm">John Doe</span>
                  </div>
                </div>
              </header>
              
              {/* Main Content Area */}
              <div className="flex h-full">
                {/* Sidebar */}
                <aside className="w-64 bg-muted/30 border-r border-border p-4">
                  <nav className="space-y-2">
                    <a href="#" className="block px-3 py-2 rounded-md bg-accent text-accent-foreground text-sm">
                      Dashboard
                    </a>
                    <a href="#" className="block px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground text-sm">
                      Analytics
                    </a>
                    <a href="#" className="block px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground text-sm">
                      Settings
                    </a>
                  </nav>
                </aside>
                
                {/* Main Content */}
                <main className="flex-1 p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-full">
                    <div className="bg-card border rounded-lg p-4">
                      <h5 className="font-medium mb-2">Widget 1</h5>
                      <p className="text-sm text-muted-foreground">Content...</p>
                    </div>
                    <div className="bg-card border rounded-lg p-4">
                      <h5 className="font-medium mb-2">Widget 2</h5>
                      <p className="text-sm text-muted-foreground">Content...</p>
                    </div>
                    <div className="bg-card border rounded-lg p-4">
                      <h5 className="font-medium mb-2">Widget 3</h5>
                      <p className="text-sm text-muted-foreground">Content...</p>
                    </div>
                  </div>
                </main>
              </div>
            </div>
            <code className="text-xs text-muted-foreground">
              Header + Sidebar + Main content with responsive grid
            </code>
          </div>

          {/* Landing Page Layout */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Landing Page Layout</h3>
            <div className="border border-border rounded-lg overflow-hidden">
              {/* Hero Section */}
              <section className="bg-gradient-to-r from-primary/10 to-primary/5 p-8 lg:p-16">
                <div className="max-w-4xl mx-auto text-center space-y-6">
                  <h1 className="text-3xl lg:text-5xl font-bold">Welcome to Our Platform</h1>
                  <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
                    Build amazing applications with our powerful tools and services.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium">
                      Get Started
                    </button>
                    <button className="px-6 py-3 border border-border rounded-lg font-medium">
                      Learn More
                    </button>
                  </div>
                </div>
              </section>
              
              {/* Features Section */}
              <section className="p-8 lg:p-16">
                <div className="max-w-6xl mx-auto">
                  <h2 className="text-2xl lg:text-3xl font-bold text-center mb-12">Features</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Array.from({ length: 6 }, (_, i) => (
                      <div key={i} className="text-center space-y-4">
                        <div className="w-16 h-16 bg-primary/20 rounded-full mx-auto flex items-center justify-center">
                          <span className="text-primary font-bold">{i + 1}</span>
                        </div>
                        <h3 className="text-lg font-semibold">Feature {i + 1}</h3>
                        <p className="text-muted-foreground">
                          Description of this amazing feature and how it helps users.
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
            <code className="text-xs text-muted-foreground">
              Hero section with centered content + responsive features grid
            </code>
          </div>
        </div>
      </div>
    </div>
  ),
};

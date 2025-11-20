import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppLayout } from "@repo/ui/layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@repo/ui/components/ui/card";
import { Button } from "@repo/ui/components/ui/button";

const meta: Meta<typeof AppLayout> = {
  title: "Layouts/AppLayout",
  component: AppLayout,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A simple application layout wrapper that provides consistent container sizing, padding, and background. Supports different container sizes from 'sm' to 'full'.",
      },
    },
  },
  args: {
    containerSize: "xl",
  },
  argTypes: {
    containerSize: {
      control: { type: "select" },
      options: ["sm", "md", "lg", "xl", "2xl", "full"],
      description: "Maximum width constraint for the container",
    },
    className: {
      control: "text",
      description: "Additional CSS classes to apply to the layout wrapper",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample content component
const SampleContent = () => (
  <div className="space-y-6">
    <div className="text-center space-y-2">
      <h1 className="text-4xl font-bold tracking-tight">Welcome to Your App</h1>
      <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
        This is a demonstration of the AppLayout component with various container sizes and content layouts.
      </p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }, (_, i) => (
        <Card key={i}>
          <CardHeader>
            <CardTitle>Feature {i + 1}</CardTitle>
            <CardDescription>
              A brief description of feature {i + 1} and its benefits.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <Button variant="outline" size="sm">
              Learn More
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
);

export const Playground: Story = {
  render: (args) => (
    <AppLayout {...args}>
      <SampleContent />
    </AppLayout>
  ),
};

export const ExtraSmall: Story = {
  args: {
    containerSize: "sm",
  },
  parameters: {
    docs: {
      description: {
        story: "Container with max-width of 640px (sm breakpoint)",
      },
    },
  },
  render: (args) => (
    <AppLayout {...args}>
      <SampleContent />
    </AppLayout>
  ),
};

export const Medium: Story = {
  args: {
    containerSize: "md",
  },
  parameters: {
    docs: {
      description: {
        story: "Container with max-width of 768px (md breakpoint)",
      },
    },
  },
  render: (args) => (
    <AppLayout {...args}>
      <SampleContent />
    </AppLayout>
  ),
};

export const Large: Story = {
  args: {
    containerSize: "lg",
  },
  parameters: {
    docs: {
      description: {
        story: "Container with max-width of 1024px (lg breakpoint)",
      },
    },
  },
  render: (args) => (
    <AppLayout {...args}>
      <SampleContent />
    </AppLayout>
  ),
};

export const ExtraLarge: Story = {
  args: {
    containerSize: "xl",
  },
  parameters: {
    docs: {
      description: {
        story: "Container with max-width of 1280px (xl breakpoint) - Default size",
      },
    },
  },
  render: (args) => (
    <AppLayout {...args}>
      <SampleContent />
    </AppLayout>
  ),
};

export const DoubleExtraLarge: Story = {
  args: {
    containerSize: "2xl",
  },
  parameters: {
    docs: {
      description: {
        story: "Container with max-width of 1536px (2xl breakpoint)",
      },
    },
  },
  render: (args) => (
    <AppLayout {...args}>
      <SampleContent />
    </AppLayout>
  ),
};

export const FullWidth: Story = {
  args: {
    containerSize: "full",
  },
  parameters: {
    docs: {
      description: {
        story: "Full width container with no maximum width constraint",
      },
    },
  },
  render: (args) => (
    <AppLayout {...args}>
      <SampleContent />
    </AppLayout>
  ),
};

export const WithCustomStyling: Story = {
  args: {
    containerSize: "lg",
    className: "bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-900",
  },
  parameters: {
    docs: {
      description: {
        story: "AppLayout with custom gradient background styling",
      },
    },
  },
  render: (args) => (
    <AppLayout {...args}>
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Custom Styled Layout</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Example of AppLayout with custom gradient background styling.
          </p>
        </div>
        
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Welcome Back</CardTitle>
            <CardDescription>Sign in to your account to continue</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full">Get Started</Button>
            <Button variant="outline" className="w-full">Learn More</Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  ),
};

export const MinimalContent: Story = {
  args: {
    containerSize: "md",
  },
  parameters: {
    docs: {
      description: {
        story: "AppLayout with minimal content to show basic structure",
      },
    },
  },
  render: (args) => (
    <AppLayout {...args}>
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-semibold">Simple Layout</h1>
        <p className="text-muted-foreground">
          This demonstrates the AppLayout with minimal content.
        </p>
        <Button>Primary Action</Button>
      </div>
    </AppLayout>
  ),
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { Section } from "@repo/ui/layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@repo/ui/components/ui/card";
import { Button } from "@repo/ui/components/ui/button";
import { Badge } from "@repo/ui/components/ui/badge";

const meta: Meta<typeof Section> = {
  title: "Layouts/Section",
  component: Section,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Section component for organizing content areas. Supports grid layouts and fixed positioning with scrollable content. Can be used to create responsive card grids and content sections.",
      },
    },
  },
  args: {
    fixed: false,
    grid: false,
  },
  argTypes: {
    fixed: {
      control: "boolean",
      description: "Makes the section fixed with overflow auto and faded bottom",
    },
    grid: {
      control: "boolean", 
      description: "Applies responsive grid layout (1 col mobile, 2 col tablet, 3 col desktop)",
    },
    className: {
      control: "text",
      description: "Additional CSS classes to apply to the section",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample content components
const SampleCard = ({ title, description, index }: { title: string; description: string; index: number }) => (
  <Card>
    <CardHeader>
      <div className="flex items-center justify-between">
        <CardTitle className="text-lg">{title}</CardTitle>
        <Badge variant="secondary">#{index}</Badge>
      </div>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground mb-4">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod 
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <div className="flex gap-2">
        <Button size="sm">View</Button>
        <Button size="sm" variant="outline">Edit</Button>
      </div>
    </CardContent>
  </Card>
);

const SampleContent = ({ itemCount = 6 }: { itemCount?: number }) => (
  <>
    {Array.from({ length: itemCount }, (_, i) => (
      <SampleCard
        key={i}
        title={`Feature ${i + 1}`}
        description={`Description for feature ${i + 1} and its capabilities`}
        index={i + 1}
      />
    ))}
  </>
);

const SampleArticle = ({ title, index }: { title: string; index: number }) => (
  <article className="space-y-4 p-4 border rounded-lg">
    <header>
      <h2 className="text-xl font-semibold">{title} {index}</h2>
      <p className="text-sm text-muted-foreground">Published on March {index}, 2024</p>
    </header>
    <p className="text-muted-foreground">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, 
      nunc id aliquam tincidunt, nisl nunc tincidunt urna, vitae aliquam nunc 
      nunc vitae nunc. Sed auctor, nunc id aliquam tincidunt, nisl nunc tincidunt urna.
    </p>
    <p className="text-muted-foreground">
      Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere 
      cubilia curae; Donec velit neque, auctor sit amet aliquam vel, ullamcorper 
      sit amet ligula.
    </p>
    <footer className="flex gap-2">
      <Button size="sm" variant="outline">Read More</Button>
      <Button size="sm" variant="ghost">Share</Button>
    </footer>
  </article>
);

export const Playground: Story = {
  render: (args) => (
    <Section {...args}>
      <SampleContent />
    </Section>
  ),
};

export const GridLayout: Story = {
  args: {
    grid: true,
  },
  parameters: {
    docs: {
      description: {
        story: "Section with grid layout - responsive grid that adapts from 1 column on mobile to 3 columns on desktop",
      },
    },
  },
  render: (args) => (
    <Section {...args}>
      <SampleContent itemCount={9} />
    </Section>
  ),
};

export const RegularLayout: Story = {
  args: {
    grid: false,
  },
  parameters: {
    docs: {
      description: {
        story: "Section without grid layout - content flows naturally without grid constraints",
      },
    },
  },
  render: (args) => (
    <Section {...args} className="space-y-4">
      {Array.from({ length: 4 }, (_, i) => (
        <SampleArticle key={i} title="Article Title" index={i + 1} />
      ))}
    </Section>
  ),
};

export const FixedSection: Story = {
  args: {
    fixed: true,
    className: "h-96", // Set a fixed height to demonstrate scrolling
  },
  parameters: {
    docs: {
      description: {
        story: "Fixed section with overflow auto and faded bottom effect - content scrolls within the container",
      },
    },
  },
  render: (args) => (
    <Section {...args}>
      <div className="space-y-4">
        {Array.from({ length: 15 }, (_, i) => (
          <SampleArticle key={i} title="Scrollable Article" index={i + 1} />
        ))}
      </div>
    </Section>
  ),
};

export const FixedGridSection: Story = {
  args: {
    fixed: true,
    grid: true,
    className: "h-96", // Set a fixed height to demonstrate scrolling
  },
  parameters: {
    docs: {
      description: {
        story: "Combination of fixed positioning and grid layout - scrollable grid of cards",
      },
    },
  },
  render: (args) => (
    <Section {...args}>
      <SampleContent itemCount={18} />
    </Section>
  ),
};

export const CustomStyling: Story = {
  args: {
    grid: true,
    className: "bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 p-6 rounded-lg",
  },
  parameters: {
    docs: {
      description: {
        story: "Section with custom background gradient and padding",
      },
    },
  },
  render: (args) => (
    <Section {...args}>
      <SampleContent itemCount={6} />
    </Section>
  ),
};

export const DashboardCards: Story = {
  args: {
    grid: true,
  },
  parameters: {
    docs: {
      description: {
        story: "Dashboard-style layout with metric cards in a grid",
      },
    },
  },
  render: (args) => (
    <Section {...args}>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">$45,231.89</div>
          <p className="text-xs text-muted-foreground">+20.1% from last month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Subscriptions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">+2350</div>
          <p className="text-xs text-muted-foreground">+180.1% from last month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Sales</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">+12,234</div>
          <p className="text-xs text-muted-foreground">+19% from last month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Active Now</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">+573</div>
          <p className="text-xs text-muted-foreground">+201 since last hour</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">3.2%</div>
          <p className="text-xs text-muted-foreground">+0.3% from last month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Average Order</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">$127.50</div>
          <p className="text-xs text-muted-foreground">+$12.30 from last month</p>
        </CardContent>
      </Card>
    </Section>
  ),
};

export const EmptyState: Story = {
  args: {
    grid: true,
    className: "min-h-64 flex items-center justify-center",
  },
  parameters: {
    docs: {
      description: {
        story: "Section with empty state content",
      },
    },
  },
  render: (args) => (
    <Section {...args}>
      <div className="text-center space-y-4 col-span-full">
        <div className="w-12 h-12 mx-auto bg-muted rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-medium">No items found</h3>
          <p className="text-muted-foreground">There are no items to display at the moment.</p>
        </div>
        <Button>Add New Item</Button>
      </div>
    </Section>
  ),
};

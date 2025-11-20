import { AppLayout, Main, Section } from "@repo/ui/layout";
import { HorizontalNavbar, type HorizontalNavItem, type HorizontalNavAction } from "@repo/ui/nbars";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Phone, ArrowRight, MessageCircle } from "lucide-react";
import { useState } from "react";

// Sample data matching the image style
const businessNavItems: HorizontalNavItem[] = [
  { 
    id: "work", 
    label: "Scope of work", 
    href: "/work" 
  },
  { 
    id: "pricing", 
    label: "Pricing", 
    href: "/pricing" 
  },
  { 
    id: "faqs", 
    label: "FAQs", 
    href: "/faqs" 
  },
];

const businessActions: HorizontalNavAction[] = [
  { 
    id: "contact", 
    label: "", 
    icon: <Phone className="h-5 w-5" />,
    variant: "outline",
    href: "/contact" 
  },
  { 
    id: "get-started", 
    label: "", 
    icon: <ArrowRight className="h-5 w-5" />,
    variant: "default",
    href: "/get-started" 
  },
];

const appNavItems: HorizontalNavItem[] = [
  { 
    id: "dashboard", 
    label: "Dashboard", 
    href: "/dashboard" 
  },
  { 
    id: "projects", 
    label: "Projects", 
    href: "/projects" 
  },
  { 
    id: "team", 
    label: "Team", 
    href: "/team" 
  },
  { 
    id: "analytics", 
    label: "Analytics", 
    href: "/analytics" 
  },
];

const appActions: HorizontalNavAction[] = [
  { id: "messages", label: "Messages", icon: <MessageCircle className="h-4 w-4" />, variant: "ghost", href: "/messages" },
];

const meta: Meta<typeof HorizontalNavbar> = {
  title: "Navbar/Horizontal",
  component: HorizontalNavbar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A sleek horizontal navigation bar component inspired by modern web applications. Features dark/light themes, text-based navigation with active indicators, and customizable action buttons.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["fixed", "floating", "static"],
      description: "The positioning variant of the navbar",
    },
    position: {
      control: "select",
      options: ["top", "bottom"],
      description: "Whether the navbar appears at the top or bottom",
    },
    theme: {
      control: "select",
      options: ["dark", "light"],
      description: "The color theme of the navbar",
    },
    rounded: {
      control: "boolean",
      description: "Whether to apply rounded corners",
    },
    blur: {
      control: "boolean",
      description: "Whether to apply backdrop blur effect",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive wrapper component
const InteractiveHorizontalNav = ({ 
  items, 
  actions = [], 
  ...props 
}: { 
  items: HorizontalNavItem[], 
  actions?: HorizontalNavAction[] 
} & any) => {
  const [activeItem, setActiveItem] = useState(items[1].id); // Start with "Pricing" active like in the image

  return (
    <AppLayout>
      <HorizontalNavbar
        items={items}
        actions={actions}
        activeItem={activeItem}
        onItemClick={(item: HorizontalNavItem) => setActiveItem(item.id)}
        {...props}
      />
      
      <Main className={props.position === 'bottom' ? 'mb-20' : 'mt-20'}>
        <Section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
          <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">
                {props.theme === 'dark' ? 'Dark Theme Navigation' : 'Light Theme Navigation'}
              </h1>
              <p className="text-muted-foreground text-lg">
                Active section: <span className="font-semibold text-primary">{activeItem}</span>
              </p>
            </div>
            
            {/* Demo content sections */}
            <div className="space-y-20">
              {items.map((item: HorizontalNavItem) => (
                <div key={item.id} className="text-center">
                  <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-semibold mb-6 capitalize">{item.label}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {Array.from({ length: 6 }, (_, i) => (
                        <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                          <div className="h-32 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 rounded-lg mb-4"></div>
                          <h3 className="font-semibold mb-2">{item.label} Item {i + 1}</h3>
                          <p className="text-sm text-muted-foreground">
                            Content related to {item.label.toLowerCase()} section.
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </Main>
    </AppLayout>
  );
};

// Business style - Dark theme like in the image
export const BusinessDark: Story = {
  render: (args: any) => (
    <InteractiveHorizontalNav 
      items={businessNavItems} 
      actions={businessActions} 
      {...args} 
    />
  ),
  args: {
    variant: "floating",
    position: "top",
    theme: "dark",
    rounded: true,
    blur: true,
  },
};

// Business style - Light theme
export const BusinessLight: Story = {
  render: (args: any) => (
    <InteractiveHorizontalNav 
      items={businessNavItems} 
      actions={businessActions} 
      {...args} 
    />
  ),
  args: {
    variant: "floating",
    position: "top",
    theme: "light",
    rounded: true,
    blur: true,
  },
};

// App dashboard style - Dark
export const AppDashboardDark: Story = {
  render: (args: any) => (
    <InteractiveHorizontalNav 
      items={appNavItems} 
      actions={appActions} 
      {...args} 
    />
  ),
  args: {
    variant: "floating",
    position: "top",
    theme: "dark",
    rounded: true,
    blur: true,
  },
};

// Fixed top navbar
export const FixedTop: Story = {
  render: (args: any) => (
    <InteractiveHorizontalNav 
      items={businessNavItems} 
      actions={businessActions} 
      {...args} 
    />
  ),
  args: {
    variant: "fixed",
    position: "top",
    theme: "dark",
    rounded: false,
    blur: true,
  },
};

// Bottom positioned navbar
export const BottomPositioned: Story = {
  render: (args: any) => (
    <InteractiveHorizontalNav 
      items={appNavItems} 
      actions={appActions} 
      {...args} 
    />
  ),
  args: {
    variant: "floating",
    position: "bottom",
    theme: "dark",
    rounded: true,
    blur: true,
  },
};

// Static navbar (no positioning)
export const StaticNavbar: Story = {
  render: (args: any) => (
    <div className="p-8 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <HorizontalNavbar
        items={businessNavItems}
        actions={businessActions}
        activeItem="pricing"
        onItemClick={() => {}}
        {...args}
      />
      <div className="mt-8 p-8 bg-white dark:bg-gray-800 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Static Navigation Example</h2>
        <p className="text-muted-foreground">
          This navbar is positioned statically within the content flow.
        </p>
      </div>
    </div>
  ),
  args: {
    variant: "static",
    theme: "dark",
    rounded: true,
    blur: false,
  },
};

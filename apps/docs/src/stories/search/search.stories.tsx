import { Search, SearchProvider } from "@repo/ui/common";
import type { Meta, StoryObj } from "@storybook/react-vite";

// Search stories: command menu trigger button.
const meta = {
  title: "Navbar/Search",
  component: Search,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Command menu trigger button that opens the palette provided by SearchProvider.",
      },
    },
  },
  args: {
    placeholder: "Search",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Search>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: {
    docs: {
      description: { story: "Default search trigger with placeholder." },
    },
  },
  render: (args) => (
    <SearchProvider>
      <div className="w-[320px]">
        <Search {...args} />
      </div>
    </SearchProvider>
  ),
};

export const CustomPlaceholder: Story = {
  args: { placeholder: "Quick search (⌘K)" },
  parameters: {
    docs: {
      description: { story: "Custom placeholder text." },
    },
  },
  render: (args) => (
    <SearchProvider>
      <div className="w-[320px]">
        <Search {...args} />
      </div>
    </SearchProvider>
  ),
};

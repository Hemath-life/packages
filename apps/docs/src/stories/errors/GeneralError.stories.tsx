import type { Meta, StoryObj } from "@storybook/react-vite";
import { GeneralError } from "@repo/ui/errors";

const meta: Meta<typeof GeneralError> = {
  title: "Errors/500 General Error",
  component: GeneralError,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  args: { minimal: false },
  argTypes: {
    minimal: {
      control: "boolean",
      description: "Hide the big status code and actions for a compact embed",
    },
  },
  decorators: [(Story) => <Story />],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Minimal: Story = { args: { minimal: true } };

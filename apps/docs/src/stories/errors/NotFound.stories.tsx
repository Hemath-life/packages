import type { Meta, StoryObj } from "@storybook/react-vite";
import { NotFoundError } from "@repo/ui/errors";

const meta: Meta<typeof NotFoundError> = {
  title: "Errors/404 Not Found",
  component: NotFoundError,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  decorators: [(Story) => <Story />],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

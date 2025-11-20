import type { Meta, StoryObj } from "@storybook/react-vite";
import { ForbiddenError } from "@repo/ui/errors";

const meta: Meta<typeof ForbiddenError> = {
  title: "Errors/403 Forbidden",
  component: ForbiddenError,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  decorators: [(Story) => <Story />],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { UnauthorisedError } from "@repo/ui/errors";

const meta: Meta<typeof UnauthorisedError> = {
  title: "Errors/401 Unauthorized",
  component: UnauthorisedError,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  decorators: [(Story) => <Story />],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

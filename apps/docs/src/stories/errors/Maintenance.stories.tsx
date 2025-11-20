import type { Meta, StoryObj } from "@storybook/react-vite";
import { MaintenanceError } from "@repo/ui/errors";

const meta: Meta<typeof MaintenanceError> = {
  title: "Errors/503 Maintenance",
  component: MaintenanceError,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  decorators: [(Story) => <Story />],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

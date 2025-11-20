import type { Meta, StoryObj } from "@storybook/react-vite";
import { Otp } from "@repo/ui/pages";

const meta: Meta<typeof Otp> = {
  title: "Pages/Auth/Otp",
  component: Otp,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The two-factor authentication (OTP) page. Use this to review the instructions, code entry layout, and the resend link copy.",
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Focus on instruction tone, code input clarity, and the resend link visibility. Resize the viewport to check responsiveness.",
      },
    },
  },
};

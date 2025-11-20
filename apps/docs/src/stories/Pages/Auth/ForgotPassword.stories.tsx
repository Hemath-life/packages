import type { Meta, StoryObj } from "@storybook/react-vite";
import { ForgotPassword } from "@repo/ui/pages";

const meta: Meta<typeof ForgotPassword> = {
  title: "Pages/Auth/ForgotPassword",
  component: ForgotPassword,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The Forgot Password page where users request a reset link. Use this to review copy clarity, form labels, and the link to Sign Up.",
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
          "Check the clarity of the instructions, field label, and the visibility of the Sign Up link. Review on a narrow viewport too.",
      },
    },
  },
};

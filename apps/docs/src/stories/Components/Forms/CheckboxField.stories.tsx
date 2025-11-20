import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckboxField } from "@repo/ui/forms";

/**
 * CheckboxField is a checkbox component with integrated label, description, and error handling.
 * It's perfect for terms acceptance, feature toggles, settings, and any binary choice scenarios.
 */
const meta: Meta<typeof CheckboxField> = {
    title: "Components/Forms/CheckboxField",
    component: CheckboxField,
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: "A checkbox field component with built-in label, description, and error handling for binary choices.",
            },
        },
    },
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="w-96 p-6">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof CheckboxField>;

/**
 * Basic checkbox field
 */
export const Default: Story = {
    render: () => {
        const [checked, setChecked] = useState(false);
        
        return (
            <CheckboxField
                id="newsletter"
                label="Subscribe to newsletter"
                checked={checked}
                onChange={setChecked}
            />
        );
    },
};

/**
 * Required checkbox with description
 */
export const Required: Story = {
    render: () => {
        const [checked, setChecked] = useState(false);
        
        return (
            <CheckboxField
                id="terms"
                label="Accept Terms and Conditions"
                checked={checked}
                onChange={setChecked}
                required={true}
                description="You must accept our terms and conditions to continue"
            />
        );
    },
};

/**
 * Checkbox with error state
 */
export const WithError: Story = {
    render: () => {
        const [checked, setChecked] = useState(false);
        
        return (
            <CheckboxField
                id="privacy"
                label="Accept Privacy Policy"
                checked={checked}
                onChange={setChecked}
                required={true}
                error="You must accept the privacy policy to proceed"
                description="Please review and accept our privacy policy"
            />
        );
    },
};

/**
 * Disabled checkbox
 */
export const Disabled: Story = {
    render: () => {
        const [checked, setChecked] = useState(false);
        
        return (
            <CheckboxField
                id="feature"
                label="Enable beta features"
                checked={checked}
                onChange={setChecked}
                disabled={true}
                description="This feature is currently unavailable"
            />
        );
    },
};

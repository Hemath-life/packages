import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AreaField, type AreaFieldProps } from "@repo/ui/forms";

/**
 * AreaField is a textarea component with label, description, and error handling.
 * It supports various configurations including validation states, character limits,
 * and different sizes through the rows property.
 */
const meta: Meta<AreaFieldProps> = {
    title: "Components/Forms/AreaField",
    component: AreaField,
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: "A flexible textarea field component with built-in label, validation, and description support.",
            },
        },
    },
    tags: ["autodocs"],
    argTypes: {
        id: {
            control: { type: "text" },
            description: "Unique identifier for the textarea field",
        },
        label: {
            control: { type: "text" },
            description: "Label text for the field",
        },
        value: {
            control: { type: "text" },
            description: "Current value of the textarea",
        },
        onChange: {
            description: "Callback fired when the value changes",
        },
        placeholder: {
            control: { type: "text" },
            description: "Placeholder text shown when field is empty",
        },
        required: {
            control: { type: "boolean" },
            description: "Whether the field is required",
        },
        disabled: {
            control: { type: "boolean" },
            description: "Whether the field is disabled",
        },
        maxLength: {
            control: { type: "number" },
            description: "Maximum number of characters allowed",
        },
        rows: {
            control: { type: "number", min: 1, max: 10 },
            description: "Number of visible text lines",
        },
        className: {
            control: { type: "text" },
            description: "Additional CSS classes",
        },
        description: {
            control: { type: "text" },
            description: "Helper text shown below the field",
        },
        error: {
            control: { type: "text" },
            description: "Error message to display",
        },
    },
    decorators: [
        (Story) => (
            <div className="w-96 p-6">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<AreaFieldProps>;

/**
 * Default AreaField with basic configuration
 */
export const Default: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <AreaField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "description",
        label: "Description",
        value: "",
        placeholder: "Enter a description...",
    },
};

/**
 * AreaField with required indicator
 */
export const Required: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <AreaField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "feedback",
        label: "Feedback",
        value: "",
        placeholder: "Please provide your feedback",
        required: true,
        description: "Your feedback helps us improve our service",
    },
};

/**
 * AreaField with error state
 */
export const WithError: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <AreaField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "comments",
        label: "Comments",
        value: "",
        placeholder: "Enter your comments",
        required: true,
        error: "Comments are required and must be at least 10 characters long",
    },
};

/**
 * AreaField with character limit
 */
export const WithCharacterLimit: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <div className="space-y-2">
                <AreaField
                    {...args}
                    value={value}
                    onChange={(newValue: string) => {
                        setValue(newValue);
                    }}
                />
                <div className="text-xs text-muted-foreground text-right">
                    {value.length}/{args.maxLength} characters
                </div>
            </div>
        );
    },
    args: {
        id: "bio",
        label: "Biography",
        value: "",
        placeholder: "Tell us about yourself",
        maxLength: 200,
        description: "Brief description for your profile",
    },
};

/**
 * Disabled AreaField
 */
export const Disabled: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <AreaField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "readonly-notes",
        label: "System Notes",
        value: "This field contains system-generated notes that cannot be modified by users.",
        disabled: true,
        description: "This information is automatically generated",
    },
};

/**
 * Large AreaField with more rows
 */
export const Large: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <AreaField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "article-content",
        label: "Article Content",
        value: "",
        placeholder: "Write your article content here...",
        rows: 8,
        description: "Use this area to write the main content of your article",
    },
};

/**
 * AreaField with pre-filled content
 */
export const WithValue: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <AreaField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "existing-note",
        label: "Meeting Notes",
        value: "Discussion points:\n- Review quarterly results\n- Plan next sprint\n- Address customer feedback\n\nAction items:\n- Update documentation\n- Schedule team meeting",
        rows: 6,
        description: "Notes from the previous meeting",
    },
};

/**
 * Compact AreaField with minimal styling
 */
export const Compact: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <AreaField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "quick-note",
        label: "Quick Note",
        value: "",
        placeholder: "Add a quick note...",
        rows: 2,
    },
};

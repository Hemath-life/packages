import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { FormField, type FormFieldProps } from "@repo/ui/forms";

/**
 * FormField is a versatile input component with label, description, and error handling.
 * It supports various input types including text, email, password, number, date, and more.
 * The component includes special handling for card numbers and provides comprehensive validation states.
 */
const meta: Meta<FormFieldProps> = {
    title: "Components/Forms/FormField",
    component: FormField,
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: "A flexible input field component with built-in label, validation, and description support for various input types.",
            },
        },
    },
    tags: ["autodocs"],
    argTypes: {
        id: {
            control: { type: "text" },
            description: "Unique identifier for the input field",
        },
        label: {
            control: { type: "text" },
            description: "Label text for the field",
        },
        value: {
            control: { type: "text" },
            description: "Current value of the input",
        },
        onChange: {
            description: "Callback fired when the value changes",
        },
        placeholder: {
            control: { type: "text" },
            description: "Placeholder text shown when field is empty",
        },
        type: {
            control: { type: "select" },
            options: ["text", "email", "password", "number", "date", "time", "url", "tel"],
            description: "HTML input type",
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
        min: {
            control: { type: "text" },
            description: "Minimum value (for number/date inputs)",
        },
        max: {
            control: { type: "text" },
            description: "Maximum value (for number/date inputs)",
        },
        step: {
            control: { type: "text" },
            description: "Step value (for number inputs)",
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
type Story = StoryObj<FormFieldProps>;

/**
 * Default text input field
 */
export const Default: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <FormField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "firstName",
        label: "First Name",
        value: "",
        placeholder: "Enter your first name",
        type: "text",
    },
};

/**
 * Required field with validation
 */
export const Required: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <FormField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "email",
        label: "Email Address",
        value: "",
        placeholder: "Enter your email address",
        type: "email",
        required: true,
        description: "We'll use this to send you important updates",
    },
};

/**
 * Field with error state
 */
export const WithError: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <FormField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "username",
        label: "Username",
        value: "ab",
        placeholder: "Choose a username",
        type: "text",
        required: true,
        error: "Username must be at least 3 characters long",
        description: "Must be unique and at least 3 characters",
    },
};

/**
 * Password input field
 */
export const Password: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <FormField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "password",
        label: "Password",
        value: "",
        placeholder: "Enter your password",
        type: "password",
        required: true,
        description: "Must be at least 8 characters with numbers and symbols",
    },
};

/**
 * Number input with min/max/step
 */
export const NumberInput: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <FormField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "age",
        label: "Age",
        value: "",
        placeholder: "Enter your age",
        type: "number",
        min: 18,
        max: 100,
        step: 1,
        description: "Must be between 18 and 100",
    },
};

/**
 * Date input field
 */
export const DateInput: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <FormField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "birthDate",
        label: "Birth Date",
        value: "",
        type: "date",
        required: true,
        description: "Your date of birth",
    },
};

/**
 * Card number input with special formatting
 */
export const CardNumber: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <FormField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "cardNumber",
        label: "Card Number",
        value: "",
        placeholder: "1234 5678 9012 3456",
        type: "text",
        maxLength: 16,
        required: true,
        description: "Enter your 16-digit card number (digits only)",
    },
};

/**
 * Phone number input
 */
export const PhoneNumber: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <FormField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "phone",
        label: "Phone Number",
        value: "",
        placeholder: "+1 (555) 123-4567",
        type: "tel",
        description: "Include country code",
    },
};

/**
 * URL input field
 */
export const UrlInput: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <FormField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "website",
        label: "Website URL",
        value: "",
        placeholder: "https://example.com",
        type: "url",
        description: "Your personal or company website",
    },
};

/**
 * Disabled input field
 */
export const Disabled: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <FormField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "userId",
        label: "User ID",
        value: "USR-12345",
        type: "text",
        disabled: true,
        description: "This ID is automatically generated",
    },
};

/**
 * Field with character limit
 */
export const WithCharacterLimit: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <div className="space-y-2">
                <FormField
                    {...args}
                    value={value}
                    onChange={(newValue: string) => {
                        setValue(newValue);
                    }}
                />
                <div className="text-xs text-muted-foreground text-right">
                    {String(value).length}/{args.maxLength} characters
                </div>
            </div>
        );
    },
    args: {
        id: "title",
        label: "Job Title",
        value: "",
        placeholder: "Enter your job title",
        type: "text",
        maxLength: 50,
        description: "Brief description of your role",
    },
};

/**
 * Time input field
 */
export const TimeInput: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <FormField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "appointmentTime",
        label: "Appointment Time",
        value: "",
        type: "time",
        required: true,
        description: "Select your preferred appointment time",
    },
};

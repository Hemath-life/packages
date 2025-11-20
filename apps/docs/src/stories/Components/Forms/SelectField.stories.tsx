import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SelectField, type SelectFieldProps } from "@repo/ui/forms";

/**
 * SelectField is an advanced select component with label, description, error handling, and custom input support.
 * It supports standard dropdown selection as well as the ability to allow users to enter custom values
 * when the predefined options don't meet their needs.
 */
const meta: Meta<SelectFieldProps> = {
    title: "Components/Forms/SelectField",
    component: SelectField,
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: "A flexible select field component with dropdown options and optional custom input functionality.",
            },
        },
    },
    tags: ["autodocs"],
    argTypes: {
        id: {
            control: { type: "text" },
            description: "Unique identifier for the select field",
        },
        label: {
            control: { type: "text" },
            description: "Label text for the field",
        },
        value: {
            control: { type: "text" },
            description: "Currently selected value",
        },
        onChange: {
            description: "Callback fired when the selection changes",
        },
        placeholder: {
            control: { type: "text" },
            description: "Placeholder text shown when no option is selected",
        },
        required: {
            control: { type: "boolean" },
            description: "Whether the field is required",
        },
        options: {
            control: { type: "object" },
            description: "Array of available options",
        },
        allowCustom: {
            control: { type: "boolean" },
            description: "Whether to allow custom input beyond predefined options",
        },
        customLabel: {
            control: { type: "text" },
            description: "Label for the custom input option",
        },
        disabled: {
            control: { type: "boolean" },
            description: "Whether the field is disabled",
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
type Story = StoryObj<SelectFieldProps>;

const countryOptions = [
    "United States",
    "Canada",
    "United Kingdom",
    "Germany",
    "France",
    "Japan",
    "Australia",
    "Brazil",
    "India",
    "China",
];

const roleOptions = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "DevOps Engineer",
    "Product Manager",
    "UI/UX Designer",
    "Data Scientist",
    "QA Engineer",
];

const priorityOptions = ["Low", "Medium", "High", "Critical"];

const departmentOptions = [
    "Engineering",
    "Product",
    "Design",
    "Marketing",
    "Sales",
    "Human Resources",
    "Finance",
    "Operations",
];

/**
 * Basic select field with predefined options
 */
export const Default: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <SelectField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "country",
        label: "Country",
        value: "",
        placeholder: "Select a country",
        options: countryOptions,
    },
};

/**
 * Required select field
 */
export const Required: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <SelectField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "role",
        label: "Job Role",
        value: "",
        placeholder: "Select your role",
        options: roleOptions,
        required: true,
        description: "Choose the role that best matches your position",
    },
};

/**
 * Select field with error state
 */
export const WithError: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <SelectField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "priority",
        label: "Priority Level",
        value: "",
        placeholder: "Select priority",
        options: priorityOptions,
        required: true,
        error: "Priority level is required for this task",
        description: "Choose the urgency level for this item",
    },
};

/**
 * Select field with custom input option
 */
export const WithCustomInput: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <SelectField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "department",
        label: "Department",
        value: "",
        placeholder: "Select or enter department",
        options: departmentOptions,
        allowCustom: true,
        customLabel: "Other",
        description: "Select from the list or enter a custom department",
    },
};

/**
 * Select field with pre-selected value
 */
export const WithSelectedValue: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <SelectField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "defaultCountry",
        label: "Country",
        value: "United States",
        placeholder: "Select a country",
        options: countryOptions,
        description: "Your current location",
    },
};

/**
 * Select field with custom value (not in predefined options)
 */
export const WithCustomValue: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <SelectField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "customRole",
        label: "Job Role",
        value: "Solutions Architect",
        placeholder: "Select or enter role",
        options: roleOptions,
        allowCustom: true,
        customLabel: "Other",
        description: "This shows a custom value not in the predefined list",
    },
};

/**
 * Disabled select field
 */
export const Disabled: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <SelectField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "lockedDepartment",
        label: "Department",
        value: "Engineering",
        placeholder: "Select department",
        options: departmentOptions,
        disabled: true,
        description: "This field is locked based on your user permissions",
    },
};

/**
 * Small list of options
 */
export const SmallList: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <SelectField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "status",
        label: "Status",
        value: "",
        placeholder: "Select status",
        options: ["Active", "Inactive", "Pending"],
        required: true,
        description: "Current status of the item",
    },
};

/**
 * Large list with many options
 */
export const LargeList: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <SelectField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "timezone",
        label: "Timezone",
        value: "",
        placeholder: "Select timezone",
        options: [
            "UTC-12:00 International Date Line West",
            "UTC-11:00 Midway Island, Samoa",
            "UTC-10:00 Hawaii",
            "UTC-09:00 Alaska",
            "UTC-08:00 Pacific Time (US & Canada)",
            "UTC-07:00 Mountain Time (US & Canada)",
            "UTC-06:00 Central Time (US & Canada)",
            "UTC-05:00 Eastern Time (US & Canada)",
            "UTC-04:00 Atlantic Time (Canada)",
            "UTC-03:00 Brasilia, Buenos Aires",
            "UTC-02:00 Mid-Atlantic",
            "UTC-01:00 Azores",
            "UTC+00:00 Greenwich Mean Time",
            "UTC+01:00 Central European Time",
            "UTC+02:00 Eastern European Time",
            "UTC+03:00 Moscow, Baghdad",
            "UTC+04:00 Abu Dhabi, Muscat",
            "UTC+05:00 Ekaterinburg, Islamabad",
            "UTC+06:00 Almaty, Dhaka",
            "UTC+07:00 Bangkok, Hanoi",
            "UTC+08:00 Beijing, Singapore",
            "UTC+09:00 Tokyo, Seoul",
            "UTC+10:00 Canberra, Melbourne",
            "UTC+11:00 Magadan, Solomon Is.",
            "UTC+12:00 Auckland, Fiji",
        ],
        allowCustom: false,
        description: "Select your local timezone",
    },
};

/**
 * Compact select with minimal options
 */
export const Compact: Story = {
    render: (args) => {
        const [value, setValue] = useState(args.value || "");
        
        return (
            <SelectField
                {...args}
                value={value}
                onChange={(newValue: string) => {
                    setValue(newValue);
                }}
            />
        );
    },
    args: {
        id: "yesNo",
        label: "Agree to Terms",
        value: "",
        placeholder: "Select option",
        options: ["Yes", "No"],
        required: true,
    },
};

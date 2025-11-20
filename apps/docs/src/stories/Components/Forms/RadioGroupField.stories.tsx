import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { RadioGroupField } from "@repo/ui/forms";

/**
 * RadioGroupField is a radio button group component with integrated label, description, and error handling.
 * It's perfect for single-choice selections like theme preferences, priority levels, or any mutually exclusive options.
 */
const meta: Meta<typeof RadioGroupField> = {
    title: "Components/Forms/RadioGroupField",
    component: RadioGroupField,
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: "A radio button group field component with built-in label, description, and error handling for single-choice selections.",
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
type Story = StoryObj<typeof RadioGroupField>;

const themeOptions = [
    { value: "light", label: "Light" },
    { value: "dark", label: "Dark" },
    { value: "system", label: "System" },
];

const priorityOptions = [
    { value: "low", label: "Low", description: "No rush, can be done when convenient" },
    { value: "medium", label: "Medium", description: "Should be completed within the week" },
    { value: "high", label: "High", description: "Important, needs attention soon" },
    { value: "critical", label: "Critical", description: "Urgent, requires immediate attention" },
];

const sizeOptions = [
    { value: "xs", label: "Extra Small" },
    { value: "sm", label: "Small" },
    { value: "md", label: "Medium" },
    { value: "lg", label: "Large" },
    { value: "xl", label: "Extra Large" },
];

/**
 * Basic radio group
 */
export const Default: Story = {
    render: () => {
        const [value, setValue] = useState("");
        
        return (
            <RadioGroupField
                id="theme"
                label="Theme preference"
                value={value}
                onChange={setValue}
                options={themeOptions}
            />
        );
    },
};

/**
 * Radio group with description
 */
export const WithDescription: Story = {
    render: () => {
        const [value, setValue] = useState("medium");
        
        return (
            <RadioGroupField
                id="priority"
                label="Task Priority"
                value={value}
                onChange={setValue}
                options={priorityOptions}
                description="Select the priority level for this task"
            />
        );
    },
};

/**
 * Required radio group with error
 */
export const WithError: Story = {
    render: () => {
        const [value, setValue] = useState("");
        
        return (
            <RadioGroupField
                id="size"
                label="Size"
                value={value}
                onChange={setValue}
                options={sizeOptions}
                required={true}
                error="Please select a size to continue"
                description="Choose your preferred size"
            />
        );
    },
};

/**
 * Disabled radio group
 */
export const Disabled: Story = {
    render: () => {
        const [value, setValue] = useState("medium");
        
        return (
            <RadioGroupField
                id="locked-priority"
                label="Priority Level"
                value={value}
                onChange={setValue}
                options={priorityOptions}
                disabled={true}
                description="Priority is locked by the system administrator"
            />
        );
    },
};

/**
 * Horizontal layout
 */
export const Horizontal: Story = {
    render: () => {
        const [value, setValue] = useState("light");
        
        return (
            <RadioGroupField
                id="theme-horizontal"
                label="Theme"
                value={value}
                onChange={setValue}
                options={themeOptions}
                orientation="horizontal"
                description="Choose your preferred theme"
            />
        );
    },
};

/**
 * User preference survey
 */
export const UserSurvey: Story = {
    render: () => {
        const [experience, setExperience] = useState("");
        const [frequency, setFrequency] = useState("");
        const [satisfaction, setSatisfaction] = useState("");
        
        const experienceOptions = [
            { value: "beginner", label: "Beginner", description: "New to this type of software" },
            { value: "intermediate", label: "Intermediate", description: "Some experience with similar tools" },
            { value: "advanced", label: "Advanced", description: "Very experienced user" },
            { value: "expert", label: "Expert", description: "Professional or power user" },
        ];
        
        const frequencyOptions = [
            { value: "daily", label: "Daily" },
            { value: "weekly", label: "Weekly" },
            { value: "monthly", label: "Monthly" },
            { value: "rarely", label: "Rarely" },
        ];
        
        const satisfactionOptions = [
            { value: "very-satisfied", label: "Very Satisfied" },
            { value: "satisfied", label: "Satisfied" },
            { value: "neutral", label: "Neutral" },
            { value: "dissatisfied", label: "Dissatisfied" },
            { value: "very-dissatisfied", label: "Very Dissatisfied" },
        ];
        
        return (
            <div className="space-y-8">
                <h3 className="text-lg font-semibold">User Experience Survey</h3>
                
                <RadioGroupField
                    id="experience-level"
                    label="Experience Level"
                    value={experience}
                    onChange={setExperience}
                    options={experienceOptions}
                    description="How would you describe your experience level?"
                />
                
                <RadioGroupField
                    id="usage-frequency"
                    label="Usage Frequency"
                    value={frequency}
                    onChange={setFrequency}
                    options={frequencyOptions}
                    orientation="horizontal"
                    description="How often do you use this application?"
                />
                
                <RadioGroupField
                    id="satisfaction-level"
                    label="Satisfaction Level"
                    value={satisfaction}
                    onChange={setSatisfaction}
                    options={satisfactionOptions}
                    description="How satisfied are you with the application?"
                />
            </div>
        );
    },
};

/**
 * Settings configuration
 */
export const SettingsConfig: Story = {
    render: () => {
        const [autoSave, setAutoSave] = useState("5min");
        const [emailFreq, setEmailFreq] = useState("weekly");
        const [dataRetention, setDataRetention] = useState("1year");
        
        const autoSaveOptions = [
            { value: "never", label: "Never", description: "Manual save only" },
            { value: "1min", label: "1 minute", description: "Save every minute" },
            { value: "5min", label: "5 minutes", description: "Save every 5 minutes" },
            { value: "15min", label: "15 minutes", description: "Save every 15 minutes" },
        ];
        
        const emailOptions = [
            { value: "realtime", label: "Real-time", description: "Immediate notifications" },
            { value: "daily", label: "Daily digest", description: "Summary once per day" },
            { value: "weekly", label: "Weekly digest", description: "Summary once per week" },
            { value: "never", label: "Never", description: "No email notifications" },
        ];
        
        const retentionOptions = [
            { value: "30days", label: "30 days" },
            { value: "6months", label: "6 months" },
            { value: "1year", label: "1 year" },
            { value: "forever", label: "Forever" },
        ];
        
        return (
            <div className="space-y-8">
                <h3 className="text-lg font-semibold">Application Settings</h3>
                
                <RadioGroupField
                    id="auto-save"
                    label="Auto-save Frequency"
                    value={autoSave}
                    onChange={setAutoSave}
                    options={autoSaveOptions}
                    description="How often should your work be automatically saved?"
                />
                
                <RadioGroupField
                    id="email-frequency"
                    label="Email Notifications"
                    value={emailFreq}
                    onChange={setEmailFreq}
                    options={emailOptions}
                    description="How often would you like to receive email updates?"
                />
                
                <RadioGroupField
                    id="data-retention"
                    label="Data Retention Period"
                    value={dataRetention}
                    onChange={setDataRetention}
                    options={retentionOptions}
                    orientation="horizontal"
                    description="How long should we keep your data?"
                />
            </div>
        );
    },
};

/**
 * Form validation example
 */
export const FormValidation: Story = {
    render: () => {
        const [paymentMethod, setPaymentMethod] = useState("");
        const [shippingSpeed, setShippingSpeed] = useState("");
        const [submitted, setSubmitted] = useState(false);
        
        const paymentOptions = [
            { value: "credit", label: "Credit Card", description: "Visa, MasterCard, American Express" },
            { value: "paypal", label: "PayPal", description: "Pay with your PayPal account" },
            { value: "apple", label: "Apple Pay", description: "Quick payment with Touch ID" },
            { value: "google", label: "Google Pay", description: "Pay with Google Pay" },
        ];
        
        const shippingOptions = [
            { value: "standard", label: "Standard (5-7 days)", description: "Free shipping" },
            { value: "express", label: "Express (2-3 days)", description: "$9.99" },
            { value: "overnight", label: "Overnight", description: "$24.99" },
        ];
        
        const handleSubmit = () => {
            setSubmitted(true);
        };
        
        const isValid = paymentMethod && shippingSpeed;
        
        return (
            <div className="space-y-6">
                <h3 className="text-lg font-semibold">Checkout Form</h3>
                
                <RadioGroupField
                    id="payment-method"
                    label="Payment Method"
                    value={paymentMethod}
                    onChange={setPaymentMethod}
                    options={paymentOptions}
                    required={true}
                    error={submitted && !paymentMethod ? "Please select a payment method" : ""}
                    description="Choose how you'd like to pay"
                />
                
                <RadioGroupField
                    id="shipping-speed"
                    label="Shipping Speed"
                    value={shippingSpeed}
                    onChange={setShippingSpeed}
                    options={shippingOptions}
                    required={true}
                    error={submitted && !shippingSpeed ? "Please select a shipping option" : ""}
                    description="How quickly do you need your order?"
                />
                
                <button
                    onClick={handleSubmit}
                    className={`px-4 py-2 rounded-md font-medium ${
                        isValid && !submitted 
                            ? 'bg-blue-600 text-white hover:bg-blue-700' 
                            : 'bg-gray-300 text-gray-500'
                    } ${submitted && isValid ? 'bg-green-600 text-white' : ''}`}
                    disabled={submitted && Boolean(isValid)}
                >
                    {submitted && isValid ? 'Order Placed!' : 'Place Order'}
                </button>
            </div>
        );
    },
};

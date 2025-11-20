import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AreaField } from "@repo/ui/forms";
import { FormField } from "@repo/ui/forms";
import { SelectField } from "@repo/ui/forms";
import { CheckboxField } from "@repo/ui/forms";
import { SwitchField } from "@repo/ui/forms";
import { RadioGroupField } from "@repo/ui/forms";

/**
 * A comprehensive overview of all form field components working together.
 * This demonstrates how different field types can be combined to create complete forms.
 */
const meta: Meta = {
    title: "Components/Forms/Overview",
    parameters: {
        layout: "padded",
        docs: {
            description: {
                component: "Overview of all form field components showcasing their usage together in a complete form.",
            },
        },
    },
    tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample options for story demos - used in original examples
const originalDepartmentOptions = [
    "Engineering",
    "Product",
    "Design", 
    "Marketing",
    "Sales",
    "Human Resources",
];


/**
 * Complete form using all available form field components
 */
export const ComprehensiveForm: Story = {
    render: () => {
        const [formData, setFormData] = useState({
            // Basic fields
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            website: "",
            birthDate: "",
            
            // Selection fields
            department: "",
            role: "",
            priority: "",
            
            // Boolean fields
            terms: false,
            newsletter: false,
            notifications: true,
            
            // Text areas
            bio: "",
            comments: "",
        });

        const [errors, setErrors] = useState<Record<string, string>>({});

        const updateField = (field: string, value: string | boolean) => {
            setFormData(prev => ({ ...prev, [field]: value }));
            
            // Clear error when user interacts
            if (errors[field]) {
                setErrors(prev => ({ ...prev, [field]: "" }));
            }
        };

        const departmentOptions = [
            "Engineering", "Product", "Design", "Marketing", 
            "Sales", "Human Resources", "Finance", "Operations"
        ];

        const roleOptions = [
            "Frontend Developer", "Backend Developer", "Full Stack Developer",
            "DevOps Engineer", "Product Manager", "UI/UX Designer", "Data Scientist"
        ];

        const priorityOptions = [
            { value: "low", label: "Low Priority", description: "No rush, can be done when convenient" },
            { value: "medium", label: "Medium Priority", description: "Should be completed within the week" },
            { value: "high", label: "High Priority", description: "Important, needs attention soon" },
            { value: "critical", label: "Critical Priority", description: "Urgent, requires immediate attention" },
        ];

        const validateForm = () => {
            const newErrors: Record<string, string> = {};
            
            if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
            if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
            if (!formData.email.trim()) newErrors.email = "Email is required";
            if (!formData.department) newErrors.department = "Department is required";
            if (!formData.priority) newErrors.priority = "Priority level is required";
            if (!formData.terms) newErrors.terms = "You must accept the terms";
            
            setErrors(newErrors);
            return Object.keys(newErrors).length === 0;
        };

        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            if (validateForm()) {
                console.log("Form submitted:", formData);
                alert("Form submitted successfully!");
            }
        };

        return (
            <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8 p-6">
                <div className="space-y-4">
                    <h2 className="text-3xl font-bold text-gray-900">Comprehensive Profile Form</h2>
                    <p className="text-gray-600">Complete form showcasing all available form field components</p>
                </div>

                {/* Basic Information */}
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-800 border-b pb-2">Basic Information</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                            id="firstName"
                            label="First Name"
                            value={formData.firstName}
                            onChange={(value) => updateField("firstName", value)}
                            placeholder="Enter your first name"
                            required={true}
                            error={errors.firstName}
                        />
                        
                        <FormField
                            id="lastName"
                            label="Last Name"
                            value={formData.lastName}
                            onChange={(value) => updateField("lastName", value)}
                            placeholder="Enter your last name"
                            required={true}
                            error={errors.lastName}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                            id="email"
                            label="Email Address"
                            value={formData.email}
                            onChange={(value) => updateField("email", value)}
                            placeholder="Enter your email"
                            type="email"
                            required={true}
                            error={errors.email}
                            description="We'll use this for important updates"
                        />
                        
                        <FormField
                            id="phone"
                            label="Phone Number"
                            value={formData.phone}
                            onChange={(value) => updateField("phone", value)}
                            placeholder="+1 (555) 123-4567"
                            type="tel"
                            description="Optional contact number"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                            id="website"
                            label="Website"
                            value={formData.website}
                            onChange={(value) => updateField("website", value)}
                            placeholder="https://example.com"
                            type="url"
                            description="Your personal or company website"
                        />
                        
                        <FormField
                            id="birthDate"
                            label="Birth Date"
                            value={formData.birthDate}
                            onChange={(value) => updateField("birthDate", value)}
                            type="date"
                            description="Used for age verification"
                        />
                    </div>
                </div>

                {/* Work Information */}
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-800 border-b pb-2">Work Information</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <SelectField
                            id="department"
                            label="Department"
                            value={formData.department}
                            onChange={(value) => updateField("department", value)}
                            placeholder="Select your department"
                            options={departmentOptions}
                            allowCustom={true}
                            customLabel="Other"
                            required={true}
                            error={errors.department}
                            description="Choose your department or enter custom"
                        />
                        
                        <SelectField
                            id="role"
                            label="Job Role"
                            value={formData.role}
                            onChange={(value) => updateField("role", value)}
                            placeholder="Select your role"
                            options={roleOptions}
                            allowCustom={true}
                            customLabel="Other"
                            description="Your current position"
                        />
                    </div>

                    <RadioGroupField
                        id="priority"
                        label="Default Task Priority"
                        value={formData.priority}
                        onChange={(value) => updateField("priority", value)}
                        options={priorityOptions}
                        required={true}
                        error={errors.priority}
                        description="What priority level should be your default for new tasks?"
                    />
                </div>

                {/* Profile Content */}
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-800 border-b pb-2">Profile Content</h3>
                    
                    <AreaField
                        id="bio"
                        label="Biography"
                        value={formData.bio}
                        onChange={(value) => updateField("bio", value)}
                        placeholder="Tell us about yourself..."
                        rows={4}
                        maxLength={500}
                        description="Brief description of your background and interests"
                    />

                    <AreaField
                        id="comments"
                        label="Additional Comments"
                        value={formData.comments}
                        onChange={(value) => updateField("comments", value)}
                        placeholder="Any additional information..."
                        rows={3}
                        description="Optional notes or special requirements"
                    />
                </div>

                {/* Preferences */}
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-800 border-b pb-2">Preferences</h3>
                    
                    <div className="space-y-4">
                        <CheckboxField
                            id="terms"
                            label="I accept the Terms of Service and Privacy Policy"
                            checked={formData.terms}
                            onChange={(checked) => updateField("terms", checked)}
                            required={true}
                            error={errors.terms}
                            description="Required to create your account"
                        />
                        
                        <CheckboxField
                            id="newsletter"
                            label="Subscribe to our newsletter"
                            checked={formData.newsletter}
                            onChange={(checked) => updateField("newsletter", checked)}
                            description="Receive product updates and tips"
                        />
                    </div>

                    <SwitchField
                        id="notifications"
                        label="Enable push notifications"
                        checked={formData.notifications}
                        onChange={(checked) => updateField("notifications", checked)}
                        description="Get notified about important updates"
                    />
                </div>

                {/* Submit Button */}
                <div className="flex gap-4 pt-6 border-t">
                    <button
                        type="submit"
                        className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                    >
                        Create Profile
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setFormData({
                                firstName: "", lastName: "", email: "", phone: "", website: "",
                                birthDate: "", department: "", role: "", priority: "",
                                terms: false, newsletter: false, notifications: true,
                                bio: "", comments: ""
                            });
                            setErrors({});
                        }}
                        className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
                    >
                        Reset Form
                    </button>
                </div>
            </form>
        );
    },
};

/**
 * Form with validation errors displayed
 */
export const FormWithErrors: Story = {
    render: () => {
        return (
            <div className="max-w-2xl mx-auto space-y-6 p-6">
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900">Form Validation Examples</h2>
                    <p className="text-gray-600">Examples of form fields with various validation states.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        id="invalidEmail"
                        label="Email Address"
                        value="invalid-email"
                        onChange={() => {}}
                        placeholder="Enter your email address"
                        type="email"
                        required={true}
                        error="Please enter a valid email address"
                    />
                    
                    <FormField
                        id="shortPassword"
                        label="Password"
                        value="123"
                        onChange={() => {}}
                        placeholder="Enter your password"
                        type="password"
                        required={true}
                        error="Password must be at least 8 characters long"
                    />
                </div>

                <SelectField
                    id="requiredDepartment"
                    label="Department"
                    value=""
                    onChange={() => {}}
                    placeholder="Select your department"
                    options={originalDepartmentOptions}
                    required={true}
                    error="Department selection is required"
                />

                <AreaField
                    id="emptyComments"
                    label="Comments"
                    value=""
                    onChange={() => {}}
                    placeholder="Enter your comments"
                    required={true}
                    error="Comments are required and must be at least 10 characters long"
                />
            </div>
        );
    },
};

/**
 * Form with disabled fields
 */
export const FormWithDisabledFields: Story = {
    render: () => {
        return (
            <div className="max-w-2xl mx-auto space-y-6 p-6">
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900">Disabled Form Fields</h2>
                    <p className="text-gray-600">Examples of form fields in disabled state.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        id="lockedUserId"
                        label="User ID"
                        value="USR-12345"
                        onChange={() => {}}
                        disabled={true}
                        description="This field is automatically generated"
                    />
                    
                    <FormField
                        id="lockedEmail"
                        label="Email Address"
                        value="user@company.com"
                        onChange={() => {}}
                        type="email"
                        disabled={true}
                        description="Email cannot be changed after account creation"
                    />
                </div>

                <SelectField
                    id="lockedDepartment"
                    label="Department"
                    value="Engineering"
                    onChange={() => {}}
                    options={originalDepartmentOptions}
                    disabled={true}
                    description="Department assignment is managed by HR"
                />

                <AreaField
                    id="systemNotes"
                    label="System Notes"
                    value="This user was automatically migrated from the legacy system on 2024-01-15."
                    onChange={() => {}}
                    rows={3}
                    disabled={true}
                    description="System-generated notes cannot be modified"
                />
            </div>
        );
    },
};

/**
 * Login Form Example
 */
export const LoginForm: Story = {
    render: () => {
        const [formData, setFormData] = useState({
            email: "",
            password: "",
            rememberMe: false,
        });

        const [errors, setErrors] = useState<Record<string, string>>({});
        const [isSubmitting, setIsSubmitting] = useState(false);

        const updateField = (field: string, value: string | boolean) => {
            setFormData(prev => ({ ...prev, [field]: value }));
            if (errors[field]) {
                setErrors(prev => ({ ...prev, [field]: "" }));
            }
        };

        const handleSubmit = async (e: React.FormEvent) => {
            e.preventDefault();
            setIsSubmitting(true);

            // Simulate validation
            const newErrors: Record<string, string> = {};
            if (!formData.email) newErrors.email = "Email is required";
            if (!formData.password) newErrors.password = "Password is required";

            setErrors(newErrors);

            if (Object.keys(newErrors).length === 0) {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1000));
                alert("Login successful!");
            }

            setIsSubmitting(false);
        };

        return (
            <div className="max-w-md mx-auto p-6">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
                    <p className="text-gray-600 mt-2">Sign in to your account</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <FormField
                        id="loginEmail"
                        label="Email Address"
                        value={formData.email}
                        onChange={(value) => updateField("email", value)}
                        placeholder="Enter your email"
                        type="email"
                        required={true}
                        error={errors.email}
                        disabled={isSubmitting}
                    />

                    <FormField
                        id="loginPassword"
                        label="Password"
                        value={formData.password}
                        onChange={(value) => updateField("password", value)}
                        placeholder="Enter your password"
                        type="password"
                        required={true}
                        error={errors.password}
                        disabled={isSubmitting}
                    />

                    <CheckboxField
                        id="rememberMe"
                        label="Remember me for 30 days"
                        checked={formData.rememberMe}
                        onChange={(checked) => updateField("rememberMe", checked)}
                        disabled={isSubmitting}
                    />

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                    >
                        {isSubmitting ? "Signing In..." : "Sign In"}
                    </button>

                    <div className="text-center">
                        <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                            Forgot your password?
                        </a>
                    </div>
                </form>
            </div>
        );
    },
};

/**
 * Sign Up Form Example
 */
export const SignUpForm: Story = {
    render: () => {
        const [formData, setFormData] = useState({
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            confirmPassword: "",
            accountType: "",
            agreeToTerms: false,
            subscribeNewsletter: false,
        });

        const [errors, setErrors] = useState<Record<string, string>>({});

        const updateField = (field: string, value: string | boolean) => {
            setFormData(prev => ({ ...prev, [field]: value }));
            if (errors[field]) {
                setErrors(prev => ({ ...prev, [field]: "" }));
            }
        };

        const accountTypes = [
            { value: "personal", label: "Personal", description: "For individual use" },
            { value: "business", label: "Business", description: "For teams and organizations" },
            { value: "enterprise", label: "Enterprise", description: "For large organizations" },
        ];

        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            const newErrors: Record<string, string> = {};
            
            if (!formData.firstName) newErrors.firstName = "First name is required";
            if (!formData.lastName) newErrors.lastName = "Last name is required";
            if (!formData.email) newErrors.email = "Email is required";
            if (!formData.password) newErrors.password = "Password is required";
            if (formData.password !== formData.confirmPassword) {
                newErrors.confirmPassword = "Passwords do not match";
            }
            if (!formData.accountType) newErrors.accountType = "Please select an account type";
            if (!formData.agreeToTerms) newErrors.agreeToTerms = "You must agree to the terms";

            setErrors(newErrors);

            if (Object.keys(newErrors).length === 0) {
                alert("Account created successfully!");
            }
        };

        return (
            <div className="max-w-2xl mx-auto p-6">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
                    <p className="text-gray-600 mt-2">Join us and start your journey</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            id="signupFirstName"
                            label="First Name"
                            value={formData.firstName}
                            onChange={(value) => updateField("firstName", value)}
                            placeholder="Enter your first name"
                            required={true}
                            error={errors.firstName}
                        />
                        
                        <FormField
                            id="signupLastName"
                            label="Last Name"
                            value={formData.lastName}
                            onChange={(value) => updateField("lastName", value)}
                            placeholder="Enter your last name"
                            required={true}
                            error={errors.lastName}
                        />
                    </div>

                    <FormField
                        id="signupEmail"
                        label="Email Address"
                        value={formData.email}
                        onChange={(value) => updateField("email", value)}
                        placeholder="Enter your email"
                        type="email"
                        required={true}
                        error={errors.email}
                        description="We'll send you a verification email"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            id="signupPassword"
                            label="Password"
                            value={formData.password}
                            onChange={(value) => updateField("password", value)}
                            placeholder="Create a password"
                            type="password"
                            required={true}
                            error={errors.password}
                            description="Must be at least 8 characters"
                        />
                        
                        <FormField
                            id="confirmPassword"
                            label="Confirm Password"
                            value={formData.confirmPassword}
                            onChange={(value) => updateField("confirmPassword", value)}
                            placeholder="Confirm your password"
                            type="password"
                            required={true}
                            error={errors.confirmPassword}
                        />
                    </div>

                    <RadioGroupField
                        id="accountType"
                        label="Account Type"
                        value={formData.accountType}
                        onChange={(value) => updateField("accountType", value)}
                        options={accountTypes}
                        required={true}
                        error={errors.accountType}
                        description="Choose the plan that fits your needs"
                    />

                    <div className="space-y-4 pt-4 border-t">
                        <CheckboxField
                            id="agreeToTerms"
                            label="I agree to the Terms of Service and Privacy Policy"
                            checked={formData.agreeToTerms}
                            onChange={(checked) => updateField("agreeToTerms", checked)}
                            required={true}
                            error={errors.agreeToTerms}
                        />
                        
                        <CheckboxField
                            id="subscribeNewsletter"
                            label="Send me product updates and marketing emails"
                            checked={formData.subscribeNewsletter}
                            onChange={(checked) => updateField("subscribeNewsletter", checked)}
                            description="You can unsubscribe at any time"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full px-4 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
                    >
                        Create Account
                    </button>
                </form>
            </div>
        );
    },
};

/**
 * Address Form Example
 */
export const AddressForm: Story = {
    render: () => {
        const [formData, setFormData] = useState({
            addressType: "",
            fullName: "",
            company: "",
            addressLine1: "",
            addressLine2: "",
            city: "",
            state: "",
            zipCode: "",
            country: "",
            isDefault: false,
            instructions: "",
        });

        const [errors, setErrors] = useState<Record<string, string>>({});

        const updateField = (field: string, value: string | boolean) => {
            setFormData(prev => ({ ...prev, [field]: value }));
            if (errors[field]) {
                setErrors(prev => ({ ...prev, [field]: "" }));
            }
        };

        const addressTypes = [
            { value: "home", label: "Home", description: "Residential address" },
            { value: "work", label: "Work", description: "Business address" },
            { value: "other", label: "Other", description: "Alternative address" },
        ];

        const countries = ["United States", "Canada", "United Kingdom", "Australia", "Germany", "France", "Japan"];
        const states = ["California", "New York", "Texas", "Florida", "Illinois", "Pennsylvania", "Ohio"];

        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            const newErrors: Record<string, string> = {};
            
            if (!formData.addressType) newErrors.addressType = "Address type is required";
            if (!formData.fullName) newErrors.fullName = "Full name is required";
            if (!formData.addressLine1) newErrors.addressLine1 = "Address is required";
            if (!formData.city) newErrors.city = "City is required";
            if (!formData.state) newErrors.state = "State is required";
            if (!formData.zipCode) newErrors.zipCode = "ZIP code is required";
            if (!formData.country) newErrors.country = "Country is required";

            setErrors(newErrors);

            if (Object.keys(newErrors).length === 0) {
                alert("Address saved successfully!");
            }
        };

        return (
            <div className="max-w-2xl mx-auto p-6">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Shipping Address</h2>
                    <p className="text-gray-600 mt-2">Add or edit your shipping address</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <RadioGroupField
                        id="addressType"
                        label="Address Type"
                        value={formData.addressType}
                        onChange={(value) => updateField("addressType", value)}
                        options={addressTypes}
                        orientation="horizontal"
                        required={true}
                        error={errors.addressType}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            id="fullName"
                            label="Full Name"
                            value={formData.fullName}
                            onChange={(value) => updateField("fullName", value)}
                            placeholder="Enter full name"
                            required={true}
                            error={errors.fullName}
                        />
                        
                        <FormField
                            id="company"
                            label="Company (Optional)"
                            value={formData.company}
                            onChange={(value) => updateField("company", value)}
                            placeholder="Enter company name"
                        />
                    </div>

                    <FormField
                        id="addressLine1"
                        label="Address Line 1"
                        value={formData.addressLine1}
                        onChange={(value) => updateField("addressLine1", value)}
                        placeholder="Street address or P.O. Box"
                        required={true}
                        error={errors.addressLine1}
                    />

                    <FormField
                        id="addressLine2"
                        label="Address Line 2 (Optional)"
                        value={formData.addressLine2}
                        onChange={(value) => updateField("addressLine2", value)}
                        placeholder="Apartment, suite, unit, building, floor, etc."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <FormField
                            id="city"
                            label="City"
                            value={formData.city}
                            onChange={(value) => updateField("city", value)}
                            placeholder="Enter city"
                            required={true}
                            error={errors.city}
                        />
                        
                        <SelectField
                            id="state"
                            label="State"
                            value={formData.state}
                            onChange={(value) => updateField("state", value)}
                            placeholder="Select state"
                            options={states}
                            required={true}
                            error={errors.state}
                        />
                        
                        <FormField
                            id="zipCode"
                            label="ZIP Code"
                            value={formData.zipCode}
                            onChange={(value) => updateField("zipCode", value)}
                            placeholder="12345"
                            required={true}
                            error={errors.zipCode}
                        />
                    </div>

                    <SelectField
                        id="country"
                        label="Country"
                        value={formData.country}
                        onChange={(value) => updateField("country", value)}
                        placeholder="Select country"
                        options={countries}
                        required={true}
                        error={errors.country}
                    />

                    <AreaField
                        id="instructions"
                        label="Delivery Instructions (Optional)"
                        value={formData.instructions}
                        onChange={(value) => updateField("instructions", value)}
                        placeholder="Special instructions for delivery..."
                        rows={3}
                        description="Any special instructions for the delivery driver"
                    />

                    <CheckboxField
                        id="isDefault"
                        label="Set as default shipping address"
                        checked={formData.isDefault}
                        onChange={(checked) => updateField("isDefault", checked)}
                        description="Use this address as your primary shipping address"
                    />

                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                        >
                            Save Address
                        </button>
                        <button
                            type="button"
                            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        );
    },
};

/**
 * Credit Card Payment Form Example
 */
export const CreditCardForm: Story = {
    render: () => {
        const [formData, setFormData] = useState({
            cardNumber: "",
            expiryDate: "",
            cvv: "",
            cardholderName: "",
            billingAddress: "",
            saveCard: false,
            isDefault: false,
        });

        const [errors, setErrors] = useState<Record<string, string>>({});

        const updateField = (field: string, value: string | boolean) => {
            setFormData(prev => ({ ...prev, [field]: value }));
            if (errors[field]) {
                setErrors(prev => ({ ...prev, [field]: "" }));
            }
        };

        const billingOptions = [
            "Same as shipping address",
            "Use different billing address",
        ];

        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            const newErrors: Record<string, string> = {};
            
            if (!formData.cardNumber) newErrors.cardNumber = "Card number is required";
            if (!formData.expiryDate) newErrors.expiryDate = "Expiry date is required";
            if (!formData.cvv) newErrors.cvv = "CVV is required";
            if (!formData.cardholderName) newErrors.cardholderName = "Cardholder name is required";
            if (!formData.billingAddress) newErrors.billingAddress = "Billing address is required";

            setErrors(newErrors);

            if (Object.keys(newErrors).length === 0) {
                alert("Payment method added successfully!");
            }
        };

        return (
            <div className="max-w-2xl mx-auto p-6">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Payment Information</h2>
                    <p className="text-gray-600 mt-2">Add your credit card details securely</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center">
                            <svg className="w-5 h-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                            </svg>
                            <span className="text-blue-800 text-sm font-medium">Your payment information is encrypted and secure</span>
                        </div>
                    </div>

                    <FormField
                        id="cardNumber"
                        label="Card Number"
                        value={formData.cardNumber}
                        onChange={(value) => updateField("cardNumber", value)}
                        placeholder="1234 5678 9012 3456"
                        required={true}
                        error={errors.cardNumber}
                        description="Enter your 16-digit card number"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            id="expiryDate"
                            label="Expiry Date"
                            value={formData.expiryDate}
                            onChange={(value) => updateField("expiryDate", value)}
                            placeholder="MM/YY"
                            required={true}
                            error={errors.expiryDate}
                        />
                        
                        <FormField
                            id="cvv"
                            label="CVV"
                            value={formData.cvv}
                            onChange={(value) => updateField("cvv", value)}
                            placeholder="123"
                            required={true}
                            error={errors.cvv}
                            description="3-4 digit security code on back of card"
                        />
                    </div>

                    <FormField
                        id="cardholderName"
                        label="Cardholder Name"
                        value={formData.cardholderName}
                        onChange={(value) => updateField("cardholderName", value)}
                        placeholder="Enter name as it appears on card"
                        required={true}
                        error={errors.cardholderName}
                    />

                    <SelectField
                        id="billingAddress"
                        label="Billing Address"
                        value={formData.billingAddress}
                        onChange={(value) => updateField("billingAddress", value)}
                        placeholder="Select billing address"
                        options={billingOptions}
                        required={true}
                        error={errors.billingAddress}
                    />

                    <div className="space-y-4 pt-4 border-t">
                        <CheckboxField
                            id="saveCard"
                            label="Save this card for future purchases"
                            checked={formData.saveCard}
                            onChange={(checked) => updateField("saveCard", checked)}
                            description="Securely store this card for faster checkout"
                        />
                        
                        <CheckboxField
                            id="isDefault"
                            label="Set as default payment method"
                            checked={formData.isDefault}
                            onChange={(checked) => updateField("isDefault", checked)}
                            disabled={!formData.saveCard}
                            description="Use this card as your primary payment method"
                        />
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
                        >
                            Add Payment Method
                        </button>
                        <button
                            type="button"
                            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        );
    },
};

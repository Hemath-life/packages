import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SwitchField } from "@repo/ui/forms";

/**
 * SwitchField is a toggle switch component with integrated label, description, and error handling.
 * It's perfect for enabling/disabling features, settings, and any binary state toggles.
 */
const meta: Meta<typeof SwitchField> = {
    title: "Components/Forms/SwitchField",
    component: SwitchField,
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: "A toggle switch field component with built-in label, description, and error handling for binary states.",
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
type Story = StoryObj<typeof SwitchField>;

/**
 * Basic switch field
 */
export const Default: Story = {
    render: () => {
        const [checked, setChecked] = useState(false);
        
        return (
            <SwitchField
                id="notifications"
                label="Enable notifications"
                checked={checked}
                onChange={setChecked}
            />
        );
    },
};

/**
 * Switch with description
 */
export const WithDescription: Story = {
    render: () => {
        const [checked, setChecked] = useState(true);
        
        return (
            <SwitchField
                id="dark-mode"
                label="Dark mode"
                checked={checked}
                onChange={setChecked}
                description="Switch between light and dark theme"
            />
        );
    },
};

/**
 * Required switch with error
 */
export const WithError: Story = {
    render: () => {
        const [checked, setChecked] = useState(false);
        
        return (
            <SwitchField
                id="terms-switch"
                label="Accept terms"
                checked={checked}
                onChange={setChecked}
                required={true}
                error="You must accept the terms to continue"
                description="Toggle to accept our terms and conditions"
            />
        );
    },
};

/**
 * Disabled switch
 */
export const Disabled: Story = {
    render: () => {
        const [checked, setChecked] = useState(false);
        
        return (
            <SwitchField
                id="premium-feature"
                label="Premium features"
                checked={checked}
                onChange={setChecked}
                disabled={true}
                description="Upgrade to premium to enable this feature"
            />
        );
    },
};

/**
 * Disabled and enabled switch
 */
export const DisabledOn: Story = {
    render: () => {
        const [checked, setChecked] = useState(true);
        
        return (
            <SwitchField
                id="admin-access"
                label="Administrator access"
                checked={checked}
                onChange={setChecked}
                disabled={true}
                description="This setting is managed by your system administrator"
            />
        );
    },
};

/**
 * Privacy settings example
 */
export const PrivacySettings: Story = {
    render: () => {
        const [profileVisible, setProfileVisible] = useState(true);
        const [searchable, setSearchable] = useState(false);
        const [analytics, setAnalytics] = useState(true);
        const [marketing, setMarketing] = useState(false);
        
        return (
            <div className="space-y-6">
                <h3 className="text-lg font-semibold">Privacy Settings</h3>
                <p className="text-sm text-muted-foreground">Control your privacy and data sharing preferences:</p>
                
                <SwitchField
                    id="profile-visible"
                    label="Make profile visible"
                    checked={profileVisible}
                    onChange={setProfileVisible}
                    description="Allow others to view your public profile"
                />
                
                <SwitchField
                    id="searchable"
                    label="Allow search indexing"
                    checked={searchable}
                    onChange={setSearchable}
                    description="Let search engines index your profile"
                />
                
                <SwitchField
                    id="analytics"
                    label="Usage analytics"
                    checked={analytics}
                    onChange={setAnalytics}
                    description="Share anonymous usage data to help improve the service"
                />
                
                <SwitchField
                    id="marketing"
                    label="Marketing communications"
                    checked={marketing}
                    onChange={setMarketing}
                    description="Receive product updates and promotional content"
                />
            </div>
        );
    },
};

/**
 * Notification preferences
 */
export const NotificationPreferences: Story = {
    render: () => {
        const [email, setEmail] = useState(true);
        const [push, setPush] = useState(true);
        const [sms, setSms] = useState(false);
        const [desktop, setDesktop] = useState(false);
        
        return (
            <div className="space-y-6">
                <h3 className="text-lg font-semibold">Notification Preferences</h3>
                <p className="text-sm text-muted-foreground">Choose how you want to be notified:</p>
                
                <SwitchField
                    id="email-notifications"
                    label="Email notifications"
                    checked={email}
                    onChange={setEmail}
                    description="Receive notifications via email"
                />
                
                <SwitchField
                    id="push-notifications"
                    label="Push notifications"
                    checked={push}
                    onChange={setPush}
                    description="Receive push notifications on your devices"
                />
                
                <SwitchField
                    id="sms-notifications"
                    label="SMS notifications"
                    checked={sms}
                    onChange={setSms}
                    description="Receive important updates via text message"
                />
                
                <SwitchField
                    id="desktop-notifications"
                    label="Desktop notifications"
                    checked={desktop}
                    onChange={setDesktop}
                    description="Show notifications on your desktop"
                />
            </div>
        );
    },
};

/**
 * Feature toggles for admin
 */
export const FeatureToggles: Story = {
    render: () => {
        const [betaFeatures, setBetaFeatures] = useState(false);
        const [advancedMode, setAdvancedMode] = useState(false);
        const [debugMode, setDebugMode] = useState(false);
        const [experimentalUi, setExperimentalUi] = useState(true);
        
        return (
            <div className="space-y-6">
                <h3 className="text-lg font-semibold">Feature Toggles</h3>
                <p className="text-sm text-muted-foreground">Enable or disable experimental features:</p>
                
                <SwitchField
                    id="beta-features"
                    label="Beta features"
                    checked={betaFeatures}
                    onChange={setBetaFeatures}
                    description="Access to beta features and early releases"
                />
                
                <SwitchField
                    id="advanced-mode"
                    label="Advanced mode"
                    checked={advancedMode}
                    onChange={setAdvancedMode}
                    description="Show advanced options and settings"
                />
                
                <SwitchField
                    id="debug-mode"
                    label="Debug mode"
                    checked={debugMode}
                    onChange={setDebugMode}
                    description="Enable debugging tools and verbose logging"
                />
                
                <SwitchField
                    id="experimental-ui"
                    label="Experimental UI"
                    checked={experimentalUi}
                    onChange={setExperimentalUi}
                    description="Try out the new user interface design"
                />
            </div>
        );
    },
};

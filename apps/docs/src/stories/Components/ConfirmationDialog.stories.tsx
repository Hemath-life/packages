import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@repo/ui/components/ui/button";
import { ConfirmationDialog } from "@repo/ui/dialogs";

/**
 * ConfirmationDialog is used for confirming user actions with different visual states.
 * It includes appropriate icons and colors for different types of confirmations.
 */
const meta: Meta = {
    title: "Components/Dialogs/ConfirmationDialog",
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    argTypes: {
        type: {
            control: { type: "select" },
            options: ["info", "success", "warning", "error"],
            description: "Dialog type with corresponding icon and color",
        },
        title: {
            control: { type: "text" },
            description: "Dialog title",
        },
        description: {
            control: { type: "text" },
            description: "Dialog description",
        },
        message: {
            control: { type: "text" },
            description: "Additional message content",
        },
        confirmText: {
            control: { type: "text" },
            description: "Confirm button text",
        },
        cancelText: {
            control: { type: "text" },
            description: "Cancel button text",
        },
        isDestructive: {
            control: { type: "boolean" },
            description: "Use destructive styling for confirm button",
        },
        isLoading: {
            control: { type: "boolean" },
            description: "Show loading state",
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Info confirmation dialog
 */
export const Info: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);
        const [isLoading, setIsLoading] = useState(false);

        const handleConfirm = async () => {
            setIsLoading(true);
            await new Promise((resolve) => setTimeout(resolve, 1000));
            console.log("Info action confirmed");
            setIsLoading(false);
            setOpen(false);
        };

        return (
            <>
                <Button onClick={() => setOpen(true)}>Show Info</Button>
                <ConfirmationDialog
                    open={open}
                    onOpenChange={setOpen}
                    type="info"
                    title={args.title || "Information"}
                    description={
                        args.description || "Please confirm this action"
                    }
                    message={
                        args.message ||
                        "This will update your settings with the new configuration."
                    }
                    onConfirm={handleConfirm}
                    confirmText={args.confirmText || "Continue"}
                    cancelText={args.cancelText || "Cancel"}
                    isLoading={isLoading || args.isLoading}
                    isDestructive={args.isDestructive || false}
                />
            </>
        );
    },
    args: {
        type: "info",
        title: "Update Settings",
        description: "Are you sure you want to proceed?",
        message: "This will update your settings with the new configuration.",
        confirmText: "Continue",
        cancelText: "Cancel",
        isDestructive: false,
        isLoading: false,
    },
};

/**
 * Success confirmation dialog
 */
export const Success: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);

        const handleConfirm = () => {
            console.log("Success action confirmed");
            setOpen(false);
        };

        return (
            <>
                <Button onClick={() => setOpen(true)}>Show Success</Button>
                <ConfirmationDialog
                    open={open}
                    onOpenChange={setOpen}
                    type="success"
                    title={args.title || "Success!"}
                    description={args.description}
                    message={
                        args.message ||
                        "Your changes have been saved successfully."
                    }
                    onConfirm={handleConfirm}
                    confirmText={args.confirmText || "Great!"}
                    cancelText={args.cancelText || "Close"}
                />
            </>
        );
    },
    args: {
        type: "success",
        title: "Changes Saved",
        description: "Your changes have been applied.",
        message: "All your settings have been saved successfully.",
        confirmText: "Great!",
        cancelText: "Close",
    },
};

/**
 * Warning confirmation dialog
 */
export const Warning: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);
        const [isLoading, setIsLoading] = useState(false);

        const handleConfirm = async () => {
            setIsLoading(true);
            await new Promise((resolve) => setTimeout(resolve, 1500));
            console.log("Warning action confirmed");
            setIsLoading(false);
            setOpen(false);
        };

        return (
            <>
                <Button variant="outline" onClick={() => setOpen(true)}>
                    Show Warning
                </Button>
                <ConfirmationDialog
                    open={open}
                    onOpenChange={setOpen}
                    type="warning"
                    title={args.title || "Warning"}
                    description={args.description}
                    message={
                        args.message ||
                        "This action may have unintended consequences. Please proceed with caution."
                    }
                    onConfirm={handleConfirm}
                    confirmText={args.confirmText || "Proceed Anyway"}
                    cancelText={args.cancelText || "Cancel"}
                    isLoading={isLoading}
                />
            </>
        );
    },
    args: {
        type: "warning",
        title: "Risky Operation",
        description: "This action requires your attention.",
        message:
            "This operation may affect multiple users. Are you sure you want to continue?",
        confirmText: "Proceed Anyway",
        cancelText: "Cancel",
    },
};

/**
 * Error/Destructive confirmation dialog
 */
export const Error: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);
        const [isLoading, setIsLoading] = useState(false);

        const handleConfirm = async () => {
            setIsLoading(true);
            await new Promise((resolve) => setTimeout(resolve, 2000));
            console.log("Destructive action confirmed");
            setIsLoading(false);
            setOpen(false);
        };

        return (
            <>
                <Button variant="destructive" onClick={() => setOpen(true)}>
                    Delete Item
                </Button>
                <ConfirmationDialog
                    open={open}
                    onOpenChange={setOpen}
                    type="error"
                    title={args.title || "Delete Item"}
                    description={args.description}
                    message={
                        args.message ||
                        "This action cannot be undone. The item will be permanently deleted from the system."
                    }
                    onConfirm={handleConfirm}
                    confirmText={args.confirmText || "Delete Permanently"}
                    cancelText={args.cancelText || "Cancel"}
                    isDestructive={true}
                    isLoading={isLoading || args.isLoading}
                />
            </>
        );
    },
    args: {
        type: "error",
        title: "Delete Item",
        description: "This action cannot be undone.",
        message:
            "Are you sure you want to permanently delete this item? All associated data will be lost.",
        confirmText: "Delete Permanently",
        cancelText: "Cancel",
        isDestructive: true,
    },
};

/**
 * Loading state example
 */
export const LoadingState: Story = {
    render: Error.render,
    args: {
        type: "error",
        title: "Delete Item",
        description: "This shows the loading state.",
        message: "Deleting the item, please wait...",
        confirmText: "Deleting...",
        cancelText: "Cancel",
        isDestructive: true,
        isLoading: true,
    },
};

/**
 * Simple confirmation without additional message
 */
export const Simple: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);

        const handleConfirm = () => {
            console.log("Simple action confirmed");
            setOpen(false);
        };

        return (
            <>
                <Button onClick={() => setOpen(true)}>Simple Confirm</Button>
                <ConfirmationDialog
                    open={open}
                    onOpenChange={setOpen}
                    type="info"
                    title={args.title || "Confirm Action"}
                    description={args.description || "Do you want to proceed?"}
                    onConfirm={handleConfirm}
                    confirmText={args.confirmText || "Yes"}
                    cancelText={args.cancelText || "No"}
                />
            </>
        );
    },
    args: {
        type: "info",
        title: "Confirm Action",
        description: "Do you want to proceed with this action?",
        confirmText: "Yes",
        cancelText: "No",
    },
};

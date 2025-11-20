import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@repo/ui/components/ui/button";
import { Input } from "@repo/ui/components/ui/input";
import { Label } from "@repo/ui/components/ui/label";
import { Textarea } from "@repo/ui/components/ui/textarea";
import { FormDialog } from "@repo/ui/dialogs";
/**
 * FormDialog extends BaseDialog for form-specific use cases.
 * It includes built-in submit/cancel buttons with loading states.
 */
const meta: Meta = {
    title: "Components/Dialogs/FormDialog",
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    argTypes: {
        title: {
            control: { type: "text" },
            description: "Dialog title",
        },
        description: {
            control: { type: "text" },
            description: "Optional dialog description",
        },
        submitText: {
            control: { type: "text" },
            description: "Submit button text",
        },
        cancelText: {
            control: { type: "text" },
            description: "Cancel button text",
        },
        isLoading: {
            control: { type: "boolean" },
            description: "Show loading state",
        },
        submitVariant: {
            control: { type: "select" },
            options: [
                "default",
                "destructive",
                "outline",
                "secondary",
                "ghost",
                "link",
            ],
            description: "Submit button variant",
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Basic FormDialog example
 */
export const Default: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);
        const [isLoading, setIsLoading] = useState(false);
        const [formData, setFormData] = useState({ name: "", email: "" });

        const handleSubmit = async () => {
            setIsLoading(true);
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1500));
            console.log("Form submitted:", formData);
            setIsLoading(false);
            setOpen(false);
            setFormData({ name: "", email: "" });
        };

        return (
            <>
                <Button onClick={() => setOpen(true)}>Create User</Button>
                <FormDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Create New User"}
                    description={args.description}
                    onSubmit={handleSubmit}
                    submitText={args.submitText || "Create User"}
                    cancelText={args.cancelText || "Cancel"}
                    isLoading={isLoading || args.isLoading}
                    submitVariant={args.submitVariant || "default"}
                    isSubmitDisabled={
                        !formData.name.trim() || !formData.email.trim()
                    }
                >
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="name">Name *</Label>
                            <Input
                                id="name"
                                placeholder="Enter name"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        name: e.target.value,
                                    }))
                                }
                            />
                        </div>
                        <div>
                            <Label htmlFor="email">Email *</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="Enter email"
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        email: e.target.value,
                                    }))
                                }
                            />
                        </div>
                    </div>
                </FormDialog>
            </>
        );
    },
    args: {
        title: "Create New User",
        description: "Fill out the form below to create a new user account.",
        submitText: "Create User",
        cancelText: "Cancel",
        isLoading: false,
        submitVariant: "default",
    },
};

/**
 * Form with longer content and textarea
 */
export const LongForm: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);
        const [isLoading, setIsLoading] = useState(false);
        const [formData, setFormData] = useState({
            title: "",
            description: "",
            priority: "medium",
            assignee: "",
        });

        const handleSubmit = async () => {
            setIsLoading(true);
            await new Promise((resolve) => setTimeout(resolve, 2000));
            console.log("Task created:", formData);
            setIsLoading(false);
            setOpen(false);
        };

        return (
            <>
                <Button onClick={() => setOpen(true)}>Create Task</Button>
                <FormDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Create New Task"}
                    description={args.description}
                    onSubmit={handleSubmit}
                    submitText={args.submitText || "Create Task"}
                    isLoading={isLoading}
                    size="lg"
                >
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="task-title">Task Title *</Label>
                            <Input
                                id="task-title"
                                placeholder="Enter task title"
                                value={formData.title}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        title: e.target.value,
                                    }))
                                }
                            />
                        </div>
                        <div>
                            <Label htmlFor="task-desc">Description</Label>
                            <Textarea
                                id="task-desc"
                                placeholder="Enter task description"
                                rows={4}
                                value={formData.description}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        description: e.target.value,
                                    }))
                                }
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="priority">Priority</Label>
                                <select
                                    id="priority"
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                                    value={formData.priority}
                                    onChange={(e) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            priority: e.target.value,
                                        }))
                                    }
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </div>
                            <div>
                                <Label htmlFor="assignee">Assignee</Label>
                                <Input
                                    id="assignee"
                                    placeholder="Enter assignee"
                                    value={formData.assignee}
                                    onChange={(e) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            assignee: e.target.value,
                                        }))
                                    }
                                />
                            </div>
                        </div>
                    </div>
                </FormDialog>
            </>
        );
    },
    args: {
        title: "Create New Task",
        description: "Fill out the details for your new task.",
        submitText: "Create Task",
    },
};

/**
 * Destructive form dialog (e.g., for delete operations)
 */
export const DestructiveAction: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);
        const [isLoading, setIsLoading] = useState(false);
        const [reason, setReason] = useState("");

        const handleSubmit = async () => {
            setIsLoading(true);
            await new Promise((resolve) => setTimeout(resolve, 1500));
            console.log("Account deleted with reason:", reason);
            setIsLoading(false);
            setOpen(false);
            setReason("");
        };

        return (
            <>
                <Button variant="destructive" onClick={() => setOpen(true)}>
                    Delete Account
                </Button>
                <FormDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Delete Account"}
                    description={args.description}
                    onSubmit={handleSubmit}
                    submitText={args.submitText || "Delete Account"}
                    submitVariant="destructive"
                    isLoading={isLoading}
                    size="md"
                >
                    <div className="space-y-4">
                        <div className="rounded-lg bg-red-50 p-4">
                            <p className="text-sm text-red-800">
                                <strong>Warning:</strong> This action is
                                irreversible. All your data will be permanently
                                deleted.
                            </p>
                        </div>
                        <div>
                            <Label htmlFor="reason">
                                Reason for deletion (optional)
                            </Label>
                            <Textarea
                                id="reason"
                                placeholder="Please tell us why you're deleting your account"
                                rows={3}
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                            />
                        </div>
                    </div>
                </FormDialog>
            </>
        );
    },
    args: {
        title: "Delete Account",
        description:
            "This action cannot be undone. Please confirm your decision.",
        submitText: "Delete Account",
    },
};

/**
 * Form dialog with loading state
 */
export const LoadingState: Story = {
    render: Default.render,
    args: {
        title: "Create New User",
        description: "This form shows the loading state.",
        submitText: "Creating...",
        cancelText: "Cancel",
        isLoading: true,
        submitVariant: "default",
    },
};

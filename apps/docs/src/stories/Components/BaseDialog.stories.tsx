import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@repo/ui/components/ui/button";
import { BaseDialog } from "@repo/ui/dialogs";

/**
 * BaseDialog is the foundation component for all dialog types.
 * It provides consistent styling, sizing, and behavior patterns.
 */
const meta: Meta = {
    title: "Components/Dialogs/BaseDialog",
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    argTypes: {
        size: {
            control: { type: "select" },
            options: ["sm", "md", "lg", "xl", "full"],
            description: "Dialog size",
        },
        title: {
            control: { type: "text" },
            description: "Dialog title",
        },
        description: {
            control: { type: "text" },
            description: "Optional dialog description",
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default BaseDialog with medium size
 */
export const Default: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);

        return (
            <>
                <Button onClick={() => setOpen(true)}>Open Dialog</Button>
                <BaseDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Dialog Title"}
                    description={args.description}
                    size={args.size || "md"}
                >
                    <div className="space-y-4">
                        <p className="text-muted-foreground">
                            This is the base dialog content. You can put any
                            content here.
                        </p>
                        <div className="flex justify-end gap-2">
                            <Button
                                variant="outline"
                                onClick={() => setOpen(false)}
                            >
                                Cancel
                            </Button>
                            <Button onClick={() => setOpen(false)}>OK</Button>
                        </div>
                    </div>
                </BaseDialog>
            </>
        );
    },
    args: {
        title: "Dialog Title",
        description: "This is a description of what this dialog does.",
        size: "md",
    },
};

/**
 * Small sized dialog
 */
export const Small: Story = {
    render: Default.render,
    args: {
        title: "Small Dialog",
        description: "This is a small dialog.",
        size: "sm",
    },
};

/**
 * Large sized dialog
 */
export const Large: Story = {
    render: Default.render,
    args: {
        title: "Large Dialog",
        description: "This is a large dialog with more space.",
        size: "lg",
    },
};

/**
 * Extra large dialog
 */
export const ExtraLarge: Story = {
    render: Default.render,
    args: {
        title: "Extra Large Dialog",
        description: "This is an extra large dialog.",
        size: "xl",
    },
};

/**
 * Full screen dialog
 */
export const FullScreen: Story = {
    render: Default.render,
    args: {
        title: "Full Screen Dialog",
        description: "This dialog takes up most of the screen.",
        size: "full",
    },
};

/**
 * Dialog without description
 */
export const WithoutDescription: Story = {
    render: Default.render,
    args: {
        title: "Dialog Without Description",
        size: "md",
    },
};

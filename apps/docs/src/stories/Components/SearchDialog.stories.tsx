import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@repo/ui/components/ui/button";
import { Badge } from "@repo/ui/components/ui/badge";
import {
    User,
    Settings,
    BarChart3,
    FileText,
    Users,
    Shield,
} from "lucide-react";
import {
    SearchDialog,
    type SearchItem,
} from "@repo/ui/dialogs";

/**
 * SearchDialog provides a searchable interface for selecting items from a list.
 * It includes built-in filtering, custom rendering, and selection management.
 */
const meta: Meta = {
    title: "Components/Dialogs/SearchDialog",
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
            description: "Dialog description",
        },
        searchPlaceholder: {
            control: { type: "text" },
            description: "Search input placeholder",
        },
        emptyMessage: {
            control: { type: "text" },
            description: "Message shown when no items found",
        },
        selectText: {
            control: { type: "text" },
            description: "Select button text",
        },
        cancelText: {
            control: { type: "text" },
            description: "Cancel button text",
        },
        showSearch: {
            control: { type: "boolean" },
            description: "Show search input",
        },
        isLoading: {
            control: { type: "boolean" },
            description: "Show loading state",
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data for different use cases
const basicItems: SearchItem[] = [
    {
        id: "1",
        title: "User Management",
        subtitle: "Manage users and permissions",
    },
    {
        id: "2",
        title: "Analytics Dashboard",
        subtitle: "View reports and metrics",
    },
    { id: "3", title: "Settings", subtitle: "Configure application settings" },
    { id: "4", title: "File Manager", subtitle: "Upload and organize files" },
    {
        id: "5",
        title: "Help & Support",
        subtitle: "Get help and documentation",
    },
];

const userItems: SearchItem[] = [
    {
        id: "1",
        title: "John Doe",
        subtitle: "john.doe@example.com",
        data: { role: "Admin", status: "Active" },
    },
    {
        id: "2",
        title: "Jane Smith",
        subtitle: "jane.smith@example.com",
        data: { role: "User", status: "Active" },
    },
    {
        id: "3",
        title: "Mike Johnson",
        subtitle: "mike.j@example.com",
        data: { role: "Editor", status: "Inactive" },
    },
    {
        id: "4",
        title: "Sarah Wilson",
        subtitle: "sarah.w@example.com",
        data: { role: "User", status: "Active" },
    },
    {
        id: "5",
        title: "David Brown",
        subtitle: "david.brown@example.com",
        data: { role: "Admin", status: "Active" },
    },
];

const featureItems: SearchItem[] = [
    {
        id: "1",
        title: "Dashboard",
        subtitle: "Main dashboard view",
        data: { icon: BarChart3, category: "Analytics" },
    },
    {
        id: "2",
        title: "User Profiles",
        subtitle: "Manage user profiles",
        data: { icon: User, category: "Users" },
    },
    {
        id: "3",
        title: "Team Management",
        subtitle: "Organize teams",
        data: { icon: Users, category: "Users" },
    },
    {
        id: "4",
        title: "System Settings",
        subtitle: "Configure system",
        data: { icon: Settings, category: "Settings" },
    },
    {
        id: "5",
        title: "Security",
        subtitle: "Security settings",
        data: { icon: Shield, category: "Settings" },
    },
    {
        id: "6",
        title: "Reports",
        subtitle: "Generate reports",
        data: { icon: FileText, category: "Analytics" },
    },
];

/**
 * Basic search dialog with simple items
 */
export const Default: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);
        const [selectedItem, setSelectedItem] = useState<SearchItem | null>(
            null
        );

        const handleSelect = (item: SearchItem) => {
            setSelectedItem(item);
            console.log("Selected:", item);
        };

        return (
            <>
                <div className="space-y-2">
                    <Button onClick={() => setOpen(true)}>
                        Select Feature
                    </Button>
                    {selectedItem && (
                        <p className="text-sm text-muted-foreground">
                            Selected: <strong>{selectedItem.title}</strong>
                        </p>
                    )}
                </div>
                <SearchDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Select Feature"}
                    description={
                        args.description || "Choose a feature to navigate to"
                    }
                    items={basicItems}
                    onSelect={handleSelect}
                    searchPlaceholder={
                        args.searchPlaceholder || "Search features..."
                    }
                    emptyMessage={args.emptyMessage || "No features found"}
                    selectText={args.selectText || "Go to Feature"}
                    cancelText={args.cancelText || "Cancel"}
                    showSearch={args.showSearch !== false}
                    isLoading={args.isLoading || false}
                />
            </>
        );
    },
    args: {
        title: "Select Feature",
        description: "Choose a feature to navigate to",
        searchPlaceholder: "Search features...",
        emptyMessage: "No features found",
        selectText: "Go to Feature",
        cancelText: "Cancel",
        showSearch: true,
        isLoading: false,
    },
};

/**
 * User selection dialog with custom rendering
 */
export const UserSelection: Story = {
    render: () => {
        const [open, setOpen] = useState(false);
        const [selectedUser, setSelectedUser] = useState<SearchItem | null>(
            null
        );

        const handleSelect = (user: SearchItem) => {
            setSelectedUser(user);
            console.log("Selected user:", user);
        };

        const renderUserItem = (item: SearchItem) => (
            <div
                key={item.id}
                className="flex items-center gap-3 p-3 hover:bg-muted rounded-md cursor-pointer transition-colors"
            >
                <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                    <div className="font-medium">{item.title}</div>
                    <div className="text-sm text-muted-foreground">
                        {item.subtitle}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                            {item.data?.role}
                        </Badge>
                        <Badge
                            variant={
                                item.data?.status === "Active"
                                    ? "default"
                                    : "secondary"
                            }
                            className="text-xs"
                        >
                            {item.data?.status}
                        </Badge>
                    </div>
                </div>
            </div>
        );

        return (
            <>
                <div className="space-y-2">
                    <Button onClick={() => setOpen(true)}>Select User</Button>
                    {selectedUser && (
                        <div className="text-sm">
                            <p>
                                <strong>Selected:</strong> {selectedUser.title}
                            </p>
                            <p className="text-muted-foreground">
                                {selectedUser.subtitle}
                            </p>
                        </div>
                    )}
                </div>
                <SearchDialog
                    open={open}
                    onOpenChange={setOpen}
                    title="Select User"
                    description="Choose a user to assign this task to"
                    items={userItems}
                    onSelect={handleSelect}
                    renderItem={renderUserItem}
                    searchPlaceholder="Search users by name or email..."
                    emptyMessage="No users found matching your search"
                    selectText="Assign to User"
                />
            </>
        );
    },
};

/**
 * Feature selection with icons and categories
 */
export const FeatureSelection: Story = {
    render: () => {
        const [open, setOpen] = useState(false);
        const [selectedFeature, setSelectedFeature] =
            useState<SearchItem | null>(null);

        const handleSelect = (feature: SearchItem) => {
            setSelectedFeature(feature);
            console.log("Selected feature:", feature);
        };

        const renderFeatureItem = (item: SearchItem) => {
            const IconComponent = item.data?.icon || FileText;

            return (
                <div
                    key={item.id}
                    className="flex items-center gap-3 p-3 hover:bg-muted rounded-md cursor-pointer transition-colors"
                >
                    <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <div className="font-medium">{item.title}</div>
                            <Badge variant="outline" className="text-xs">
                                {item.data?.category}
                            </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                            {item.subtitle}
                        </div>
                    </div>
                </div>
            );
        };

        // Custom filtering that also searches in category
        const filterFeatures = (items: SearchItem[], searchTerm: string) => {
            if (!searchTerm.trim()) return items;

            const term = searchTerm.toLowerCase();
            return items.filter(
                (item) =>
                    item.title.toLowerCase().includes(term) ||
                    item.subtitle?.toLowerCase().includes(term) ||
                    item.data?.category?.toLowerCase().includes(term)
            );
        };

        return (
            <>
                <div className="space-y-2">
                    <Button onClick={() => setOpen(true)}>
                        Quick Navigation
                    </Button>
                    {selectedFeature && (
                        <div className="text-sm">
                            <p>
                                <strong>Selected:</strong>{" "}
                                {selectedFeature.title}
                            </p>
                            <p className="text-muted-foreground">
                                {selectedFeature.data?.category}
                            </p>
                        </div>
                    )}
                </div>
                <SearchDialog
                    open={open}
                    onOpenChange={setOpen}
                    title="Quick Navigation"
                    description="Search for features, settings, or tools"
                    items={featureItems}
                    onSelect={handleSelect}
                    renderItem={renderFeatureItem}
                    filterItems={filterFeatures}
                    searchPlaceholder="Search features, categories, or settings..."
                    emptyMessage="No features found. Try a different search term."
                    selectText="Navigate"
                    size="md"
                />
            </>
        );
    },
};

/**
 * Search dialog without search input
 */
export const NoSearch: Story = {
    render: () => {
        const [open, setOpen] = useState(false);
        const [selectedItem, setSelectedItem] = useState<SearchItem | null>(
            null
        );

        const handleSelect = (item: SearchItem) => {
            setSelectedItem(item);
            console.log("Selected:", item);
        };

        const shortList = basicItems.slice(0, 3);

        return (
            <>
                <div className="space-y-2">
                    <Button onClick={() => setOpen(true)}>Select Option</Button>
                    {selectedItem && (
                        <p className="text-sm text-muted-foreground">
                            Selected: <strong>{selectedItem.title}</strong>
                        </p>
                    )}
                </div>
                <SearchDialog
                    open={open}
                    onOpenChange={setOpen}
                    title="Select Option"
                    description="Choose from the available options"
                    items={shortList}
                    onSelect={handleSelect}
                    showSearch={false}
                    selectText="Choose"
                />
            </>
        );
    },
};

/**
 * Large list with many items
 */
export const LargeList: Story = {
    render: () => {
        const [open, setOpen] = useState(false);
        const [selectedItem, setSelectedItem] = useState<SearchItem | null>(
            null
        );

        // Generate a large list of items
        const largeList: SearchItem[] = Array.from({ length: 100 }, (_, i) => ({
            id: `item-${i + 1}`,
            title: `Item ${i + 1}`,
            subtitle: `This is the description for item number ${i + 1}`,
            data: { category: i % 5 === 0 ? "Important" : "Regular" },
        }));

        const handleSelect = (item: SearchItem) => {
            setSelectedItem(item);
            console.log("Selected:", item);
        };

        return (
            <>
                <div className="space-y-2">
                    <Button onClick={() => setOpen(true)}>
                        Select from Large List
                    </Button>
                    {selectedItem && (
                        <p className="text-sm text-muted-foreground">
                            Selected: <strong>{selectedItem.title}</strong>
                        </p>
                    )}
                </div>
                <SearchDialog
                    open={open}
                    onOpenChange={setOpen}
                    title="Select Item"
                    description={`Choose from ${largeList.length} available items`}
                    items={largeList}
                    onSelect={handleSelect}
                    searchPlaceholder="Search through all items..."
                    emptyMessage="No items match your search criteria"
                    selectText="Select Item"
                    maxHeight="max-h-80"
                />
            </>
        );
    },
};

/**
 * Loading state
 */
export const LoadingState: Story = {
    render: Default.render,
    args: {
        title: "Loading Features...",
        description: "Please wait while we load the available features",
        searchPlaceholder: "Search features...",
        emptyMessage: "No features found",
        selectText: "Select",
        cancelText: "Cancel",
        showSearch: true,
        isLoading: true,
    },
};

/**
 * Empty list
 */
export const EmptyList: Story = {
    render: () => {
        const [open, setOpen] = useState(false);

        return (
            <>
                <Button onClick={() => setOpen(true)}>Show Empty List</Button>
                <SearchDialog
                    open={open}
                    onOpenChange={setOpen}
                    title="No Items Available"
                    description="This demonstrates an empty list state"
                    items={[]}
                    onSelect={() => {}}
                    searchPlaceholder="Search items..."
                    emptyMessage="No items are currently available. Please try again later."
                    selectText="Select"
                    isLoading={false}
                />
            </>
        );
    },
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchProvider } from "@repo/ui/common";
import {
    columns,
    DataTable,
    tasks,
    TasksDialogs,
    TasksProvider,
} from "@repo/ui/pages";
import { SidebarProvider } from "@repo/ui/nbars";

/**
 * A full Tasks page layout.
 *
 * Includes:
 * - **SearchProvider** – Enables global search command menu.
 * - **SidebarProvider** – Controls sidebar open/close state.
 * - **TasksProvider** – Supplies task data and actions.
 * - **HeaderNav** – Top navigation bar.
 * - **Main** – Page content area with title, actions, and data table.
 * - **TasksDialogs** – Handles modals for task operations.
 */
function TasksPageLayout() {
    return (
        <SearchProvider>
            <SidebarProvider>
                <TasksProvider>
                    {/* Main Content */}
                    {/* <Main> */}
                    {/* Page Header & Actions */}
                    {/* <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4 space-y-2">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Tasks</h2>
                <p className="text-muted-foreground">
                  Here&apos;s a list of your tasks for this month!
                </p>
              </div>
            {/* </div> */}
                    {/* <Task.TasksPrimaryButtons /> */}

                    {/* Data Table */}
                    {/* <div className="-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-x-12 lg:space-y-0">
           
            </div> */}
                    {/* </Main> */}

                    <DataTable
                        data={tasks} // Preloaded task data
                        columns={columns} // Table column definitions
                    />

                    {/* Dialogs */}
                    <TasksDialogs />
                </TasksProvider>
            </SidebarProvider>
        </SearchProvider>
    );
}

// ---------------- Storybook Setup ----------------

const meta = {
    title: "Table/Row",
    component: TasksPageLayout,
    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component:
                    "A complete Tasks page layout with header, toolbar, and a data table. " +
                    "Wrapped in context providers for search, sidebar state, and tasks data.",
            },
        },
    },
    tags: ["autodocs"],
} satisfies Meta<typeof TasksPageLayout>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Default full tasks page layout story.
 *
 * This story is intended for visual verification of the complete layout,
 * rather than prop-driven testing. For testing `<Task.DataTable>` individually,
 * create a separate story targeting that component.
 */
export const Default: Story = {};

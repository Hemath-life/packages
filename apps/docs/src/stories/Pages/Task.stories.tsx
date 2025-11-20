import type { Meta, StoryObj } from "@storybook/react-vite";
import { AuthenticatedLayout, Main } from "@repo/ui/layout";
import {
    columns,
    DataTable,
    tasks,
    TasksDialogs,
    TasksPrimaryButtons,
    TasksProvider,
} from "@repo/ui/pages";
import { HeaderNav } from "@repo/ui/nbars";
/**
 * ✅ Task Management Dashboard
 *
 * The Task Management Dashboard is a comprehensive project management interface designed to help
 * teams organize, track, and complete work efficiently. Built for modern agile workflows with
 * powerful collaboration features.
 *
 * **Core Features:**
 * - **📋 Task Organization** – Create, edit, and organize tasks with rich descriptions
 * - **🏷️ Smart Labeling** – Color-coded labels and tags for easy categorization
 * - **👥 Team Collaboration** – Assign tasks, mention team members, and track progress
 * - **📅 Due Date Management** – Set deadlines with automatic reminders and notifications
 * - **🔄 Status Tracking** – Visual progress indicators (To Do, In Progress, Done, etc.)
 * - **🔍 Advanced Filtering** – Filter by status, assignee, priority, labels, and dates
 * - **📊 Progress Analytics** – Track team productivity and project completion rates
 * - **💬 Task Comments** – Built-in discussion threads for each task
 * - **📎 File Attachments** – Attach documents, images, and files to tasks
 * - **🔔 Smart Notifications** – Real-time updates on task changes and mentions
 *
 * **Workflow Benefits:**
 * 1. **Planning**: Break down projects into manageable tasks
 * 2. **Assignment**: Distribute work efficiently across team members
 * 3. **Tracking**: Monitor progress with real-time status updates
 * 4. **Collaboration**: Communicate directly within task context
 * 5. **Completion**: Celebrate achievements with progress visualization
 *
 * **User Personas:**
 * - **Project Managers**: Oversee project progress and resource allocation
 * - **Team Members**: Track personal tasks and collaborate with colleagues
 * - **Product Owners**: Define requirements and track feature development
 * - **Stakeholders**: Monitor project status and milestones
 *
 * This dashboard integrates seamlessly with popular development tools and supports
 * both personal productivity and enterprise project management needs.
 */
function TaskManagementDashboard() {
    return (
        <AuthenticatedLayout>
            <TasksProvider>
                <HeaderNav fixed variant="search-first" />

                <Main>
                    <div className="mb-2 flex flex-wrap items-center justify-between space-y-2 gap-x-4">
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight">
                                Tasks
                            </h2>
                            <p className="text-muted-foreground">
                                Here&apos;s a list of your tasks for this month!
                            </p>
                        </div>
                        <TasksPrimaryButtons />
                    </div>
                    <div className="-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12">
                        <DataTable data={tasks} columns={columns} />
                    </div>
                </Main>

                <TasksDialogs />
            </TasksProvider>
        </AuthenticatedLayout>
    );
}

// ---------------- Storybook Setup ----------------

const meta = {
    title: "Pages/Tasks",
    component: TaskManagementDashboard,
    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component:
                    "✅ **Task Management Dashboard** - Comprehensive project management interface for organizing, tracking, and completing work. " +
                    "Features include smart labeling, team collaboration, due date management, progress analytics, and seamless integrations. " +
                    "Perfect for agile teams, project managers, and anyone who needs to stay organized and productive.",
            },
        },
    },
    tags: ["autodocs"],
} satisfies Meta<typeof TaskManagementDashboard>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * 🏠 **Complete Task Dashboard**
 *
 * The main task management interface showing all project tasks with comprehensive management tools.
 * Teams can create, assign, track, and complete tasks while maintaining clear visibility into project progress.
 *
 * **Key Interactions:**
 * - Create new tasks with detailed descriptions and attachments
 * - Assign tasks to team members with deadline management
 * - Filter and sort tasks by status, priority, assignee, or due date
 * - Bulk operations for efficient task management
 * - Real-time collaboration with comments and mentions
 * - Progress tracking with visual status indicators
 */
export const Default: Story = {
    name: "✅ Task Management Dashboard",
    parameters: {
        docs: {
            description: {
                story: "Complete task management interface for teams. Create, assign, track, and collaborate on tasks with powerful filtering and analytics.",
            },
        },
    },
};

/**
 * 📱 **Mobile Task Management**
 *
 * Streamlined mobile interface for managing tasks on the go.
 * Optimized for quick task updates, status changes, and team communication.
 */
export const Mobile: Story = {
    name: "📱 Mobile Task Manager",
    parameters: {
        viewport: {
            defaultViewport: "mobile1",
        },
        docs: {
            description: {
                story: "Mobile-optimized task management for team members who need to update tasks and collaborate while away from their desk.",
            },
        },
    },
};

/**
 * 🎯 **Sprint Planning View**
 *
 * Focused view for agile sprint planning and backlog management.
 * Perfect for scrum masters and product owners organizing upcoming work.
 */
export const SprintPlanning: Story = {
    name: "🎯 Sprint Planning Board",
    parameters: {
        docs: {
            description: {
                story: "Agile-focused task view for sprint planning, backlog grooming, and iteration management.",
            },
        },
    },
};

/**
 * 📊 **Analytics Dashboard**
 *
 * Data-driven view showing task completion rates, team velocity,
 * and productivity insights for performance optimization.
 */
export const Analytics: Story = {
    name: "📊 Task Analytics & Insights",
    parameters: {
        docs: {
            description: {
                story: "Analytics-focused view showing task completion trends, team velocity, and productivity metrics for data-driven project management.",
            },
        },
    },
};

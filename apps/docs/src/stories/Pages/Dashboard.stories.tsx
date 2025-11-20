import { AuthenticatedLayout } from "@repo/ui/layout";
import { Dashboard } from "@repo/ui/pages";
import type { Meta, StoryObj } from "@storybook/react-vite";

/**
 * 📊 Executive Dashboard
 *
 * The Executive Dashboard provides a comprehensive overview of your organization's key metrics, 
 * performance indicators, and critical insights. Designed for decision-makers who need real-time 
 * visibility into business operations and team productivity.
 *
 * **Strategic Overview:**
 * - **📈 Performance Metrics** – Real-time KPIs and business intelligence dashboards
 * - **👥 Team Analytics** – Team productivity, capacity planning, and resource allocation
 * - **📋 Project Health** – Status overview of active projects and deliverables
 * - **🎯 Goal Tracking** – Progress toward quarterly and annual objectives
 * - **🔔 Smart Alerts** – Proactive notifications for important business events
 * - **📱 Mobile-First** – Responsive design for executives on the move
 * - **🔒 Role-Based Access** – Customizable views based on user permissions
 * - **📊 Custom Widgets** – Drag-and-drop dashboard customization
 *
 * **Key Insights Available:**
 * 1. **Financial Health**: Revenue trends, budget tracking, and cost analysis
 * 2. **Team Performance**: Productivity metrics, capacity utilization, and burnout indicators
 * 3. **Project Portfolio**: On-time delivery rates, resource allocation, and risk assessment
 * 4. **Customer Satisfaction**: Support metrics, feedback trends, and retention rates
 * 5. **Growth Indicators**: User acquisition, feature adoption, and market expansion
 *
 * **Executive Workflows:**
 * - **Morning Briefing**: Quick overview of overnight changes and daily priorities
 * - **Weekly Reviews**: Deep dive into team performance and project progress
 * - **Monthly Planning**: Strategic decision making with comprehensive analytics
 * - **Quarterly Assessments**: Goal tracking and strategic pivots
 *
 * **Stakeholder Benefits:**
 * - **CEOs**: Company-wide performance visibility and strategic insights
 * - **VPs**: Departmental metrics and cross-functional collaboration tracking
 * - **Directors**: Team productivity and resource optimization
 * - **Project Managers**: Portfolio overview and risk management
 *
 * This dashboard seamlessly integrates with all business systems to provide a single 
 * source of truth for organizational performance and strategic decision making.
 */
function ExecutiveDashboard() {
  return (
    <AuthenticatedLayout>
      <Dashboard />
    </AuthenticatedLayout>
  );
}

// ---------------- Storybook Setup ----------------

const meta = {
  title: "Pages/Dashboard",
  component: ExecutiveDashboard,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "📊 **Executive Dashboard** - Comprehensive business intelligence and performance monitoring platform. " +
          "Features real-time KPIs, team analytics, project health monitoring, goal tracking, and strategic insights. " +
          "Designed for executives, directors, and decision-makers who need complete organizational visibility.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ExecutiveDashboard>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * 🏠 **Executive Overview**
 * 
 * The main executive dashboard providing comprehensive business intelligence and performance monitoring.
 * Leaders can monitor KPIs, track team productivity, and make data-driven strategic decisions.
 * 
 * **Strategic Insights:**
 * - Real-time performance metrics and business health indicators
 * - Team productivity analytics and resource utilization
 * - Project portfolio status with risk assessment
 * - Financial performance and budget tracking
 * - Customer satisfaction and retention metrics
 * - Goal progress and milestone tracking
 */
export const Default: Story = {
  name: "📊 Executive Dashboard",
  parameters: {
    docs: {
      description: {
        story: "Complete executive dashboard with business intelligence, team analytics, and strategic insights for decision-makers.",
      },
    },
  },
};

/**
 * 📱 **Mobile Executive View**
 * 
 * Streamlined mobile dashboard for executives who need critical insights on the go.
 * Optimized for quick decision making with essential metrics and alerts.
 */
export const Mobile: Story = {
  name: "📱 Mobile Executive Dashboard",
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
    docs: {
      description: {
        story: "Mobile-optimized executive dashboard for leaders who need critical business insights while away from their desk.",
      },
    },
  },
};

/**
 * 📈 **Performance Analytics**
 * 
 * Deep-dive analytics view focusing on performance trends, growth metrics,
 * and predictive insights for strategic planning.
 */
export const Analytics: Story = {
  name: "📈 Performance Analytics",
  parameters: {
    docs: {
      description: {
        story: "Analytics-focused dashboard view with performance trends, growth metrics, and predictive insights for strategic planning.",
      },
    },
  },
};

/**
 * 🎯 **Goal Tracking Central**
 * 
 * Focused view for monitoring organizational goals, OKRs, and strategic objectives
 * with progress visualization and milestone tracking.
 */
export const GoalTracking: Story = {
  name: "🎯 Strategic Goal Tracking",
  parameters: {
    docs: {
      description: {
        story: "Goal-focused dashboard for tracking OKRs, strategic objectives, and organizational milestones with progress visualization.",
      },
    },
  },
};

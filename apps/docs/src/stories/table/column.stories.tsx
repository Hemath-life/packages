import type { Meta, StoryObj } from "@storybook/react-vite";
import { Table } from "@repo/ui/components/layouts";
import type { Column } from "@tanstack/react-table";

// Mock column objects for different scenarios
const mockColumn = {
  getCanSort: () => true,
  getIsSorted: () => false,
  toggleSorting: (desc: boolean) => console.log(`Sorting ${desc ? 'desc' : 'asc'}`),
  getCanHide: () => true,
  toggleVisibility: (visible: boolean) => console.log(`Toggle visibility: ${visible}`),
} as Column<any, any>;

const mockColumnSortedAsc = {
  ...mockColumn,
  getIsSorted: () => 'asc' as const,
} as Column<any, any>;

const mockColumnSortedDesc = {
  ...mockColumn,
  getIsSorted: () => 'desc' as const,
} as Column<any, any>;

const mockColumnNotSortable = {
  ...mockColumn,
  getCanSort: () => false,
} as Column<any, any>;

const mockColumnNotHideable = {
  ...mockColumn,
  getCanHide: () => false,
} as Column<any, any>;

// ---------------- Storybook Setup ----------------

const meta = {
  title: "Table/Column/Header",
  component: Table.DataTableColumnHeader,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A reusable column header component for data tables with sorting and hiding functionality. " +
          "Integrates with TanStack Table to provide interactive column controls from packages/ui/src/components/layouts/table/data-table-column-header.tsx",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "The display text for the column header",
    },
    column: {
      description: "TanStack Table column object with sorting and visibility controls",
    },
    className: {
      control: "text",
      description: "Additional CSS classes to apply to the header",
    },
  },
} satisfies Meta<typeof Table.DataTableColumnHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Default sortable column header with both ascending and descending sort options.
 * Includes a dropdown menu for sorting controls and column visibility toggle.
 */
export const Default: Story = {
  args: {
    column: mockColumn,
    title: "Name",
  },
};

/**
 * Column header that is currently sorted in ascending order.
 * Shows the up arrow icon to indicate current sort state.
 */
export const SortedAscending: Story = {
  args: {
    column: mockColumnSortedAsc,
    title: "Created Date",
  },
};

/**
 * Column header that is currently sorted in descending order.
 * Shows the down arrow icon to indicate current sort state.
 */
export const SortedDescending: Story = {
  args: {
    column: mockColumnSortedDesc,
    title: "Last Modified",
  },
};

/**
 * Column header for non-sortable columns.
 * Renders as plain text without dropdown menu or sorting controls.
 */
export const NotSortable: Story = {
  args: {
    column: mockColumnNotSortable,
    title: "Actions",
  },
};

/**
 * Sortable column header without the ability to hide the column.
 * Dropdown menu will only show sorting options.
 */
export const NotHideable: Story = {
  args: {
    column: mockColumnNotHideable,
    title: "ID",
  },
};

/**
 * Column header with custom styling applied.
 * Demonstrates how additional CSS classes can be used for customization.
 */
export const WithCustomStyling: Story = {
  args: {
    column: mockColumn,
    title: "Status",
    className: "text-blue-600 font-semibold",
  },
};

/**
 * Column header with a longer title to test text wrapping and spacing.
 */
export const LongTitle: Story = {
  args: {
    column: mockColumn,
    title: "Very Long Column Header Title That Might Wrap",
  },
};

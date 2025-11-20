// HeaderNav stories: top navigation bar variants and options.
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchProvider } from "@repo/ui/common";
import { HeaderNav, SideBarMainLayout, SidebarProvider } from "@repo/ui/nbars";

const meta: Meta = {
    title: "Navbar/Header",
    component: (args: any) => (
        <SidebarProvider defaultOpen={false}>
            <SearchProvider>
                <SideBarMainLayout>
                    <HeaderNav {...(args as any)} />
                </SideBarMainLayout>
            </SearchProvider>
        </SidebarProvider>
    ),
    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component:
                    "Responsive header with search, theme switch, profile dropdown, and optional top navigation. Wrap with SidebarProvider and SearchProvider.",
            },
        },
    },
    tags: ["autodocs"],
    args: {
        fixed: false,
        variant: "title-first",
    },
    argTypes: {
        variant: {
            control: {
                type: "select",
            },
            options: ["title-first", "search-first", "minimal"],
        },
        fixed: { control: "boolean" },
    },
};

export default meta;

type Story = StoryObj<typeof meta>;

/** Title on the left, actions on the right. */
export const TitleFirst: Story = { args: { variant: "title-first" } };

/** Prominent search on the left, actions on the right. */
export const SearchFirst: Story = { args: { variant: "search-first" } };

/** Minimal header without extra nav emphasis. */
export const Minimal: Story = { args: { variant: "minimal" } };

/** Fixed header at the top. */
export const Fixed: Story = { args: { fixed: true } };

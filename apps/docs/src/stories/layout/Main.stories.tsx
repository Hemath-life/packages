import type { Meta, StoryObj } from "@storybook/react-vite";
import { Main, AuthenticatedLayout } from "@repo/ui/layout";
import { Separator } from "@repo/ui/components/ui/separator";

// Temporary wrapper for Search functionality until we locate the correct search component
const SearchProvider = ({ children }: { children: React.ReactNode }) => <>{children}</>;
import { Button } from "@repo/ui/components/ui/button";
import { AppSidebar, HeaderNav, SideBarMainLayout, SidebarProvider, SkipToMain } from "@repo/ui/nbars";

const meta: Meta<typeof Main> = {
  title: "Layouts/Main",
  component: Main,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Main content container. When `fixed` is true, it becomes a flex column with `overflow-hidden`—use an inner `overflow-auto` region for scrolling. Supports `className` to adjust spacing/background.",
      },
    },
  },
  args: {
    fixed: false,
  },
  argTypes: {
    fixed: { control: "boolean" },
    className: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Reusable demo content
const Heading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div>
    <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
    {subtitle ? <p className="text-muted-foreground">{subtitle}</p> : null}
  </div>
);

const DemoParagraphs = () => (
  <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam id
      pellentesque lorem. Cras mattis pharetra interdum. Suspendisse potenti.
    </p>
    <p>
      Aenean a arcu ut dolor faucibus dapibus. Duis vulputate, risus ac
      imperdiet gravida, orci nisl bibendum nisl, id lacinia purus augue id sem.
    </p>
  </div>
);

export const Playground: Story = {
  render: (args) => (
    <Main {...args}>
      <Heading
        title="App Integrations"
        subtitle="Here’s a list of your apps for the integration!"
      />
      <div className="my-4 flex items-end justify-between sm:my-0 sm:items-center" />
      <Separator className="shadow-sm" />
      <div className="mt-6">
        <DemoParagraphs />
      </div>
    </Main>
  ),
};

export const Fixed: Story = {
  args: { fixed: true },
  render: (args) => (
    <Main {...args}>
      <Heading title="Fixed Layout" subtitle="Inner region should scroll." />
      <Separator className="my-4 shadow-sm" />
      {/* When fixed, Main is overflow-hidden. Add a scrollable child. */}
      <div className="flex-1 overflow-auto">
        <div className="space-y-6 p-1">
          {Array.from({ length: 20 }).map((_, i) => (
            <section key={i} className="space-y-2">
              <h2 className="text-lg font-semibold">Section {i + 1}</h2>
              <DemoParagraphs />
            </section>
          ))}
        </div>
      </div>
    </Main>
  ),
};

export const NotFixed: Story = {
  args: { fixed: false },
  render: (args) => (
    <Main {...args}>
      <Heading title="Not Fixed" subtitle="Page scrolls normally." />
      <Separator className="my-4 shadow-sm" />
      <div className="space-y-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <p key={i} className="text-sm text-muted-foreground">
            Line {i + 1}: Sed ut perspiciatis unde omnis iste natus error sit
            voluptatem accusantium doloremque laudantium.
          </p>
        ))}
      </div>
    </Main>
  ),
};

export const CustomClassName: Story = {
  args: {
    fixed: false,
    className: "bg-muted/40 border rounded-lg p-6",
  },
  render: (args) => (
    <Main {...args}>
      <Heading
        title="Custom ClassName"
        subtitle="Adjusted spacing & background."
      />
      <Separator className="my-4 shadow-sm" />
      <DemoParagraphs />
    </Main>
  ),
};

export const Example: Story = {
  render: () => (
    <AuthenticatedLayout>
      {/* ===== Top Heading ===== */}
      <HeaderNav variant="search-first" />
      {/* ===== Content ===== */}
      <Main fixed>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            App Integrations
          </h1>
          <p className="text-muted-foreground">
            Here&apos;s a list of your apps for the integration!
          </p>
        </div>
        <div className="my-4 flex items-end justify-between sm:my-0 sm:items-center">
          <div className="flex flex-col gap-4 sm:my-4 sm:flex-row">
            <Button>Add App</Button>
          </div>
        </div>
        <Separator className="shadow-sm" />
        <ul className="faded-bottom no-scrollbar grid gap-4 overflow-auto pt-4 pb-16 md:grid-cols-2 lg:grid-cols-3"></ul>
      </Main>
    </AuthenticatedLayout>
  ),
};

export const HeaderFixed_MainScroll: Story = {
  name: "Header fixed, Main scrolls (not fixed)",
  render: () => (
    <AuthenticatedLayout>
      <HeaderNav fixed variant="title-first" />
      <Main>
        <Heading
          title="Header fixed"
          subtitle="Main gets top offset via peer styles and page scrolls."
        />
        <Separator className="my-4 shadow-sm" />
        <div className="space-y-6">
          {Array.from({ length: 30 }).map((_, i) => (
            <p key={i} className="text-sm text-muted-foreground">
              Paragraph {i + 1}: Quis autem vel eum iure reprehenderit qui in ea
              voluptate velit esse quam nihil molestiae consequatur.
            </p>
          ))}
        </div>
      </Main>
    </AuthenticatedLayout>
  ),
};

export const SidebarExpanded_NotFixed: Story = {
  name: "Sidebar expanded, Main not fixed",
  render: () => (
    <SidebarProvider defaultOpen>
      <SearchProvider>
        <AppSidebar />
        <SkipToMain />
        <SideBarMainLayout>
          <HeaderNav variant="title-first" />
          <Main>
            <Heading
              title="Expanded Sidebar"
              subtitle="Main scrolls normally."
            />
            <Separator className="my-4 shadow-sm" />
            <DemoParagraphs />
            <div className="mt-6 space-y-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <p key={i} className="text-sm text-muted-foreground">
                  Content line {i + 1}
                </p>
              ))}
            </div>
          </Main>
        </SideBarMainLayout>
      </SearchProvider>
    </SidebarProvider>
  ),
};

export const SidebarExpanded_FixedWithStickyToolbar: Story = {
  name: "Sidebar expanded, Main fixed + sticky toolbar",
  render: () => (
    <SidebarProvider defaultOpen>
      <SearchProvider>
        <AppSidebar />
        <SkipToMain />
        <SideBarMainLayout>
          <HeaderNav fixed variant="search-first" />
          <Main fixed>
            {/* Sticky toolbar inside scrollable body */}
            <div className="flex-1 overflow-auto">
              <div className="sticky top-0 z-10 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="flex items-center justify-between py-2">
                  <Heading
                    title="Fixed Main"
                    subtitle="Toolbar stays visible."
                  />
                  <div className="flex gap-2">
                    <Button variant="outline">Secondary</Button>
                    <Button>Primary</Button>
                  </div>
                </div>
                <Separator />
              </div>
              <div className="space-y-6 py-4">
                {Array.from({ length: 24 }).map((_, i) => (
                  <section key={i} className="space-y-2">
                    <h2 className="text-lg font-semibold">Section {i + 1}</h2>
                    <DemoParagraphs />
                  </section>
                ))}
              </div>
            </div>
          </Main>
        </SideBarMainLayout>
      </SearchProvider>
    </SidebarProvider>
  ),
};

export const Fixed_StandaloneWithStickyToolbar: Story = {
  name: "Fixed standalone + sticky toolbar (no sidebar)",
  render: () => (
    <div className="h-svh flex flex-col">
      <Main fixed className="bg-background">
        <div className="flex-1 overflow-auto">
          <div className="sticky top-0 z-10 bg-background">
            <div className="flex items-center justify-between py-2">
              <Heading title="Standalone Fixed" />
              <div className="flex gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>Save</Button>
              </div>
            </div>
            <Separator />
          </div>
          <div className="space-y-6 py-4">
            {Array.from({ length: 20 }).map((_, i) => (
              <section key={i} className="space-y-2">
                <h2 className="text-lg font-semibold">Block {i + 1}</h2>
                <DemoParagraphs />
              </section>
            ))}
          </div>
        </div>
      </Main>
    </div>
  ),
};

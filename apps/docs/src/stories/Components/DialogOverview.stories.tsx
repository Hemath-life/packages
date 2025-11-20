import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '@repo/ui/components/ui/button';
import { Input } from '@repo/ui/components/ui/input';
import { Label } from '@repo/ui/components/ui/label';
import { Textarea } from '@repo/ui/components/ui/textarea';
import { Badge } from '@repo/ui/components/ui/badge';
import { 
  BaseDialog,
  FormDialog, 
  ConfirmationDialog, 
  ViewDialog, 
  FileUploadDialog, 
  SearchDialog,
  type SearchItem 
} from '@repo/ui/dialogs';

/**
 * Overview of all available dialog components in the design system.
 * This demonstrates the complete range of dialog patterns available.
 */
const meta: Meta = {
  title: 'Components/Dialogs/Overview',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## Dialog Component Library

A comprehensive set of reusable dialog components built with consistent patterns and behaviors:

- **BaseDialog**: Foundation component with configurable sizing
- **FormDialog**: For forms with submit/cancel actions  
- **ConfirmationDialog**: For user confirmations with visual feedback
- **ViewDialog**: For displaying read-only content with scrolling
- **FileUploadDialog**: For file uploads with drag-and-drop support
- **SearchDialog**: For searching and selecting from lists

All dialogs share common features:
- Consistent styling and animations
- Keyboard navigation support (ESC to close)
- Backdrop click to close
- Loading states and error handling
- Responsive design for all screen sizes
        `
      }
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

const searchItems: SearchItem[] = [
  { id: '1', title: 'Dashboard', subtitle: 'Main application dashboard' },
  { id: '2', title: 'Users', subtitle: 'Manage user accounts' },
  { id: '3', title: 'Settings', subtitle: 'Configure application settings' },
  { id: '4', title: 'Reports', subtitle: 'View and generate reports' },
];

/**
 * Interactive demo showing all dialog types
 */
export const AllDialogTypes: Story = {
  render: () => {
    // BaseDialog state
    const [baseOpen, setBaseOpen] = useState(false);

    // FormDialog state  
    const [formOpen, setFormOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isFormLoading, setIsFormLoading] = useState(false);

    // ConfirmationDialog state
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [isConfirmLoading, setIsConfirmLoading] = useState(false);

    // ViewDialog state
    const [viewOpen, setViewOpen] = useState(false);

    // FileUploadDialog state
    const [fileOpen, setFileOpen] = useState(false);
    const [isFileLoading, setIsFileLoading] = useState(false);

    // SearchDialog state
    const [searchOpen, setSearchOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<SearchItem | null>(null);

    // Handlers
    const handleFormSubmit = async () => {
      setIsFormLoading(true);
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Form submitted:', formData);
      setIsFormLoading(false);
      setFormOpen(false);
      setFormData({ name: '', email: '', message: '' });
    };

    const handleConfirm = async () => {
      setIsConfirmLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Action confirmed');
      setIsConfirmLoading(false);
      setConfirmOpen(false);
    };

    const handleFileUpload = async (files: File[]) => {
      setIsFileLoading(true);
      await new Promise(resolve => setTimeout(resolve, 3000));
      console.log('Files uploaded:', files.map(f => f.name));
      setIsFileLoading(false);
    };

    const handleSearchSelect = (item: SearchItem) => {
      setSelectedItem(item);
      console.log('Selected:', item);
    };

    return (
      <div className="w-full max-w-4xl mx-auto p-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">Dialog Component Library</h1>
          <p className="text-muted-foreground mb-6">
            Explore all available dialog components and their features
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* BaseDialog */}
          <div className="p-6 border rounded-lg">
            <h3 className="text-lg font-semibold mb-2">BaseDialog</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Foundation component with configurable sizes and consistent styling
            </p>
            <Button onClick={() => setBaseOpen(true)} className="w-full">
              Open Base Dialog
            </Button>
          </div>

          {/* FormDialog */}
          <div className="p-6 border rounded-lg">
            <h3 className="text-lg font-semibold mb-2">FormDialog</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Perfect for forms with built-in submit/cancel actions and validation
            </p>
            <Button onClick={() => setFormOpen(true)} className="w-full">
              Open Form Dialog
            </Button>
          </div>

          {/* ConfirmationDialog */}
          <div className="p-6 border rounded-lg">
            <h3 className="text-lg font-semibold mb-2">ConfirmationDialog</h3>
            <p className="text-sm text-muted-foreground mb-4">
              User confirmations with visual feedback and different types
            </p>
            <Button 
              onClick={() => setConfirmOpen(true)} 
              variant="destructive"
              className="w-full"
            >
              Delete Something
            </Button>
          </div>

          {/* ViewDialog */}
          <div className="p-6 border rounded-lg">
            <h3 className="text-lg font-semibold mb-2">ViewDialog</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Display read-only content with optional scrolling capabilities
            </p>
            <Button onClick={() => setViewOpen(true)} className="w-full">
              View Content
            </Button>
          </div>

          {/* FileUploadDialog */}
          <div className="p-6 border rounded-lg">
            <h3 className="text-lg font-semibold mb-2">FileUploadDialog</h3>
            <p className="text-sm text-muted-foreground mb-4">
              File uploads with drag-and-drop, validation, and preview support
            </p>
            <Button onClick={() => setFileOpen(true)} className="w-full">
              Upload Files
            </Button>
          </div>

          {/* SearchDialog */}
          <div className="p-6 border rounded-lg">
            <h3 className="text-lg font-semibold mb-2">SearchDialog</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Search and select from lists with filtering and custom rendering
            </p>
            <div className="space-y-2">
              <Button onClick={() => setSearchOpen(true)} className="w-full">
                Search & Select
              </Button>
              {selectedItem && (
                <div className="text-xs">
                  <Badge variant="outline">{selectedItem.title}</Badge>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Dialog Implementations */}
        
        {/* BaseDialog */}
        <BaseDialog
          open={baseOpen}
          onOpenChange={setBaseOpen}
          title="Base Dialog Example"
          description="This is the foundation dialog component"
          size="md"
        >
          <div className="space-y-4">
            <p>
              The BaseDialog provides consistent styling and behavior for all dialog types.
              It supports different sizes (sm, md, lg, xl, full) and customizable content.
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setBaseOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setBaseOpen(false)}>
                OK
              </Button>
            </div>
          </div>
        </BaseDialog>

        {/* FormDialog */}
        <FormDialog
          open={formOpen}
          onOpenChange={setFormOpen}
          title="Contact Us"
          description="Send us a message and we'll get back to you"
          onSubmit={handleFormSubmit}
          submitText="Send Message"
          isLoading={isFormLoading}
          isSubmitDisabled={!formData.name.trim() || !formData.email.trim()}
        >
          <div className="space-y-4">
            <div>
              <Label htmlFor="contact-name">Name *</Label>
              <Input
                id="contact-name"
                placeholder="Your full name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="contact-email">Email *</Label>
              <Input
                id="contact-email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="contact-message">Message</Label>
              <Textarea
                id="contact-message"
                placeholder="How can we help you?"
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              />
            </div>
          </div>
        </FormDialog>

        {/* ConfirmationDialog */}
        <ConfirmationDialog
          open={confirmOpen}
          onOpenChange={setConfirmOpen}
          type="error"
          title="Delete Item"
          description="This action cannot be undone"
          message="Are you sure you want to permanently delete this item? All associated data will be lost forever."
          onConfirm={handleConfirm}
          confirmText="Delete Permanently"
          isDestructive={true}
          isLoading={isConfirmLoading}
        />

        {/* ViewDialog */}
        <ViewDialog
          open={viewOpen}
          onOpenChange={setViewOpen}
          title="Product Information"
          description="Detailed product specifications and features"
          size="lg"
        >
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Overview</h3>
              <p className="text-muted-foreground">
                This ViewDialog demonstrates how to display rich content with proper formatting.
                It includes scrollable content areas and maintains readability across all screen sizes.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Features</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium">Design</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Responsive layout</li>
                    <li>• Consistent typography</li>
                    <li>• Accessible colors</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Functionality</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Keyboard navigation</li>
                    <li>• Scroll management</li>
                    <li>• Focus trapping</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Specifications</h3>
              <div className="bg-muted p-4 rounded-md space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Component Type:</span>
                  <span className="font-medium">React Dialog</span>
                </div>
                <div className="flex justify-between">
                  <span>Accessibility:</span>
                  <span className="font-medium">WCAG 2.1 AA</span>
                </div>
                <div className="flex justify-between">
                  <span>Browser Support:</span>
                  <span className="font-medium">Modern browsers</span>
                </div>
              </div>
            </div>
          </div>
        </ViewDialog>

        {/* FileUploadDialog */}
        <FileUploadDialog
          open={fileOpen}
          onOpenChange={setFileOpen}
          title="Upload Project Files"
          description="Add images, documents, or other files to your project"
          onUpload={handleFileUpload}
          acceptedFileTypes={['image/*', '.pdf', '.doc', '.docx', '.txt']}
          maxFileSize={10 * 1024 * 1024} // 10MB
          maxFiles={5}
          uploadText="Upload to Project"
          isLoading={isFileLoading}
          showPreview={true}
        />

        {/* SearchDialog */}
        <SearchDialog
          open={searchOpen}
          onOpenChange={setSearchOpen}
          title="Quick Navigation"
          description="Find and navigate to different sections"
          items={searchItems}
          onSelect={handleSearchSelect}
          searchPlaceholder="Search sections..."
          emptyMessage="No matching sections found"
          selectText="Navigate"
        />
      </div>
    );
  },
};

/**
 * Size comparison showing different dialog sizes
 */
export const SizeComparison: Story = {
  render: () => {
    const [activeDialog, setActiveDialog] = useState<string | null>(null);

    const sizes = [
      { key: 'sm', label: 'Small (sm)', description: 'Compact dialogs for simple actions' },
      { key: 'md', label: 'Medium (md)', description: 'Default size for most use cases' },
      { key: 'lg', label: 'Large (lg)', description: 'Spacious dialogs for complex content' },
      { key: 'xl', label: 'Extra Large (xl)', description: 'Wide dialogs for detailed information' },
      { key: 'full', label: 'Full Screen', description: 'Near full-screen for maximum space' },
    ];

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Dialog Size Comparison</h2>
          <p className="text-muted-foreground">
            Compare different dialog sizes to choose the right one for your content
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sizes.map((size) => (
            <div key={size.key} className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">{size.label}</h3>
              <p className="text-sm text-muted-foreground mb-4">{size.description}</p>
              <Button 
                onClick={() => setActiveDialog(size.key)}
                variant="outline"
                className="w-full"
              >
                Open {size.label}
              </Button>
            </div>
          ))}
        </div>

        {/* Size Demo Dialogs */}
        {sizes.map((size) => (
          <BaseDialog
            key={size.key}
            open={activeDialog === size.key}
            onOpenChange={() => setActiveDialog(null)}
            title={`${size.label} Dialog`}
            description={size.description}
            size={size.key as any}
          >
            <div className="space-y-4">
              <div className="bg-muted p-4 rounded-md">
                <p className="text-sm">
                  This is a <strong>{size.label}</strong> dialog. 
                  {size.key === 'full' 
                    ? ' It takes up most of the screen space for maximum content area.'
                    : ' It demonstrates the optimal size for different types of content.'
                  }
                </p>
              </div>
              
              {size.key === 'full' && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-card p-4 border rounded">
                    <h4 className="font-medium mb-2">Left Panel</h4>
                    <p className="text-sm text-muted-foreground">
                      Full-screen dialogs can accommodate complex layouts
                    </p>
                  </div>
                  <div className="bg-card p-4 border rounded">
                    <h4 className="font-medium mb-2">Right Panel</h4>
                    <p className="text-sm text-muted-foreground">
                      Perfect for dashboards or detailed forms
                    </p>
                  </div>
                </div>
              )}

              <div className="flex justify-end">
                <Button onClick={() => setActiveDialog(null)}>
                  Close
                </Button>
              </div>
            </div>
          </BaseDialog>
        ))}
      </div>
    );
  },
};

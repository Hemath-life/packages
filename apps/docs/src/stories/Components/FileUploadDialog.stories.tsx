import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@repo/ui/components/ui/button";
import { FileUploadDialog } from "@repo/ui/dialogs";

/**
 * FileUploadDialog provides a comprehensive file upload experience with drag-and-drop,
 * file validation, preview capabilities, and progress indication.
 */
const meta: Meta = {
    title: "Components/Dialogs/FileUploadDialog",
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
        uploadText: {
            control: { type: "text" },
            description: "Upload button text",
        },
        cancelText: {
            control: { type: "text" },
            description: "Cancel button text",
        },
        maxFiles: {
            control: { type: "number" },
            description: "Maximum number of files allowed",
        },
        maxFileSize: {
            control: { type: "number" },
            description: "Maximum file size in bytes",
        },
        showPreview: {
            control: { type: "boolean" },
            description: "Show preview for image files",
        },
        isLoading: {
            control: { type: "boolean" },
            description: "Show loading state",
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default file upload dialog
 */
export const Default: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);
        const [isLoading, setIsLoading] = useState(false);

        const handleFileUpload = async (files: File[]) => {
            setIsLoading(true);
            // Simulate file upload
            console.log(
                "Uploading files:",
                files.map((f) => ({ name: f.name, size: f.size, type: f.type }))
            );

            // Simulate progress
            await new Promise((resolve) => setTimeout(resolve, 2000));

            setIsLoading(false);
            console.log("Files uploaded successfully!");
        };

        return (
            <>
                <Button onClick={() => setOpen(true)}>Upload Files</Button>
                <FileUploadDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Upload Files"}
                    description={
                        args.description ||
                        "Select files to upload to your account"
                    }
                    onUpload={handleFileUpload}
                    uploadText={args.uploadText || "Upload Files"}
                    cancelText={args.cancelText || "Cancel"}
                    maxFiles={args.maxFiles || 5}
                    maxFileSize={args.maxFileSize || 10 * 1024 * 1024} // 10MB
                    acceptedFileTypes={[
                        "image/*",
                        ".pdf",
                        ".doc",
                        ".docx",
                        ".txt",
                    ]}
                    showPreview={args.showPreview !== false}
                    isLoading={isLoading || args.isLoading}
                />
            </>
        );
    },
    args: {
        title: "Upload Files",
        description: "Select files to upload to your account",
        uploadText: "Upload Files",
        cancelText: "Cancel",
        maxFiles: 5,
        maxFileSize: 10 * 1024 * 1024, // 10MB
        showPreview: true,
        isLoading: false,
    },
};

/**
 * Image-only upload dialog
 */
export const ImageOnly: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);
        const [isLoading, setIsLoading] = useState(false);

        const handleFileUpload = async (files: File[]) => {
            setIsLoading(true);
            console.log(
                "Uploading images:",
                files.map((f) => f.name)
            );

            // Simulate upload process
            await new Promise((resolve) => setTimeout(resolve, 3000));

            setIsLoading(false);
            alert("Images uploaded successfully!");
        };

        return (
            <>
                <Button onClick={() => setOpen(true)}>Upload Images</Button>
                <FileUploadDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Upload Images"}
                    description={
                        args.description ||
                        "Select image files to add to your gallery"
                    }
                    onUpload={handleFileUpload}
                    uploadText={args.uploadText || "Upload Images"}
                    maxFiles={args.maxFiles || 10}
                    maxFileSize={args.maxFileSize || 5 * 1024 * 1024} // 5MB
                    acceptedFileTypes={[
                        "image/jpeg",
                        "image/png",
                        "image/gif",
                        "image/webp",
                    ]}
                    showPreview={true}
                    isLoading={isLoading}
                />
            </>
        );
    },
    args: {
        title: "Upload Images",
        description: "Select image files to add to your gallery",
        uploadText: "Upload Images",
        maxFiles: 10,
        maxFileSize: 5 * 1024 * 1024, // 5MB
    },
};

/**
 * Document upload dialog with strict file type restrictions
 */
export const DocumentsOnly: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);
        const [isLoading, setIsLoading] = useState(false);

        const handleFileUpload = async (files: File[]) => {
            setIsLoading(true);
            console.log(
                "Uploading documents:",
                files.map((f) => ({ name: f.name, type: f.type }))
            );

            await new Promise((resolve) => setTimeout(resolve, 2500));

            setIsLoading(false);
            console.log("Documents uploaded successfully!");
        };

        return (
            <>
                <Button onClick={() => setOpen(true)}>Upload Documents</Button>
                <FileUploadDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Upload Documents"}
                    description={
                        args.description ||
                        "Upload PDF, Word, or text documents"
                    }
                    onUpload={handleFileUpload}
                    uploadText={args.uploadText || "Upload Documents"}
                    maxFiles={args.maxFiles || 3}
                    maxFileSize={args.maxFileSize || 20 * 1024 * 1024} // 20MB
                    acceptedFileTypes={[
                        ".pdf",
                        ".doc",
                        ".docx",
                        ".txt",
                        ".rtf",
                    ]}
                    showPreview={false} // No preview for documents
                    isLoading={isLoading}
                />
            </>
        );
    },
    args: {
        title: "Upload Documents",
        description: "Upload PDF, Word, or text documents",
        uploadText: "Upload Documents",
        maxFiles: 3,
        maxFileSize: 20 * 1024 * 1024, // 20MB
        showPreview: false,
    },
};

/**
 * Single file upload
 */
export const SingleFile: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);
        const [isLoading, setIsLoading] = useState(false);

        const handleFileUpload = async (files: File[]) => {
            setIsLoading(true);
            console.log("Uploading profile picture:", files[0]?.name);

            await new Promise((resolve) => setTimeout(resolve, 1500));

            setIsLoading(false);
            console.log("Profile picture updated!");
        };

        return (
            <>
                <Button onClick={() => setOpen(true)}>
                    Update Profile Picture
                </Button>
                <FileUploadDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Update Profile Picture"}
                    description={
                        args.description || "Choose a new profile picture"
                    }
                    onUpload={handleFileUpload}
                    uploadText={args.uploadText || "Update Picture"}
                    maxFiles={1}
                    maxFileSize={args.maxFileSize || 2 * 1024 * 1024} // 2MB
                    acceptedFileTypes={["image/jpeg", "image/png"]}
                    showPreview={true}
                    isLoading={isLoading}
                />
            </>
        );
    },
    args: {
        title: "Update Profile Picture",
        description: "Choose a new profile picture (JPEG or PNG only)",
        uploadText: "Update Picture",
        maxFileSize: 2 * 1024 * 1024, // 2MB
    },
};

/**
 * Large file upload with higher limits
 */
export const LargeFiles: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);
        const [isLoading, setIsLoading] = useState(false);

        const handleFileUpload = async (files: File[]) => {
            setIsLoading(true);
            console.log(
                "Uploading large files:",
                files.map((f) => ({
                    name: f.name,
                    size: `${(f.size / 1024 / 1024).toFixed(2)}MB`,
                }))
            );

            // Simulate longer upload time for large files
            await new Promise((resolve) => setTimeout(resolve, 4000));

            setIsLoading(false);
            console.log("Large files uploaded successfully!");
        };

        return (
            <>
                <Button onClick={() => setOpen(true)}>
                    Upload Large Files
                </Button>
                <FileUploadDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Upload Large Files"}
                    description={
                        args.description ||
                        "Upload video files, archives, or other large files"
                    }
                    onUpload={handleFileUpload}
                    uploadText={args.uploadText || "Upload Large Files"}
                    maxFiles={args.maxFiles || 2}
                    maxFileSize={args.maxFileSize || 100 * 1024 * 1024} // 100MB
                    acceptedFileTypes={[
                        ".mp4",
                        ".avi",
                        ".mov",
                        ".zip",
                        ".rar",
                        ".tar.gz",
                    ]}
                    showPreview={false}
                    isLoading={isLoading}
                />
            </>
        );
    },
    args: {
        title: "Upload Large Files",
        description:
            "Upload video files, archives, or other large files (up to 100MB each)",
        uploadText: "Upload Large Files",
        maxFiles: 2,
        maxFileSize: 100 * 1024 * 1024, // 100MB
    },
};

/**
 * Upload dialog in loading state
 */
export const LoadingState: Story = {
    render: Default.render,
    args: {
        title: "Uploading Files...",
        description: "Please wait while your files are being uploaded.",
        uploadText: "Uploading...",
        cancelText: "Cancel",
        maxFiles: 5,
        maxFileSize: 10 * 1024 * 1024,
        showPreview: true,
        isLoading: true,
    },
};

/**
 * Upload with error simulation
 */
export const WithError: Story = {
    render: (args: any) => {
        const [open, setOpen] = useState(false);
        const [isLoading, setIsLoading] = useState(false);

        const handleFileUpload = async (files: File[]) => {
            setIsLoading(true);
            console.log(
                "Attempting to upload files:",
                files.map((f) => f.name)
            );

            // Simulate upload failure
            await new Promise((resolve) => setTimeout(resolve, 2000));

            setIsLoading(false);
            throw new Error(
                "Upload failed: Server connection timeout. Please try again."
            );
        };

        return (
            <>
                <Button onClick={() => setOpen(true)}>
                    Upload (Will Fail)
                </Button>
                <FileUploadDialog
                    open={open}
                    onOpenChange={setOpen}
                    title={args.title || "Upload Files"}
                    description={
                        args.description || "This upload will simulate an error"
                    }
                    onUpload={handleFileUpload}
                    uploadText={args.uploadText || "Upload Files"}
                    maxFiles={args.maxFiles || 3}
                    maxFileSize={args.maxFileSize || 5 * 1024 * 1024}
                    acceptedFileTypes={["*"]}
                    showPreview={true}
                    isLoading={isLoading}
                />
            </>
        );
    },
    args: {
        title: "Upload Files (Error Demo)",
        description: "This upload will demonstrate error handling",
        uploadText: "Upload Files",
        maxFiles: 3,
        maxFileSize: 5 * 1024 * 1024,
    },
};

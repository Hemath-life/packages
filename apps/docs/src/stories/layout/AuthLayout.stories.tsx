import type { Meta, StoryObj } from "@storybook/react-vite";
import { AuthLayout } from "@repo/ui/layout";
import { Button } from "@repo/ui/components/ui/button";
import { Input } from "@repo/ui/components/ui/input";
import { Label } from "@repo/ui/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@repo/ui/components/ui/card";
import { Separator } from "@repo/ui/components/ui/separator";
import { Checkbox } from "@repo/ui/components/ui/checkbox";

const meta: Meta<typeof AuthLayout> = {
  title: "Layouts/AuthLayout",
  component: AuthLayout,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Authentication layout that centers content vertically and horizontally. Features the Shadcn Admin branding and provides a constrained width container for authentication forms.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Reusable form components
const LoginForm = () => (
  <Card className="border-0 shadow-none">
    <CardHeader className="space-y-1 text-center pb-4">
      <CardTitle className="text-2xl">Welcome back</CardTitle>
      <CardDescription>
        Enter your credentials to access your account
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="name@example.com"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" />
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="remember" />
        <Label htmlFor="remember" className="text-sm font-normal">
          Remember me
        </Label>
      </div>
    </CardContent>
    <CardFooter className="flex flex-col space-y-4">
      <Button className="w-full">Sign In</Button>
      <Button variant="outline" className="w-full">
        Sign in with Google
      </Button>
      <div className="text-sm text-center text-muted-foreground">
        Don't have an account?{" "}
        <Button variant="link" className="p-0 h-auto">
          Sign up
        </Button>
      </div>
    </CardFooter>
  </Card>
);

const RegisterForm = () => (
  <Card className="border-0 shadow-none">
    <CardHeader className="space-y-1 text-center pb-4">
      <CardTitle className="text-2xl">Create an account</CardTitle>
      <CardDescription>
        Enter your information to create your account
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First name</Label>
          <Input id="firstName" placeholder="John" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last name</Label>
          <Input id="lastName" placeholder="Doe" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="name@example.com"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm Password</Label>
        <Input id="confirmPassword" type="password" />
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="terms" />
        <Label htmlFor="terms" className="text-sm font-normal">
          I agree to the{" "}
          <Button variant="link" className="p-0 h-auto">
            Terms of Service
          </Button>
        </Label>
      </div>
    </CardContent>
    <CardFooter className="flex flex-col space-y-4">
      <Button className="w-full">Create Account</Button>
      <Separator />
      <Button variant="outline" className="w-full">
        Sign up with Google
      </Button>
      <div className="text-sm text-center text-muted-foreground">
        Already have an account?{" "}
        <Button variant="link" className="p-0 h-auto">
          Sign in
        </Button>
      </div>
    </CardFooter>
  </Card>
);

const ForgotPasswordForm = () => (
  <Card className="border-0 shadow-none">
    <CardHeader className="space-y-1 text-center pb-4">
      <CardTitle className="text-2xl">Forgot your password?</CardTitle>
      <CardDescription>
        Enter your email address and we'll send you a link to reset your password
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="name@example.com"
        />
      </div>
    </CardContent>
    <CardFooter className="flex flex-col space-y-4">
      <Button className="w-full">Send Reset Link</Button>
      <div className="text-sm text-center text-muted-foreground">
        Remember your password?{" "}
        <Button variant="link" className="p-0 h-auto">
          Sign in
        </Button>
      </div>
    </CardFooter>
  </Card>
);

export const Playground: Story = {
  render: () => (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  ),
};

export const LoginPage: Story = {
  parameters: {
    docs: {
      description: {
        story: "Standard login form with email/password fields and social authentication option",
      },
    },
  },
  render: () => (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  ),
};

export const RegisterPage: Story = {
  parameters: {
    docs: {
      description: {
        story: "Registration form with name, email, password fields and terms acceptance",
      },
    },
  },
  render: () => (
    <AuthLayout>
      <RegisterForm />
    </AuthLayout>
  ),
};

export const ForgotPassword: Story = {
  parameters: {
    docs: {
      description: {
        story: "Password reset form with email input for recovery link",
      },
    },
  },
  render: () => (
    <AuthLayout>
      <ForgotPasswordForm />
    </AuthLayout>
  ),
};

export const MinimalContent: Story = {
  parameters: {
    docs: {
      description: {
        story: "AuthLayout with minimal content to show basic structure and branding",
      },
    },
  },
  render: () => (
    <AuthLayout>
      <div className="text-center space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight">
            Welcome to Shadcn Admin
          </h2>
          <p className="text-sm text-muted-foreground">
            Your authentication is secure with us
          </p>
        </div>
        <div className="space-y-4">
          <Button className="w-full">Get Started</Button>
          <Button variant="outline" className="w-full">
            Learn More
          </Button>
        </div>
      </div>
    </AuthLayout>
  ),
};

export const LoadingState: Story = {
  parameters: {
    docs: {
      description: {
        story: "AuthLayout showing a loading state during authentication",
      },
    },
  },
  render: () => (
    <AuthLayout>
      <div className="text-center space-y-6">
        <div className="space-y-2">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <h2 className="text-xl font-semibold tracking-tight">
            Signing you in...
          </h2>
          <p className="text-sm text-muted-foreground">
            Please wait while we authenticate your credentials
          </p>
        </div>
      </div>
    </AuthLayout>
  ),
};

export const TwoFactorAuth: Story = {
  parameters: {
    docs: {
      description: {
        story: "Two-factor authentication form with code input",
      },
    },
  },
  render: () => (
    <AuthLayout>
      <Card className="border-0 shadow-none">
        <CardHeader className="space-y-1 text-center pb-4">
          <CardTitle className="text-2xl">Two-Factor Authentication</CardTitle>
          <CardDescription>
            Enter the verification code from your authenticator app
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="code">Verification Code</Label>
            <Input
              id="code"
              placeholder="000000"
              maxLength={6}
              className="text-center text-lg font-mono"
            />
          </div>
          <div className="text-sm text-center text-muted-foreground">
            Didn't receive a code?{" "}
            <Button variant="link" className="p-0 h-auto">
              Resend
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <Button className="w-full">Verify Code</Button>
          <Button variant="outline" className="w-full">
            Use Backup Code
          </Button>
        </CardFooter>
      </Card>
    </AuthLayout>
  ),
};

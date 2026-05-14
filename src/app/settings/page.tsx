import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import {
  BookOpen,
  User,
  Bell,
  Lock,
  Palette,
  Globe,
  Shield,
  HelpCircle,
  ChevronRight,
  Moon,
  Sun,
  Mail,
  Smartphone,
  Key,
  Trash2,
  LogOut,
} from "lucide-react"

const settingsSections = [
  {
    id: "account",
    title: "Account",
    icon: User,
    description: "Manage your profile and account details",
  },
  {
    id: "notifications",
    title: "Notifications",
    icon: Bell,
    description: "Configure how you receive notifications",
  },
  {
    id: "security",
    title: "Security",
    icon: Lock,
    description: "Password, 2FA, and security settings",
  },
  {
    id: "appearance",
    title: "Appearance",
    icon: Palette,
    description: "Customize the look and feel",
  },
  {
    id: "privacy",
    title: "Privacy",
    icon: Shield,
    description: "Control your data and privacy settings",
  },
  {
    id: "language",
    title: "Language & Region",
    icon: Globe,
    description: "Language, timezone, and regional settings",
  },
]

export default function SettingsPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold font-heading">JEE Mocke</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                Dashboard
              </Link>
              <Link href="/exams" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                Exams
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button>Sign In</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-heading mb-2">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account preferences and settings
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-2">
            {settingsSections.map((section) => (
              <button
                key={section.id}
                className="w-full flex items-center gap-3 p-3 rounded-lg text-left hover:bg-muted transition-colors"
              >
                <section.icon className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">{section.title}</div>
                  <div className="text-xs text-muted-foreground">{section.description}</div>
                </div>
              </button>
            ))}

            <Separator className="my-4" />

            <button className="w-full flex items-center gap-3 p-3 rounded-lg text-left hover:bg-muted transition-colors text-red-500">
              <LogOut className="h-5 w-5" />
              <div>
                <div className="font-medium">Sign Out</div>
                <div className="text-xs text-muted-foreground">Sign out of your account</div>
              </div>
            </button>

            <button className="w-full flex items-center gap-3 p-3 rounded-lg text-left hover:bg-muted transition-colors text-red-500">
              <Trash2 className="h-5 w-5" />
              <div>
                <div className="font-medium">Delete Account</div>
                <div className="text-xs text-muted-foreground">Permanently delete your account</div>
              </div>
            </button>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Account Settings */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>
                  Update your profile details that are visible to other users
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" defaultValue="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" defaultValue="Doe" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input id="username" defaultValue="johndoe" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <textarea
                    id="bio"
                    className="flex min-h-[100px] w-full rounded-md border border-input bg-input px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    defaultValue="Aspiring IITian | Class 12 | Physics enthusiast"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" defaultValue="Delhi, India" />
                </div>

                <Button>Save Changes</Button>
              </CardContent>
            </Card>

            {/* Email Settings */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Email Address</CardTitle>
                <CardDescription>
                  Manage your email addresses
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">john.doe@example.com</div>
                      <div className="text-sm text-muted-foreground">Primary email</div>
                    </div>
                  </div>
                  <Badge variant="secondary">Verified</Badge>
                </div>

                <Button variant="outline" className="gap-2">
                  <Mail className="h-4 w-4" />
                  Add Email Address
                </Button>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>
                  Choose what notifications you want to receive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Exam Reminders</div>
                    <div className="text-sm text-muted-foreground">
                      Get notified about upcoming exams
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Daily Streak Notifications</div>
                    <div className="text-sm text-muted-foreground">
                      Remind to maintain your streak
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Leaderboard Updates</div>
                    <div className="text-sm text-muted-foreground">
                      Notify when your rank changes
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Achievement Unlocked</div>
                    <div className="text-sm text-muted-foreground">
                      Celebrate your achievements
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Email Newsletter</div>
                    <div className="text-sm text-muted-foreground">
                      Weekly summary of your progress
                    </div>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>

            {/* Appearance Settings */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>
                  Customize how the application looks
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label>Theme</Label>
                  <div className="grid grid-cols-3 gap-4">
                    <button className="p-4 rounded-lg border border-primary bg-primary/10 text-center">
                      <Moon className="h-6 w-6 mx-auto mb-2" />
                      <div className="font-medium text-sm">Dark</div>
                    </button>
                    <button className="p-4 rounded-lg border border-border text-center opacity-50">
                      <Sun className="h-6 w-6 mx-auto mb-2" />
                      <div className="font-medium text-sm">Light</div>
                    </button>
                    <button className="p-4 rounded-lg border border-border text-center opacity-50">
                      <div className="h-6 w-6 mx-auto mb-2 rounded-full bg-gradient-to-r from-primary to-secondary" />
                      <div className="font-medium text-sm">System</div>
                    </button>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Reduced Motion</div>
                    <div className="text-sm text-muted-foreground">
                      Minimize animations
                    </div>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>

            {/* Security Settings */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>
                  Keep your account secure
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <Key className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Password</div>
                      <div className="text-sm text-muted-foreground">Last changed 30 days ago</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Change
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <Smartphone className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Two-Factor Authentication</div>
                      <div className="text-sm text-muted-foreground">Add extra security to your account</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Enable
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Active Sessions</div>
                      <div className="text-sm text-muted-foreground">Manage your logged in devices</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    View
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
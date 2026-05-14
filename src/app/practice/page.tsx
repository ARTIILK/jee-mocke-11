import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BookOpen,
  Search,
  Filter,
  Clock,
  Target,
  Play,
  Brain,
  Zap,
  ChevronRight,
} from "lucide-react"

const practiceModes = [
  {
    id: "quick",
    title: "Quick Practice",
    description: "5-10 minute sessions for daily practice",
    icon: Zap,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    id: "topic",
    title: "Topic Practice",
    description: "Practice specific topics to master them",
    icon: Target,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    id: "weak",
    title: "Weak Areas",
    description: "Focus on topics that need improvement",
    icon: Brain,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    id: "chapter",
    title: "Chapter Tests",
    description: "Full chapter coverage tests",
    icon: BookOpen,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
]

const subjects = [
  {
    name: "Physics",
    color: "#3B82F6",
    topics: 45,
    questions: 2500,
    mastery: 78,
  },
  {
    name: "Chemistry",
    color: "#10B981",
    topics: 38,
    questions: 2100,
    mastery: 85,
  },
  {
    name: "Mathematics",
    color: "#F59E0B",
    topics: 52,
    questions: 2800,
    mastery: 72,
  },
]

const recentTopics = [
  { name: "Newton's Laws", subject: "Physics", questions: 25, accuracy: 82 },
  { name: "Chemical Bonding", subject: "Chemistry", questions: 30, accuracy: 75 },
  { name: "Quadratic Equations", subject: "Mathematics", questions: 20, accuracy: 68 },
  { name: "Wave Optics", subject: "Physics", questions: 15, accuracy: 71 },
]

export default function PracticePage() {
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
              <Link href="/exams" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                Exams
              </Link>
              <Link href="/practice" className="text-sm font-medium text-foreground">
                Practice
              </Link>
              <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                Dashboard
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/register">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-heading mb-2">Practice</h1>
          <p className="text-muted-foreground">
            Sharpen your skills with targeted practice sessions
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search topics, concepts, or questions..."
            className="pl-10"
          />
        </div>

        {/* Practice Modes */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {practiceModes.map((mode) => (
            <Card
              key={mode.id}
              className="border-border/50 hover:border-primary/50 transition-all cursor-pointer group"
            >
              <CardContent className="p-6">
                <div className={`h-12 w-12 rounded-lg ${mode.bg} flex items-center justify-center mb-4`}>
                  <mode.icon className={`h-6 w-6 ${mode.color}`} />
                </div>
                <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                  {mode.title}
                </h3>
                <p className="text-sm text-muted-foreground">{mode.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Subject Progress */}
          <div className="lg:col-span-2">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Subject Progress</CardTitle>
                <CardDescription>Your mastery level by subject</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {subjects.map((subject) => (
                    <div key={subject.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className="h-8 w-8 rounded-lg flex items-center justify-center text-sm font-bold"
                            style={{ backgroundColor: `${subject.color}20`, color: subject.color }}
                          >
                            {subject.name[0]}
                          </div>
                          <div>
                            <div className="font-medium">{subject.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {subject.topics} topics • {subject.questions.toLocaleString()} questions
                            </div>
                          </div>
                        </div>
                        <span className="text-lg font-bold" style={{ color: subject.color }}>
                          {subject.mastery}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${subject.mastery}%`,
                            backgroundColor: subject.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Daily Goal */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Daily Goal</h3>
                  <Badge variant="outline">Day 7 of 30</Badge>
                </div>
                <div className="text-center mb-4">
                  <div className="text-4xl font-bold text-primary mb-1">15/20</div>
                  <div className="text-sm text-muted-foreground">Questions completed</div>
                </div>
                <Button className="w-full gap-2">
                  <Play className="h-4 w-4" />
                  Continue
                </Button>
              </CardContent>
            </Card>

            {/* Weak Areas */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base">Areas to Improve</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentTopics.map((topic, i) => (
                  <button
                    key={i}
                    className="w-full flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="text-left">
                      <div className="font-medium text-sm">{topic.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {topic.questions} Q • {topic.accuracy}% accuracy
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Streak */}
            <Card className="border-border/50">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-2">🔥</div>
                <div className="text-2xl font-bold">7 Day Streak</div>
                <p className="text-sm text-muted-foreground mt-1">
                  Keep practicing to maintain your streak!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
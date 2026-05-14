import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BookOpen,
  Clock,
  Users,
  Search,
  Filter,
  TrendingUp,
  Star,
  Play,
  Calendar,
  ArrowRight,
  ChevronRight,
} from "lucide-react"

const examCategories = [
  { name: "All Exams", count: 156 },
  { name: "Mock Tests", count: 45 },
  { name: "Chapter Tests", count: 78 },
  { name: "Practice Sets", count: 33 },
]

const subjects = [
  { name: "Physics", color: "#3B82F6", icon: "⚛️" },
  { name: "Chemistry", color: "#10B981", icon: "🧪" },
  { name: "Mathematics", color: "#F59E0B", icon: "📐" },
]

const exams = [
  {
    id: "1",
    title: "JEE Main Full Syllabus Test - 1",
    description: "Complete mock test covering all topics from Physics, Chemistry, and Mathematics.",
    subject: "All Subjects",
    subjectColor: "#6366F1",
    type: "MOCK_TEST",
    duration: 180,
    questions: 75,
    attempts: 12453,
    rating: 4.8,
    difficulty: "Hard",
    isPremium: false,
  },
  {
    id: "2",
    title: "Physics - Mechanics Mock Test",
    description: "Test your understanding of Newtonian physics, kinematics, and work-energy theorems.",
    subject: "Physics",
    subjectColor: "#3B82F6",
    type: "CHAPTER_TEST",
    duration: 60,
    questions: 25,
    attempts: 8932,
    rating: 4.6,
    difficulty: "Medium",
    isPremium: false,
  },
  {
    id: "3",
    title: "Chemistry - Organic Chemistry Advanced",
    description: "Advanced organic chemistry including reaction mechanisms and stereochemistry.",
    subject: "Chemistry",
    subjectColor: "#10B981",
    type: "CHAPTER_TEST",
    duration: 45,
    questions: 20,
    attempts: 5621,
    rating: 4.5,
    difficulty: "Hard",
    isPremium: true,
  },
  {
    id: "4",
    title: "Mathematics - Calculus Mastery",
    description: "Comprehensive test on differentiation, integration, and differential equations.",
    subject: "Mathematics",
    subjectColor: "#F59E0B",
    type: "PRACTICE",
    duration: 90,
    questions: 30,
    attempts: 7823,
    rating: 4.7,
    difficulty: "Medium",
    isPremium: false,
  },
  {
    id: "5",
    title: "JEE Advanced Mock Test - 2",
    description: "Full-length advanced mock test with challenging problems.",
    subject: "All Subjects",
    subjectColor: "#6366F1",
    type: "MOCK_TEST",
    duration: 210,
    questions: 54,
    attempts: 4532,
    rating: 4.9,
    difficulty: "Hard",
    isPremium: true,
  },
  {
    id: "6",
    title: "Physics - Thermodynamics",
    description: "Test heat, thermodynamics, and kinetic theory concepts.",
    subject: "Physics",
    subjectColor: "#3B82F6",
    type: "CHAPTER_TEST",
    duration: 40,
    questions: 15,
    attempts: 10234,
    rating: 4.4,
    difficulty: "Easy",
    isPremium: false,
  },
]

const difficultyColors = {
  Easy: "bg-green-500/10 text-green-500 border-green-500/20",
  Medium: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  Hard: "bg-red-500/10 text-red-500 border-red-500/20",
}

export default function ExamsPage() {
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
              <Link href="/exams" className="text-sm font-medium text-foreground">
                Exams
              </Link>
              <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                Dashboard
              </Link>
              <Link href="/leaderboard" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                Leaderboard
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
          <h1 className="text-3xl font-bold font-heading mb-2">Mock Exams</h1>
          <p className="text-muted-foreground">
            Practice with real exam-like tests and track your performance
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search exams..."
                className="pl-10"
              />
            </div>

            {/* Categories */}
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {examCategories.map((category, i) => (
                  <button
                    key={i}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors ${
                      i === 0
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    <span>{category.name}</span>
                    <Badge variant="secondary" className="text-xs">
                      {category.count}
                    </Badge>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Subjects */}
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Subjects</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {subjects.map((subject, i) => (
                  <button
                    key={i}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    <span className="text-lg">{subject.icon}</span>
                    <span>{subject.name}</span>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Difficulty Filter */}
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Difficulty</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {["Easy", "Medium", "Hard"].map((level, i) => (
                  <label key={i} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded border-border" />
                    <span className="text-sm">{level}</span>
                  </label>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Tabs */}
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="bg-card border-border">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="mock">Mock Tests</TabsTrigger>
                <TabsTrigger value="chapter">Chapter Tests</TabsTrigger>
                <TabsTrigger value="practice">Practice</TabsTrigger>
              </TabsList>
            </Tabs>

            {/* Exam Cards */}
            <div className="space-y-4">
              {exams.map((exam) => (
                <Card
                  key={exam.id}
                  className="border-border/50 hover:border-primary/50 transition-all cursor-pointer group"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <Badge
                            variant="outline"
                            className={difficultyColors[exam.difficulty as keyof typeof difficultyColors]}
                          >
                            {exam.difficulty}
                          </Badge>
                          <Badge
                            variant="outline"
                            className="border-border text-muted-foreground"
                          >
                            {exam.type.replace("_", " ")}
                          </Badge>
                          {exam.isPremium && (
                            <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                              Premium
                            </Badge>
                          )}
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                            {exam.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {exam.description}
                          </p>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {exam.duration} min
                          </div>
                          <div className="flex items-center gap-1">
                            <BookOpen className="h-4 w-4" />
                            {exam.questions} Q
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {exam.attempts.toLocaleString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500" />
                            {exam.rating}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-3">
                        <div
                          className="h-10 w-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${exam.subjectColor}20` }}
                        >
                          <BookOpen
                            className="h-5 w-5"
                            style={{ color: exam.subjectColor }}
                          />
                        </div>
                        <Link href={`/exams/${exam.id}`}>
                          <Button size="sm" className="gap-1">
                            <Play className="h-4 w-4" />
                            Start
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="flex justify-center">
              <Button variant="outline" className="gap-2">
                Load More Exams
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
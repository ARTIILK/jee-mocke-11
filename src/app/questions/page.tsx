import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  BookOpen,
  Search,
  Filter,
  ChevronDown,
  CheckCircle2,
  XCircle,
  Clock,
  Target,
  Eye,
  Bookmark,
  Share2,
} from "lucide-react"

const subjects = [
  { name: "All Subjects", active: true },
  { name: "Physics", count: 2500 },
  { name: "Chemistry", count: 2100 },
  { name: "Mathematics", count: 2800 },
]

const topics = {
  Physics: [
    "Mechanics",
    "Thermodynamics",
    "Wave Motion",
    "Optics",
    "Electrostatics",
    "Current Electricity",
    "Magnetism",
    "Modern Physics",
  ],
  Chemistry: [
    "Physical Chemistry",
    "Organic Chemistry",
    "Inorganic Chemistry",
    "Thermodynamics",
    "Equilibrium",
    "Kinetics",
  ],
  Mathematics: [
    "Algebra",
    "Calculus",
    "Trigonometry",
    "Coordinate Geometry",
    "Vectors",
    "3D Geometry",
  ],
}

const difficulties = ["All Levels", "Easy", "Medium", "Hard"]

const questions = [
  {
    id: "1",
    content: "A particle moves along a circular path of radius r with constant speed v. The centripetal acceleration is:",
    options: [
      { id: "a", content: "v²/r", isCorrect: true },
      { id: "b", content: "v/r" },
      { id: "c", content: "vT/r" },
      { id: "d", content: "rv²" },
    ],
    subject: "Physics",
    topic: "Mechanics",
    difficulty: "Medium",
    marks: 4,
    solved: 12453,
    accuracy: 78,
  },
  {
    id: "2",
    content: "The work done in moving a charge of 2C across two points having potential difference 10V is:",
    options: [
      { id: "a", content: "20J", isCorrect: true },
      { id: "b", content: "5J" },
      { id: "c", content: "2J" },
      { id: "d", content: "10J" },
    ],
    subject: "Physics",
    topic: "Electrostatics",
    difficulty: "Easy",
    marks: 4,
    solved: 8932,
    accuracy: 85,
  },
  {
    id: "3",
    content: "The number of sigma bonds in benzene is:",
    options: [
      { id: "a", content: "6" },
      { id: "b", content: "12", isCorrect: true },
      { id: "c", content: "18" },
      { id: "d", content: "3" },
    ],
    subject: "Chemistry",
    topic: "Organic Chemistry",
    difficulty: "Easy",
    marks: 4,
    solved: 10234,
    accuracy: 72,
  },
  {
    id: "4",
    content: "The integral ∫(x² + 1)/(x² - 1) dx equals:",
    options: [
      { id: "a", content: "x + ln|(x-1)/(x+1)| + C" },
      { id: "b", content: "x + 2tan⁻¹x + C" },
      { id: "c", content: "x + ln|(x+1)/(x-1)| + C", isCorrect: true },
      { id: "d", content: "x + tan⁻¹x + C" },
    ],
    subject: "Mathematics",
    topic: "Calculus",
    difficulty: "Hard",
    marks: 4,
    solved: 4521,
    accuracy: 45,
  },
]

export default function QuestionsPage() {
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
              <Link href="/questions" className="text-sm font-medium text-foreground">
                Questions
              </Link>
              <Link href="/practice" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                Practice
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
          <h1 className="text-3xl font-bold font-heading mb-2">Question Bank</h1>
          <p className="text-muted-foreground">
            Practice with 10,000+ questions across all subjects
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search questions..." className="pl-10" />
            </div>

            {/* Subjects */}
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Subjects</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {subjects.map((subject, i) => (
                  <button
                    key={i}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors ${
                      subject.active
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    <span>{subject.name}</span>
                    {subject.count && (
                      <Badge variant="secondary" className="text-xs">
                        {subject.count}
                      </Badge>
                    )}
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Topics */}
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Topics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {topics.Physics.slice(0, 5).map((topic, i) => (
                  <label key={i} className="flex items-center gap-2 cursor-pointer">
                    <Checkbox id={`topic-${i}`} />
                    <span className="text-sm">{topic}</span>
                  </label>
                ))}
                <button className="text-sm text-primary hover:underline">
                  Show more topics
                </button>
              </CardContent>
            </Card>

            {/* Difficulty */}
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Difficulty</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {difficulties.map((level, i) => (
                  <label key={i} className="flex items-center gap-2 cursor-pointer">
                    <Checkbox id={`diff-${i}`} defaultChecked={i === 0} />
                    <span className="text-sm">{level}</span>
                  </label>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-4">
            {/* Filters */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  Showing 4 of 7,400 questions
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Filter className="h-4 w-4" />
                  Filters
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  Sort by
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Questions */}
            {questions.map((question) => (
              <Card key={question.id} className="border-border/50">
                <CardContent className="p-6">
                  {/* Question Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Badge
                        variant="outline"
                        className={
                          question.difficulty === "Easy"
                            ? "border-green-500/50 text-green-500"
                            : question.difficulty === "Medium"
                            ? "border-yellow-500/50 text-yellow-500"
                            : "border-red-500/50 text-red-500"
                        }
                      >
                        {question.difficulty}
                      </Badge>
                      <Badge variant="outline">{question.subject}</Badge>
                      <Badge variant="outline">{question.topic}</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-lg hover:bg-muted">
                        <Bookmark className="h-4 w-4" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-muted">
                        <Share2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Question Content */}
                  <div className="mb-4">
                    <p className="text-lg">{question.content}</p>
                  </div>

                  {/* Options */}
                  <div className="space-y-2 mb-4">
                    {question.options.map((option) => (
                      <div
                        key={option.id}
                        className="flex items-center gap-3 p-3 rounded-lg border border-border"
                      >
                        <div className="h-6 w-6 rounded-full border border-border flex items-center justify-center text-sm font-medium">
                          {option.id}
                        </div>
                        <span>{option.content}</span>
                      </div>
                    ))}
                  </div>

                  {/* Question Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Target className="h-4 w-4" />
                        {question.marks} marks
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle2 className="h-4 w-4" />
                        {question.solved.toLocaleString()} solved
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {question.accuracy}% accuracy
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        Show Answer
                      </Button>
                      <Button size="sm">Solve</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Load More */}
            <div className="flex justify-center">
              <Button variant="outline" className="gap-2">
                Load More Questions
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Clock,
  Users,
  Star,
  Play,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  FileText,
  Award,
  Target,
} from "lucide-react"

// Mock exam data - would come from database
const exam = {
  id: "1",
  title: "JEE Main Full Syllabus Test - 1",
  description: "Complete mock test covering all topics from Physics, Chemistry, and Mathematics. This test is designed to simulate the actual JEE Main exam pattern with proper time allocation and difficulty distribution.",
  subject: "All Subjects",
  subjectColor: "#6366F1",
  type: "MOCK_TEST",
  duration: 180,
  questions: 75,
  totalMarks: 300,
  attempts: 12453,
  rating: 4.8,
  ratingCount: 3421,
  difficulty: "Hard",
  isPremium: false,
  instructions: [
    "This test contains 75 questions across Physics, Chemistry, and Mathematics.",
    "Each question carries 4 marks. There is no negative marking.",
    "You have 180 minutes to complete the test.",
    "You can navigate between questions using the question palette.",
    "Once you submit, you cannot change your answers.",
    "Ensure stable internet connection throughout the test.",
  ],
  structure: [
    { section: "Physics", questions: 25, marks: 100 },
    { section: "Chemistry", questions: 25, marks: 100 },
    { section: "Mathematics", questions: 25, marks: 100 },
  ],
  userStats: {
    attempted: false,
    bestScore: null,
    lastAttempt: null,
  },
}

export default function ExamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const slug = params.then((p) => p.slug)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center gap-4">
            <Link href="/exams">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold font-heading">JEE Mocke</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Exam Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="border-red-500/20 text-red-500">
                  {exam.difficulty}
                </Badge>
                <Badge variant="outline" className="border-border">
                  {exam.type.replace("_", " ")}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span>{exam.rating}</span>
                  <span>({exam.ratingCount.toLocaleString()} ratings)</span>
                </div>
              </div>

              <h1 className="text-3xl font-bold font-heading">{exam.title}</h1>
              <p className="text-muted-foreground">{exam.description}</p>
            </div>

            {/* Test Structure */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Test Structure</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {exam.structure.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium">{item.section}</div>
                          <div className="text-sm text-muted-foreground">
                            {item.questions} Questions
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{item.marks} Marks</div>
                        <div className="text-sm text-muted-foreground">
                          {Math.round(item.questions / (exam.duration / 60))} min
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <div className="text-muted-foreground">Total</div>
                  <div className="text-xl font-bold">
                    {exam.questions} Q • {exam.totalMarks} Marks • {exam.duration} min
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Instructions */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {exam.instructions.map((instruction, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">
                        {instruction}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Features */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">What You Get</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Target className="h-5 w-5 text-primary" />
                    <span className="text-sm">Detailed Analytics</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <FileText className="h-5 w-5 text-primary" />
                    <span className="text-sm">Question-wise Solutions</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Award className="h-5 w-5 text-primary" />
                    <span className="text-sm">Performance Certificate</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Users className="h-5 w-5 text-primary" />
                    <span className="text-sm">Rank vs Others</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Start Exam Card */}
            <Card className="border-border/50 sticky top-24">
              <CardContent className="p-6 space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold font-heading">{exam.duration}</div>
                  <div className="text-sm text-muted-foreground">minutes</div>
                </div>

                <div className="flex items-center justify-center gap-6 text-sm">
                  <div className="text-center">
                    <div className="font-semibold">{exam.questions}</div>
                    <div className="text-muted-foreground">Questions</div>
                  </div>
                  <div className="h-8 w-px bg-border" />
                  <div className="text-center">
                    <div className="font-semibold">{exam.totalMarks}</div>
                    <div className="text-muted-foreground">Marks</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Students attempted</span>
                    <span className="font-medium">{exam.attempts.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Success rate</span>
                    <span className="font-medium text-green-500">78%</span>
                  </div>
                </div>

                <Button className="w-full gap-2" size="lg">
                  <Play className="h-5 w-5" />
                  Start Test
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  1 attempt allowed • Not attempted yet
                </p>
              </CardContent>
            </Card>

            {/* Related Exams */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base">Similar Exams</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { title: "JEE Main Full Syllabus - 2", questions: 75, duration: 180 },
                  { title: "Physics Mega Mock", questions: 50, duration: 120 },
                  { title: "Chemistry Champion", questions: 40, duration: 90 },
                ].map((exam, i) => (
                  <button
                    key={i}
                    className="w-full text-left p-3 rounded-lg border border-border hover:border-primary/50 transition-colors"
                  >
                    <div className="font-medium text-sm">{exam.title}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {exam.questions} Q • {exam.duration} min
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import {
  Clock,
  ArrowLeft,
  ArrowRight,
  Check,
  X,
  Eye,
  Flag,
  Bookmark,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react"

// Mock questions - would come from database
const questions = [
  {
    id: "1",
    content: "A particle moves along a circular path of radius r with constant speed v. The time period of revolution is T. The centripetal acceleration is:",
    options: [
      { id: "a", content: "v²/r" },
      { id: "b", content: "v/r" },
      { id: "c", content: "vT/r" },
      { id: "d", content: "rv²" },
    ],
    correctAnswer: "a",
    marks: 4,
  },
  {
    id: "2",
    content: "Two charges +q and -q are placed at a distance 'a' apart. The electric field at a point on the line joining them at a distance x from +q is:",
    options: [
      { id: "a", content: "kq/x²" },
      { id: "b", content: "kq/(a-x)²" },
      { id: "c", content: "kq/x² - kq/(a-x)²" },
      { id: "d", content: "kq/x² + kq/(a-x)²" },
    ],
    correctAnswer: "c",
    marks: 4,
  },
  {
    id: "3",
    content: "The work done in moving a charge of 2C across two points having potential difference 10V is:",
    options: [
      { id: "a", content: "20J" },
      { id: "b", content: "5J" },
      { id: "c", content: "2J" },
      { id: "d", content: "10J" },
    ],
    correctAnswer: "a",
    marks: 4,
  },
  {
    id: "4",
    content: "A body of mass m is thrown vertically upwards with initial velocity v. The maximum height reached is (g = acceleration due to gravity):",
    options: [
      { id: "a", content: "v/2g" },
      { id: "b", content: "v²/2g" },
      { id: "c", content: "2g/v" },
      { id: "d", content: "v²/g" },
    ],
    correctAnswer: "b",
    marks: 4,
  },
  {
    id: "5",
    content: "The energy of a photon with wavelength 6000Å is: (h = 6.6 × 10⁻³⁴ Js)",
    options: [
      { id: "a", content: "3.3 × 10⁻¹⁹ J" },
      { id: "b", content: "3.3 × 10⁻²⁰ J" },
      { id: "c", content: "1.1 × 10⁻¹⁹ J" },
      { id: "d", content: "2.2 × 10⁻¹⁹ J" },
    ],
    correctAnswer: "b",
    marks: 4,
  },
]

const exam = {
  title: "JEE Main Full Syllabus Test - 1",
  duration: 180, // minutes
  totalQuestions: 25,
  totalMarks: 100,
}

export default function TestPage({ params }: { params: { id: string } }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [timeLeft, setTimeLeft] = useState(exam.duration * 60)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [showPalette, setShowPalette] = useState(true)
  const [flagged, setFlagged] = useState<Set<string>>(new Set())

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          handleSubmit()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }
    return `${minutes}:${secs.toString().padStart(2, "0")}`
  }

  const handleAnswer = (optionId: string) => {
    const questionId = questions[currentQuestion].id
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }))
  }

  const handleFlag = () => {
    const questionId = questions[currentQuestion].id
    setFlagged((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(questionId)) {
        newSet.delete(questionId)
      } else {
        newSet.add(questionId)
      }
      return newSet
    })
  }

  const handleSubmit = () => {
    setIsSubmitted(true)
  }

  const calculateScore = () => {
    let correct = 0
    let attempted = 0

    questions.forEach((q) => {
      if (answers[q.id]) {
        attempted++
        if (answers[q.id] === q.correctAnswer) {
          correct++
        }
      }
    })

    return {
      correct,
      incorrect: attempted - correct,
      unanswered: questions.length - attempted,
      score: correct * 4,
      total: questions.length * 4,
      percentage: Math.round((correct / questions.length) * 100),
    }
  }

  if (isSubmitted) {
    const result = calculateScore()

    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-2xl mx-auto">
          <Card className="border-border/50">
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Check className="h-10 w-10 text-primary" />
              </div>

              <h1 className="text-2xl font-bold font-heading mb-2">Test Submitted!</h1>
              <p className="text-muted-foreground mb-8">
                Your responses have been recorded successfully
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-lg bg-muted/50">
                  <div className="text-3xl font-bold text-green-500">
                    {result.correct}
                  </div>
                  <div className="text-sm text-muted-foreground">Correct</div>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <div className="text-3xl font-bold text-red-500">
                    {result.incorrect}
                  </div>
                  <div className="text-sm text-muted-foreground">Incorrect</div>
                </div>
              </div>

              <div className="space-y-2 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Score</span>
                  <span className="font-medium">
                    {result.score}/{result.total}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Accuracy</span>
                  <span className="font-medium">
                    {result.percentage}%
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Questions Attempted</span>
                  <span className="font-medium">
                    {questions.length - result.unanswered}/{questions.length}
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" className="flex-1 gap-2">
                  <Eye className="h-4 w-4" />
                  View Solutions
                </Button>
                <Button className="flex-1 gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Retake Test
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const answeredCount = Object.keys(answers).length
  const progress = (answeredCount / questions.length) * 100

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                  <span className="text-white text-sm font-bold">JM</span>
                </div>
                <span className="font-semibold hidden md:inline">
                  {exam.title}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Timer */}
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                  timeLeft < 300
                    ? "bg-red-500/10 text-red-500 border border-red-500/20"
                    : "bg-muted"
                }`}
              >
                <Clock className="h-5 w-5" />
                <span className="font-mono font-semibold">
                  {formatTime(timeLeft)}
                </span>
              </div>

              {/* Progress */}
              <div className="hidden md:flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  {answeredCount}/{questions.length}
                </span>
                <Progress value={progress} className="w-24 h-2" />
              </div>

              {/* Submit */}
              <Button onClick={handleSubmit} variant="default">
                Submit Test
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="max-w-3xl mx-auto">
            {/* Question Navigation */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
                  disabled={currentQuestion === 0}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm text-muted-foreground">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    setCurrentQuestion((prev) => Math.min(questions.length - 1, prev + 1))
                  }
                  disabled={currentQuestion === questions.length - 1}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={handleFlag}
                className={flagged.has(question.id) ? "text-orange-500" : ""}
              >
                <Flag className="h-4 w-4 mr-2" />
                {flagged.has(question.id) ? "Flagged" : "Flag for Review"}
              </Button>
            </div>

            {/* Question Card */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <Badge variant="outline" className="border-border">
                    Physics
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {question.marks} marks
                  </span>
                </div>

                <div className="text-lg mb-6">{question.content}</div>

                <RadioGroup
                  value={answers[question.id] || ""}
                  onValueChange={handleAnswer}
                  className="space-y-3"
                >
                  {question.options.map((option) => (
                    <div
                      key={option.id}
                      className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                        answers[question.id] === option.id
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => handleAnswer(option.id)}
                    >
                      <RadioGroupItem value={option.id} id={option.id} />
                      <Label
                        htmlFor={option.id}
                        className="flex-1 cursor-pointer font-normal"
                      >
                        <span className="font-medium mr-2">
                          {option.id.toUpperCase()}.
                        </span>
                        {option.content}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-6">
              <Button
                variant="outline"
                onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
                disabled={currentQuestion === 0}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>

              {currentQuestion === questions.length - 1 ? (
                <Button onClick={handleSubmit} className="gap-2">
                  Submit Test
                  <Check className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={() =>
                    setCurrentQuestion((prev) => Math.min(questions.length - 1, prev + 1))
                  }
                >
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Question Palette */}
        {showPalette && (
          <aside className="w-72 border-l border-border bg-card/30 p-4 hidden lg:block">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Question Palette</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPalette(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid grid-cols-5 gap-2 mb-4">
              {questions.map((q, i) => {
                const isAnswered = answers[q.id]
                const isFlagged = flagged.has(q.id)
                const isCurrent = i === currentQuestion

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestion(i)}
                    className={`h-10 w-10 rounded-lg text-sm font-medium transition-colors ${
                      isCurrent
                        ? "bg-primary text-white"
                        : isAnswered
                        ? "bg-green-500/20 text-green-500 border border-green-500/30"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {i + 1}
                    {isFlagged && (
                      <span className="block text-[8px] text-orange-500">★</span>
                    )}
                  </button>
                )
              })}
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-green-500/20 border border-green-500/30" />
                <span className="text-muted-foreground">Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-muted" />
                <span className="text-muted-foreground">Not Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-orange-500/20 border border-orange-500/30" />
                <span className="text-muted-foreground">Flagged</span>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
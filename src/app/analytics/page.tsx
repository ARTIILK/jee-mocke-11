"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BookOpen,
  TrendingUp,
  TrendingDown,
  Target,
  Clock,
  Award,
  Zap,
  Calendar,
  BarChart3,
  PieChart,
  ArrowUp,
  ArrowDown,
  Download,
  RefreshCw,
} from "lucide-react"

// Mock data for charts - in real app would come from database
const performanceData = [
  { name: "Jan", score: 65, exams: 4 },
  { name: "Feb", score: 72, exams: 6 },
  { name: "Mar", score: 68, exams: 5 },
  { name: "Apr", score: 78, exams: 8 },
  { name: "May", score: 82, exams: 7 },
  { name: "Jun", score: 85, exams: 9 },
]

const subjectData = [
  { name: "Physics", value: 78, color: "#3B82F6" },
  { name: "Chemistry", value: 85, color: "#10B981" },
  { name: "Mathematics", value: 72, color: "#F59E0B" },
]

const topicPerformance = [
  { topic: "Mechanics", score: 82, status: "strong" },
  { topic: "Thermodynamics", score: 75, status: "strong" },
  { topic: "Wave Motion", score: 68, status: "moderate" },
  { topic: "Optics", score: 71, status: "moderate" },
  { topic: "Electrostatics", score: 58, status: "weak" },
  { topic: "Current Electricity", score: 62, status: "weak" },
]

const recentExams = [
  { name: "Physics Chapter Test", score: 85, date: "2 days ago", trend: "up" },
  { name: "Chemistry Full Syllabus", score: 78, date: "5 days ago", trend: "up" },
  { name: "Math Mock Test", score: 72, date: "1 week ago", trend: "down" },
  { name: "Physics Advanced", score: 68, date: "2 weeks ago", trend: "up" },
]

export default function AnalyticsPage() {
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
              <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                Dashboard
              </Link>
              <Link href="/leaderboard" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                Leaderboard
              </Link>
              <Link href="/analytics" className="text-sm font-medium text-foreground">
                Analytics
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button variant="outline" size="icon">
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold font-heading mb-2">Analytics</h1>
            <p className="text-muted-foreground">
              Track your progress and identify areas for improvement
            </p>
          </div>

          <Tabs defaultValue="30" className="w-auto">
            <TabsList className="bg-card border-border">
              <TabsTrigger value="7">7 Days</TabsTrigger>
              <TabsTrigger value="30">30 Days</TabsTrigger>
              <TabsTrigger value="90">90 Days</TabsTrigger>
              <TabsTrigger value="all">All Time</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Average Score</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold">78%</span>
                    <span className="text-sm text-green-500 flex items-center">
                      <ArrowUp className="h-3 w-3" />
                      5%
                    </span>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Target className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Exams Completed</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold">42</span>
                    <span className="text-sm text-green-500 flex items-center">
                      <ArrowUp className="h-3 w-3" />
                      8
                    </span>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-blue-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Study Time</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold">48h</span>
                    <span className="text-sm text-green-500 flex items-center">
                      <ArrowUp className="h-3 w-3" />
                      12h
                    </span>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Current Streak</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold">7 days</span>
                    <span className="text-sm text-orange-500 flex items-center">
                      🔥
                    </span>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-lg bg-orange-500/10 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-orange-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Performance Chart */}
          <div className="lg:col-span-2">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Performance Trend</CardTitle>
                <CardDescription>Your score progression over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-end justify-between gap-2">
                  {performanceData.map((data, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full bg-primary/20 rounded-t-lg relative" style={{ height: `${data.score * 3}px` }}>
                        <div
                          className="absolute bottom-0 w-full bg-primary rounded-t-lg transition-all"
                          style={{ height: `${data.score}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{data.name}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-center gap-8 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded bg-primary" />
                    <span className="text-muted-foreground">Score %</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded bg-primary/20" />
                    <span className="text-muted-foreground">Exams Taken</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Exams */}
            <Card className="border-border/50 mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Recent Exam Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentExams.map((exam, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                    >
                      <div>
                        <div className="font-medium">{exam.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {exam.date}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-bold">{exam.score}%</span>
                        {exam.trend === "up" ? (
                          <ArrowUp className="h-4 w-4 text-green-500" />
                        ) : (
                          <ArrowDown className="h-4 w-4 text-red-500" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Subject Performance */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Subject Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {subjectData.map((subject, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>{subject.name}</span>
                      <span className="font-medium">{subject.value}%</span>
                    </div>
                    <Progress
                      value={subject.value}
                      className="h-2"
                      style={{
                        "--progress-background": subject.color,
                      } as React.CSSProperties}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Topic Analysis */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Topic Performance</CardTitle>
                <CardDescription>Based on recent exams</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topicPerformance.map((topic, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                    >
                      <span className="text-sm">{topic.topic}</span>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={
                            topic.status === "strong"
                              ? "success"
                              : topic.status === "moderate"
                              ? "warning"
                              : "destructive"
                          }
                          className="text-xs"
                        >
                          {topic.status === "strong"
                            ? "Strong"
                            : topic.status === "moderate"
                            ? "Moderate"
                            : "Weak"}
                        </Badge>
                        <span className="font-medium">{topic.score}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Recent Achievements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { icon: Award, title: "First Perfect Score", date: "2 days ago" },
                  { icon: Zap, title: "7-Day Streak", date: "Today" },
                  { icon: TrendingUp, title: "Top 10% This Month", date: "Yesterday" },
                ].map((achievement, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                  >
                    <div className="h-10 w-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                      <achievement.icon className="h-5 w-5 text-yellow-500" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">{achievement.title}</div>
                      <div className="text-xs text-muted-foreground">{achievement.date}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
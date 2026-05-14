import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  TrendingUp,
  TrendingDown,
  BookOpen,
  Target,
  Clock,
  Trophy,
  ArrowRight,
  Flame,
  Zap,
  Star,
  Calendar,
  FileText,
  Users,
} from "lucide-react"

const stats = [
  {
    title: "Total Score",
    value: "2,450",
    change: "+12%",
    trend: "up",
    icon: TrendingUp,
  },
  {
    title: "Exams Completed",
    value: "24",
    change: "+3",
    trend: "up",
    icon: BookOpen,
  },
  {
    title: "Accuracy",
    value: "78%",
    change: "-2%",
    trend: "down",
    icon: Target,
  },
  {
    title: "Study Time",
    value: "48h",
    change: "+8h",
    trend: "up",
    icon: Clock,
  },
]

const recentExams = [
  {
    title: "JEE Main Full Syllabus - 1",
    subject: "Physics",
    score: 245,
    total: 300,
    date: "2 hours ago",
  },
  {
    title: "Chemistry Chapter Test",
    subject: "Chemistry",
    score: 85,
    total: 100,
    date: "Yesterday",
  },
  {
    title: "Mathematics Mock - Advanced",
    subject: "Math",
    score: 156,
    total: 200,
    date: "2 days ago",
  },
]

const upcomingExams = [
  {
    title: "Weekly Mock Test - Physics",
    date: "Tomorrow, 10:00 AM",
    participants: 1234,
  },
  {
    title: "Chapter Test - Thermodynamics",
    date: "Feb 15, 2:00 PM",
    participants: 856,
  },
]

const leaderboard = [
  { rank: 1, name: "Priya Sharma", score: 2450, avatar: "PS" },
  { rank: 2, name: "Rahul Kumar", score: 2380, avatar: "RK" },
  { rank: 3, name: "Amit Patel", score: 2290, avatar: "AP" },
  { rank: 4, name: "John Doe", score: 2150, avatar: "JD", isUser: true },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-heading">
            Welcome back, John! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Ready to continue your JEE preparation?
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-500/10 border border-orange-500/20">
            <Flame className="w-5 h-5 text-orange-500" />
            <div>
              <div className="text-lg font-bold text-orange-500">7</div>
              <div className="text-xs text-orange-500/70">Day Streak</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-border/50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold">{stat.value}</span>
                    <span
                      className={`text-sm ${
                        stat.trend === "up" ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Continue Learning */}
          <Card className="border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Continue Learning</CardTitle>
                  <CardDescription>Pick up where you left off</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="gap-1">
                  View All <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-blue-500" />
                      </div>
                      <div>
                        <h4 className="font-medium">JEE Main Full Syllabus - 1</h4>
                        <p className="text-sm text-muted-foreground">Physics • In Progress</p>
                      </div>
                    </div>
                    <Badge variant="outline">75% Complete</Badge>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>

                <div className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                        <Target className="h-5 w-5 text-green-500" />
                      </div>
                      <div>
                        <h4 className="font-medium">Chemistry Chapter Test</h4>
                        <p className="text-sm text-muted-foreground">Chemistry • Not Started</p>
                      </div>
                    </div>
                    <Button size="sm">Start</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Exams */}
          <Card className="border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Exams</CardTitle>
                  <CardDescription>Your latest test results</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="gap-1">
                  View All <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentExams.map((exam, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 rounded-lg border border-border"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">{exam.title}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Badge variant="secondary" className="text-xs">
                            {exam.subject}
                          </Badge>
                          <span>• {exam.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold">
                        {exam.score}/{exam.total}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {Math.round((exam.score / exam.total) * 100)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Upcoming Exams */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base">Upcoming Exams</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingExams.map((exam, i) => (
                <div
                  key={i}
                  className="p-4 rounded-lg bg-muted/50 border border-border"
                >
                  <h4 className="font-medium mb-2">{exam.title}</h4>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {exam.date}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <Users className="h-4 w-4" />
                    {exam.participants} participating
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <Card className="border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Leaderboard</CardTitle>
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaderboard.map((user, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 p-2 rounded-lg ${
                      user.isUser ? "bg-primary/10 border border-primary/20" : ""
                    }`}
                  >
                    <div
                      className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        user.rank <= 3
                          ? "bg-yellow-500/20 text-yellow-500"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {user.rank}
                    </div>
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">
                        {user.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="text-sm font-medium">
                        {user.name}
                        {user.isUser && (
                          <Badge variant="secondary" className="ml-2 text-xs">
                            You
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      <Zap className="h-3 w-3 text-primary" />
                      {user.score.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Daily Challenge */}
          <Card className="border-gradient border-border/50 overflow-hidden">
            <div className="absolute inset-0 gradient-primary opacity-10" />
            <CardContent className="relative pt-6">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="h-5 w-5 text-primary" />
                <span className="font-semibold">Daily Challenge</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Complete 20 questions in Physics to earn 50 XP
              </p>
              <div className="flex items-center justify-between">
                <div className="text-sm">
                  <span className="text-primary font-bold">12/20</span>
                  <span className="text-muted-foreground"> completed</span>
                </div>
                <Button size="sm">Continue</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
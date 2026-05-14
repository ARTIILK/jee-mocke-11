import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BookOpen,
  Trophy,
  Medal,
  Crown,
  TrendingUp,
  TrendingDown,
  Zap,
  Flame,
  Target,
  ArrowUp,
  ArrowDown,
  Minus,
} from "lucide-react"

const periods = [
  { name: "Today", value: "today" },
  { name: "This Week", value: "week" },
  { name: "This Month", value: "month" },
  { name: "All Time", value: "all" },
]

const subjects = [
  { name: "All", value: "all" },
  { name: "Physics", value: "physics" },
  { name: "Chemistry", value: "chemistry" },
  { name: "Mathematics", value: "math" },
]

const topThree = [
  {
    rank: 1,
    name: "Priya Sharma",
    avatar: "PS",
    score: 12450,
    exams: 156,
    accuracy: 94,
    change: 2,
  },
  {
    rank: 2,
    name: "Rahul Kumar",
    avatar: "RK",
    score: 11890,
    exams: 142,
    accuracy: 91,
    change: -1,
  },
  {
    rank: 3,
    name: "Amit Patel",
    avatar: "AP",
    score: 11240,
    exams: 138,
    accuracy: 89,
    change: 0,
  },
]

const leaderboard = [
  { rank: 4, name: "Sneha Reddy", avatar: "SR", score: 10890, exams: 134, accuracy: 88, change: 3 },
  { rank: 5, name: "Vikram Singh", avatar: "VS", score: 10450, exams: 128, accuracy: 86, change: -2 },
  { rank: 6, name: "Anjali Gupta", avatar: "AG", score: 9980, exams: 122, accuracy: 85, change: 1 },
  { rank: 7, name: "John Doe", avatar: "JD", score: 9450, exams: 118, accuracy: 84, change: 5, isUser: true },
  { rank: 8, name: "Rohit Verma", avatar: "RV", score: 9120, exams: 115, accuracy: 83, change: -1 },
  { rank: 9, name: "Kavya Nair", avatar: "KN", score: 8890, exams: 110, accuracy: 82, change: 2 },
  { rank: 10, name: "Arjun Menon", avatar: "AM", score: 8650, exams: 108, accuracy: 81, change: 0 },
  { rank: 11, name: "Meera Shah", avatar: "MS", score: 8420, exams: 105, accuracy: 80, change: -3 },
  { rank: 12, name: "Dev Kapoor", avatar: "DK", score: 8190, exams: 102, accuracy: 79, change: 1 },
]

const ChangeIndicator = ({ change }: { change: number }) => {
  if (change > 0) {
    return (
      <span className="flex items-center gap-1 text-green-500 text-sm">
        <ArrowUp className="h-3 w-3" />
        {change}
      </span>
    )
  } else if (change < 0) {
    return (
      <span className="flex items-center gap-1 text-red-500 text-sm">
        <ArrowDown className="h-3 w-3" />
        {Math.abs(change)}
      </span>
    )
  }
  return (
    <span className="flex items-center gap-1 text-muted-foreground text-sm">
      <Minus className="h-3 w-3" />
      0
    </span>
  )
}

export default function LeaderboardPage() {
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
              <Link href="/leaderboard" className="text-sm font-medium text-foreground">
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
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold font-heading mb-2">Leaderboard</h1>
          <p className="text-muted-foreground">
            Compete with top performers and track your ranking
          </p>
        </div>

        {/* Period Tabs */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <Tabs defaultValue="all" className="w-full md:w-auto">
            <TabsList className="bg-card border-border">
              {periods.map((period) => (
                <TabsTrigger key={period.value} value={period.value}>
                  {period.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="flex gap-2">
            {subjects.map((subject) => (
              <Button
                key={subject.value}
                variant={subject.value === "all" ? "default" : "outline"}
                size="sm"
              >
                {subject.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {/* Second Place */}
          <Card className="border-border/50 order-2 md:order-1 md:mt-8">
            <CardContent className="pt-6 text-center">
              <div className="relative inline-block mb-4">
                <Avatar className="h-16 w-16 mx-auto">
                  <AvatarFallback className="bg-slate-400 text-white text-xl">
                    {topThree[1].avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-6 w-6 rounded-full bg-slate-400 flex items-center justify-center text-xs font-bold text-white">
                  2
                </div>
              </div>
              <h3 className="font-semibold">{topThree[1].name}</h3>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Medal className="h-5 w-5 text-slate-400" />
                <span className="text-2xl font-bold">{topThree[1].score.toLocaleString()}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                {topThree[1].exams} exams • {topThree[1].accuracy}% accuracy
              </div>
            </CardContent>
          </Card>

          {/* First Place */}
          <Card className="border-yellow-500/30 bg-yellow-500/5 order-1 md:order-2">
            <CardContent className="pt-6 text-center">
              <div className="relative inline-block mb-4">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                  <Crown className="h-8 w-8 text-yellow-500" />
                </div>
                <Avatar className="h-20 w-20 mx-auto border-4 border-yellow-500">
                  <AvatarFallback className="bg-yellow-500 text-white text-2xl">
                    {topThree[0].avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-8 w-8 rounded-full bg-yellow-500 flex items-center justify-center text-sm font-bold text-white">
                  1
                </div>
              </div>
              <h3 className="font-semibold text-lg">{topThree[0].name}</h3>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                <span className="text-3xl font-bold">{topThree[0].score.toLocaleString()}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                {topThree[0].exams} exams • {topThree[0].accuracy}% accuracy
              </div>
            </CardContent>
          </Card>

          {/* Third Place */}
          <Card className="border-border/50 order-3 md:order-3 md:mt-16">
            <CardContent className="pt-6 text-center">
              <div className="relative inline-block mb-4">
                <Avatar className="h-14 w-14 mx-auto">
                  <AvatarFallback className="bg-amber-700 text-white text-lg">
                    {topThree[2].avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-6 w-6 rounded-full bg-amber-700 flex items-center justify-center text-xs font-bold text-white">
                  3
                </div>
              </div>
              <h3 className="font-semibold">{topThree[2].name}</h3>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Medal className="h-5 w-5 text-amber-700" />
                <span className="text-2xl font-bold">{topThree[2].score.toLocaleString()}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                {topThree[2].exams} exams • {topThree[2].accuracy}% accuracy
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Your Position */}
        <Card className="border-primary/20 bg-primary/5 mb-8">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center font-bold">
                  7
                </div>
                <div>
                  <div className="font-medium">Your Position</div>
                  <div className="text-sm text-muted-foreground">
                    Up 5 ranks from yesterday
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-2xl font-bold">9,450</div>
                  <div className="text-sm text-muted-foreground">XP</div>
                </div>
                <Button>View Profile</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Full Leaderboard */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Rankings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {/* Header Row */}
              <div className="grid grid-cols-12 gap-4 px-4 py-2 text-sm font-medium text-muted-foreground">
                <div className="col-span-1">Rank</div>
                <div className="col-span-4">Student</div>
                <div className="col-span-2 text-center">Exams</div>
                <div className="col-span-2 text-center">Accuracy</div>
                <div className="col-span-2 text-right">Score</div>
                <div className="col-span-1 text-center">Change</div>
              </div>

              {/* Table Body */}
              {leaderboard.map((user) => (
                <div
                  key={user.rank}
                  className={`grid grid-cols-12 gap-4 px-4 py-3 rounded-lg items-center ${
                    user.isUser ? "bg-primary/10 border border-primary/20" : "hover:bg-muted/50"
                  }`}
                >
                  <div className="col-span-1">
                    <span className="font-medium">{user.rank}</span>
                  </div>
                  <div className="col-span-4 flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">{user.avatar}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">
                      {user.name}
                      {user.isUser && (
                        <Badge variant="secondary" className="ml-2 text-xs">
                          You
                        </Badge>
                      )}
                    </span>
                  </div>
                  <div className="col-span-2 text-center text-muted-foreground">
                    {user.exams}
                  </div>
                  <div className="col-span-2 text-center">
                    <span
                      className={
                        user.accuracy >= 85
                          ? "text-green-500"
                          : user.accuracy >= 70
                          ? "text-yellow-500"
                          : "text-muted-foreground"
                      }
                    >
                      {user.accuracy}%
                    </span>
                  </div>
                  <div className="col-span-2 text-right font-medium">
                    {user.score.toLocaleString()}
                  </div>
                  <div className="col-span-1 text-center">
                    <ChangeIndicator change={user.change} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
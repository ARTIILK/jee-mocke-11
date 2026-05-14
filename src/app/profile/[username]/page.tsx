import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BookOpen,
  Calendar,
  Trophy,
  Target,
  Clock,
  Zap,
  Flame,
  Award,
  Users,
  MessageCircle,
  Star,
  TrendingUp,
  ArrowRight,
  Settings,
  Share2,
} from "lucide-react"

const userProfile = {
  username: "priyasharma",
  displayName: "Priya Sharma",
  bio: "Aspiring IITian | Class 12 | Physics enthusiast | Building my dream one question at a time 🚀",
  avatar: "PS",
  location: "Delhi, India",
  joinedAt: "January 2024",
  role: "Student",
  stats: {
    rank: 1,
    totalScore: 12450,
    examsCompleted: 156,
    averageScore: 92,
    streak: 21,
    followers: 1243,
    following: 89,
  },
  badges: [
    { icon: Trophy, name: "Top Performer", color: "text-yellow-500", bg: "bg-yellow-500/10" },
    { icon: Zap, name: "Fast Learner", color: "text-primary", bg: "bg-primary/10" },
    { icon: Flame, name: "21 Day Streak", color: "text-orange-500", bg: "bg-orange-500/10" },
    { icon: Award, name: "Perfectionist", color: "text-green-500", bg: "bg-green-500/10" },
  ],
  subjects: [
    { name: "Physics", score: 94 },
    { name: "Chemistry", score: 91 },
    { name: "Mathematics", score: 88 },
  ],
  recentActivity: [
    { type: "exam", title: "JEE Main Full Syllabus - 5", score: 295, date: "2 hours ago" },
    { type: "achievement", title: "Achieved 21-Day Streak", date: "Yesterday" },
    { type: "exam", title: "Physics Chapter Test", score: 98, date: "2 days ago" },
    { type: "rank", title: "Reached #1 on Leaderboard", date: "3 days ago" },
  ],
  achievements: [
    { title: "First Perfect Score", date: "Jan 15, 2024", icon: Star },
    { title: "Top 10 Ranking", date: "Jan 20, 2024", icon: Trophy },
    { title: "21 Day Streak", date: "Feb 5, 2024", icon: Flame },
    { title: "100 Exams Completed", date: "Feb 10, 2024", icon: BookOpen },
  ],
}

export default function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>
}) {
  const username = params.then((p) => p.username)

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
              <Link href="/leaderboard" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                Leaderboard
              </Link>
              <Link href="/community" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                Community
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
              </Button>
              <Link href="/login">
                <Button>Sign In</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Profile Header */}
      <div className="bg-gradient-to-b from-primary/5 to-transparent">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Profile Card */}
            <div className="md:w-1/3">
              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <Avatar className="h-24 w-24 mx-auto mb-4">
                      <AvatarFallback className="bg-primary text-2xl text-white">
                        {userProfile.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <h1 className="text-2xl font-bold font-heading">
                      {userProfile.displayName}
                    </h1>
                    <p className="text-muted-foreground">@{userProfile.username}</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      {userProfile.bio}
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-4 mb-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      Joined {userProfile.joinedAt}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      {userProfile.location}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 rounded-lg bg-muted/50">
                      <div className="text-2xl font-bold">{userProfile.stats.followers}</div>
                      <div className="text-xs text-muted-foreground">Followers</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-muted/50">
                      <div className="text-2xl font-bold">{userProfile.stats.following}</div>
                      <div className="text-xs text-muted-foreground">Following</div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 gap-2">
                      <Users className="h-4 w-4" />
                      Follow
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <MessageCircle className="h-4 w-4" />
                      Message
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Stats Grid */}
            <div className="md:w-2/3 space-y-6">
              {/* Main Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="border-yellow-500/20 bg-yellow-500/5">
                  <CardContent className="pt-6 text-center">
                    <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">#{userProfile.stats.rank}</div>
                    <div className="text-xs text-muted-foreground">Global Rank</div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardContent className="pt-6 text-center">
                    <Zap className="h-8 w-8 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold">{userProfile.stats.totalScore.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">Total XP</div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardContent className="pt-6 text-center">
                    <BookOpen className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{userProfile.stats.examsCompleted}</div>
                    <div className="text-xs text-muted-foreground">Exams</div>
                  </CardContent>
                </Card>

                <Card className="border-orange-500/20 bg-orange-500/5">
                  <CardContent className="pt-6 text-center">
                    <Flame className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{userProfile.stats.streak}</div>
                    <div className="text-xs text-muted-foreground">Day Streak</div>
                  </CardContent>
                </Card>
              </div>

              {/* Badges */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">Badges</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-4">
                    {userProfile.badges.map((badge, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full ${badge.bg}`}
                      >
                        <badge.icon className={`h-5 w-5 ${badge.color}`} />
                        <span className="text-sm font-medium">{badge.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Subject Performance */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">Subject Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {userProfile.subjects.map((subject, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{subject.name}</span>
                          <span className="font-bold text-primary">{subject.score}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${subject.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="activity" className="w-full">
          <TabsList className="bg-card border-border w-full justify-start">
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="exams">Exam History</TabsTrigger>
          </TabsList>

          <TabsContent value="activity" className="mt-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userProfile.recentActivity.map((activity, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-4 rounded-lg bg-muted/50"
                    >
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        {activity.type === "exam" ? (
                          <BookOpen className="h-5 w-5 text-primary" />
                        ) : activity.type === "achievement" ? (
                          <Award className="h-5 w-5 text-primary" />
                        ) : (
                          <TrendingUp className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{activity.title}</div>
                        <div className="text-sm text-muted-foreground">{activity.date}</div>
                      </div>
                      {activity.score && (
                        <div className="text-lg font-bold text-green-500">
                          {activity.score}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements" className="mt-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {userProfile.achievements.map((achievement, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-4 rounded-lg bg-muted/50"
                    >
                      <div className="h-12 w-12 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                        <achievement.icon className="h-6 w-6 text-yellow-500" />
                      </div>
                      <div>
                        <div className="font-medium">{achievement.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {achievement.date}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="exams" className="mt-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Exam History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "JEE Main Full Syllabus - 5", score: 295, total: 300, date: "2 hours ago" },
                    { name: "Physics Chapter Test", score: 98, total: 100, date: "2 days ago" },
                    { name: "Chemistry Mock Test", score: 185, total: 200, date: "5 days ago" },
                    { name: "Math Advanced Test", score: 172, total: 200, date: "1 week ago" },
                  ].map((exam, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                    >
                      <div>
                        <div className="font-medium">{exam.name}</div>
                        <div className="text-sm text-muted-foreground">{exam.date}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">
                          {exam.score}/{exam.total}
                        </div>
                        <div className="text-sm text-green-500">
                          {Math.round((exam.score / exam.total) * 100)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
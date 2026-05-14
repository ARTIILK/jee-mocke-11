import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BookOpen,
  Search,
  Users,
  MessageCircle,
  Heart,
  Share2,
  MoreHorizontal,
  TrendingUp,
  Clock,
  Plus,
  UserPlus,
  MessageSquare,
  Trophy,
} from "lucide-react"

const trendingTopics = [
  { name: "JEE 2024 Preparation", posts: 234, activity: "Very Active" },
  { name: "Physics Doubts", posts: 189, activity: "Active" },
  { name: "Chemistry Reactions", posts: 156, activity: "Active" },
  { name: "Mathematics Tips", posts: 142, activity: "Active" },
  { name: "IIT College Updates", posts: 98, activity: "Moderate" },
]

const topContributors = [
  { name: "Priya Sharma", avatar: "PS", xp: 12450, badge: "Top Contributor" },
  { name: "Rahul Kumar", avatar: "RK", xp: 11890, badge: "Expert" },
  { name: "Amit Patel", avatar: "AP", xp: 11240, badge: "Helper" },
  { name: "Sneha Reddy", avatar: "SR", xp: 10890, badge: "Active" },
  { name: "Vikram Singh", avatar: "VS", xp: 10450, badge: "Helper" },
]

const discussions = [
  {
    id: "1",
    author: { name: "Ankit Sharma", avatar: "AS", rank: "Class 12" },
    title: "How to manage time between theory and numericals?",
    content: "I always end up spending too much time on theory and not enough on numericals. Any tips?",
    topic: "Preparation Strategy",
    replies: 23,
    likes: 45,
    time: "2 hours ago",
    isPinned: true,
  },
  {
    id: "2",
    author: { name: "Priya Singh", avatar: "PS", rank: "Class 11" },
    title: "Best books for Organic Chemistry?",
    content: "Looking for recommendations on organic chemistry books. Currently using NCERT but need something more.",
    topic: "Chemistry",
    replies: 18,
    likes: 32,
    time: "4 hours ago",
    isPinned: false,
  },
  {
    id: "3",
    author: { name: "Raj Mehta", avatar: "RM", rank: "Class 12" },
    title: "Is PYQ enough for Physics?",
    content: "Should I solve only previous year questions or need more practice books?",
    topic: "Physics",
    replies: 15,
    likes: 28,
    time: "6 hours ago",
    isPinned: false,
  },
  {
    id: "4",
    author: { name: "Sneha Gupta", avatar: "SG", rank: "Class 12" },
    title: "Integration tricks that saved my time",
    content: "Sharing some integration tricks that helped me solve questions faster in exams.",
    topic: "Mathematics",
    replies: 42,
    likes: 89,
    time: "1 day ago",
    isPinned: false,
  },
]

const studyGroups = [
  {
    name: "JEE 2024 Crash Course",
    members: 1234,
    description: "Intensive preparation for JEE 2024",
    isPrivate: false,
  },
  {
    name: "Physics Champions",
    members: 856,
    description: "Master physics together",
    isPrivate: false,
  },
  {
    name: "Math Geniuses",
    members: 645,
    description: "Mathematics problem solving group",
    isPrivate: false,
  },
  {
    name: "Chemistry Lovers",
    members: 523,
    description: "Organic and inorganic chemistry",
    isPrivate: false,
  },
]

export default function CommunityPage() {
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
              <Link href="/community" className="text-sm font-medium text-foreground">
                Community
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Button variant="outline" className="gap-2">
                <Plus className="h-4 w-4" />
                New Post
              </Button>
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
          <h1 className="text-3xl font-bold font-heading mb-2">Community</h1>
          <p className="text-muted-foreground">
            Connect with fellow students, ask questions, and share knowledge
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search discussions, topics, or users..."
            className="pl-10"
          />
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Create Post */}
            <Card className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/20 text-primary">
                      JD
                    </AvatarFallback>
                  </Avatar>
                  <Input
                    placeholder="Start a discussion..."
                    className="flex-1"
                  />
                  <Button>Post</Button>
                </div>
              </CardContent>
            </Card>

            {/* Discussions */}
            <Tabs defaultValue="latest" className="w-full">
              <TabsList className="bg-card border-border w-full justify-start">
                <TabsTrigger value="latest">Latest</TabsTrigger>
                <TabsTrigger value="popular">Popular</TabsTrigger>
                <TabsTrigger value="unanswered">Unanswered</TabsTrigger>
              </TabsList>

              <TabsContent value="latest" className="mt-4 space-y-4">
                {discussions.map((discussion) => (
                  <Card key={discussion.id} className="border-border/50">
                    <CardContent className="p-6">
                      {discussion.isPinned && (
                        <Badge variant="outline" className="mb-3 border-primary/50 text-primary">
                          📌 Pinned
                        </Badge>
                      )}
                      <div className="flex items-start gap-4">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback>{discussion.author.avatar}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium">{discussion.author.name}</span>
                            <Badge variant="secondary" className="text-xs">
                              {discussion.author.rank}
                            </Badge>
                          </div>
                          <h3 className="text-lg font-semibold mb-2">
                            {discussion.title}
                          </h3>
                          <p className="text-muted-foreground mb-3">
                            {discussion.content}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <Badge variant="outline" className="text-xs">
                                {discussion.topic}
                              </Badge>
                              <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                                <Heart className="h-4 w-4" />
                                {discussion.likes}
                              </button>
                              <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                                <MessageCircle className="h-4 w-4" />
                                {discussion.replies} replies
                              </button>
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {discussion.time}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {trendingTopics.map((topic, i) => (
                  <button
                    key={i}
                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="text-left">
                      <div className="font-medium text-sm">{topic.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {topic.posts} posts • {topic.activity}
                      </div>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Top Contributors */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  Top Contributors
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {topContributors.map((user, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50"
                  >
                    <span className="text-sm font-bold text-muted-foreground w-4">
                      {i + 1}
                    </span>
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">
                        {user.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{user.name}</div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {user.xp.toLocaleString()} XP
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Study Groups */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Study Groups
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {studyGroups.map((group, i) => (
                  <button
                    key={i}
                    className="w-full flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/50 transition-colors"
                  >
                    <div className="text-left">
                      <div className="font-medium text-sm">{group.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {group.members} members
                      </div>
                    </div>
                    <Button size="sm" variant="ghost">
                      Join
                    </Button>
                  </button>
                ))}
                <Button variant="outline" className="w-full gap-2">
                  <Plus className="h-4 w-4" />
                  Create Group
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
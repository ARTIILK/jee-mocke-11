import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Target, Trophy, Zap, Users, BarChart3, ArrowRight, Star, Flame, Crown } from "lucide-react"

const features = [
  {
    icon: BookOpen,
    title: "Mock Exams",
    description: "Realistic JEE mock tests with detailed solutions and performance analytics.",
  },
  {
    icon: Target,
    title: "Adaptive Testing",
    description: "AI-powered difficulty adjustment to match your skill level.",
  },
  {
    icon: Trophy,
    title: "Leaderboards",
    description: "Compete globally and track your rank among top performers.",
  },
  {
    icon: Zap,
    title: "Streak System",
    description: "Build daily habits with streak rewards and achievement badges.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Connect with peers, share knowledge, and learn together.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Deep insights into your strengths and areas for improvement.",
  },
]

const stats = [
  { label: "Active Students", value: "50K+" },
  { label: "Questions Solved", value: "2M+" },
  { label: "Exams Completed", value: "500K+" },
  { label: "Success Rate", value: "94%" },
]

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "IIT Bombay",
    avatar: "RS",
    quote: "JEE Mocke helped me identify my weak areas and improve my score by 40 points.",
  },
  {
    name: "Priya Patel",
    role: "IIT Delhi",
    avatar: "PP",
    quote: "The adaptive testing feature is amazing. It made my preparation so much more efficient.",
  },
  {
    name: "Amit Kumar",
    role: "IIT Kharagpur",
    avatar: "AK",
    quote: "Daily streaks kept me motivated. The gamification makes studying actually fun!",
  },
]

export default function HomePage() {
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
              <Link href="/exams" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Exams
              </Link>
              <Link href="/questions" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Questions
              </Link>
              <Link href="/practice" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Practice
              </Link>
              <Link href="/leaderboard" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Leaderboard
              </Link>
              <Link href="/community" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Community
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

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center animate-stagger">
            <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
              <Zap className="w-3 h-3 mr-1" />
              AI-Powered Learning Platform
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 text-balance">
              Master Your JEE Journey with{" "}
              <span className="text-gradient">AI Intelligence</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Adaptive testing, real-time analytics, gamified learning, and personalized study paths.
              Join thousands of students achieving their IIT dreams.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="gap-2">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/exams">
                <Button size="lg" variant="outline">
                  Browse Exams
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold font-heading text-gradient">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Everything You Need to Ace JEE
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools designed to maximize your preparation efficiency and results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <Card key={i} className="group card-hover border-border/50">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get started in minutes and begin your transformation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-primary">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Create Account</h3>
              <p className="text-muted-foreground">
                Sign up free and set up your profile with your subjects and goals.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-primary">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Take Diagnostic Test</h3>
              <p className="text-muted-foreground">
                Complete a baseline test to determine your strengths and weaknesses.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-primary">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
              <p className="text-muted-foreground">
                Get personalized recommendations and watch your score improve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Success Stories
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hear from students who transformed their JEE preparation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <Card key={i} className="border-border/50">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6">&ldquo;{testimonial.quote}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="relative overflow-hidden border-primary/20">
            <div className="absolute inset-0 gradient-primary opacity-10" />
            <CardContent className="relative p-12 text-center">
              <Crown className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="text-3xl font-bold font-heading mb-4">
                Ready to Transform Your JEE Prep?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Join 50,000+ students who have improved their scores with JEE Mocke.
                Start your free trial today.
              </p>
              <div className="flex items-center justify-center gap-4">
                <Link href="/register">
                  <Button size="lg" className="gap-2">
                    <Flame className="w-4 h-4" />
                    Start Free Trial
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold font-heading">JEE Mocke</span>
              </Link>
              <p className="text-muted-foreground text-sm">
                AI-powered exam platform for JEE preparation.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/exams" className="hover:text-foreground">Mock Exams</Link></li>
                <li><Link href="/practice" className="hover:text-foreground">Practice</Link></li>
                <li><Link href="/analytics" className="hover:text-foreground">Analytics</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about" className="hover:text-foreground">About</Link></li>
                <li><Link href="/careers" className="hover:text-foreground">Careers</Link></li>
                <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/privacy" className="hover:text-foreground">Privacy</Link></li>
                <li><Link href="/terms" className="hover:text-foreground">Terms</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} JEE Mocke. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
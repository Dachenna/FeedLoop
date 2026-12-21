import Link from "next/link"
import { ArrowRight, BookOpen, CreditCard, Mail, MessageSquare } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const helpLinks = [
  {
    title: "Surveys",
    description: "Create a survey and share its public link with respondents.",
    href: "/surveys",
    icon: MessageSquare,
  },
  {
    title: "Responses and analytics",
    description: "Review submitted answers and generate an insights brief.",
    href: "/responses",
    icon: BookOpen,
  },
  {
    title: "Billing",
    description: "Check your plan or view the available plans.",
    href: "/settings/billing",
    icon: CreditCard,
  },
]

export default function SupportPage() {
  return (
    <main className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10">
      <div className="mx-auto max-w-5xl space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Help &amp; Support</h1>
          <p className="text-muted-foreground">
            Find your way around FeedLoop or get in touch if you need help.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-3" aria-label="Help topics">
          {helpLinks.map(({ title, description, href, icon: Icon }) => (
            <Link key={title} href={href} className="group">
              <Card className="h-full transition-colors group-hover:border-primary/50">
                <CardHeader>
                  <Icon className="mb-2 h-5 w-5 text-primary" aria-hidden="true" />
                  <CardTitle>{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center gap-2 text-sm text-primary">
                  Open {title.toLowerCase()}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </section>

        <Card>
          <CardHeader>
            <CardTitle>Contact support</CardTitle>
            <CardDescription>
              Email us with a description of the issue and the account email you
              use for FeedLoop.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <a
              href="mailto:davidinprograming@gmail.com"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              davidinprograming@gmail.com
            </a>
          </CardContent>
        </Card>

        <section className="space-y-2 text-sm text-muted-foreground">
          <h2 className="font-semibold text-foreground">Legal</h2>
          <p>
            The Terms of Service and Terms and Conditions refer to the same
            FeedLoop agreement.
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href="/terms" className="underline underline-offset-4 hover:text-foreground">
              Terms and Conditions
            </Link>
            <Link
              href="/terms-of-service"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Terms of Service
            </Link>
            <Link
              href="/privacy-policy"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Privacy Policy
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}

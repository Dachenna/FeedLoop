import { Separator } from "@/components/ui/separator"
import SettingsNavigation from "./SettingsNavigation"

export default function SettingsLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <main className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10">
      <div className="mx-auto max-w-6xl">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account, workspace, and billing.
          </p>
        </div>
        <Separator className="my-6" />
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-4">
          <SettingsNavigation />
          <section className="min-w-0 md:col-span-3">{children}</section>
        </div>
      </div>
    </main>
  )
}

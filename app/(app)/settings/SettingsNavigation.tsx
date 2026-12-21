"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const settingsSections = [
  { label: "Profile", href: "/settings" },
  { label: "Workspace", href: "/settings/workspace" },
  { label: "Billing", href: "/settings/billing" },
  { label: "API keys", href: "/settings/api-keys" },
]

export default function SettingsNavigation() {
  const pathname = usePathname()

  return (
    <nav aria-label="Settings" className="flex flex-col space-y-1">
      {settingsSections.map((section) => {
        const active = pathname === section.href

        return (
          <Link
            key={section.href}
            href={section.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
              active ? "bg-accent text-accent-foreground" : "text-muted-foreground"
            )}
          >
            {section.label}
          </Link>
        )
      })}
    </nav>
  )
}

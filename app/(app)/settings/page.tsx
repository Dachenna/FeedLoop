import SettingsList from "./SettingsList"
import { redirect } from "next/navigation"

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ profile?: string; billing?: string }>
}) {
  const { profile, billing } = await searchParams

  if (billing) {
    redirect(`/settings/billing?billing=${encodeURIComponent(billing)}`)
  }

  return (
    <>
      {profile === "saved" && (
        <p role="status" className="mb-4 text-sm text-emerald-600">
          Your profile has been updated.
        </p>
      )}
      {profile === "error" && (
        <p role="alert" className="mb-4 text-sm text-destructive">
          We couldn’t save your profile. Please try again.
        </p>
      )}
      <SettingsList />
    </>
  )
}

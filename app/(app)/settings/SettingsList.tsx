import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

async function updateProfile(formData: FormData) {
  'use server'

  const name = formData.get('name')
  if (typeof name !== 'string' || !name.trim()) {
    redirect('/settings?profile=error')
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const { data: profile, error } = await supabase
    .from('profiles')
    .update({ full_name: name.trim() })
    .eq('id', user.id)
    .select('id')
    .maybeSingle()

  if (error || !profile) {
    console.error('Error updating profile:', error?.message ?? 'Profile not found')
    redirect('/settings?profile=error')
  }

  revalidatePath('/settings')
  redirect('/settings?profile=saved')
}

async function SettingsListPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user.id)
    .maybeSingle()

  if (error) {
    console.error('Error loading profile:', error.message)
    throw new Error('Unable to load profile settings')
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal profile</CardTitle>
        <CardDescription>
          Update the name associated with your FeedLoop account.
        </CardDescription>
      </CardHeader>
      <form action={updateProfile}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" name="name" placeholder="Your name" defaultValue={profile?.full_name || ''} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={user.email || ''} readOnly />
            <p className="text-sm text-muted-foreground">
              Your sign-in email is managed by your authentication provider.
            </p>
          </div>
        </CardContent>
        <CardFooter className='pt-2'>
          <Button type="submit">Save Changes</Button>
        </CardFooter>
      </form>
    </Card>
  )
}

export default SettingsListPage

import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

type SessionPayload = {
  access_token: string
  refresh_token: string
}

function isSessionPayload(value: unknown): value is SessionPayload {
  if (typeof value !== 'object' || value === null) return false

  return (
    'access_token' in value &&
    typeof value.access_token === 'string' &&
    value.access_token.length > 0 &&
    'refresh_token' in value &&
    typeof value.refresh_token === 'string' &&
    value.refresh_token.length > 0
  )
}

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  if (!isSessionPayload(body)) {
    return NextResponse.json({ error: 'Valid access and refresh tokens are required' }, { status: 400 })
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY
  if (!supabaseUrl || !supabaseKey) {
    console.error('[Auth Session] Supabase URL or publishable key is not configured')
    return NextResponse.json({ error: 'Authentication is not configured' }, { status: 500 })
  }

  const response = NextResponse.json({ authenticated: true })
  const supabase = createServerClient(
    supabaseUrl,
    supabaseKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options)
          })
        },
      },
    }
  )

  const { error } = await supabase.auth.setSession(body)

  if (error) {
    console.error('[Auth Session] Could not establish session:', error.message)
    return NextResponse.json({ error: 'Could not establish the authentication session' }, { status: 401 })
  }

  return response
}

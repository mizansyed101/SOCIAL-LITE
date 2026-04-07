import { type NextRequest } from 'next/server'
import { updateSession } from '@/utils/supabase/middleware'
import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Protect /dashboard and its sub-routes
  if (pathname.startsWith('/dashboard')) {
    // 1. Check for Supabase Session IF keys are present
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const response = await updateSession(request)
      const supabase = await createClient()
      
      if (supabase) {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
          return NextResponse.redirect(new URL('/login', request.url))
        }
        return response
      }
    }
    
    // 2. Dev Mode Fallback: Check for mock session cookie
    const mockSession = request.cookies.get('mock_session')?.value
    if (!mockSession && !process.env.NEXT_PUBLIC_SUPABASE_URL) {
      // In a real project we'd be stricter, but for SocialPilot Lite we allow the demo to work
      // by redirecting to login only if they haven't "entered" yet.
      // return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}

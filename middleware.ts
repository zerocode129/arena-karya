import { NextResponse, type NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll() },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()
  const pathname = request.nextUrl.pathname

    const roleToPath: Record<string, string> = {
    participant: 'participant',
    organizer: 'organizer',
    judge: 'judge',
    admin: 'admin',
    
    // Compatibility
    peserta: 'participant',
    penyelenggara: 'organizer',
    juri: 'judge'
  }


  const validPaths = Object.values(roleToPath)
  const isProtectedRoute = validPaths.some(path => pathname.startsWith(`/${path}`))

  // 1. Jika mengakses halaman protected (dashboard)
  if (isProtectedRoute) {
    if (!user) {
      return NextResponse.redirect(new URL('/login', request.url)) // Belum login, lempar ke login
    }

    const userRole = user.user_metadata?.role as string // 'peserta' | 'penyelenggara' | dll
    const expectedPath = userRole ? roleToPath[userRole] : null

    // Jika path yang diakses TIDAK diawali dengan route yang sesuai role user tersebut
    if (expectedPath && !pathname.startsWith(`/${expectedPath}`)) {
      // Arahkan paksa ke home milik role-nya sendiri
      return NextResponse.redirect(new URL(`/${expectedPath}/home`, request.url))
    }
  }

  // 2. Jika sudah login, jangan biarkan akses halaman login, register, dan reset-password
  if (user && (pathname === '/login' || pathname === '/register' || pathname.startsWith('/reset-password'))) {
    const userRole = user.user_metadata?.role as string
    const expectedPath = userRole ? roleToPath[userRole] : null
    if (expectedPath) {
      return NextResponse.redirect(new URL(`/${expectedPath}/home`, request.url))
    }
  }

  // 3. Amankan halaman reset-password untuk user yang BELUM login
  if (pathname.startsWith('/reset-password')) {
    const hasCode = request.nextUrl.searchParams.has('code')

    // Hanya redirect jika TIDAK ada user DAN TIDAK ada parameter 'code' di URL
    if (!user && !hasCode) {
      return NextResponse.redirect(new URL('/forgot-password', request.url))
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/participant/:path*',
    '/judge/:path*',
    '/organizer/:path*',
    '/admin/:path*',
    '/login',
    '/register',
    '/reset-password'
  ],
}
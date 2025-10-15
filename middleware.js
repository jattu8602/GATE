import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  async function middleware(req) {
    const token = req.nextauth.token
    const isAdminRoute = req.nextUrl.pathname.startsWith('/admin')
    const isDashboardRoute = req.nextUrl.pathname.startsWith('/dashboard')

    // If accessing admin routes, check if user is admin
    if (isAdminRoute) {
      if (!token || token.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/dashboard', req.url))
      }
    }

    // For dashboard routes, check subscription expiry in real-time
    if (isDashboardRoute && token && token.role === 'PAID') {
      try {
        // Check if user's subscription has expired
        const now = new Date()
        if (token.paidUntil && new Date(token.paidUntil) <= now) {
          // User's subscription has expired, redirect to payments page
          console.log(
            `Middleware: User ${token.id} subscription expired, redirecting to payments`
          )
          return NextResponse.redirect(new URL('/dashboard/payments', req.url))
        }
      } catch (error) {
        console.error('Middleware subscription check error:', error)
        // Continue with the request even if check fails
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
)

export const config = {
  matcher: ['/admin/:path*', '/dashboard/:path*'],
}

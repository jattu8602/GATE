import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../auth/[...nextauth]/route'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// POST - Check and update user subscription status
export async function POST(request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get user with current status
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const now = new Date()
    let userUpdated = false
    let newRole = user.role
    let newPaidUntil = user.paidUntil

    // Check if user's subscription has expired
    if (user.role === 'PAID' && user.paidUntil && user.paidUntil <= now) {
      // User's subscription has expired, update them to FREE
      await prisma.user.update({
        where: { id: user.id },
        data: {
          role: 'FREE',
          paidUntil: null,
        },
      })

      userUpdated = true
      newRole = 'FREE'
      newPaidUntil = null

      console.log(
        `Client-side check: Updated user ${user.id} from PAID to FREE`
      )
    }

    // Calculate days remaining if still paid
    let daysRemaining = 0
    if (newRole === 'PAID' && newPaidUntil) {
      const timeDiff = new Date(newPaidUntil).getTime() - now.getTime()
      daysRemaining = Math.max(0, Math.ceil(timeDiff / (1000 * 60 * 60 * 24)))
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        role: newRole,
        paidUntil: newPaidUntil,
        daysRemaining,
        isCurrentlyPaid:
          newRole === 'PAID' && newPaidUntil && newPaidUntil > now,
        userUpdated,
      },
      message: userUpdated
        ? 'Subscription expired, user updated to FREE'
        : 'Subscription status checked',
    })
  } catch (error) {
    console.error('Error checking subscription:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// GET - Just check status without updating
export async function GET(request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get user with current status
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const now = new Date()
    let daysRemaining = 0
    let isExpired = false

    if (user.role === 'PAID' && user.paidUntil) {
      if (user.paidUntil <= now) {
        isExpired = true
      } else {
        const timeDiff = new Date(user.paidUntil).getTime() - now.getTime()
        daysRemaining = Math.max(0, Math.ceil(timeDiff / (1000 * 60 * 60 * 24)))
      }
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        role: user.role,
        paidUntil: user.paidUntil,
        daysRemaining,
        isCurrentlyPaid:
          user.role === 'PAID' && user.paidUntil && user.paidUntil > now,
        isExpired,
      },
    })
  } catch (error) {
    console.error('Error checking subscription status:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

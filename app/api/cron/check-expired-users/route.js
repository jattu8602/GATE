import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET - Check expired users (for manual testing)
export async function GET(request) {
  try {
    // Verify this is a cron request (add your secret verification)
    const authHeader = request.headers.get('authorization')
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const now = new Date()

    // First, let's see how many expired users we have
    const expiredUsersCount = await prisma.user.count({
      where: {
        role: 'PAID',
        paidUntil: {
          lte: now,
        },
      },
    })

    console.log(`Cron check: Found ${expiredUsersCount} expired users`)

    return NextResponse.json({
      success: true,
      expiredCount: expiredUsersCount,
      timestamp: now.toISOString(),
      message: `Found ${expiredUsersCount} expired users`,
    })
  } catch (error) {
    console.error('Cron check error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST - Update expired users (for cron job execution)
export async function POST(request) {
  try {
    // Verify this is a cron request (add your secret verification)
    const authHeader = request.headers.get('authorization')
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const now = new Date()

    // First, let's see how many expired users we have
    const expiredUsersCount = await prisma.user.count({
      where: {
        role: 'PAID',
        paidUntil: {
          lte: now,
        },
      },
    })

    console.log(`Cron job: Found ${expiredUsersCount} expired users`)

    if (expiredUsersCount === 0) {
      return NextResponse.json({
        success: true,
        updatedCount: 0,
        timestamp: now.toISOString(),
        message: 'No expired users found',
      })
    }

    // Update all expired users
    const result = await prisma.user.updateMany({
      where: {
        role: 'PAID',
        paidUntil: {
          lte: now,
        },
      },
      data: {
        role: 'FREE',
        paidUntil: null,
      },
    })

    console.log(`Cron job: Updated ${result.count} expired users to FREE`)

    // Verify the update worked
    const remainingExpiredUsers = await prisma.user.count({
      where: {
        role: 'PAID',
        paidUntil: {
          lte: now,
        },
      },
    })

    return NextResponse.json({
      success: true,
      updatedCount: result.count,
      remainingExpired: remainingExpiredUsers,
      timestamp: now.toISOString(),
      message: `Successfully updated ${result.count} expired users to FREE`,
    })
  } catch (error) {
    console.error('Cron job error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Main cron job endpoint - handles all scheduled tasks
export async function GET(request) {
  try {
    // Verify this is a cron request
    const authHeader = request.headers.get('authorization')
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const now = new Date()
    console.log(`Cron job started at: ${now.toISOString()}`)

    // Task 1: Check and update expired users
    const expiredUsersResult = await checkAndUpdateExpiredUsers()

    // Task 2: Send expiry notifications (if needed)
    const notificationResult = await sendExpiryNotifications()

    return NextResponse.json({
      success: true,
      timestamp: now.toISOString(),
      tasks: {
        expiredUsers: expiredUsersResult,
        notifications: notificationResult,
      },
      message: 'Cron job completed successfully',
    })
  } catch (error) {
    console.error('Cron job error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST - Manual trigger for testing
export async function POST(request) {
  try {
    const body = await request.json()
    const { task } = body

    if (task === 'expired-users') {
      const result = await checkAndUpdateExpiredUsers()
      return NextResponse.json({
        success: true,
        task: 'expired-users',
        result,
        timestamp: new Date().toISOString(),
      })
    }

    if (task === 'notifications') {
      const result = await sendExpiryNotifications()
      return NextResponse.json({
        success: true,
        task: 'notifications',
        result,
        timestamp: new Date().toISOString(),
      })
    }

    return NextResponse.json(
      {
        error: 'Invalid task specified',
        availableTasks: ['expired-users', 'notifications'],
      },
      { status: 400 }
    )
  } catch (error) {
    console.error('Manual cron task error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Check and update expired users
async function checkAndUpdateExpiredUsers() {
  try {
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

    console.log(`Found ${expiredUsersCount} expired users`)

    if (expiredUsersCount === 0) {
      return {
        success: true,
        updatedCount: 0,
        message: 'No expired users found',
      }
    }

    // Get expired users for logging
    const expiredUsers = await prisma.user.findMany({
      where: {
        role: 'PAID',
        paidUntil: {
          lte: now,
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        paidUntil: true,
      },
    })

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

    console.log(`Updated ${result.count} expired users to FREE`)

    // Log the updated users
    expiredUsers.forEach((user) => {
      console.log(
        `User ${user.name} (${user.email}) subscription expired on ${user.paidUntil}`
      )
    })

    // Verify the update worked
    const remainingExpiredUsers = await prisma.user.count({
      where: {
        role: 'PAID',
        paidUntil: {
          lte: now,
        },
      },
    })

    return {
      success: true,
      updatedCount: result.count,
      remainingExpired: remainingExpiredUsers,
      message: `Successfully updated ${result.count} expired users to FREE`,
    }
  } catch (error) {
    console.error('Error checking expired users:', error)
    return {
      success: false,
      error: error.message,
    }
  }
}

// Send expiry notifications (placeholder for future implementation)
async function sendExpiryNotifications() {
  try {
    // This is a placeholder for future notification functionality
    // You can implement email notifications, push notifications, etc.

    console.log('Expiry notifications check completed')

    return {
      success: true,
      message: 'Expiry notifications check completed',
    }
  } catch (error) {
    console.error('Error sending expiry notifications:', error)
    return {
      success: false,
      error: error.message,
    }
  }
}

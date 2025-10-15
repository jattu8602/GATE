import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../auth/[...nextauth]/route'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET - Get all users with expired subscriptions
export async function GET(request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const now = new Date()

    // Find users with expired subscriptions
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
        createdAt: true,
      },
      orderBy: {
        paidUntil: 'asc',
      },
    })

    return NextResponse.json({
      expiredUsers,
      count: expiredUsers.length,
      message: `Found ${expiredUsers.length} users with expired subscriptions`,
    })
  } catch (error) {
    console.error('Error fetching expired users:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST - Bulk update expired users to FREE
export async function POST(request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const now = new Date()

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

    console.log(
      `Admin bulk update: Updated ${result.count} expired users to FREE`
    )

    return NextResponse.json({
      success: true,
      updatedCount: result.count,
      message: `Successfully updated ${result.count} expired users to FREE`,
      timestamp: now.toISOString(),
    })
  } catch (error) {
    console.error('Error updating expired users:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

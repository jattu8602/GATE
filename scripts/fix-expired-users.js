#!/usr/bin/env node

/**
 * Script to immediately fix expired users in the production database
 * This will update all expired users from PAID to FREE role
 */

const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function fixExpiredUsers() {
  try {
    console.log('🔧 Fixing expired users in production database...')

    const now = new Date()
    console.log(`Current time: ${now.toISOString()}`)

    // First, let's see how many expired users we have
    const expiredUsersCount = await prisma.user.count({
      where: {
        role: 'PAID',
        paidUntil: {
          lte: now,
        },
      },
    })

    console.log(
      `📊 Found ${expiredUsersCount} users with expired subscriptions`
    )

    if (expiredUsersCount === 0) {
      console.log('✅ No expired users found!')
      return
    }

    // Update all expired users
    console.log('🔄 Updating expired users to FREE role...')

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
      `✅ Successfully updated ${result.count} expired users to FREE role`
    )
    console.log(`📅 Update completed at: ${new Date().toISOString()}`)

    // Verify the fix
    const remainingExpiredUsers = await prisma.user.count({
      where: {
        role: 'PAID',
        paidUntil: {
          lte: now,
        },
      },
    })

    if (remainingExpiredUsers === 0) {
      console.log('🎉 All expired users have been successfully updated!')
    } else {
      console.log(
        `⚠️  Warning: ${remainingExpiredUsers} expired users still remain`
      )
    }
  } catch (error) {
    console.error('❌ Error fixing expired users:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

// Run the fix
fixExpiredUsers()

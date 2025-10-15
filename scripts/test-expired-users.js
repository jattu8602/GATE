#!/usr/bin/env node

/**
 * Test script to check for expired users in the production database
 * Run this script to test the new admin API endpoints
 */

const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function testExpiredUsers() {
  try {
    console.log('🔍 Checking for expired users in production database...')

    const now = new Date()
    console.log(`Current time: ${now.toISOString()}`)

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

    console.log(
      `\n📊 Found ${expiredUsers.length} users with expired subscriptions:`
    )

    if (expiredUsers.length > 0) {
      console.log('\n📋 Expired Users List:')
      expiredUsers.forEach((user, index) => {
        console.log(`${index + 1}. ${user.name || 'No Name'} (${user.email})`)
        console.log(
          `   - Expired on: ${
            user.paidUntil
              ? new Date(user.paidUntil).toLocaleDateString()
              : 'N/A'
          }`
        )
        console.log(`   - User ID: ${user.id}`)
        console.log('')
      })

      console.log('⚠️  These users should be updated to FREE role.')
      console.log(
        '💡 Use the admin API endpoint: POST /api/admin/users/expired'
      )
    } else {
      console.log('✅ No expired users found!')
    }

    // Also check for users who are close to expiry (within 7 days)
    const sevenDaysFromNow = new Date()
    sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7)

    const usersNearExpiry = await prisma.user.findMany({
      where: {
        role: 'PAID',
        paidUntil: {
          gte: now,
          lte: sevenDaysFromNow,
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        paidUntil: true,
      },
      orderBy: {
        paidUntil: 'asc',
      },
    })

    if (usersNearExpiry.length > 0) {
      console.log(
        `\n⏰ Found ${usersNearExpiry.length} users expiring within 7 days:`
      )
      usersNearExpiry.forEach((user, index) => {
        const daysLeft = Math.ceil(
          (new Date(user.paidUntil) - now) / (1000 * 60 * 60 * 24)
        )
        console.log(
          `${index + 1}. ${user.name || 'No Name'} (${
            user.email
          }) - ${daysLeft} days left`
        )
      })
    }
  } catch (error) {
    console.error('❌ Error checking expired users:', error)
  } finally {
    await prisma.$disconnect()
  }
}

// Run the test
testExpiredUsers()

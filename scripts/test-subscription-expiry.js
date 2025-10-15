#!/usr/bin/env node

/**
 * Comprehensive test script for subscription expiry system
 * This script tests all aspects of the subscription expiry functionality
 */

const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function testSubscriptionExpiry() {
  try {
    console.log('🧪 Testing Subscription Expiry System')
    console.log('=====================================\n')

    const now = new Date()
    console.log(`Current time: ${now.toISOString()}`)

    // Test 1: Check for expired users
    console.log('📊 Test 1: Checking for expired users...')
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
        role: true,
        paidUntil: true,
        createdAt: true,
      },
      orderBy: {
        paidUntil: 'asc',
      },
    })

    console.log(`Found ${expiredUsers.length} expired users:`)
    expiredUsers.forEach((user, index) => {
      const expiredDate = new Date(user.paidUntil)
      const daysExpired = Math.floor(
        (now - expiredDate) / (1000 * 60 * 60 * 24)
      )
      console.log(`  ${index + 1}. ${user.name} (${user.email})`)
      console.log(`     Role: ${user.role}`)
      console.log(`     Expired: ${expiredDate.toISOString()}`)
      console.log(`     Days expired: ${daysExpired}`)
      console.log('')
    })

    // Test 2: Check users expiring soon (within 7 days)
    console.log('⏰ Test 2: Checking users expiring soon...')
    const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

    const expiringSoon = await prisma.user.findMany({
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

    console.log(`Found ${expiringSoon.length} users expiring within 7 days:`)
    expiringSoon.forEach((user, index) => {
      const expiryDate = new Date(user.paidUntil)
      const daysRemaining = Math.ceil(
        (expiryDate - now) / (1000 * 60 * 60 * 24)
      )
      console.log(`  ${index + 1}. ${user.name} (${user.email})`)
      console.log(`     Expires: ${expiryDate.toISOString()}`)
      console.log(`     Days remaining: ${daysRemaining}`)
      console.log('')
    })

    // Test 3: Check active paid users
    console.log('✅ Test 3: Checking active paid users...')
    const activePaidUsers = await prisma.user.findMany({
      where: {
        role: 'PAID',
        paidUntil: {
          gt: now,
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        paidUntil: true,
      },
      orderBy: {
        paidUntil: 'desc',
      },
    })

    console.log(`Found ${activePaidUsers.length} active paid users:`)
    activePaidUsers.slice(0, 5).forEach((user, index) => {
      const expiryDate = new Date(user.paidUntil)
      const daysRemaining = Math.ceil(
        (expiryDate - now) / (1000 * 60 * 60 * 24)
      )
      console.log(`  ${index + 1}. ${user.name} (${user.email})`)
      console.log(`     Expires: ${expiryDate.toISOString()}`)
      console.log(`     Days remaining: ${daysRemaining}`)
      console.log('')
    })

    if (activePaidUsers.length > 5) {
      console.log(`  ... and ${activePaidUsers.length - 5} more active users`)
    }

    // Test 4: Check free users
    console.log('🆓 Test 4: Checking free users...')
    const freeUsers = await prisma.user.findMany({
      where: {
        role: 'FREE',
      },
      select: {
        id: true,
        name: true,
        email: true,
        paidUntil: true,
      },
    })

    console.log(`Found ${freeUsers.length} free users`)

    // Test 5: Summary statistics
    console.log('📈 Test 5: Summary Statistics')
    console.log('============================')

    const totalUsers = await prisma.user.count()
    const paidUsers = await prisma.user.count({
      where: { role: 'PAID' },
    })
    const freeUsersCount = await prisma.user.count({
      where: { role: 'FREE' },
    })
    const adminUsers = await prisma.user.count({
      where: { role: 'ADMIN' },
    })

    console.log(`Total users: ${totalUsers}`)
    console.log(`Paid users: ${paidUsers}`)
    console.log(`Free users: ${freeUsersCount}`)
    console.log(`Admin users: ${adminUsers}`)
    console.log(`Expired users: ${expiredUsers.length}`)
    console.log(`Users expiring soon: ${expiringSoon.length}`)

    // Test 6: Test the cron job endpoint (if CRON_SECRET is available)
    if (process.env.CRON_SECRET) {
      console.log('\n🔧 Test 6: Testing cron job endpoint...')
      try {
        const response = await fetch(
          `${
            process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
          }/api/cron/check-expired-users`,
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${process.env.CRON_SECRET}`,
            },
          }
        )

        if (response.ok) {
          const data = await response.json()
          console.log('✅ Cron job endpoint working:', data.message)
        } else {
          console.log('❌ Cron job endpoint failed:', response.status)
        }
      } catch (error) {
        console.log('❌ Cron job endpoint error:', error.message)
      }
    } else {
      console.log('\n⚠️  Test 6: Skipped (CRON_SECRET not set)')
    }

    console.log('\n🎉 Subscription expiry system test completed!')

    // Recommendations
    console.log('\n💡 Recommendations:')
    if (expiredUsers.length > 0) {
      console.log(
        `- ${expiredUsers.length} users need to be updated to FREE role`
      )
      console.log('  Run: node scripts/fix-expired-users.js')
    }
    if (expiringSoon.length > 0) {
      console.log(
        `- ${expiringSoon.length} users are expiring soon - consider sending notifications`
      )
    }
    if (process.env.CRON_SECRET) {
      console.log('- Set up a cron job to run daily:')
      console.log(
        `  curl -X POST -H "Authorization: Bearer ${process.env.CRON_SECRET}" ${
          process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
        }/api/cron/check-expired-users`
      )
    } else {
      console.log(
        '- Set CRON_SECRET environment variable for automated expiry checking'
      )
    }
  } catch (error) {
    console.error('❌ Error testing subscription expiry:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

// Run the test
testSubscriptionExpiry()

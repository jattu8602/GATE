#!/usr/bin/env node

/**
 * Test script for real-time subscription expiry checking
 * This script simulates a user accessing the dashboard and checks if expiry is detected
 */

const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function testRealtimeExpiry() {
  try {
    console.log('🧪 Testing Real-time Subscription Expiry System')
    console.log('===============================================\n')

    const now = new Date()
    console.log(`Current time: ${now.toISOString()}`)

    // Test 1: Find a user with expired subscription
    console.log('📊 Test 1: Finding users with expired subscriptions...')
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
      },
      take: 3, // Limit to 3 for testing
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

    if (expiredUsers.length === 0) {
      console.log('✅ No expired users found - creating a test user...')

      // Create a test user with expired subscription
      const testUser = await prisma.user.create({
        data: {
          name: 'Test Expired User',
          email: 'test-expired@example.com',
          role: 'PAID',
          paidUntil: new Date(now.getTime() - 24 * 60 * 60 * 1000), // Expired 1 day ago
        },
      })

      console.log(`Created test user: ${testUser.name} (${testUser.email})`)
      console.log(`Expired on: ${testUser.paidUntil}`)

      expiredUsers.push(testUser)
    }

    // Test 2: Simulate API calls for each expired user
    console.log('🔧 Test 2: Simulating real-time expiry checks...')

    for (const user of expiredUsers) {
      console.log(`\nChecking user: ${user.name} (${user.email})`)

      // Simulate the API call that would happen in the dashboard
      try {
        // This simulates what the /api/user/check-subscription endpoint does
        const userToCheck = await prisma.user.findUnique({
          where: { id: user.id },
        })

        if (
          userToCheck &&
          userToCheck.role === 'PAID' &&
          userToCheck.paidUntil &&
          userToCheck.paidUntil <= now
        ) {
          console.log(`  ✅ Expiry detected for user ${user.name}`)

          // Update user to FREE (simulating what the API would do)
          await prisma.user.update({
            where: { id: user.id },
            data: {
              role: 'FREE',
              paidUntil: null,
            },
          })

          console.log(`  🔄 Updated user ${user.name} from PAID to FREE`)
        } else {
          console.log(`  ℹ️  User ${user.name} is already FREE or not expired`)
        }
      } catch (error) {
        console.error(`  ❌ Error checking user ${user.name}:`, error.message)
      }
    }

    // Test 3: Verify the updates worked
    console.log('\n📈 Test 3: Verifying updates...')

    const remainingExpiredUsers = await prisma.user.count({
      where: {
        role: 'PAID',
        paidUntil: {
          lte: now,
        },
      },
    })

    console.log(`Remaining expired users: ${remainingExpiredUsers}`)

    if (remainingExpiredUsers === 0) {
      console.log('✅ All expired users have been successfully updated!')
    } else {
      console.log(`⚠️  ${remainingExpiredUsers} expired users still remain`)
    }

    // Test 4: Test the API endpoint directly (if server is running)
    console.log('\n🌐 Test 4: Testing API endpoint...')

    try {
      const response = await fetch(
        'http://localhost:3000/api/user/check-subscription',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )

      if (response.ok) {
        const data = await response.json()
        console.log('✅ API endpoint is working:', data.message)
      } else {
        console.log('❌ API endpoint failed:', response.status)
        console.log(
          '   Make sure the development server is running (npm run dev)'
        )
      }
    } catch (error) {
      console.log('❌ API endpoint error:', error.message)
      console.log(
        '   Make sure the development server is running (npm run dev)'
      )
    }

    // Test 5: Summary
    console.log('\n📊 Test 5: Final Summary')
    console.log('========================')

    const totalUsers = await prisma.user.count()
    const paidUsers = await prisma.user.count({
      where: { role: 'PAID' },
    })
    const freeUsers = await prisma.user.count({
      where: { role: 'FREE' },
    })
    const adminUsers = await prisma.user.count({
      where: { role: 'ADMIN' },
    })

    console.log(`Total users: ${totalUsers}`)
    console.log(`Paid users: ${paidUsers}`)
    console.log(`Free users: ${freeUsers}`)
    console.log(`Admin users: ${adminUsers}`)
    console.log(`Remaining expired users: ${remainingExpiredUsers}`)

    console.log('\n🎉 Real-time expiry system test completed!')

    // Cleanup test user if created
    if (
      expiredUsers.length > 0 &&
      expiredUsers[0].email === 'test-expired@example.com'
    ) {
      console.log('\n🧹 Cleaning up test user...')
      await prisma.user.delete({
        where: { id: expiredUsers[0].id },
      })
      console.log('✅ Test user cleaned up')
    }
  } catch (error) {
    console.error('❌ Error testing real-time expiry:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

// Run the test
testRealtimeExpiry()

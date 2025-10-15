import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

/**
 * Custom hook to check subscription expiry in real-time
 * This hook runs every time the user accesses the dashboard
 */
export function useSubscriptionExpiry() {
  const { data: session, update } = useSession()
  const router = useRouter()
  const [isChecking, setIsChecking] = useState(false)
  const [expiryStatus, setExpiryStatus] = useState(null)

  useEffect(() => {
    // Only check for paid users
    if (!session?.user || session.user.role !== 'PAID') {
      return
    }

    const checkSubscriptionExpiry = async () => {
      setIsChecking(true)

      try {
        // Call the subscription check API which includes real-time expiry checking
        const response = await fetch('/api/user/check-subscription', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        })

        if (response.ok) {
          const data = await response.json()
          const { user } = data

          // If user was updated due to expiry, handle it
          if (data.userUpdated) {
            console.log('Subscription expired in real-time, updating session')

            // Update the session to reflect the new role
            await update({
              ...session,
              user: {
                ...session.user,
                role: 'FREE',
                paidUntil: null,
              },
            })

            // Set expiry status
            setExpiryStatus({
              expired: true,
              message:
                'Your subscription has expired. Please renew to continue.',
            })

            // Redirect to payments page after a short delay
            setTimeout(() => {
              router.push('/dashboard/payments')
            }, 2000)

            return
          }

          // Check if subscription is expiring soon (within 7 days)
          if (
            user.daysRemaining &&
            user.daysRemaining <= 7 &&
            user.daysRemaining > 0
          ) {
            setExpiryStatus({
              expiringSoon: true,
              daysRemaining: user.daysRemaining,
              message: `Your subscription expires in ${user.daysRemaining} days.`,
            })
          } else if (user.isCurrentlyPaid) {
            setExpiryStatus({
              active: true,
              daysRemaining: user.daysRemaining,
              message: 'Your subscription is active.',
            })
          }
        }
      } catch (error) {
        console.error('Error checking subscription expiry:', error)
        setExpiryStatus({
          error: true,
          message: 'Unable to check subscription status.',
        })
      } finally {
        setIsChecking(false)
      }
    }

    // Run the check
    checkSubscriptionExpiry()

    // Set up interval to check every 5 minutes while user is active
    const interval = setInterval(checkSubscriptionExpiry, 5 * 60 * 1000)

    return () => clearInterval(interval)
  }, [session, update, router])

  return {
    isChecking,
    expiryStatus,
    session,
  }
}

/**
 * Hook specifically for dashboard pages
 * Shows expiry notifications and handles redirects
 */
export function useDashboardSubscriptionCheck() {
  const { expiryStatus, isChecking } = useSubscriptionExpiry()
  const [showNotification, setShowNotification] = useState(false)

  useEffect(() => {
    if (expiryStatus) {
      setShowNotification(true)

      // Auto-hide notification after 5 seconds for non-critical messages
      if (!expiryStatus.expired) {
        const timer = setTimeout(() => {
          setShowNotification(false)
        }, 5000)

        return () => clearTimeout(timer)
      }
    }
  }, [expiryStatus])

  const dismissNotification = () => {
    setShowNotification(false)
  }

  return {
    isChecking,
    expiryStatus,
    showNotification,
    dismissNotification,
  }
}

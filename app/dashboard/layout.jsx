'use client'

import { usePathname } from 'next/navigation'
import MainLayout from '@/components/layout/main-layout'
import { useDashboardSubscriptionCheck } from '@/hooks/useSubscriptionExpiry'
import SubscriptionExpiryNotification from '@/components/SubscriptionExpiryNotification'

export default function DashboardLayout({ children }) {
  const pathname = usePathname()
  const { isChecking, expiryStatus, showNotification, dismissNotification } =
    useDashboardSubscriptionCheck()

  // If we're on a test page, render without dashboard layout
  if (
    pathname?.startsWith('/dashboard/test/') ||
    pathname?.startsWith('/dashboard/lexia/test/')
  ) {
    return (
      <>
        {children}
        <SubscriptionExpiryNotification
          expiryStatus={expiryStatus}
          showNotification={showNotification}
          onDismiss={dismissNotification}
        />
      </>
    )
  }

  // Otherwise, render with dashboard layout
  return (
    <MainLayout isAdmin={false}>
      {children}
      <SubscriptionExpiryNotification
        expiryStatus={expiryStatus}
        showNotification={showNotification}
        onDismiss={dismissNotification}
      />
    </MainLayout>
  )
}

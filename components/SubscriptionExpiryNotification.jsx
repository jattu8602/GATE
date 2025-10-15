'use client'

import { useState, useEffect } from 'react'
import { AlertTriangle, Clock, CheckCircle, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useRouter } from 'next/navigation'

export default function SubscriptionExpiryNotification({
  expiryStatus,
  showNotification,
  onDismiss,
}) {
  const router = useRouter()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (showNotification && expiryStatus) {
      setIsVisible(true)
    } else {
      setIsVisible(false)
    }
  }, [showNotification, expiryStatus])

  if (!isVisible || !expiryStatus) {
    return null
  }

  const handleRenew = () => {
    router.push('/dashboard/payments')
  }

  const handleDismiss = () => {
    setIsVisible(false)
    onDismiss()
  }

  // Expired subscription
  if (expiryStatus.expired) {
    return (
      <div className="fixed top-4 right-4 z-50 max-w-md">
        <Card className="border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-red-800 dark:text-red-200">
                  Subscription Expired
                </h3>
                <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                  {expiryStatus.message}
                </p>
                <div className="flex space-x-2 mt-3">
                  <Button
                    onClick={handleRenew}
                    size="sm"
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    Renew Now
                  </Button>
                  <Button
                    onClick={handleDismiss}
                    variant="outline"
                    size="sm"
                    className="border-red-300 text-red-700 hover:bg-red-100"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Expiring soon
  if (expiryStatus.expiringSoon) {
    return (
      <div className="fixed top-4 right-4 z-50 max-w-md">
        <Card className="border-orange-200 bg-orange-50 dark:bg-orange-900/20 dark:border-orange-800">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-orange-800 dark:text-orange-200">
                  Subscription Expiring Soon
                </h3>
                <p className="text-sm text-orange-700 dark:text-orange-300 mt-1">
                  {expiryStatus.message}
                </p>
                <div className="flex space-x-2 mt-3">
                  <Button
                    onClick={handleRenew}
                    size="sm"
                    className="bg-orange-600 hover:bg-orange-700 text-white"
                  >
                    Extend Now
                  </Button>
                  <Button
                    onClick={handleDismiss}
                    variant="outline"
                    size="sm"
                    className="border-orange-300 text-orange-700 hover:bg-orange-100"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Active subscription (optional success message)
  // if (expiryStatus.active && expiryStatus.daysRemaining > 30) {
  //   return (
  //     <div className="fixed top-4 right-4 z-50 max-w-md">
  //       <Card className="border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800">
  //         <CardContent className="p-4">
  //           <div className="flex items-start space-x-3">
  //             <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5" />
  //             <div className="flex-1">
  //               <h3 className="font-semibold text-green-800 dark:text-green-200">
  //                 Subscription Active
  //               </h3>
  //               <p className="text-sm text-green-700 dark:text-green-300 mt-1">
  //                 {expiryStatus.message}
  //               </p>
  //               <div className="flex justify-end mt-3">
  //                 <Button
  //                   onClick={handleDismiss}
  //                   variant="outline"
  //                   size="sm"
  //                   className="border-green-300 text-green-700 hover:bg-green-100"
  //                 >
  //                   <X className="w-4 h-4" />
  //                 </Button>
  //               </div>
  //             </div>
  //           </div>
  //         </CardContent>
  //       </Card>
  //     </div>
  //   )
  // }

  return null
}

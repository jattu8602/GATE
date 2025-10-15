'use client'

import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { List, Zap } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'

export default function TestSeriesClientPage() {
  const [testSeries, setTestSeries] = useState([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    fetchTestSeries()
  }, [])

  const fetchTestSeries = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/test-series')
      if (response.ok) {
        const data = await response.json()
        const sortedData = data.sort((a, b) => {
          if (a.type === 'DAILY' && b.type !== 'DAILY') {
            return -1
          }
          if (a.type !== 'DAILY' && b.type === 'DAILY') {
            return 1
          }
          return 0
        })
        setTestSeries(sortedData)
      } else {
        toast.error('Failed to fetch test series.')
      }
    } catch (error) {
      toast.error('An error occurred while fetching test series.')
    } finally {
      setLoading(false)
    }
  }

  const handleSeriesClick = (seriesId) => {
    router.push(`/dashboard/test-series/${seriesId}`)
  }

  return (
    <div className="mt-8">
      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(9)].map((_, i) => (
            <Card
              key={i}
              className="overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 backdrop-blur"
            >
              <CardHeader className="pb-3">
                <Skeleton className="h-6 w-3/4 bg-slate-200 dark:bg-slate-700 rounded-md animate-pulse" />
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
                  <Skeleton className="h-4 w-5/6 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
                  <Skeleton className="h-4 w-2/3 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
                </div>
                <div className="flex justify-between items-center pt-2">
                  <Skeleton className="h-7 w-24 bg-slate-200 dark:bg-slate-700 rounded-full animate-pulse" />
                  <Skeleton className="h-5 w-20 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testSeries.map((series) => (
            <Card
              key={series.id}
              className={`
                group cursor-pointer overflow-hidden border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col
                ${
                  series.type === 'DAILY'
                    ? 'bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border-amber-200 hover:border-amber-300 dark:border-amber-800 dark:hover:border-amber-700 hover:shadow-amber-200/50 dark:hover:shadow-amber-900/30'
                    : 'bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 border-blue-200 hover:border-blue-300 dark:border-blue-800 dark:hover:border-blue-700 hover:shadow-blue-200/50 dark:hover:shadow-blue-900/30'
                }
              `}
              onClick={() => handleSeriesClick(series.id)}
            >
              <CardHeader className="pb-3">
                <CardTitle className="text-slate-900 dark:text-slate-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                  {series.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-3 leading-relaxed flex-grow">
                  {series.description}
                </p>
                <div className="flex justify-between items-center pt-3 mt-auto border-t border-slate-200 dark:border-slate-700">
                  <Badge
                    variant="outline"
                    className={`
                      flex items-center gap-1.5 px-3 py-1 font-medium transition-colors duration-200
                      ${
                        series.type === 'DAILY'
                          ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950/30 dark:border-amber-800 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-950/50'
                          : 'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/30 dark:border-blue-800 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-950/50'
                      }
                    `}
                  >
                    {series.type === 'DAILY' ? (
                      <Zap className="h-3.5 w-3.5" />
                    ) : (
                      <List className="h-3.5 w-3.5" />
                    )}
                    {series.type}
                  </Badge>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      {series._count.tests}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Tests
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

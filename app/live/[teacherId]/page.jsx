"use client"
import { useEffect, useState, useCallback, useRef } from 'react'
import { contentService } from '@/services/content.service'
import { Tv, RefreshCw, Wifi, WifiOff, Clock } from 'lucide-react'
import { POLL_INTERVAL } from '@/utils/constants'
import { formatDateTime } from '@/utils/formatters'

function SkeletonLive() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800" />
      <div className="h-6 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-700" />
    </div>
  )
}

export default function LivePage({ params }) {
  const { teacherId } = params
  const [content, setContent] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [online, setOnline] = useState(true)
  const intervalRef = useRef(null)

  const fetchLive = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true)
    try {
      const data = await contentService.getLiveContent(teacherId)
      setContent(data)
      setLastUpdated(new Date())
      setOnline(true)
    } catch {
      setOnline(false)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [teacherId])

  useEffect(() => {
    fetchLive()
    intervalRef.current = setInterval(() => fetchLive(true), POLL_INTERVAL)
    return () => clearInterval(intervalRef.current)
  }, [fetchLive])

  useEffect(() => {
    const handleOnline = () => setOnline(true)
    const handleOffline = () => setOnline(false)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-primary-600 p-1.5">
              <Tv className="h-5 w-5" />
            </div>
            <span className="font-bold text-lg">EduBroadcast</span>
            <span className="text-slate-500 text-sm hidden sm:block">· Live Channel</span>
          </div>
          <div className="flex items-center gap-3">
            {online ? (
              <div className="flex items-center gap-1.5 text-emerald-400 text-xs">
                <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <Wifi className="h-3.5 w-3.5" />
                <span className="hidden sm:block">Live</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-red-400 text-xs">
                <WifiOff className="h-3.5 w-3.5" />
                <span>Offline</span>
              </div>
            )}
            <button
              onClick={() => fetchLive(true)}
              disabled={refreshing}
              className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200 transition-colors text-xs rounded-lg px-2.5 py-1.5 hover:bg-slate-800"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:block">Refresh</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {lastUpdated && (
          <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-6">
            <Clock className="h-3.5 w-3.5" />
            Last updated: {lastUpdated.toLocaleTimeString()} · Auto-refreshes every 30s
          </div>
        )}

        {loading ? (
          <SkeletonLive />
        ) : content.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
            <div className="rounded-full bg-slate-800 p-6 mb-5">
              <Tv className="h-12 w-12 text-slate-500" />
            </div>
            <h2 className="text-xl font-semibold text-slate-300 mb-2">No content available</h2>
            <p className="text-slate-500 text-sm max-w-xs">
              There is no active broadcast at the moment. Please check back later.
            </p>
            <div className="mt-6 flex items-center gap-2 text-slate-600 text-xs">
              <div className="h-1.5 w-1.5 rounded-full bg-slate-600 animate-pulse" />
              Auto-refreshing every 30 seconds
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div>
              <h2 className="text-lg font-semibold text-slate-300 mb-4">
                Currently Broadcasting
                <span className="ml-2 text-sm font-normal text-slate-500">({content.length} item{content.length !== 1 ? 's' : ''})</span>
              </h2>
            </div>
            {content.map((item) => (
              <div key={item.id} className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden">
                {/* Image */}
                <div className="relative w-full bg-slate-800 max-h-[420px] overflow-hidden">
                  <img
                    src={item.fileUrl}
                    alt={item.title}
                    className="w-full object-contain max-h-[420px]"
                    onError={(e) => {
                      e.target.parentElement.innerHTML = '<div class="flex items-center justify-center h-48 text-slate-600"><span>Preview unavailable</span></div>'
                    }}
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-emerald-500/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-white">
                    <div className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                    LIVE
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-50">{item.title}</h3>
                      <div className="flex items-center gap-3 mt-1 text-sm text-slate-400">
                        <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-medium">{item.subject}</span>
                        <span>by {item.teacherName}</span>
                      </div>
                    </div>
                    <div className="text-right text-xs text-slate-500">
                      <p>Until {formatDateTime(item.endTime)}</p>
                      {item.rotationDuration && <p className="mt-0.5">Rotation: {item.rotationDuration} min</p>}
                    </div>
                  </div>
                  {item.description && (
                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">{item.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

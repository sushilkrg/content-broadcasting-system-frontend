"use client"
import { useEffect, useState, useCallback } from 'react'
import { useAuth } from '@/context/AuthContext'
import { contentService } from '@/services/content.service'
import Navbar from '@/components/shared/Navbar'
import StatsCard from '@/components/shared/StatsCard'
import StatusBadge from '@/components/shared/StatusBadge'
import ScheduleBadge from '@/components/shared/ScheduleBadge'
import EmptyState from '@/components/shared/EmptyState'
import { SkeletonStats, SkeletonTable } from '@/components/shared/SkeletonCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Clock, CheckCircle2, XCircle, Upload, FileText } from 'lucide-react'
import { formatDateTime } from '@/utils/formatters'
import Link from 'next/link'

export default function TeacherDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [recent, setRecent] = useState([])
  const [loadingStats, setLoadingStats] = useState(true)
  const [loadingRecent, setLoadingRecent] = useState(true)

  const fetchData = useCallback(async () => {
    if (!user) return
    try {
      const [s, content] = await Promise.all([
        contentService.getMyStats(user.id),
        contentService.getMyContent(user.id),
      ])
      setStats(s)
      setRecent(content.slice(0, 5))
    } catch {
      // silent — skeleton stays
    } finally {
      setLoadingStats(false)
      setLoadingRecent(false)
    }
  }, [user])

  useEffect(() => { fetchData() }, [fetchData])

  return (
    <div className="flex flex-col flex-1">
      <Navbar title="Dashboard" />
      <div className="p-4 sm:p-6 space-y-5 sm:space-y-6 animate-fade-in">

        {/* Welcome */}
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50">
            Welcome back, {user?.name?.split(' ')[0]} 👋
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Here's an overview of your content
          </p>
        </div>

        {/* Stats */}
        {loadingStats ? <SkeletonStats /> : (
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
            <StatsCard title="Total Uploaded" value={stats?.total}    icon={FileText}      color="primary" />
            <StatsCard title="Pending"         value={stats?.pending}  icon={Clock}         color="amber" />
            <StatsCard title="Approved"        value={stats?.approved} icon={CheckCircle2}  color="emerald" />
            <StatsCard title="Rejected"        value={stats?.rejected} icon={XCircle}       color="red" />
          </div>
        )}

        {/* Recent content */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3 px-4 sm:px-6">
            <CardTitle className="text-sm sm:text-base">Recent Content</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/teacher/my-content">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="px-4 sm:px-6">
            {loadingRecent ? (
              <SkeletonTable rows={3} />
            ) : recent.length === 0 ? (
              <EmptyState title="No content yet" description="Upload your first content to get started" icon={Upload} />
            ) : (
              <div className="space-y-2 sm:space-y-3">
                {recent.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-700 shrink-0">
                      <img src={item.fileUrl} alt={item.title} className="h-full w-full object-cover"
                        onError={(e) => { e.target.style.display = 'none' }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">{item.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{item.subject} · {formatDateTime(item.createdAt)}</p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-end sm:items-center gap-1 sm:gap-2 shrink-0">
                      <StatusBadge status={item.status} />
                      <span className="hidden sm:block"><ScheduleBadge startTime={item.startTime} endTime={item.endTime} /></span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-4 sm:p-6 flex items-center gap-4">
              <div className="rounded-xl bg-primary-50 dark:bg-primary-900/20 p-3 shrink-0">
                <Upload className="h-5 w-5 sm:h-6 sm:w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-slate-800 dark:text-slate-100 text-sm sm:text-base">Upload Content</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 hidden sm:block">Add new educational material</p>
              </div>
              <Button size="sm" asChild className="shrink-0">
                <Link href="/teacher/upload">Upload</Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-4 sm:p-6 flex items-center gap-4">
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-900/20 p-3 shrink-0">
                <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-slate-800 dark:text-slate-100 text-sm sm:text-base">My Content</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 hidden sm:block">View all your uploads</p>
              </div>
              <Button size="sm" variant="outline" asChild className="shrink-0">
                <Link href="/teacher/my-content">View</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

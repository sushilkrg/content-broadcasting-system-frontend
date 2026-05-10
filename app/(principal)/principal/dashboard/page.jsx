"use client"
import { useEffect, useState, useCallback } from 'react'
import { useAuth } from '@/context/AuthContext'
import { contentService } from '@/services/content.service'
import Navbar from '@/components/shared/Navbar'
import StatsCard from '@/components/shared/StatsCard'
import StatusBadge from '@/components/shared/StatusBadge'
import EmptyState from '@/components/shared/EmptyState'
import { SkeletonStats, SkeletonTable } from '@/components/shared/SkeletonCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react'
import { formatDateTime } from '@/utils/formatters'
import Link from 'next/link'

export default function PrincipalDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [recent, setRecent] = useState([])
  const [loadingStats, setLoadingStats] = useState(true)
  const [loadingRecent, setLoadingRecent] = useState(true)

  const fetchData = useCallback(async () => {
    try {
      const [s, all] = await Promise.all([contentService.getAllStats(), contentService.getAllContent()])
      setStats(s)
      setRecent(all.slice(0, 8))
    } catch { } finally {
      setLoadingStats(false); setLoadingRecent(false)
    }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  return (
    <div className="flex flex-col flex-1">
      <Navbar title="Principal Dashboard" />
      <div className="p-4 sm:p-6 space-y-5 sm:space-y-6 animate-fade-in">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50">Welcome, {user?.name} 👋</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Review and manage all uploaded content</p>
        </div>

        {loadingStats ? <SkeletonStats /> : (
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
            <StatsCard title="Total Content"  value={stats?.total}    icon={FileText}      color="primary" />
            <StatsCard title="Pending Review" value={stats?.pending}  icon={Clock}         color="amber" />
            <StatsCard title="Approved"        value={stats?.approved} icon={CheckCircle2}  color="emerald" />
            <StatsCard title="Rejected"        value={stats?.rejected} icon={XCircle}       color="red" />
          </div>
        )}

        {/* Pending alert */}
        {!loadingStats && stats?.pending > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 px-4 py-3">
            <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 hidden sm:block" />
            <p className="text-sm text-amber-800 dark:text-amber-300 flex-1">
              <span className="font-semibold">{stats.pending} item{stats.pending !== 1 ? 's' : ''}</span> awaiting your review.
            </p>
            <Button size="sm" variant="outline" asChild className="shrink-0 w-full sm:w-auto border-amber-300 text-amber-700 hover:bg-amber-100 dark:border-amber-700 dark:text-amber-400">
              <Link href="/principal/approvals">Review now</Link>
            </Button>
          </div>
        )}

        {/* Recent content */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3 px-4 sm:px-6">
            <CardTitle className="text-sm sm:text-base">Recent Submissions</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/principal/all-content">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="px-2 sm:px-6">
            {loadingRecent ? <SkeletonTable rows={5} /> : recent.length === 0 ? (
              <EmptyState title="No content yet" description="No content has been submitted." icon={FileText} />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[480px]">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800">
                      <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Title</th>
                      <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 dark:text-slate-400 hidden sm:table-cell">Teacher</th>
                      <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Subject</th>
                      <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Status</th>
                      <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 dark:text-slate-400 hidden md:table-cell">Uploaded</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recent.map((item) => (
                      <tr key={item.id} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                        <td className="py-2.5 px-3 font-medium text-slate-800 dark:text-slate-200 max-w-[140px] truncate">{item.title}</td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-400 hidden sm:table-cell">{item.teacherName}</td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-400">{item.subject}</td>
                        <td className="py-2.5 px-3"><StatusBadge status={item.status} /></td>
                        <td className="py-2.5 px-3 text-slate-500 dark:text-slate-400 hidden md:table-cell text-xs">{formatDateTime(item.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

"use client"
import { useEffect, useState, useCallback, useMemo } from 'react'
import { useAuth } from '@/context/AuthContext'
import { contentService } from '@/services/content.service'
import Navbar from '@/components/shared/Navbar'
import StatusBadge from '@/components/shared/StatusBadge'
import ScheduleBadge from '@/components/shared/ScheduleBadge'
import EmptyState from '@/components/shared/EmptyState'
import Pagination from '@/components/shared/Pagination'
import { SkeletonTable } from '@/components/shared/SkeletonCard'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FileText, Search, AlertCircle } from 'lucide-react'
import { formatDateTime } from '@/utils/formatters'
import { ITEMS_PER_PAGE } from '@/utils/constants'

export default function MyContentPage() {
  const { user } = useAuth()
  const [content, setContent] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)

  const fetchContent = useCallback(async () => {
    if (!user) return
    setLoading(true); setError(null)
    try {
      setContent(await contentService.getMyContent(user.id))
    } catch (err) {
      setError(err.message || 'Failed to load content.')
    } finally { setLoading(false) }
  }, [user])

  useEffect(() => { fetchContent() }, [fetchContent])

  const filtered = useMemo(() => content.filter((c) => {
    const matchSearch = !search || c.title.toLowerCase().includes(search.toLowerCase()) || c.subject.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || c.status === statusFilter
    return matchSearch && matchStatus
  }), [content, search, statusFilter])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
  useEffect(() => { setPage(1) }, [search, statusFilter])

  return (
    <div className="flex flex-col flex-1">
      <Navbar title="My Content" />
      <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 animate-fade-in">

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input placeholder="Search title or subject…" className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {loading ? <SkeletonTable rows={6} /> : error ? (
          <Card><CardContent className="p-8 text-center text-red-500 flex items-center justify-center gap-2">
            <AlertCircle className="h-5 w-5" />{error}
          </CardContent></Card>
        ) : paginated.length === 0 ? (
          <EmptyState title="No content found"
            description={search || statusFilter !== 'all' ? 'Try adjusting your filters' : 'Upload your first content to get started'}
            icon={FileText} />
        ) : (
          <>
            <div className="space-y-3">
              {paginated.map((item) => (
                <Card key={item.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex gap-3">
                      <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                        <img src={item.fileUrl} alt={item.title} className="h-full w-full object-cover"
                          onError={(e) => { e.target.style.display = 'none' }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-start gap-1.5 sm:gap-2 mb-1">
                          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50 truncate max-w-full">{item.title}</h3>
                          <StatusBadge status={item.status} />
                          <span className="hidden sm:block"><ScheduleBadge startTime={item.startTime} endTime={item.endTime} /></span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{item.subject}</p>
                        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-4 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                          <span className="truncate">Start: {formatDateTime(item.startTime)}</span>
                          <span className="truncate">End: {formatDateTime(item.endTime)}</span>
                        </div>
                        {item.status === 'rejected' && item.rejectionReason && (
                          <div className="mt-2 flex items-start gap-1.5 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 px-3 py-2">
                            <AlertCircle className="h-3.5 w-3.5 text-red-500 mt-0.5 shrink-0" />
                            <p className="text-xs text-red-700 dark:text-red-400">{item.rejectionReason}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>
    </div>
  )
}

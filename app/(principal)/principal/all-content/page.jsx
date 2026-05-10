"use client"
import { useEffect, useState, useCallback, useMemo } from 'react'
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
import { List, Search, AlertCircle } from 'lucide-react'
import { formatDateTime } from '@/utils/formatters'
import { ITEMS_PER_PAGE } from '@/utils/constants'

export default function AllContentPage() {
  const [content, setContent] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)

  const fetchAll = useCallback(async () => {
    setLoading(true); setError(null)
    try { setContent(await contentService.getAllContent()) }
    catch (err) { setError(err.message || 'Failed to load content.') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchAll() }, [fetchAll])

  const filtered = useMemo(() => content.filter((c) => {
    const q = search.toLowerCase()
    const matchSearch = !search || c.title.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q) || c.teacherName.toLowerCase().includes(q)
    const matchStatus = statusFilter === 'all' || c.status === statusFilter
    return matchSearch && matchStatus
  }), [content, search, statusFilter])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
  useEffect(() => { setPage(1) }, [search, statusFilter])

  return (
    <div className="flex flex-col flex-1">
      <Navbar title="All Content" />
      <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50">All Content</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {loading ? '…' : `${filtered.length} of ${content.length} items`}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input placeholder="Search title, subject or teacher…" className="pl-9"
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {loading ? <SkeletonTable rows={8} /> : error ? (
          <Card><CardContent className="p-8 text-center text-red-500 flex items-center justify-center gap-2">
            <AlertCircle className="h-5 w-5" />{error}
          </CardContent></Card>
        ) : paginated.length === 0 ? (
          <EmptyState title="No results" description="Try adjusting your search or filters" icon={List} />
        ) : (
          <>
            <Card>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[500px]">
                  <thead className="border-b border-slate-100 dark:border-slate-800">
                    <tr>
                      <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-slate-500 dark:text-slate-400">Content</th>
                      <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-slate-500 dark:text-slate-400 hidden sm:table-cell">Teacher</th>
                      <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-slate-500 dark:text-slate-400">Status</th>
                      <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-slate-500 dark:text-slate-400 hidden md:table-cell">Schedule</th>
                      <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-slate-500 dark:text-slate-400 hidden lg:table-cell">Uploaded</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginated.map((item) => (
                      <tr key={item.id} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                        <td className="py-3 px-3 sm:px-4">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                              <img src={item.fileUrl} alt={item.title} className="h-full w-full object-cover"
                                onError={(e) => { e.target.style.display = 'none' }} />
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-slate-800 dark:text-slate-200 truncate max-w-[120px] sm:max-w-[160px]">{item.title}</p>
                              <p className="text-xs text-slate-500 dark:text-slate-400">{item.subject}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 sm:px-4 text-slate-600 dark:text-slate-400 hidden sm:table-cell text-xs sm:text-sm">{item.teacherName}</td>
                        <td className="py-3 px-3 sm:px-4"><StatusBadge status={item.status} /></td>
                        <td className="py-3 px-3 sm:px-4 hidden md:table-cell"><ScheduleBadge startTime={item.startTime} endTime={item.endTime} /></td>
                        <td className="py-3 px-3 sm:px-4 text-xs text-slate-500 dark:text-slate-400 hidden lg:table-cell">{formatDateTime(item.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>
    </div>
  )
}

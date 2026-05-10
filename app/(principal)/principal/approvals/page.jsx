"use client"
import { useEffect, useState, useCallback } from 'react'
import { useAuth } from '@/context/AuthContext'
import { contentService } from '@/services/content.service'
import { approvalService } from '@/services/approval.service'
import { useToast } from '@/hooks/useToast'
import Navbar from '@/components/shared/Navbar'
import EmptyState from '@/components/shared/EmptyState'
import RejectModal from '@/components/principal/RejectModal'
import { SkeletonTable } from '@/components/shared/SkeletonCard'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, XCircle, CheckSquare, Clock, AlertCircle, Loader2 } from 'lucide-react'
import { formatDateTime } from '@/utils/formatters'

export default function ApprovalsPage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [content, setContent] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [rejectTarget, setRejectTarget] = useState(null)
  const [actionLoading, setActionLoading] = useState(null)

  const fetchPending = useCallback(async () => {
    setLoading(true); setError(null)
    try { setContent(await contentService.getPendingContent()) }
    catch (err) { setError(err.message || 'Failed to load pending content.') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchPending() }, [fetchPending])

  const handleApprove = async (item) => {
    setActionLoading(item.id)
    try {
      await approvalService.approveContent(item.id, user.name)
      setContent((prev) => prev.filter((c) => c.id !== item.id))
      toast({ title: 'Content approved!', description: `"${item.title}" is now live.`, variant: 'success' })
    } catch (err) {
      toast({ title: 'Failed to approve', description: err.message, variant: 'destructive' })
    } finally { setActionLoading(null) }
  }

  const handleReject = async (reason) => {
    if (!rejectTarget) return
    setActionLoading(rejectTarget.id)
    try {
      await approvalService.rejectContent(rejectTarget.id, reason)
      setContent((prev) => prev.filter((c) => c.id !== rejectTarget.id))
      toast({ title: 'Content rejected', description: `"${rejectTarget.title}" has been rejected.` })
      setRejectTarget(null)
    } catch (err) {
      toast({ title: 'Failed to reject', description: err.message, variant: 'destructive' })
    } finally { setActionLoading(null) }
  }

  return (
    <div className="flex flex-col flex-1">
      <Navbar title="Pending Approvals" />
      <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50">Pending Approvals</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Review and approve or reject submitted content</p>
          </div>
          {!loading && (
            <Badge variant="warning" className="text-sm px-3 py-1 self-start sm:self-auto">
              <Clock className="h-3.5 w-3.5 mr-1" />{content.length} pending
            </Badge>
          )}
        </div>

        {loading ? <SkeletonTable rows={4} /> : error ? (
          <Card><CardContent className="p-8 text-center text-red-500 flex items-center justify-center gap-2">
            <AlertCircle className="h-5 w-5" />{error}
          </CardContent></Card>
        ) : content.length === 0 ? (
          <EmptyState title="All caught up!" description="No content pending approval right now." icon={CheckSquare} />
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {content.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-5">
                  {/* Mobile: stacked layout. Desktop: side by side */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Preview */}
                    <div className="h-40 sm:h-24 sm:w-24 w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                      <img src={item.fileUrl} alt={item.title} className="h-full w-full object-cover"
                        onError={(e) => { e.target.style.display = 'none' }} />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-slate-900 dark:text-slate-50 truncate">{item.title}</h3>
                      <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-1 text-xs text-slate-500 dark:text-slate-400">
                        <span><span className="font-medium">Subject:</span> {item.subject}</span>
                        <span><span className="font-medium">Teacher:</span> {item.teacherName}</span>
                        <span className="hidden sm:inline"><span className="font-medium">Submitted:</span> {formatDateTime(item.createdAt)}</span>
                      </div>
                      {item.description && (
                        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{item.description}</p>
                      )}
                      <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <span>Start: {formatDateTime(item.startTime)}</span>
                        <span>End: {formatDateTime(item.endTime)}</span>
                      </div>

                      {/* Actions — inline on desktop, full-width row on mobile */}
                      <div className="flex flex-row gap-2 mt-3 sm:hidden">
                        <Button variant="success" size="sm" onClick={() => handleApprove(item)}
                          disabled={!!actionLoading} className="flex-1 gap-1.5">
                          {actionLoading === item.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                          Approve
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => setRejectTarget(item)}
                          disabled={!!actionLoading} className="flex-1 gap-1.5 text-red-600 border-red-200 hover:bg-red-50 dark:text-red-400 dark:border-red-800">
                          <XCircle className="h-3.5 w-3.5" />Reject
                        </Button>
                      </div>
                    </div>

                    {/* Actions — right column on desktop */}
                    <div className="hidden sm:flex flex-col gap-2 shrink-0">
                      <Button variant="success" size="sm" onClick={() => handleApprove(item)}
                        disabled={!!actionLoading} className="gap-1.5">
                        {actionLoading === item.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                        Approve
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => setRejectTarget(item)}
                        disabled={!!actionLoading} className="gap-1.5 text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-900/20">
                        <XCircle className="h-3.5 w-3.5" />Reject
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <RejectModal open={!!rejectTarget} onClose={() => setRejectTarget(null)} onConfirm={handleReject}
        contentTitle={rejectTarget?.title} loading={actionLoading === rejectTarget?.id} />
    </div>
  )
}

"use client"
import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Loader2, XCircle } from 'lucide-react'

export default function RejectModal({ open, onClose, onConfirm, contentTitle, loading }) {
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')

  const handleConfirm = () => {
    if (!reason.trim()) { setError('Rejection reason is required.'); return }
    if (reason.trim().length < 10) { setError('Please provide a more descriptive reason (min 10 characters).'); return }
    onConfirm(reason.trim())
  }

  const handleClose = () => {
    setReason('')
    setError('')
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="rounded-full bg-red-100 dark:bg-red-900/30 p-2">
              <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
            </div>
            <DialogTitle>Reject Content</DialogTitle>
          </div>
          <DialogDescription>
            You are rejecting: <span className="font-medium text-slate-700 dark:text-slate-300">"{contentTitle}"</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-1.5 py-2">
          <Label htmlFor="reason">Rejection Reason <span className="text-red-500">*</span></Label>
          <Textarea
            id="reason"
            placeholder="Explain why this content is being rejected…"
            rows={4}
            value={reason}
            onChange={(e) => { setReason(e.target.value); setError('') }}
            className={error ? 'border-red-400' : ''}
          />
          {error && <p className="text-xs text-red-500">{error}</p>}
          <p className="text-xs text-slate-500 dark:text-slate-400">This reason will be visible to the teacher.</p>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose} disabled={loading}>Cancel</Button>
          <Button variant="destructive" onClick={handleConfirm} disabled={loading}>
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Rejecting…</> : 'Reject Content'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

import { Card, CardContent } from '@/components/ui/card'

export function SkeletonCard() {
  return (
    <Card>
      <CardContent className="p-4 sm:p-6 space-y-3">
        <div className="h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
        <div className="h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
        <div className="h-3 w-2/3 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
      </CardContent>
    </Card>
  )
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-3 sm:gap-4 items-center p-3 sm:p-4 rounded-lg border border-slate-100 dark:border-slate-800">
          <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg bg-slate-200 dark:bg-slate-700 animate-pulse shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-1/3 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
            <div className="h-3 w-1/4 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
          </div>
          <div className="h-6 w-14 sm:w-16 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse" />
        </div>
      ))}
    </div>
  )
}

export function SkeletonStats() {
  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Card key={i}>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="h-3 w-16 sm:w-20 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
                <div className="h-7 sm:h-8 w-10 sm:w-12 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
              </div>
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-slate-200 dark:bg-slate-700 animate-pulse" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

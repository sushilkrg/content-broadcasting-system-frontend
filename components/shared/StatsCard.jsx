import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export default function StatsCard({ title, value, icon: Icon, color = 'primary', loading = false }) {
  const colorMap = {
    primary: 'bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400',
    amber:   'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400',
    emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400',
    red:     'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400',
  }

  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 truncate">{title}</p>
            {loading ? (
              <div className="mt-1.5 sm:mt-2 h-7 sm:h-8 w-12 sm:w-16 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
            ) : (
              <p className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">{value ?? 0}</p>
            )}
          </div>
          <div className={cn('rounded-xl p-2.5 sm:p-3 shrink-0 ml-2', colorMap[color])}>
            <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

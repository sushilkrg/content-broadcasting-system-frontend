"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useSidebar } from '@/context/SidebarContext'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard, Upload, FileText, CheckSquare,
  List, Tv, LogOut, X,
} from 'lucide-react'

const teacherLinks = [
  { href: '/teacher/dashboard',   label: 'Dashboard',     icon: LayoutDashboard },
  { href: '/teacher/upload',      label: 'Upload Content', icon: Upload },
  { href: '/teacher/my-content',  label: 'My Content',    icon: FileText },
]

const principalLinks = [
  { href: '/principal/dashboard',   label: 'Dashboard',  icon: LayoutDashboard },
  { href: '/principal/approvals',   label: 'Approvals',  icon: CheckSquare },
  { href: '/principal/all-content', label: 'All Content', icon: List },
]

function SidebarInner({ role }) {
  const pathname = usePathname()
  const { logout, user } = useAuth()
  const { close } = useSidebar()
  const links = role === 'teacher' ? teacherLinks : principalLinks

  return (
    <aside className="flex flex-col h-full w-64 bg-slate-900 dark:bg-slate-950 text-white">
      {/* Brand + close button (close only visible on mobile) */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-slate-700/50 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="rounded-lg bg-primary-600 p-1.5">
            <Tv className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">EduBroadcast</span>
        </div>
        {/* Close button — only on mobile */}
        <button
          onClick={close}
          className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* User info */}
      <div className="px-4 py-4 border-b border-slate-700/50 shrink-0">
        <div className="flex items-center gap-3 rounded-lg bg-slate-800 px-3 py-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-600 text-sm font-semibold uppercase">
            {user?.name?.[0] || '?'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-slate-400 capitalize">{role}</p>
          </div>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              onClick={close}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                active
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-slate-700/50 shrink-0">
        <button
          onClick={() => { close(); logout() }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-red-600/20 hover:text-red-400 transition-colors"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          Sign Out
        </button>
      </div>
    </aside>
  )
}

export default function Sidebar({ role }) {
  const { open, close } = useSidebar()

  return (
    <>
      {/* ── DESKTOP: always visible, static ── */}
      <div className="hidden lg:flex lg:flex-col lg:w-64 lg:min-h-screen lg:shrink-0">
        <SidebarInner role={role} />
      </div>

      {/* ── MOBILE: overlay drawer ── */}
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden',
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        onClick={close}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex flex-col w-64 shadow-2xl transition-transform duration-300 ease-in-out lg:hidden',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <SidebarInner role={role} />
      </div>
    </>
  )
}

import { AuthProvider } from '@/context/AuthContext'
import { Toaster } from '@/components/ui/toaster'

export default function AuthGroupLayout({ children }) {
  return (
    <AuthProvider>
      {children}
      <Toaster />
    </AuthProvider>
  )
}

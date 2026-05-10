import { MOCK_USERS } from '@/lib/mockData'
import { sleep } from '@/utils/formatters'

export const authService = {
  async login({ email, password }) {
    await sleep(700)
    const user = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    )
    if (!user) {
      throw new Error('Invalid email or password. Please try again.')
    }
    const { password: _, ...safeUser } = user
    return safeUser
  },

  async logout() {
    await sleep(200)
    return { success: true }
  },

  async getMe(token) {
    await sleep(300)
    const user = MOCK_USERS.find((u) => u.token === token)
    if (!user) throw new Error('Invalid session. Please log in again.')
    const { password: _, ...safeUser } = user
    return safeUser
  },
}

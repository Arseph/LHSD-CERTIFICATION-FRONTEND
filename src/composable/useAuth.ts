import api from '@/plugins/axios'
import { ref } from 'vue'
export function useAuth() {
  const user = ref<any>(null)
  const loggedIn = ref(false)
  const loading = ref(true)

  async function checkAuth() {
    try {
      const { data } = await api.get('/auth/status')
      loggedIn.value = data.logged_in
      user.value = data.user
    } catch (error) {
      loggedIn.value = false
      user.value = null
    } finally {
      loading.value = false
    }
  }

  return { user, loggedIn, loading, checkAuth }
}

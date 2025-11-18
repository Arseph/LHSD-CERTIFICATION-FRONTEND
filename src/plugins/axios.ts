import axios from 'axios'
import Cookies from 'js-cookie'

const api = axios.create({
  baseURL: 'http://10.10.122.29:8000/api/',
  withCredentials: true,
  headers: {
    'Content-Type': 'multipart/form-data',
  }
})

api.interceptors.request.use(config => {
  const token = Cookies.get('@*!?tk')
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`
  }
  return config
})

export default api

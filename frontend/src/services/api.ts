import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || ''
const API_KEY = import.meta.env.VITE_API_KEY || 'dev-key'

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'X-Api-Key': API_KEY },
})

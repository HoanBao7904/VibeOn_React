import type { getHistoryLikes } from '~/types/likes.type'
import { http } from '~/utils/http'

export interface BookParams {
  page?: number
  limit?: number
}

const apiBooks = {
  getHistoryBooks(params: BookParams) {
    return http.get<getHistoryLikes>('/bookmarks/history', { params })
  }
}

export default apiBooks

import type { getHistoryLikes } from '~/types/likes.type'
import { http } from '~/utils/http'

export interface LikeParams {
  page?: number
  limit?: number
}

const apiLikes = {
  getHistoryLikes(params: LikeParams) {
    return http.get<getHistoryLikes>('/likes/history', { params })
  }
}

export default apiLikes

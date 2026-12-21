import type { GetTweetList } from '~/types/tweets.type'
import { http } from '~/utils/http'

export interface LikeParams {
  page?: number
  limit?: number
}

const apiLikes = {
  getHistoryLikes(params: LikeParams) {
    return http.get<GetTweetList>('/likes/history', { params })
  }
}

export default apiLikes

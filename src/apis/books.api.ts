import type { GetTweetList } from '~/types/tweets.type'
import { http } from '~/utils/http'

export interface BookParams {
  page?: number
  limit?: number
}

const apiBooks = {
  getHistoryBooks(params: BookParams) {
    return http.get<GetTweetList>('/bookmarks/history', { params })
  }
}

export default apiBooks

import type { GetTweetList } from '~/types/tweets.type'
import { http } from '~/utils/http'

export interface BookParams {
  page?: number
  limit?: number
}

const apiBooks = {
  getHistoryBooks(params: BookParams) {
    return http.get<GetTweetList>('/bookmarks/history', { params })
  },
  bookMarkTweet(tweet_id: string) {
    return http.post('/bookmarks/', { tweet_id })
  },
  unBookMarkTweet(tweet_id: string) {
    return http.delete(`/bookmarks/tweets/${tweet_id}`)
  },
  unBookMarkId(tweet_id: string) {
    return http.post(`/bookmarks/${tweet_id}`)
  }
}

export default apiBooks

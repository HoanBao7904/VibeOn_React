import type { GetTweetList } from '~/types/tweets.type'
import type { SuccessReponseApi } from '~/types/utils.type'
import { http } from '~/utils/http'

export interface LikeParams {
  page?: number
  limit?: number
}

const apiLikes = {
  getHistoryLikes(params: LikeParams) {
    return http.get<GetTweetList>('/likes/history', { params })
  },
  likeTweet(tweet_id: string) {
    return http.post<SuccessReponseApi<{ _id: string; user_id: string; tweet_id: string; created_at: string }>>(
      '/likes',
      { tweet_id }
    )
  },
  unLikeTweet(tweet_id: string) {
    return http.delete<SuccessReponseApi<{ _id: string; user_id: string; tweet_id: string; created_at: string }>>(
      `/likes/tweets/${tweet_id}`
    )
  }
}

export default apiLikes

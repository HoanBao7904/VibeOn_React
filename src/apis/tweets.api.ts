import { TweetType } from '~/types/enum.type'
import type { BodyCreateTweet, CreateTweet, getHistoryPost, GetNewFeeds } from '~/types/tweets.type'
import type { ParamsConfig } from '~/types/utils.type'
import { http } from '~/utils/http'

const tweetsApi = {
  createTweet(body: BodyCreateTweet) {
    return http.post<CreateTweet>('/tweets', body)
  },
  getNewFeeds(params: ParamsConfig) {
    return http.get<GetNewFeeds>('/tweets/newsfeed', { params })
  },
  getHistoryPost(params: ParamsConfig) {
    return http.get<getHistoryPost>('tweets/history-post', { params })
  },
  retweet(parent_id: string) {
    return http.post('/tweets/retweet', {
      parent_id,
      type: TweetType.Retweet,
      content: '',
      hashtags: [],
      mentions: [],
      medias: []
    })
  },

  unRetweet(parent_id: string) {
    return http.delete('/tweets/retweet', {
      data: { parent_id }
    })
  }
}

export default tweetsApi

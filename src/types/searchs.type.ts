import type { SuccessReponseApi } from './utils.type'
import type { TweetItem } from './tweets.type'

// Kế thừa toàn bộ trường của TweetItem, nhưng ghi đè lại 2 trường bị lệch kiểu
export interface SearchTweetItem extends Omit<TweetItem, 'hashtags' | 'mentions'> {
  hashtags: {
    _id: string
    name: string
    created_at: string
  }[]
  mentions: {
    _id: string
    name: string
    username: string
    email: string
  }[]
}

export type searchHashtagsResponse = SuccessReponseApi<{ name: string }[]>
export type searchMetionsResponse = SuccessReponseApi<
  { _id: string; name: string; username: string; avatar: string; is_followed: boolean }[]
>
export interface ParamsAdvenced {
  content: string
  page: string | number
  limit: string | number
  media_type?: string
  people_follow?: string
}

export interface SearchAdvencedItem {
  _id: string
  user_id: string
  type: number
  audience: number
  content: string
  parent_id: string | null
  hashtags: { _id: string; name: string; created_at: string }[]
  mentions: { _id: string; name: string; username: string; email: string }[]
  medias: { url: string; type: number }[]
  guest_views: number
  user_views: number
  created_at: string
  updated_at: string
  user: {
    _id: string
    name: string
    email: string
    created_at: string
    updated_at: string
    verify: number
    bio: string
    location: string
    website: string
    username: string
    avatar: string
    cover_photo: string
  }
  bookmarks: number
  likes: number
  retweetCount: number
  CommentCount: number
  QuoteCount: number
}

export interface SearchAdvancedResponse {
  message: string
  result: {
    tweets: SearchAdvencedItem[]
    page: number
    limit: number
    total: number
    total_page: number
  }
}

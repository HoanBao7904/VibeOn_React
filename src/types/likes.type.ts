import type { SuccessReponseApi } from './utils.type'

export interface itemLike {
  tweets: {
    _id: string
    user_id: string
    type: number
    audience: number
    content: string
    parent_id: null
    hashtags: string[]
    mentions: string[]
    medias: {
      url: string
      type: number
    }[]
    guest_views: number
    user_views: number
    like_count: number
    bookmark_count: number
    comment_count: number
    created_at: string
    updated_at: string
  }
  author: {
    _id: string
    name: string
    username: string
    avatar: string
  }
  bookmarked_at?: string
  liked_at?: string
}

interface likeResults {
  tweets: itemLike[]
  limit: number
  page: number
  total: number
  total_page: number
}

export type getHistoryLikes = SuccessReponseApi<likeResults>

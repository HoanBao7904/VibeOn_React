import type { SuccessReponseApi } from './utils.type'

export interface FollowUser {
  _id: string
  name: string
  username: string
  bio: string
  avatar: string
  is_following: boolean
}

// 1 phần tử trong mảng result của API
export interface Follow {
  following: FollowUser
}

export interface responseFollow {
  message: string
}

export interface RandomAcount {
  _id: string
  name: string
  email: string
  date_of_birth: string
  created_at: string
  updated_at: string
  verify: number
  twitter_circle: never[]
  bio: string
  location: string
  website: string
  username: string
  avatar: string
  cover_photo: string
}

export type FollowResponse = SuccessReponseApi<Follow[]>

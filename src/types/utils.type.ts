import type { InternalAxiosRequestConfig } from 'axios'
import type { MediaTypeParams, PeopleFollowParam } from './enum.type'

export interface SuccessReponseApi1<T> {
  message: string
  result: T // required
}

export interface SuccessReponseApi<Data> {
  message: string
  result?: Data
  page?: number
  limit?: number
  total?: number
  data?: Data
  total_page?: number
  totalFollower?: number
  totalFollowing?: number
  media_type?: MediaTypeParams
}

export interface ParamsConfig {
  page?: number | string
  limit?: number | string //limit là số hiển thị items
  q?: string
  people_follow?: PeopleFollowParam
  media_type?: MediaTypeParams
  content?: string
}

export interface RetryableConfig extends InternalAxiosRequestConfig {
  hasRetried?: boolean
}

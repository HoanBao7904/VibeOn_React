export interface GetNotifacations {
  notifications: {
    _id: string
    type: string
    read: boolean
    created_at: string
    sender: {
      _id: string
      name: string
      username: string
      avatar: string
    }
    tweet: {
      _id: string
      content: string
    }
  }[]
  limit: number
  page: number
  total_page: number
}

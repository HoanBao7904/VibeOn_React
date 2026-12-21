// Audience
export const TweetAudience = {
  Everyone: 0,
  TwitterCircle: 1
} as const

export type TweetAudience = (typeof TweetAudience)[keyof typeof TweetAudience]

// Tweet type
export const TweetType = {
  Tweet: 0,
  Retweet: 1,
  Comment: 2,
  QuoteTweet: 3
} as const

export type TweetType = (typeof TweetType)[keyof typeof TweetType]

// Media type
export const MediaType = {
  Image: 0,
  Video: 1
} as const

export type MediaType = (typeof MediaType)[keyof typeof MediaType]

// Media
export interface Media {
  url: string
  type: MediaType
}

export const NotificationType = {
  LIKE: 'LIKE', // Ai đó thích Tweet của bạn
  BOOKMARK: 'BOOKMARK', // Ai đó đánh dấu Tweet của bạn
  COMMENT: 'COMMENT', // Ai đó bình luận vào Tweet của bạn
  RETWEET: 'RETWEET', // Ai đó Retweet bài của bạn
  QUOTE_TWEET: 'QUOTE_TWEET', // Ai đó Quoted Tweet của bạn
  FOLLOW: 'FOLLOW', // Ai đó bắt đầu follow bạn
  MENTION: 'MENTION' // Ai đó nhắc đến bạn (@username) trong Tweet
} as const

export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType]

export const MediaTypeParams = {
  Image: 'image',
  Video: 'video'
}

export type MediaTypeParams = (typeof MediaTypeParams)[keyof typeof MediaTypeParams]

export const PeopleFollowParam = {
  Everyone: 'false', // 0
  following: 'true' // 1
}
export type PeopleFollowParam = (typeof PeopleFollowParam)[keyof typeof PeopleFollowParam]

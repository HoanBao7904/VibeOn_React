import Media from '~/components/Media'
import { timeAgo } from '~/utils/time'
import RichText from '../RichText/RichText'
import type { TweetItem } from '~/types/tweets.type' // Sửa đường dẫn tới nơi bạn khai báo TweetItem
import { useState } from 'react'

// Mở rộng thêm 2 field thời gian tương tác (tùy tab like hoặc bookmark trả về)
export type HistoryTweetItem = TweetItem & {
  liked_at?: string
  bookmarked_at?: string
}

interface HistoryCardProps {
  tweet: HistoryTweetItem
  type: 'like' | 'bookmark'
}

export default function HistoryCard({ tweet, type }: HistoryCardProps) {
  const authorData = tweet.user || {}
  const actionTime = type === 'like' ? tweet.liked_at : tweet.bookmarked_at

  const [isExpanded, setIsExpanded] = useState(false)

  const isLike = type === 'like'
  const actionText = isLike ? 'Đã thích vào' : 'Đã lưu vào'
  const icon = isLike ? 'favorite' : 'bookmark'
  const colorClass = isLike ? 'text-[#ff5693] bg-[#ff5693]/10' : 'text-[#1d9bf0] bg-[#1d9bf0]/10'

  if (!tweet.content && (!tweet.medias || tweet.medias.length === 0)) return null

  const MAX_LENGTH = 300
  const isLongContent = tweet.content.length > MAX_LENGTH
  const displayContent = isLongContent && !isExpanded ? tweet.content.slice(0, MAX_LENGTH) + '...' : tweet.content

  return (
    <article className='flex flex-col gap-3 border-b border-[#30353b]/50 bg-[#0f1419] p-4 transition-colors hover:bg-[#252a30]/30'>
      {/* Header: Thời gian Like/Bookmark */}
      <div className='flex items-center justify-between'>
        <div className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium ${colorClass}`}>
          <span className='material-symbols-outlined text-[16px]' style={{ fontVariationSettings: "'FILL' 1" }}>
            {icon}
          </span>
          <span>
            {actionText}: {timeAgo(actionTime || tweet.created_at)}
          </span>
        </div>

        <button className='flex h-8 w-8 items-center justify-center rounded-full text-[#bfc7d3] hover:bg-[#30353b] hover:text-white'>
          <span className='material-symbols-outlined text-[18px]'>more_horiz</span>
        </button>
      </div>

      {/* Nội dung chính */}
      <div className='flex gap-3'>
        {/* Avatar */}
        <div className='shrink-0'>
          {authorData.avatar ? (
            <img
              src={authorData.avatar}
              alt={authorData.name}
              className='h-10 w-10 rounded-full object-cover ring-1 ring-[#1d9bf0]/40'
            />
          ) : (
            <div className='flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[#353a3f] to-[#1d9bf0] font-bold uppercase text-white'>
              {authorData.name?.charAt(0) || 'U'}
            </div>
          )}
        </div>

        <div className='flex min-w-0 flex-1 flex-col'>
          {/* Author Info */}
          <div className='flex flex-wrap items-center gap-1'>
            <span className='cursor-pointer text-[15px] font-bold text-white hover:underline'>{authorData.name}</span>
            <span className='truncate text-[13px] text-[#8899a6]'>@{authorData.username}</span>
            <span className='text-[12px] text-[#8899a6]'>•</span>
            <span className='text-[13px] text-[#8899a6]'>{timeAgo(tweet.created_at)}</span>
          </div>

          {/* Nội dung Text */}
          {tweet.content && (
            <div className='mt-1'>
              <RichText content={displayContent} />
              {isLongContent && (
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className='mt-1 text-[14px] font-semibold text-[#1d9bf0] hover:underline'
                >
                  {isExpanded ? 'Thu gọn' : 'Xem thêm'}
                </button>
              )}
            </div>
          )}

          {/* Media (Ảnh/Video) */}
          {tweet.medias?.length > 0 && (
            <div className='mt-3'>
              <Media medias={tweet.medias} />
            </div>
          )}

          {/* Metrics (Lượt xem, Like, Bookmark...) */}
          <div className='mt-3 flex items-center justify-between text-[#8899a6]'>
            <div className='flex items-center gap-6'>
              <button className='flex items-center gap-1 transition-colors hover:text-[#1d9bf0]'>
                <span className='material-symbols-outlined text-[18px]'>chat_bubble</span>
                <span className='text-[13px]'>{tweet.CommentCount ?? 0}</span>
              </button>
              <button className='flex items-center gap-1 transition-colors hover:text-[#4adf9d]'>
                <span className='material-symbols-outlined text-[18px]'>repeat</span>
                <span className='text-[13px]'>{tweet.retweetCount ?? 0}</span>
              </button>
              <button
                className={`flex items-center gap-1 transition-colors ${isLike ? 'text-[#ff5693]' : 'hover:text-[#ff5693]'}`}
              >
                <span
                  className='material-symbols-outlined text-[18px]'
                  style={{ fontVariationSettings: isLike ? "'FILL' 1" : '' }}
                >
                  favorite
                </span>
                <span className='text-[13px]'>{tweet.likes ?? 0}</span>
              </button>
              <button
                className={`flex items-center gap-1 transition-colors ${!isLike ? 'text-[#1d9bf0]' : 'hover:text-[#1d9bf0]'}`}
              >
                <span
                  className='material-symbols-outlined text-[18px]'
                  style={{ fontVariationSettings: !isLike ? "'FILL' 1" : '' }}
                >
                  bookmark
                </span>
                <span className='text-[13px]'>{tweet.bookmarks ?? 0}</span>
              </button>
            </div>
            <div className='flex items-center gap-1'>
              <span className='material-symbols-outlined text-[18px]'>bar_chart</span>
              <span className='text-[13px]'>{tweet.user_views ?? 0}</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

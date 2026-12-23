import Media from '~/components/Media'
import type { TweetItem } from '~/types/tweets.type'
import { timeAgo } from '~/utils/time'
import RichText from '../RichText/RichText'
import { useLikeTweet } from '~/hooks/useLikeTweet'
import { useRetweet } from '~/hooks/useRetweet'
import { useBookMarkTweet } from '~/hooks/useBookMarkTweet'
import { toast } from 'react-toastify'

type Tweet = TweetItem

export default function TweetCard({ tweet }: { tweet: Tweet }) {
  const likeMutation = useLikeTweet()
  const bookmarkMutation = useBookMarkTweet()
  const retweetMutation = useRetweet()

  // Nếu là Retweet (type === 1) và có parent_tweet -> hiển thị nội dung bài gốc
  const displayTweet = tweet.type === 1 && tweet.parent_tweet ? tweet.parent_tweet : tweet

  const user = displayTweet.user
  if (!user) return null

  const isLiked = displayTweet.is_liked ?? false
  const isBookmarked = displayTweet.is_bookmarked ?? false
  const isRetweeted = tweet.is_retweeted ?? false

  const actions = [
    {
      key: 'comment',
      icon: 'chat_bubble',
      count: displayTweet.CommentCount ?? 0,
      active: false,
      tone: 'hover:text-[#1d9bf0]',
      activeTone: 'text-[#1d9bf0]',
      ring: 'group-hover:bg-[#1d9bf0]/10'
    },
    {
      key: 'like',
      icon: isLiked ? 'favorite' : 'favorite_border',
      count: displayTweet.likes ?? 0,
      active: isLiked,
      tone: 'hover:text-[#ff5693]',
      activeTone: 'text-[#ff5693]',
      ring: 'group-hover:bg-[#ff5693]/10'
    },
    {
      key: 'bookmark',
      icon: isBookmarked ? 'bookmark' : 'bookmark_border',
      count: displayTweet.bookmarks ?? 0,
      active: isBookmarked,
      tone: 'hover:text-[#1d9bf0]',
      activeTone: 'text-[#1d9bf0]',
      ring: 'group-hover:bg-[#1d9bf0]/10'
    },
    {
      key: 'retweet',
      icon: 'repeat',
      count: displayTweet.retweetCount ?? 0,
      active: isRetweeted,
      tone: 'hover:text-[#53d957]',
      activeTone: 'text-[#53d957]',
      ring: 'group-hover:bg-[#53d957]/10'
    }
  ]

  const handleActionClick = (key: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (key === 'like') {
      likeMutation.mutate({ tweet_id: displayTweet._id, isLiked: displayTweet.is_liked ?? false })
    } else if (key === 'bookmark') {
      bookmarkMutation.mutate({ tweet_id: displayTweet._id, isBookmarked: displayTweet.is_bookmarked ?? false })
    } else if (key === 'retweet') {
      // Chặn bấm retweet nếu bài này là bản ghi retweet của chính mình (type === 1)
      if (tweet.type === 1) {
        toast.info('Bạn đã đăng lại bài viết này rồi')
        return
      }
      retweetMutation.mutate({ tweet_id: displayTweet._id, isRetweeted: displayTweet.is_retweeted ?? false })
    }
  }

  return (
    <article className='flex flex-col border-b border-[#30353b]/50 p-4 transition-colors hover:bg-[#252a30]/30'>
      {tweet.type === 1 && (
        <div className='mb-1.5 flex items-center gap-2.5 pl-12 text-[#bfc7d3]'>
          <span className='material-symbols-outlined text-[16px]'>repeat</span>
          <span className='text-xs font-semibold'>Bạn đã đăng lại</span>
        </div>
      )}

      <div className='flex gap-3'>
        <div className='shrink-0'>
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className='h-10 w-10 rounded-full object-cover ring-1 ring-[#1d9bf0]/40'
            />
          ) : (
            <div className='flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[#353a3f] to-[#1d9bf0] font-bold uppercase text-white ring-1 ring-[#1d9bf0]/40'>
              {user.name?.charAt(0) || '?'}
            </div>
          )}
        </div>

        <div className='flex min-w-0 flex-1 flex-col'>
          <div className='flex items-center justify-between gap-2'>
            <div className='flex min-w-0 flex-wrap items-center gap-1'>
              <span className='cursor-pointer text-[15px] font-bold text-white hover:underline'>{user.name}</span>
              <span className='truncate text-[13px] text-[#8899a6]'>@{user.username}</span>
              <span className='text-[12px] text-[#8899a6]'>•</span>
              <time
                dateTime={displayTweet.created_at}
                title={new Date(displayTweet.created_at).toLocaleString('vi-VN')}
                className='text-[13px] text-[#8899a6]'
              >
                {timeAgo(displayTweet.created_at)}
              </time>
            </div>

            <button
              type='button'
              className='flex h-8 w-8 items-center justify-center rounded-full text-[#8899a6] transition hover:bg-[#1d9bf0]/10 hover:text-[#1d9bf0]'
            >
              <span className='material-symbols-outlined text-[18px]'>more_horiz</span>
            </button>
          </div>

          <div className='mt-1'>
            <RichText content={displayTweet.content} />
          </div>

          {displayTweet.medias?.length > 0 && (
            <div className='mt-3'>
              <Media medias={displayTweet.medias} />
            </div>
          )}

          <div className='mt-3 flex items-center justify-between text-[#8899a6]'>
            <div className='flex items-center gap-6'>
              {actions.map((action) => (
                <button
                  key={action.key}
                  type='button'
                  onClick={(e) => handleActionClick(action.key, e)}
                  className={`group flex items-center gap-1 transition-colors ${
                    action.active ? action.activeTone : action.tone
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                      action.active ? action.ring.replace('group-hover:', '') : action.ring
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[18px] transition-transform ${
                        action.active ? 'scale-110' : ''
                      }`}
                      style={{
                        fontVariationSettings: action.active ? "'FILL' 1" : "'FILL' 0"
                      }}
                    >
                      {action.icon}
                    </span>
                  </span>

                  <span className={`text-[13px] ${action.active ? 'font-semibold' : ''}`}>{action.count}</span>
                </button>
              ))}
            </div>

            <div className='flex items-center gap-1'>
              <span className='material-symbols-outlined text-[18px]'>bar_chart</span>
              <span className='text-[13px]'>{displayTweet.user_views ?? 0}</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

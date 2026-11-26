// import Media from '~/components/Media'
// import { timeAgo } from '~/utils/time'
// import RichText from '../RichText/RichText'

// import type { itemLike } from '~/types/likes.type'

// interface HistoryCardProps {
//   // Kiểu dữ liệu lấy từ API trả về (itemLike)
//   tweet: itemLike
//   // type để biết là Like hay Bookmark (để đổi màu icon và text)
//   type: 'like' | 'bookmark'
// }

// export default function HistoryCard({ tweet, type }: HistoryCardProps) {
//   const { tweets, author, bookmarked_at } = tweet

//    const tweetData = tweet.tweets ||  {}
//   const authorData = tweet.author || {}

//   const actionTime = tweet.bookmarked_at
//   // Cấu hình màu sắc và text dựa vào type
//   const isLike = type === 'like'
//   const actionText = isLike ? 'Đã thích vào' : 'Đã lưu vào'
//   const icon = isLike ? 'favorite' : 'bookmark'
//   const colorClass = isLike ? 'text-[#ff5693] bg-[#ff5693]/10' : 'text-[#1d9bf0] bg-[#1d9bf0]/10'
//   if (!tweetData.content) return null;
//   return (
//     <article className='flex flex-col gap-3 border-b border-[#30353b]/50 bg-[#0f1419] p-4 transition-colors hover:bg-[#252a30]/30'>
//       {/* Header: Thời gian Like/Bookmark */}
//       <div className='flex items-center justify-between'>
//         <div className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium ${colorClass}`}>
//           <span className='material-symbols-outlined text-[16px]' style={{ fontVariationSettings: "'FILL' 1" }}>
//             {icon}
//           </span>
//           <span>
//             {actionText}: {timeAgo(bookmarked_at)}
//           </span>
//            <span>{authorData.name}</span>
//         </div>
//         <button className='flex h-8 w-8 items-center justify-center rounded-full text-[#bfc7d3] hover:bg-[#30353b] hover:text-white'>
//           <span className='material-symbols-outlined text-[18px]'>more_horiz</span>
//         </button>
//       </div>

//       {/* Nội dung chính */}
//       <div className='flex gap-3'>
//         {/* Avatar */}
//         <div className='shrink-0'>
//           {author.avatar ? (
//             <img
//               src={author.avatar}
//               alt={author.name}
//               className='h-10 w-10 rounded-full object-cover ring-1 ring-[#1d9bf0]/40'
//             />
//           ) : (
//             <div className='flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[#353a3f] to-[#1d9bf0] font-bold uppercase text-white'>
//               {author.name?.charAt(0) || 'U'}
//             </div>
//           )}
//         </div>

//         <div className='flex min-w-0 flex-1 flex-col'>
//           {/* Author Info */}
//           <div className='flex flex-wrap items-center gap-1'>
//             <span className='cursor-pointer text-[15px] font-bold text-white hover:underline'>{author.name}</span>
//             <span className='truncate text-[13px] text-[#8899a6]'>@{author.username}</span>
//             <span className='text-[12px] text-[#8899a6]'>•</span>
//             <span className='text-[13px] text-[#8899a6]'>{timeAgo(tweets.created_at)}</span>
//           </div>

//           {/* Nội dung Text */}
//           <div className='mt-1'>
//             <RichText content={tweets.content} />
//           </div>

//           {/* Media (Ảnh/Video) */}
//           {tweets.medias?.length > 0 && (
//             <div className='mt-3'>
//               <Media medias={tweets.medias} />
//             </div>
//           )}

//           {/* Metrics (Lượt xem, Like, Bookmark...) */}
//           <div className='mt-3 flex items-center justify-between text-[#8899a6]'>
//             <div className='flex items-center gap-6'>
//               <button className='flex items-center gap-1 transition-colors hover:text-[#1d9bf0]'>
//                 <span className='material-symbols-outlined text-[18px]'>chat_bubble</span>
//                 <span className='text-[13px]'>0</span>
//               </button>
//               <button className='flex items-center gap-1 transition-colors hover:text-[#4adf9d]'>
//                 <span className='material-symbols-outlined text-[18px]'>repeat</span>
//                 <span className='text-[13px]'>0</span>
//               </button>
//               <button
//                 className={`flex items-center gap-1 transition-colors ${isLike ? 'text-[#ff5693]' : 'hover:text-[#ff5693]'}`}
//               >
//                 <span
//                   className='material-symbols-outlined text-[18px]'
//                   style={{ fontVariationSettings: isLike ? "'FILL' 1" : '' }}
//                 >
//                   favorite
//                 </span>
//                 <span className='text-[13px]'>0</span>
//               </button>
//               <button
//                 className={`flex items-center gap-1 transition-colors ${!isLike ? 'text-[#1d9bf0]' : 'hover:text-[#1d9bf0]'}`}
//               >
//                 <span
//                   className='material-symbols-outlined text-[18px]'
//                   style={{ fontVariationSettings: !isLike ? "'FILL' 1" : '' }}
//                 >
//                   bookmark
//                 </span>
//                 <span className='text-[13px]'>0</span>
//               </button>
//             </div>
//             <div className='flex items-center gap-1'>
//               <span className='material-symbols-outlined text-[18px]'>bar_chart</span>
//               <span className='text-[13px]'>{tweets.user_views ?? 0}</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </article>
//   )
// }
import Media from '~/components/Media'
import { timeAgo } from '~/utils/time'
import RichText from '../RichText/RichText'
import type { itemLike } from '~/types/likes.type'
import { useState } from 'react'

interface HistoryCardProps {
  tweet: itemLike
  type: 'like' | 'bookmark'
}

export default function HistoryCard({ tweet, type }: HistoryCardProps) {
  const tweetData = tweet.tweets || {}
  const authorData = tweet.author || {}
  const actionTime = tweet.bookmarked_at

  // State quản lý việc mở rộng văn bản
  const [isExpanded, setIsExpanded] = useState(false)

  const isLike = type === 'like'
  const actionText = isLike ? 'Đã thích vào' : 'Đã lưu vào'
  const icon = isLike ? 'favorite' : 'bookmark'
  const colorClass = isLike ? 'text-[#ff5693] bg-[#ff5693]/10' : 'text-[#1d9bf0] bg-[#1d9bf0]/10'

  if (!tweetData.content) return null

  // 👇 LOGIC XỬ LÝ CẮT BỚT VĂN BẢN DÀI
  const MAX_LENGTH = 300 // Giới hạn ký tự
  const isLongContent = tweetData.content.length > MAX_LENGTH
  const displayContent =
    isLongContent && !isExpanded ? tweetData.content.slice(0, MAX_LENGTH) + '...' : tweetData.content

  return (
    <article className='flex flex-col gap-3 border-b border-[#30353b]/50 bg-[#0f1419] p-4 transition-colors hover:bg-[#252a30]/30'>
      {/* Header: Thời gian Like/Bookmark */}
      <div className='flex items-center justify-between'>
        <div className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium ${colorClass}`}>
          <span className='material-symbols-outlined text-[16px]' style={{ fontVariationSettings: "'FILL' 1" }}>
            {icon}
          </span>
          <span>
            {actionText}: {timeAgo(actionTime)}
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
            {/* Sửa tweets.created_at -> tweetData.created_at */}
            <span className='text-[13px] text-[#8899a6]'>{timeAgo(tweetData.created_at)}</span>
          </div>

          {/* Nội dung Text */}
          <div className='mt-1'>
            {/* Sửa tweets.content -> tweetData.content */}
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

          {/* Media (Ảnh/Video) */}

          {tweetData.medias?.length > 0 && (
            <div className='mt-3'>
              <Media medias={tweetData.medias} />
            </div>
          )}

          {/* Metrics (Lượt xem, Like, Bookmark...) */}
          <div className='mt-3 flex items-center justify-between text-[#8899a6]'>
            <div className='flex items-center gap-6'>
              <button className='flex items-center gap-1 transition-colors hover:text-[#1d9bf0]'>
                <span className='material-symbols-outlined text-[18px]'>chat_bubble</span>
                <span className='text-[13px]'>0</span>
              </button>
              <button className='flex items-center gap-1 transition-colors hover:text-[#4adf9d]'>
                <span className='material-symbols-outlined text-[18px]'>repeat</span>
                <span className='text-[13px]'>0</span>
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
                <span className='text-[13px]'>0</span>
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
                <span className='text-[13px]'>0</span>
              </button>
            </div>
            <div className='flex items-center gap-1'>
              <span className='material-symbols-outlined text-[18px]'>bar_chart</span>
              {/* Sửa tweets.user_views -> tweetData.user_views */}
              <span className='text-[13px]'>{tweetData.user_views ?? 0}</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

// import { useQuery } from '@tanstack/react-query'
// import tweetsApi from '~/apis/tweets.api'

// interface Props {
//   type: 'post' | 'repost'
// }

// export default function TweetList({ type }: Props) {
//   const { data, isLoading } = useQuery({
//     queryKey: ['history-post', { page: 1, limit: 10 }],
//     queryFn: () => tweetsApi.getHistoryPost({ page: 1, limit: 10 })
//   })
//   console.log('tweet lisst:', data?.data.result?.tweets)

//   const tweets = data?.data.result?.tweets ?? []

//   // Lọc bài đăng gốc hoặc bài đăng lại tùy tab
//   const filtered = tweets.filter((t) => (type === 'repost' ? t.type === 1 || t.type === 3 : t.type === 0))

//   if (isLoading) {
//     return (
//       <div className='flex justify-center py-10 text-[#bfc7d3]'>
//         <span className='material-symbols-outlined animate-spin text-[28px]'>progress_activity</span>
//       </div>
//     )
//   }

//   if (filtered.length === 0) {
//     return (
//       <div className='flex flex-col items-center px-6 py-14 text-center'>
//         <div className='relative mb-4 flex h-28 w-28 items-center justify-center'>
//           <div className='absolute inset-0 rounded-full bg-gradient-to-tr from-[#1d9bf0]/20 to-[#4adf9d]/10 blur-xl' />
//           <div className='relative flex h-24 w-24 items-center justify-center rounded-3xl bg-[#1b2025] shadow-lg'>
//             <span className='material-symbols-outlined text-[56px] text-[#99cbff]'>rocket_launch</span>
//           </div>
//         </div>
//         <h2 className='mb-1 text-xl font-bold'>Chưa có bài viết nào</h2>
//         <p className='max-w-[420px] text-[15px] text-[#bfc7d3]'>Hãy chia sẻ suy nghĩ đầu tiên của bạn.</p>
//       </div>
//     )
//   }

//   return (
//     <div className='divide-y divide-[#3f4851]/60'>
//       {filtered.map((tweet) => (
//         <article
//           key={tweet._id}
//           className='px-4 py-3.5 transition-colors duration-150 hover:bg-[#171c21]/60 cursor-pointer'
//         >
//           {tweet.type === 1 && (
//             <div className='mb-1.5 flex items-center gap-2.5 pl-7 text-[#bfc7d3]'>
//               <span className='material-symbols-outlined text-[16px]'>repeat</span>
//               <span className='text-xs font-semibold'>Bạn đã đăng lại</span>
//             </div>
//           )}

//           <div className='flex gap-3'>
//             <div className='shrink-0'>
//               <img
//                 className='h-10 w-10 rounded-full border border-[#3f4851]/40 object-cover'
//                 src={tweet.user.avatar}
//                 alt={tweet.user.name}
//               />
//             </div>

//             <div className='min-w-0 flex-1'>
//               <div className='flex items-center justify-between gap-2'>
//                 <div className='flex min-w-0 flex-wrap items-center gap-1'>
//                   <span className='truncate text-[15px] font-bold text-[#dee3ea] hover:underline'>
//                     {tweet.user.name}
//                   </span>
//                   <span className='truncate text-[15px] text-[#bfc7d3]'>@{tweet.user.username}</span>
//                   <span className='text-[#bfc7d3]'>·</span>
//                   <time className='text-[15px] text-[#bfc7d3] hover:underline'>
//                     {new Date(tweet.created_at).toLocaleDateString('vi-VN')}
//                   </time>
//                 </div>
//                 <button className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#bfc7d3] hover:bg-[#1d9bf0]/10 hover:text-[#1d9bf0]'>
//                   <span className='material-symbols-outlined text-[18px]'>more_horiz</span>
//                 </button>
//               </div>

//               <p className='mt-1 whitespace-pre-line text-[15px] leading-relaxed text-[#dee3ea]'>
//                 {tweet.content}
//                 {tweet.hashtags?.map((tag) => (
//                   <span key={tag._id} className='ml-1 text-[#1d9bf0] hover:underline'>
//                     #{tag.name}
//                   </span>
//                 ))}
//               </p>

//               {tweet.medias?.length > 0 && (
//                 <div className='mt-3 overflow-hidden rounded-2xl border border-[#3f4851]/60 bg-[#1b2025]'>
//                   {tweet.medias.map((media, idx) => (
//                     <img key={idx} className='max-h-[380px] w-full object-cover' src={media.url} alt='' />
//                   ))}
//                 </div>
//               )}

//               <div className='mt-3 flex max-w-[460px] items-center justify-between text-[#bfc7d3]'>
//                 <button className='group flex items-center gap-1.5 transition-colors hover:text-[#1d9bf0]'>
//                   <span className='flex h-8 w-8 items-center justify-center rounded-full transition-colors group-hover:bg-[#1d9bf0]/10'>
//                     <span className='material-symbols-outlined text-[18px]'>chat_bubble_outline</span>
//                   </span>
//                   <span className='text-[13px]'>{tweet.CommentCount}</span>
//                 </button>

//                 <button className='group flex items-center gap-1.5 text-[#01ba7c] transition-colors'>
//                   <span className='flex h-8 w-8 items-center justify-center rounded-full transition-colors group-hover:bg-[#01ba7c]/10'>
//                     <span className='material-symbols-outlined text-[19px]'>repeat</span>
//                   </span>
//                   <span className='text-[13px] font-semibold'>{tweet.retweetCount}</span>
//                 </button>

//                 <button className='group flex items-center gap-1.5 transition-colors hover:text-[#ff5693]'>
//                   <span className='flex h-8 w-8 items-center justify-center rounded-full transition-colors group-hover:bg-[#ff5693]/10'>
//                     <span className='material-symbols-outlined text-[18px]'>favorite_border</span>
//                   </span>
//                   <span className='text-[13px]'>{tweet.likes}</span>
//                 </button>

//                 <button className='group flex items-center gap-1.5 transition-colors hover:text-[#1d9bf0]'>
//                   <span className='flex h-8 w-8 items-center justify-center rounded-full transition-colors group-hover:bg-[#1d9bf0]/10'>
//                     <span className='material-symbols-outlined text-[18px]'>bookmark_border</span>
//                   </span>
//                   <span className='text-[13px]'>{tweet.bookmarks}</span>
//                 </button>

//                 <button className='group flex items-center gap-1.5 transition-colors hover:text-[#1d9bf0]'>
//                   <span className='flex h-8 w-8 items-center justify-center rounded-full transition-colors group-hover:bg-[#1d9bf0]/10'>
//                     <span className='material-symbols-outlined text-[18px]'>bar_chart</span>
//                   </span>
//                   <span className='text-[13px]'>{tweet.user_views}</span>
//                 </button>
//               </div>
//             </div>
//           </div>
//         </article>
//       ))}
//     </div>
//   )
// }
import { useInfiniteQuery } from '@tanstack/react-query'
import InfiniteScroll from 'react-infinite-scroll-component'
import tweetsApi from '~/apis/tweets.api'

interface Props {
  type: 'post' | 'repost'
}

export default function TweetList({ type }: Props) {
  const limit = 5

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { data, isLoading, isError, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['history-post', limit],
    queryFn: ({ pageParam = 1 }) => tweetsApi.getHistoryPost({ page: pageParam, limit }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const result = lastPage.data?.result
      if (!result) return undefined
      const { page, total_page } = result
      return page < total_page ? page + 1 : undefined
    },
    staleTime: 1000 * 60 * 5
  })

  if (isLoading) {
    return (
      <div className='flex justify-center py-10 text-[#bfc7d3]'>
        <span className='material-symbols-outlined animate-spin text-[28px]'>progress_activity</span>
      </div>
    )
  }

  if (isError) {
    return <div className='py-10 text-center text-[#ffb4ab]'>Có lỗi xảy ra khi tải bài viết</div>
  }

  // Gộp toàn bộ page lại thành 1 mảng
  const tweets = data?.pages.flatMap((p) => p.data.result?.tweets ?? []) ?? []

  // Lọc bài đăng gốc hoặc bài đăng lại tùy tab
  const filtered = tweets.filter((t) => (type === 'repost' ? t.type === 1 || t.type === 3 : t.type === 0))

  if (filtered.length === 0 && !hasNextPage) {
    return (
      <div className='flex flex-col items-center px-6 py-14 text-center'>
        <div className='relative mb-4 flex h-28 w-28 items-center justify-center'>
          <div className='absolute inset-0 rounded-full bg-gradient-to-tr from-[#1d9bf0]/20 to-[#4adf9d]/10 blur-xl' />
          <div className='relative flex h-24 w-24 items-center justify-center rounded-3xl bg-[#1b2025] shadow-lg'>
            <span className='material-symbols-outlined text-[56px] text-[#99cbff]'>rocket_launch</span>
          </div>
        </div>
        <h2 className='mb-1 text-xl font-bold'>Chưa có bài viết nào</h2>
        <p className='max-w-[420px] text-[15px] text-[#bfc7d3]'>Hãy chia sẻ suy nghĩ đầu tiên của bạn.</p>
      </div>
    )
  }

  return (
    <InfiniteScroll
      dataLength={filtered.length}
      next={() => fetchNextPage()}
      hasMore={!!hasNextPage}
      loader={
        <div className='flex justify-center py-4 text-[#bfc7d3]'>
          <span className='material-symbols-outlined animate-spin text-[24px]'>progress_activity</span>
        </div>
      }
      endMessage={<p className='py-6 text-center text-[13px] text-[#89919d]'>Bạn đã xem hết bài viết</p>}
    >
      <div className='divide-y divide-[#3f4851]/60'>
        {filtered.map((tweet) => (
          <article
            key={tweet._id}
            className='px-4 py-3.5 transition-colors duration-150 hover:bg-[#171c21]/60 cursor-pointer'
          >
            {tweet.type === 1 && (
              <div className='mb-1.5 flex items-center gap-2.5 pl-7 text-[#bfc7d3]'>
                <span className='material-symbols-outlined text-[16px]'>repeat</span>
                <span className='text-xs font-semibold'>Bạn đã đăng lại</span>
              </div>
            )}

            <div className='flex gap-3'>
              <div className='shrink-0'>
                <img
                  className='h-10 w-10 rounded-full border border-[#3f4851]/40 object-cover'
                  src={tweet.user.avatar}
                  alt={tweet.user.name}
                />
              </div>

              <div className='min-w-0 flex-1'>
                <div className='flex items-center justify-between gap-2'>
                  <div className='flex min-w-0 flex-wrap items-center gap-1'>
                    <span className='truncate text-[15px] font-bold text-[#dee3ea] hover:underline'>
                      {tweet.user.name}
                    </span>
                    <span className='truncate text-[15px] text-[#bfc7d3]'>@{tweet.user.username}</span>
                    <span className='text-[#bfc7d3]'>·</span>
                    <time className='text-[15px] text-[#bfc7d3] hover:underline'>
                      {new Date(tweet.created_at).toLocaleDateString('vi-VN')}
                    </time>
                  </div>
                  <button className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#bfc7d3] hover:bg-[#1d9bf0]/10 hover:text-[#1d9bf0]'>
                    <span className='material-symbols-outlined text-[18px]'>more_horiz</span>
                  </button>
                </div>

                <p className='mt-1 whitespace-pre-line text-[15px] leading-relaxed text-[#dee3ea]'>
                  {tweet.content}
                  {tweet.hashtags?.map((tag) => (
                    <span key={tag._id} className='ml-1 text-[#1d9bf0] hover:underline'>
                      #{tag.name}
                    </span>
                  ))}
                </p>

                {tweet.medias?.length > 0 && (
                  <div className='mt-3 overflow-hidden rounded-2xl border border-[#3f4851]/60 bg-[#1b2025]'>
                    {tweet.medias.map((media, idx) => (
                      <img key={idx} className='max-h-[380px] w-full object-cover' src={media.url} alt='' />
                    ))}
                  </div>
                )}

                <div className='mt-3 flex max-w-[460px] items-center justify-between text-[#bfc7d3]'>
                  <button className='group flex items-center gap-1.5 transition-colors hover:text-[#1d9bf0]'>
                    <span className='flex h-8 w-8 items-center justify-center rounded-full transition-colors group-hover:bg-[#1d9bf0]/10'>
                      <span className='material-symbols-outlined text-[18px]'>chat_bubble_outline</span>
                    </span>
                    <span className='text-[13px]'>{tweet.CommentCount}</span>
                  </button>

                  <button className='group flex items-center gap-1.5 text-[#01ba7c] transition-colors'>
                    <span className='flex h-8 w-8 items-center justify-center rounded-full transition-colors group-hover:bg-[#01ba7c]/10'>
                      <span className='material-symbols-outlined text-[19px]'>repeat</span>
                    </span>
                    <span className='text-[13px] font-semibold'>{tweet.retweetCount}</span>
                  </button>

                  <button className='group flex items-center gap-1.5 transition-colors hover:text-[#ff5693]'>
                    <span className='flex h-8 w-8 items-center justify-center rounded-full transition-colors group-hover:bg-[#ff5693]/10'>
                      <span className='material-symbols-outlined text-[18px]'>favorite_border</span>
                    </span>
                    <span className='text-[13px]'>{tweet.likes}</span>
                  </button>

                  <button className='group flex items-center gap-1.5 transition-colors hover:text-[#1d9bf0]'>
                    <span className='flex h-8 w-8 items-center justify-center rounded-full transition-colors group-hover:bg-[#1d9bf0]/10'>
                      <span className='material-symbols-outlined text-[18px]'>bookmark_border</span>
                    </span>
                    <span className='text-[13px]'>{tweet.bookmarks}</span>
                  </button>

                  <button className='group flex items-center gap-1.5 transition-colors hover:text-[#1d9bf0]'>
                    <span className='flex h-8 w-8 items-center justify-center rounded-full transition-colors group-hover:bg-[#1d9bf0]/10'>
                      <span className='material-symbols-outlined text-[18px]'>bar_chart</span>
                    </span>
                    <span className='text-[13px]'>{tweet.user_views}</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </InfiniteScroll>
  )
}

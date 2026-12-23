import { useInfiniteQuery } from '@tanstack/react-query'
import InfiniteScroll from 'react-infinite-scroll-component'
import tweetsApi from '~/apis/tweets.api'
import TweetCard from '~/components/TweetCard/TweetCard'

interface Props {
  type: 'post' | 'repost'
}

export default function TweetList({ type }: Props) {
  const limit = 5

  const { data, isLoading, isError, fetchNextPage, hasNextPage } = useInfiniteQuery({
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
          <TweetCard key={tweet._id} tweet={tweet} />
        ))}
      </div>
    </InfiniteScroll>
  )
}

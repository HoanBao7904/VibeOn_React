import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useNavigate, createSearchParams } from 'react-router-dom'
import searchsApi from '~/apis/searchs.api'
import useQueryConfig from '~/hooks/useQueryConfig'
import TweetCard from '~/components/TweetCard/TweetCard'
import type { ParamsAdvenced, SearchAdvencedItem, SearchTweetItem } from '~/types/searchs.type'
import { MediaTypeParams, PeopleFollowParam } from '~/types/enum.type'
import type { TweetItem } from '~/types/tweets.type'

export default function SearchAdvanced() {
  const navigate = useNavigate()
  const queryConfig = useQueryConfig()

  // State quản lý ô input (để không bị giật lag khi gõ)
  const [searchInput, setSearchInput] = useState(queryConfig.content || '')

  // Gọi API lấy kết quả
  const { data, isLoading } = useQuery({
    queryKey: ['search', queryConfig],
    queryFn: () => searchsApi.searchAdvanced(queryConfig as ParamsAdvenced),
    enabled: !!queryConfig.content, // Chỉ gọi khi có nội dung tìm kiếm
    placeholderData: keepPreviousData // Giữ data cũ khi đổi filter để không bị nháy màn hình
  })

  // Lấy mảng dữ liệu từ API (đã bọc trong result.tweets)
  const rawResults = data?.data.result.tweets || []

  // Chuyển đổi dữ liệu để khớp với Props của TweetCard
  const formattedResults: SearchTweetItem[] = rawResults.map((item: SearchAdvencedItem) => ({
    ...item,
    author: item.user,
    like_count: item.likes,
    comment_count: item.CommentCount,
    bookmark_count: item.bookmarks,
    retweet_count: item.retweetCount,
    hashtags: item.hashtags ?? [],
    mentions: item.mentions ?? []
  }))

  const handleFilterChange = (key: string, value: string) => {
    const newParams: Record<string, string> = {
      ...(queryConfig as Record<string, string>),
      [key]: value,
      page: '1'
    }

    if (queryConfig[key as keyof typeof queryConfig] === value || value === '') {
      delete newParams[key]
    }

    navigate({
      pathname: '/search',
      search: createSearchParams(newParams).toString()
    })
  }
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate({
      pathname: '/search',
      search: createSearchParams({ ...queryConfig, content: searchInput, page: '1' }).toString()
    })
  }

  return (
    <main className='w-full max-w-[600px] min-h-screen border-r border-[#3f4851] bg-[#0f1419] pb-20 md:pb-8'>
      {/* STICKY SEARCH HEADER */}
      <div className='sticky top-0 z-20 bg-[#0f1419]/85 backdrop-blur-md border-b border-[#3f4851] px-4 pt-3 pb-3'>
        <form onSubmit={handleSearchSubmit} className='flex items-center gap-2'>
          <div className='relative flex-1 flex items-center bg-[#252a30] rounded-full px-4 py-2.5 focus-within:ring-1 focus-within:ring-[#1d9bf0] focus-within:bg-[#0a0f14] transition-all'>
            <span className='material-symbols-outlined text-[#bfc7d3] text-[20px] mr-2.5'>search</span>
            <input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className='w-full bg-transparent border-none p-0 text-[15px] text-white placeholder:text-[#bfc7d3] focus:ring-0 outline-none'
              placeholder='Tìm kiếm trên VibeOn...'
              type='text'
            />
            {searchInput && (
              <button
                type='button'
                onClick={() => setSearchInput('')}
                className='ml-2 w-6 h-6 rounded-full bg-[#1d9bf0]/20 text-[#1d9bf0] hover:bg-[#1d9bf0]/30 flex items-center justify-center transition-colors'
              >
                <span className='material-symbols-outlined text-[16px]'>close</span>
              </button>
            )}
          </div>
          <button
            type='submit'
            className='h-[42px] px-5 rounded-full bg-[#1d9bf0] text-white text-[14px] font-semibold hover:opacity-90 active:scale-95 transition-all shrink-0'
          >
            Tìm kiếm
          </button>
        </form>

        {/* FILTER PARAMS */}
        <div className='mt-3 flex flex-col gap-2.5'>
          {/* Media Type Tabs */}
          <div className='flex items-center gap-1.5'>
            <button
              onClick={() => handleFilterChange('media_type', '')}
              className={`px-4 py-1.5 rounded-full text-[14px] font-medium transition-colors ${
                !queryConfig.media_type ? 'bg-[#30353b] text-white' : 'text-[#bfc7d3] hover:bg-[#252a30]'
              }`}
            >
              Tất cả
            </button>
            <button
              onClick={() => handleFilterChange('media_type', MediaTypeParams.Image)}
              className={`px-4 py-1.5 rounded-full text-[14px] font-medium transition-colors ${
                queryConfig.media_type === MediaTypeParams.Image
                  ? 'bg-[#30353b] text-white'
                  : 'text-[#bfc7d3] hover:bg-[#252a30]'
              }`}
            >
              Hình ảnh
            </button>
            <button
              onClick={() => handleFilterChange('media_type', MediaTypeParams.Video)}
              className={`px-4 py-1.5 rounded-full text-[14px] font-medium transition-colors ${
                queryConfig.media_type === MediaTypeParams.Video
                  ? 'bg-[#30353b] text-white'
                  : 'text-[#bfc7d3] hover:bg-[#252a30]'
              }`}
            >
              Video
            </button>
          </div>

          {/* People Follow Toggle */}
          <div className='flex flex-wrap items-center justify-between gap-2'>
            <button
              onClick={() => handleFilterChange('people_follow', PeopleFollowParam.following)}
              className={`inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full text-[12px] font-medium transition-all ${
                queryConfig.people_follow === PeopleFollowParam.following
                  ? 'bg-[#1d9bf0] text-white'
                  : 'bg-[#1b2025] border border-[#3f4851] text-[#bfc7d3]'
              }`}
            >
              <span className='material-symbols-outlined text-[16px]'>
                {queryConfig.people_follow === PeopleFollowParam.following ? 'check_circle' : 'circle'}
              </span>
              <span>Người tôi đang theo dõi</span>
            </button>

            <div className='inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#1b2025] border border-[#3f4851] text-[12px] text-[#bfc7d3]'>
              <span className='material-symbols-outlined text-[16px]'>tune</span>
              <span>
                Giới hạn: <strong className='text-white'>{queryConfig.limit} / trang</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SEARCH RESULTS */}
      <section>
        {isLoading && <div className='p-8 text-center text-[#bfc7d3]'>Đang tìm kiếm...</div>}

        {!isLoading && formattedResults.length === 0 && queryConfig.content && (
          <div className='p-8 text-center text-[#bfc7d3]'>Không tìm thấy kết quả nào cho "{queryConfig.content}".</div>
        )}

        {/* Truyền dữ liệu đã được format vào TweetCard */}

        {formattedResults.map((tweet) => (
          <TweetCard key={tweet._id} tweet={tweet as unknown as TweetItem} />
        ))}
      </section>
    </main>
  )
}

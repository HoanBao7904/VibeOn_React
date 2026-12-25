import { useMemo, useState, useRef, useCallback } from 'react'
import { useInfiniteQuery } from '@tanstack/react-query'
import InfiniteScroll from 'react-infinite-scroll-component'
import searchsApi from '~/apis/searchs.api'
import { useDebounce } from '~/hooks/useDebounce'
import TweetCard from '~/components/TweetCard/TweetCard'
import type { ParamsAdvenced, SearchAdvencedItem, SearchTweetItem } from '~/types/searchs.type'
import { MediaTypeParams, PeopleFollowParam } from '~/types/enum.type'
import type { TweetItem } from '~/types/tweets.type'

const TRENDING_TAGS = [
  { tag: '#reactjs', count: '1.2K bài viết' },
  { tag: '#typescript', count: '856 bài viết' },
  { tag: '#vibecoding', count: '2.1K bài viết' },
  { tag: '#tailwindcss', count: '643 bài viết' },
  { tag: '#nextjs', count: '1.5K bài viết' }
]

const EXPLORE_TOPICS = ['Công nghệ', 'Lập trình', 'Thiết kế', 'AI', 'Blockchain']

const RECENT_KEY = 'vibeon_recent_searches'
const MAX_RECENT = 8

// Đọc recent từ localStorage (hàm thuần, dùng cho lazy initializer)
const loadRecent = (): string[] => {
  try {
    const raw = localStorage.getItem(RECENT_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

const saveRecent = (list: string[]) => {
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(list))
  } catch {
    // ignore
  }
}

// Bỏ dấu # và @ để gửi text thuần lên API
const stripSymbols = (raw: string) => raw.replace(/[#@]+/g, ' ').replace(/\s+/g, ' ').trim()

export default function SearchAdvanced() {
  // State tìm kiếm nội bộ (KHÔNG dùng URL query nữa)
  const [searchInput, setSearchInput] = useState('')
  const [content, setContent] = useState('') // từ khóa đã chốt (bấm Tìm kiếm)
  const [mediaType, setMediaType] = useState<string>('')
  const [peopleFollow, setPeopleFollow] = useState<string>('')
  const limit = 10

  // Lazy init recent từ localStorage, không cần useEffect
  const [recentSearches, setRecentSearches] = useState<string[]>(loadRecent)

  const [scrollProgress, setScrollProgress] = useState(0)
  const scrollRef = useRef<HTMLElement | null>(null)

  const debouncedContent = useDebounce(content, 500)
  const normalizedContent = useMemo(() => stripSymbols(debouncedContent), [debouncedContent])

  const { data, isLoading, fetchNextPage, hasNextPage, isError } = useInfiniteQuery({
    queryKey: ['search-infinite', normalizedContent, mediaType, peopleFollow, limit],
    queryFn: ({ pageParam = 1 }) =>
      searchsApi.searchAdvanced({
        content: normalizedContent,
        page: pageParam,
        limit,
        media_type: mediaType || undefined,
        people_follow: peopleFollow || undefined
      } as ParamsAdvenced),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, total_page } = lastPage.data.result
      return page < total_page ? page + 1 : undefined
    },
    enabled: normalizedContent.length >= 2,
    retry: false,
    staleTime: 1000 * 60 * 2
  })

  const rawResults: SearchAdvencedItem[] = useMemo(() => data?.pages.flatMap((p) => p.data.result.tweets) || [], [data])

  const formattedResults: SearchTweetItem[] = useMemo(
    () =>
      rawResults.map((item) => ({
        ...item,
        author: item.user,
        like_count: item.likes,
        comment_count: item.CommentCount,
        bookmark_count: item.bookmarks,
        retweet_count: item.retweetCount,
        hashtags: item.hashtags ?? [],
        mentions: item.mentions ?? []
      })),
    [rawResults]
  )

  const total = data?.pages[0]?.data.result.total ?? 0

  const handleScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollTop, scrollHeight, clientHeight } = el
    const max = scrollHeight - clientHeight
    setScrollProgress(max > 0 ? Math.min(100, (scrollTop / max) * 100) : 0)
  }, [])

  const hasSearch = normalizedContent.length >= 2

  // Ghi recent ngay trong event handler (không cần effect)
  const pushRecent = (kw: string) => {
    const clean = stripSymbols(kw)
    if (clean.length < 2) return
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(0, MAX_RECENT)
      saveRecent(next)
      return next
    })
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const kw = stripSymbols(searchInput)
    if (!kw) return
    pushRecent(kw)
    setContent(kw)
    setScrollProgress(0)
  }

  const handleQuickSearch = (keyword: string) => {
    const clean = stripSymbols(keyword)
    setSearchInput(clean)
    pushRecent(clean)
    setContent(clean)
    setScrollProgress(0)
  }

  const handleFilterChange = (key: 'media_type' | 'people_follow', value: string) => {
    if (key === 'media_type') {
      setMediaType((prev) => (prev === value ? '' : value))
    } else {
      setPeopleFollow((prev) => (prev === value ? '' : value))
    }
  }

  const handleRemoveRecent = (kw: string) => {
    setRecentSearches((prev) => {
      const next = prev.filter((x) => x !== kw)
      saveRecent(next)
      return next
    })
  }

  const handleClearRecent = () => {
    setRecentSearches([])
    try {
      localStorage.removeItem(RECENT_KEY)
    } catch {
      // ignore
    }
  }

  return (
    <>
      <style>{`
        #search-scroll-container::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
        #search-scroll-container {
          -ms-overflow-style: none !important;
          scrollbar-width: none !important;
        }
      `}</style>

      <main
        ref={scrollRef}
        id='search-scroll-container'
        onScroll={handleScroll}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        className='no-scrollbar relative w-full max-w-[600px] h-[calc(100vh-3.5rem)] overflow-y-auto border-r border-[#3f4851] bg-[#0f1419]'
      >
        {/* STICKY SEARCH HEADER */}
        <div className='sticky top-0 z-20 bg-[#0f1419]/90 backdrop-blur-md border-b border-[#3f4851] px-4 pt-3 pb-3'>
          {hasSearch && (
            <div className='absolute bottom-0 inset-x-0 h-[2px] bg-transparent pointer-events-none'>
              <div
                className='h-full bg-gradient-to-r from-[#1d9bf0] via-[#4f9cf9] to-[#8b5cf6] transition-[width] duration-150 ease-out'
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
          )}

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

          {hasSearch && (
            <div className='mt-3 flex flex-col gap-2.5'>
              <div className='flex items-center gap-1.5'>
                <button
                  onClick={() => handleFilterChange('media_type', '')}
                  className={`px-4 py-1.5 rounded-full text-[14px] font-medium transition-colors ${
                    !mediaType ? 'bg-[#30353b] text-white' : 'text-[#bfc7d3] hover:bg-[#252a30]'
                  }`}
                >
                  Tất cả
                </button>
                <button
                  onClick={() => handleFilterChange('media_type', MediaTypeParams.Image)}
                  className={`px-4 py-1.5 rounded-full text-[14px] font-medium transition-colors ${
                    mediaType === MediaTypeParams.Image
                      ? 'bg-[#30353b] text-white'
                      : 'text-[#bfc7d3] hover:bg-[#252a30]'
                  }`}
                >
                  Hình ảnh
                </button>
                <button
                  onClick={() => handleFilterChange('media_type', MediaTypeParams.Video)}
                  className={`px-4 py-1.5 rounded-full text-[14px] font-medium transition-colors ${
                    mediaType === MediaTypeParams.Video
                      ? 'bg-[#30353b] text-white'
                      : 'text-[#bfc7d3] hover:bg-[#252a30]'
                  }`}
                >
                  Video
                </button>
              </div>

              <div className='flex flex-wrap items-center justify-between gap-2'>
                <button
                  onClick={() => handleFilterChange('people_follow', PeopleFollowParam.following)}
                  className={`inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full text-[12px] font-medium transition-all ${
                    peopleFollow === PeopleFollowParam.following
                      ? 'bg-[#1d9bf0] text-white'
                      : 'bg-[#1b2025] border border-[#3f4851] text-[#bfc7d3]'
                  }`}
                >
                  <span className='material-symbols-outlined text-[16px]'>
                    {peopleFollow === PeopleFollowParam.following ? 'check_circle' : 'circle'}
                  </span>
                  <span>Người tôi đang theo dõi</span>
                </button>

                <div className='inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#1b2025] border border-[#3f4851] text-[12px] text-[#bfc7d3]'>
                  <span className='material-symbols-outlined text-[16px]'>tune</span>
                  <span>
                    Giới hạn: <strong className='text-white'>{limit} / trang</strong>
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SEARCH RESULTS / LANDING */}
        <section className='pb-20'>
          {hasSearch ? (
            <>
              {isLoading && <div className='p-8 text-center text-[#bfc7d3]'>Đang tìm kiếm...</div>}

              {isError && !isLoading && (
                <div className='p-8 text-center text-red-400'>
                  Có lỗi xảy ra khi tìm kiếm. Vui lòng thử lại sau ít phút.
                </div>
              )}

              {!isLoading && !isError && formattedResults.length === 0 && (
                <div className='p-8 text-center text-[#bfc7d3]'>
                  Không tìm thấy kết quả nào cho "{normalizedContent}".
                </div>
              )}

              {formattedResults.length > 0 && (
                <InfiniteScroll
                  dataLength={formattedResults.length}
                  next={() => fetchNextPage()}
                  hasMore={!!hasNextPage}
                  loader={<div className='p-4 text-center text-sm text-[#bfc7d3]'>Đang tải thêm...</div>}
                  endMessage={
                    <div className='p-4 text-center text-sm text-[#bfc7d3]'>Đã hiển thị tất cả {total} kết quả.</div>
                  }
                  scrollableTarget='search-scroll-container'
                  style={{ overflow: 'visible' }}
                >
                  {formattedResults.map((tweet) => (
                    <TweetCard key={tweet._id} tweet={tweet as unknown as TweetItem} />
                  ))}
                </InfiniteScroll>
              )}
            </>
          ) : (
            <div className='divide-y divide-[#252a30]'>
              {recentSearches.length > 0 && (
                <div className='px-4 py-4'>
                  <div className='flex items-center justify-between mb-2'>
                    <h3 className='text-white font-bold text-[15px]'>Tìm kiếm gần đây</h3>
                    <button onClick={handleClearRecent} className='text-[12px] text-[#1d9bf0] hover:underline'>
                      Xóa tất cả
                    </button>
                  </div>
                  <div className='flex flex-col'>
                    {recentSearches.map((kw) => (
                      <div
                        key={kw}
                        className='group flex items-center justify-between gap-2 py-2 px-1 rounded-lg hover:bg-[#161b22] cursor-pointer'
                        onClick={() => handleQuickSearch(kw)}
                      >
                        <div className='flex items-center gap-3 min-w-0'>
                          <span className='material-symbols-outlined text-[#7d8590] text-[18px]'>history</span>
                          <span className='text-[14px] text-white truncate'>{kw}</span>
                        </div>
                        <button
                          type='button'
                          onClick={(e) => {
                            e.stopPropagation()
                            handleRemoveRecent(kw)
                          }}
                          className='opacity-0 group-hover:opacity-100 w-7 h-7 rounded-full hover:bg-[#252a30] flex items-center justify-center text-[#bfc7d3] transition-all'
                          aria-label='Xóa'
                        >
                          <span className='material-symbols-outlined text-[16px]'>close</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className='px-4 py-4'>
                <h3 className='text-white font-bold text-[15px] mb-2'>Xu hướng hiện nay</h3>
                <div className='flex flex-col'>
                  {TRENDING_TAGS.map(({ tag, count }, idx) => (
                    <button
                      key={tag}
                      onClick={() => handleQuickSearch(tag)}
                      className='group flex items-center gap-3 text-left py-2.5 px-1 rounded-lg hover:bg-[#161b22] transition-colors'
                    >
                      <span className='w-5 text-center text-[13px] font-semibold text-[#7d8590]'>{idx + 1}</span>
                      <div className='min-w-0 flex-1'>
                        <p className='text-[15px] font-semibold text-white group-hover:text-[#1d9bf0] truncate'>
                          {tag}
                        </p>
                        <p className='text-[12px] text-[#7d8590]'>{count}</p>
                      </div>
                      <span className='material-symbols-outlined text-[#7d8590] text-[18px] opacity-0 group-hover:opacity-100 transition-opacity'>
                        trending_up
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className='px-4 py-4'>
                <h3 className='text-white font-bold text-[15px] mb-3'>Khám phá chủ đề</h3>
                <div className='flex flex-wrap gap-2'>
                  {EXPLORE_TOPICS.map((topic) => (
                    <button
                      key={topic}
                      onClick={() => handleQuickSearch(topic)}
                      className='px-3.5 py-1.5 rounded-full bg-[#1b2025] border border-[#3f4851] text-[#bfc7d3] hover:text-white hover:bg-[#252a30] hover:border-[#1d9bf0]/50 text-[13px] transition-colors'
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </>
  )
}

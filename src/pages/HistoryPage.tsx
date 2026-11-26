// import { useState } from 'react'
// import { useQuery } from '@tanstack/react-query'
// import apiLikes from '~/apis/likes.api' // Đường dẫn tới file api của bạn
// import HistoryCard from '~/components/HistoryCard/HistoryCard'

// export default function HistoryPage() {
//   // Quản lý tab hiện tại: 'bookmark' | 'like'
//   const [activeTab, setActiveTab] = useState<'bookmark' | 'like'>('like')

//   // Quản lý phân trang
//   const [page, setPage] = useState(1)
//   const limit = 10

//   // Gọi API tương ứng với từng Tab
//   const { data, isLoading } = useQuery({
//     // queryKey thay đổi khi đổi tab hoặc đổi page -> React Query tự động gọi lại API
//     queryKey: ['history', activeTab, page, limit],
//     queryFn: () => {
//       if (activeTab === 'like') {
//         return apiLikes.getHistoryLikes({ page, limit })
//       }
//       // Nếu có API bookmark thì gọi ở đây (Mình giả định hàm này tồn tại)
//       // return apiBookmarks.getHistoryBookmarks({ page, limit })
//     }
//   })

//   // Bóc tách dữ liệu từ API trả về
//   const tweets = data?.data.result.tweets || []
//   const totalPage = data?.data.result.total_page || 1
//   const totalItems = data?.data.result.total || 0

//   return (
//     <main className='mx-auto min-h-screen w-full max-w-[600px] border-x border-[#30353b]/50 bg-[#0f1419] font-sans text-[#dee3ea]'>
//       {/* HEADER & TABS */}
//       <div className='sticky top-0 z-30 bg-[#0f1419]/90 backdrop-blur-xl border-b border-[#30353b]/50 px-4 pt-4 pb-2'>
//         <div className='mb-3 flex items-center justify-between'>
//           <div className='flex items-center gap-2'>
//             <div className='flex h-9 w-9 items-center justify-center rounded-full bg-[#252a30] text-[#99cbff]'>
//               <span className='material-symbols-outlined text-[20px]'>bookmarks</span>
//             </div>
//             <div>
//               <h1 className='text-[20px] font-bold text-white flex items-center gap-2'>
//                 Lịch sử Lưu trữ & Lượt thích
//                 <span className='h-2 w-2 animate-pulse rounded-full bg-[#01ba7c]'></span>
//               </h1>
//               <p className='text-[13px] text-[#bfc7d3]'>Kho dữ liệu tương tác cá nhân</p>
//             </div>
//           </div>
//         </div>

//         {/* Thanh Tabs Chuyển đổi */}
//         <div className='flex rounded-full bg-[#0a0f14] p-1'>
//           <button
//             onClick={() => {
//               setActiveTab('bookmark')
//               setPage(1)
//             }}
//             className={`flex flex-1 items-center justify-center gap-2 rounded-full py-2 text-[14px] font-semibold transition-all ${
//               activeTab === 'bookmark' ? 'bg-[#252a30] text-[#1d9bf0] shadow-sm' : 'text-[#bfc7d3] hover:text-white'
//             }`}
//           >
//             <span
//               className='material-symbols-outlined text-[18px]'
//               style={{ fontVariationSettings: activeTab === 'bookmark' ? "'FILL' 1" : '' }}
//             >
//               bookmark
//             </span>
//             <span>Đã lưu</span>
//           </button>

//           <button
//             onClick={() => {
//               setActiveTab('like')
//               setPage(1)
//             }}
//             className={`flex flex-1 items-center justify-center gap-2 rounded-full py-2 text-[14px] font-semibold transition-all ${
//               activeTab === 'like' ? 'bg-[#252a30] text-[#ff5693] shadow-sm' : 'text-[#bfc7d3] hover:text-white'
//             }`}
//           >
//             <span
//               className='material-symbols-outlined text-[18px]'
//               style={{ fontVariationSettings: activeTab === 'like' ? "'FILL' 1" : '' }}
//             >
//               favorite
//             </span>
//             <span>Đã thích</span>
//           </button>
//         </div>
//       </div>

//       {/* DANH SÁCH BÀI VIẾT */}
//       <div className='flex flex-col'>
//         {isLoading ? (
//           <div className='p-8 text-center text-[#bfc7d3]'>Đang tải dữ liệu...</div>
//         ) : tweets.length === 0 ? (
//           <div className='p-8 text-center text-[#bfc7d3]'>Chưa có bài viết nào.</div>
//         ) : (
//           tweets.map((item) => <HistoryCard key={item.tweets._id} tweet={item} type={activeTab} />)
//         )}
//       </div>

//       {/* PHÂN TRANG (PAGINATION) */}
//       {tweets.length > 0 && (
//         <div className='flex items-center justify-between border-t border-[#30353b]/50 bg-[#0a0f14] p-4'>
//           <span className='text-[13px] text-[#bfc7d3]'>
//             Trang {page} / {totalPage} (Tổng {totalItems})
//           </span>
//           <div className='flex items-center gap-2'>
//             <button
//               disabled={page === 1}
//               onClick={() => setPage((p) => p - 1)}
//               className='flex items-center gap-1 rounded-full bg-[#1b2025] px-3 py-1.5 text-[13px] text-white hover:bg-[#252a30] disabled:opacity-50'
//             >
//               <span className='material-symbols-outlined text-[16px]'>chevron_left</span> Trước
//             </button>
//             <button
//               disabled={page === totalPage}
//               onClick={() => setPage((p) => p + 1)}
//               className='flex items-center gap-1 rounded-full bg-[#1b2025] px-3 py-1.5 text-[13px] text-white hover:bg-[#252a30] disabled:opacity-50'
//             >
//               Sau <span className='material-symbols-outlined text-[16px]'>chevron_right</span>
//             </button>
//           </div>
//         </div>
//       )}
//     </main>
//   )
// }

import { useInfiniteQuery } from '@tanstack/react-query'
import { useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import apiBooks from '~/apis/books.api'
import apiLikes from '~/apis/likes.api'
import HistoryCard from '~/components/HistoryCard/HistoryCard'

const LIMIT = 10

export default function HistoryPage() {
  // Quản lý tab hiện tại
  const [activeTab, setActiveTab] = useState<'like' | 'bookmark'>('like')

  // Gọi API dựa trên tab đang chọn
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError, refetch } = useInfiniteQuery({
    queryKey: ['history', activeTab],
    queryFn: ({ pageParam }) => {
      // Tùy vào tab mà gọi API tương ứng
      if (activeTab === 'like') {
        return apiLikes.getHistoryLikes({ page: pageParam, limit: LIMIT })
      }
      return apiBooks.getHistoryBooks({ page: pageParam, limit: LIMIT })
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      // Bóc tách an toàn cho cả 2 trường hợp
      const resultData = Array.isArray(lastPage.data.result)
        ? lastPage.data // Nếu là mảng (Bookmark)
        : lastPage.data.result // Nếu là object (Like)

      const { page = 1, total_page = 1 } = resultData
      return page < total_page ? page + 1 : undefined
    },
    select: (data) => ({
      tweets: data.pages.flatMap((page) => {
        // Nếu là mảng (Bookmark), trả về chính nó. Nếu là object (Like), trả về page.data.result.tweets
        const pageData = page.data.result
        return Array.isArray(pageData) ? pageData : pageData.tweets || []
      }),
      total: data.pages[0]?.data.total ?? 0 // Lấy total từ trang đầu tiên
    })
  })

  const tweets = data?.tweets ?? []
  const total = data?.total ?? 0

  return (
    <main className='mx-auto min-h-screen w-full max-w-[600px] border-x border-[#30353b]/50 bg-[#0f1419] font-sans text-[#dee3ea]'>
      {/* HEADER & TABS */}
      <div className='sticky top-0 z-30 border-b border-[#30353b]/50 bg-[#0f1419]/90 px-4 pb-2 pt-4 backdrop-blur-xl'>
        <div className='mb-3 flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <div className='flex h-9 w-9 items-center justify-center rounded-full bg-[#252a30] text-[#99cbff]'>
              <span className='material-symbols-outlined text-[20px]'>bookmarks</span>
            </div>
            <div>
              <h1 className='flex items-center gap-2 text-[20px] font-bold text-white'>
                Lịch sử tương tác
                <span className='h-2 w-2 animate-pulse rounded-full bg-[#01ba7c]'></span>
              </h1>
              <p className='text-[13px] text-[#bfc7d3]'>Tổng cộng {total} bài viết</p>
            </div>
          </div>
        </div>

        {/* Thanh Tabs */}
        <div className='flex rounded-full bg-[#0a0f14] p-1'>
          <button
            onClick={() => setActiveTab('bookmark')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full py-2 text-[14px] font-semibold transition-all ${
              activeTab === 'bookmark' ? 'bg-[#252a30] text-[#1d9bf0] shadow-sm' : 'text-[#bfc7d3] hover:text-white'
            }`}
          >
            <span
              className='material-symbols-outlined text-[18px]'
              style={{ fontVariationSettings: activeTab === 'bookmark' ? "'FILL' 1" : '' }}
            >
              bookmark
            </span>
            <span>Đã lưu</span>
          </button>

          <button
            onClick={() => setActiveTab('like')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full py-2 text-[14px] font-semibold transition-all ${
              activeTab === 'like' ? 'bg-[#252a30] text-[#ff5693] shadow-sm' : 'text-[#bfc7d3] hover:text-white'
            }`}
          >
            <span
              className='material-symbols-outlined text-[18px]'
              style={{ fontVariationSettings: activeTab === 'like' ? "'FILL' 1" : '' }}
            >
              favorite
            </span>
            <span>Đã thích</span>
          </button>
        </div>
      </div>

      {/* DANH SÁCH BÀI VIẾT */}
      <div className='flex flex-col'>
        {/* Loading lần đầu */}
        {isLoading && (
          <div className='flex flex-col gap-4 p-4'>
            {[1, 2, 3].map((i) => (
              <div key={i} className='flex animate-pulse gap-3'>
                <div className='h-10 w-10 rounded-full bg-[#252a30]' />
                <div className='flex flex-1 flex-col gap-2'>
                  <div className='h-3 w-1/3 rounded bg-[#252a30]' />
                  <div className='h-3 w-full rounded bg-[#252a30]' />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Lỗi */}
        {isError && (
          <div className='flex flex-col items-center gap-3 p-8 text-[14px] text-[#bfc7d3]'>
            <span>Không tải được lịch sử.</span>
            <button
              onClick={() => refetch()}
              className='rounded-full bg-[#1d9bf0] px-4 py-1.5 font-semibold text-white'
            >
              Thử lại
            </button>
          </div>
        )}

        {/* Trống */}
        {!isLoading && !isError && tweets.length === 0 && (
          <p className='p-8 text-center text-[14px] text-[#bfc7d3]'>Chưa có bài viết nào trong mục này.</p>
        )}

        {/* Có dữ liệu -> InfiniteScroll */}
        {tweets.length > 0 && (
          <InfiniteScroll
            dataLength={tweets.length}
            next={() => !isFetchingNextPage && fetchNextPage()}
            hasMore={!!hasNextPage}
            loader={<div className='py-4 text-center text-[14px] text-[#1d9bf0]'>Đang tải thêm...</div>}
            endMessage={<p className='py-6 text-center text-[13px] text-[#bfc7d3]'>Đã hiển thị toàn bộ lịch sử.</p>}
          >
            {/* {tweets.map((item) => (
              // SỬ DỤNG COMPONENT HISTORY CARD CỦA BẠN
              <HistoryCard key={item.tweets._id} tweet={item} type={activeTab} />
            ))} */}
            {tweets.map((item, index: number) => (
              // Thêm ?. và fallback index để tránh lỗi crash nếu item hoặc item.tweets bị undefined
              <HistoryCard key={item?.tweets?._id || index} tweet={item} type={activeTab} />
            ))}
          </InfiniteScroll>
        )}
      </div>
    </main>
  )
}

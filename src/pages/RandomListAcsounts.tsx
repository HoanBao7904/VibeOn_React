import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import followApi from '~/apis/follow.api'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

export default function RandomListAccounts() {
  const [searchQuery, setSearchQuery] = useState('')
  const [dismissedIds, setDismissedIds] = useState<string[]>([])

  const queryClient = useQueryClient()
  // Gọi API lấy danh sách user gợi ý
  const { data, isLoading, refetch, isFetching } = useQuery({
    queryKey: ['randomAccounts'],
    queryFn: () => followApi.getRandomListAcount(),
    staleTime: 5 * 60 * 1000 // Cache 5 phút
  })

  const folowerSomone = useMutation({
    mutationFn: (body: { followed_user_id: string }) => followApi.postFollow(body),
    onSuccess: () => {
      toast.success('Follow thành công!')
      queryClient.invalidateQueries({ queryKey: ['randomAccounts'] })
    },
    onError: () => {
      toast.error('Follow thất bại')
    }
  })

  const accounts = data?.data.result || []

  // Lọc theo tên hoặc username, và loại bỏ những người đã bị "Bỏ qua"
  const filteredAccounts = accounts.filter((acc) => {
    const matchesSearch =
      acc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      acc.username.toLowerCase().includes(searchQuery.toLowerCase())

    const isNotDismissed = !dismissedIds.includes(acc._id)

    return matchesSearch && isNotDismissed
  })

  const handleDismiss = (id: string) => {
    setDismissedIds((prev) => [...prev, id])
  }

  return (
    <main className='max-w-[600px] mx-auto min-h-screen border-x border-[#3f4851] bg-[#0f1419] flex flex-col font-sans text-[#dee3ea]'>
      {/* HEADER */}
      <header className='sticky top-0 z-20 bg-[#0f1419]/80 backdrop-blur-md border-b border-[#3f4851] px-4 py-3'>
        <div className='flex items-center justify-between gap-3'>
          <div className='flex items-center gap-4 min-w-0'>
            <Link
              to={'/'}
              className='w-9 h-9 rounded-full flex items-center justify-center text-[#dee3ea] hover:bg-[#252a30] active:scale-95 transition-all shrink-0'
            >
              <span className='material-symbols-outlined text-[20px]'>arrow_back</span>
            </Link>
            <div className='min-w-0'>
              <h1 className='text-[20px] font-bold text-white truncate'>Gợi ý theo dõi</h1>
              <p className='text-[13px] text-[#bfc7d3] truncate mt-0.5'>Những tài khoản phù hợp với bạn</p>
            </div>
          </div>

          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className='inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full border border-[#3f4851] bg-[#171c21] hover:bg-[#252a30] text-[#dee3ea] text-[14px] font-semibold active:scale-95 transition-all shrink-0'
          >
            <span
              className={`material-symbols-outlined text-[18px] text-[#99cbff] ${isFetching ? 'animate-spin' : ''}`}
            >
              refresh
            </span>
            <span>Làm mới</span>
          </button>
        </div>
      </header>

      {/* SEARCH BAR */}
      <section className='px-4 pt-3 pb-3 border-b border-[#3f4851] bg-[#0f1419]'>
        <div className='relative flex items-center'>
          <span className='material-symbols-outlined text-[20px] text-[#89919d] absolute left-4 pointer-events-none'>
            search
          </span>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className='w-full h-11 pl-11 pr-10 rounded-full bg-[#1b2025] border border-[#3f4851]/60 text-white placeholder:text-[#89919d] text-[15px] focus:outline-none focus:bg-[#0a0f14] focus:border-[#1d9bf0] focus:ring-1 focus:ring-[#1d9bf0] transition-all'
            placeholder='Tìm kiếm người dùng theo tên hoặc @username...'
            type='text'
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className='absolute right-3 w-7 h-7 rounded-full flex items-center justify-center text-[#bfc7d3] hover:bg-[#252a30] hover:text-white transition-colors'
            >
              <span className='material-symbols-outlined text-[16px]'>close</span>
            </button>
          )}
        </div>
      </section>

      {/* DANH SÁCH GỢI Ý */}
      <section className='flex-1 divide-y divide-[#3f4851]'>
        {isLoading ? (
          <div className='p-8 text-center text-[#bfc7d3]'>Đang tải gợi ý...</div>
        ) : filteredAccounts.length === 0 ? (
          <div className='flex flex-col items-center justify-center px-6 py-16 text-center'>
            <div className='w-14 h-14 rounded-full bg-[#1b2025] flex items-center justify-center text-[#89919d] mb-3 border border-[#3f4851]/60'>
              <span className='material-symbols-outlined text-[28px]'>person_search</span>
            </div>
            <h2 className='text-[17px] font-bold text-white'>Không tìm thấy gợi ý phù hợp</h2>
            <p className='text-[13px] text-[#bfc7d3] mt-1 max-w-xs'>
              Thử thay đổi từ khóa tìm kiếm hoặc làm mới trang để khám phá thêm tài khoản mới.
            </p>
          </div>
        ) : (
          filteredAccounts.map((user) => (
            <article
              key={user._id}
              className='group px-4 py-3.5 hover:bg-[#171c21]/70 transition-colors flex items-start gap-3'
            >
              <a href={`/${user.username}`} className='shrink-0 mt-0.5'>
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className='w-12 h-12 rounded-full object-cover border border-[#3f4851]'
                  />
                ) : (
                  <div className='w-12 h-12 rounded-full bg-gradient-to-br from-[#1d9bf0] to-[#01ba7c] flex items-center justify-center text-white font-bold text-[17px] border border-[#3f4851]/50 uppercase'>
                    {user.name.charAt(0)}
                  </div>
                )}
              </a>

              <div className='flex-1 min-w-0'>
                <div className='flex items-start justify-between gap-2'>
                  <div className='min-w-0'>
                    <div className='flex items-center gap-1'>
                      <a
                        href={`/${user.username}`}
                        className='text-[15px] font-bold text-white hover:underline truncate'
                      >
                        {user.name}
                      </a>
                      {user.verify === 1 && (
                        <span
                          className='material-symbols-outlined text-[16px] text-[#1d9bf0] shrink-0'
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          verified
                        </span>
                      )}
                    </div>
                    <p className='text-[13px] text-[#89919d] truncate'>@{user.username}</p>
                  </div>

                  <div className='flex items-center gap-1.5 shrink-0'>
                    <button
                      onClick={() => folowerSomone.mutate({ followed_user_id: user._id })}
                      className='h-9 px-4 rounded-full bg-[#1d9bf0] hover:bg-[#1d9bf0]/90 text-white font-semibold text-[14px] active:scale-95 transition-all'
                    >
                      Theo dõi
                    </button>
                    <button
                      onClick={() => handleDismiss(user._id)}
                      className='w-8 h-8 rounded-full flex items-center justify-center text-[#89919d] hover:text-white hover:bg-[#252a30] transition-colors'
                      title='Bỏ qua gợi ý'
                    >
                      <span className='material-symbols-outlined text-[18px]'>close</span>
                    </button>
                  </div>
                </div>

                {/* Hiển thị Bio hoặc Vị trí (nếu có) */}
                <p className='mt-1 text-[15px] text-[#dee3ea] truncate'>{user.bio || 'Chưa có tiểu sử'}</p>
                {user.location && (
                  <div className='flex items-center gap-1 mt-1 text-[#bfc7d3] text-[13px]'>
                    <span className='material-symbols-outlined text-[15px]'>location_on</span>
                    <span className='truncate'>{user.location}</span>
                  </div>
                )}
              </div>
            </article>
          ))
        )}
      </section>

      {/* FOOTER */}
      <footer className='px-4 py-4 border-t border-[#3f4851] bg-[#0f1419] flex items-center justify-between gap-4'>
        <span className='text-[13px] text-[#bfc7d3]'>
          Hiển thị <strong className='text-white font-semibold'>{filteredAccounts.length}</strong> / {accounts.length}{' '}
          gợi ý
        </span>
      </footer>
    </main>
  )
}

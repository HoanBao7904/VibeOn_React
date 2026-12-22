import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate, createSearchParams, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import followApi from '~/apis/follow.api'

export default function SidebarRight() {
  const navigate = useNavigate()
  const [searchValue, setSearchValue] = useState('')

  const queryClient = useQueryClient()

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['randomAccounts'],
    queryFn: () => followApi.getRandomListAcount(),
    staleTime: 5 * 60 * 1000 // Cache 5 phút
  })

  const suggestedUsers = data?.data.result
  const top5 = suggestedUsers ? suggestedUsers.slice(0, 5) : []

  const followMutation = useMutation({
    mutationFn: (body: { followed_user_id: string }) => followApi.postFollow(body),
    onSuccess: () => {
      toast.success('Follow thành công!')
      queryClient.invalidateQueries({ queryKey: ['randomAccounts'] })
    },
    onError: () => {
      toast.error('Follow thất bại')
    }
  })

  // Hàm xử lý khi submit ô tìm kiếm
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchValue.trim()) return

    navigate({
      pathname: '/search',
      search: createSearchParams({
        content: searchValue.trim(),
        page: '1',
        limit: '10'
      }).toString()
    })
  }

  return (
    <aside className='sticky top-14 hidden h-[calc(100vh-3.5rem)] w-[350px] shrink-0 overflow-y-auto pb-4 pl-4 lg:block [&::-webkit-scrollbar]:hidden'>
      <div className='flex flex-col gap-3 pt-3'>
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className='relative'>
          <span className='material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#89919d]'>
            search
          </span>
          <input
            type='text'
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder='Tìm kiếm VibeOn'
            className='w-full rounded-full bg-[#252a30] py-2 pl-12 pr-3 text-[15px] outline-none placeholder:text-[#89919d] focus:ring-1 focus:ring-[#1d9bf0]'
          />
        </form>

        {/* Premium */}
        <div className='flex flex-col gap-1 rounded-2xl bg-[#1b2025] p-4'>
          <span className='text-[17px] font-bold'>Đăng ký Vibe Premium</span>
          <p className='text-[13px] text-[#bfc7d3]'>
            Mở khóa huy hiệu xác minh neon, viết bài dài hơn và chia sẻ doanh thu quảng cáo.
          </p>
          <button className='mt-1 w-fit rounded-full bg-[#1d9bf0] px-4 py-1 text-sm font-semibold text-[#003050] hover:bg-[#99cbff]'>
            Xác minh ngay
          </button>
        </div>

        {/* gợi ý 5 người theo dõi */}
        <div className='flex flex-col gap-3 rounded-2xl bg-[#1b2025] p-4'>
          <div className='flex items-center justify-between'>
            <span className='text-[17px] font-bold'>Gợi ý theo dõi</span>
            {isFetching && (
              <span className='material-symbols-outlined animate-spin text-sm text-[#89919d]'>progress_activity</span>
            )}
          </div>

          {/* Loading skeleton */}
          {isLoading ? (
            <div className='flex flex-col gap-3'>
              {[1, 2, 3].map((i) => (
                <div key={i} className='flex animate-pulse items-center justify-between gap-2'>
                  <div className='flex items-center gap-2'>
                    <div className='h-9 w-9 rounded-full bg-[#252a30]' />
                    <div className='flex flex-col gap-1'>
                      <div className='h-3 w-24 rounded bg-[#252a30]' />
                      <div className='h-2.5 w-16 rounded bg-[#252a30]' />
                    </div>
                  </div>
                  <div className='h-7 w-16 rounded-full bg-[#252a30]' />
                </div>
              ))}
            </div>
          ) : top5.length === 0 ? (
            <p className='text-[13px] text-[#89919d]'>Chưa có gợi ý nào.</p>
          ) : (
            <div className='flex flex-col gap-3'>
              {top5.map((user) => {
                const isFollowingThis =
                  followMutation.isPending && followMutation.variables?.followed_user_id === user._id

                return (
                  <div key={user._id} className='flex items-center justify-between gap-2'>
                    <Link to={`/${user.username}`} className='flex min-w-0 items-center gap-2'>
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.name} className='h-9 w-9 shrink-0 rounded-full object-cover' />
                      ) : (
                        <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1d9bf0]/20 text-sm font-bold text-[#1d9bf0]'>
                          {user.name?.charAt(0).toUpperCase() || '?'}
                        </div>
                      )}
                      <div className='min-w-0'>
                        <p className='truncate text-sm font-semibold'>{user.name}</p>
                        <p className='truncate text-xs text-[#89919d]'>@{user.username}</p>
                      </div>
                    </Link>

                    <button
                      type='button'
                      disabled={isFollowingThis}
                      onClick={() => followMutation.mutate({ followed_user_id: user._id })}
                      className='shrink-0 rounded-full bg-white px-3 py-1 text-sm font-semibold text-black transition hover:bg-gray-200 disabled:opacity-60'
                    >
                      {isFollowingThis ? 'Đang theo dõi...' : 'Theo dõi'}
                    </button>
                  </div>
                )
              })}
            </div>
          )}

          {/* Xem thêm -> sang trang gợi ý (side left) */}
          <Link to='/suggestions' className='mt-1 text-sm text-[#1d9bf0] hover:underline'>
            Xem thêm
          </Link>
        </div>

        {/* Footer nhỏ (tùy chọn, giúp UI chuyên nghiệp hơn) */}
        <div className='flex flex-wrap gap-x-2 gap-y-1 px-2 text-xs text-[#71767b]'>
          <a href='#' className='hover:underline'>
            Điều khoản
          </a>
          <span>·</span>
          <a href='#' className='hover:underline'>
            Quyền riêng tư
          </a>
          <span>·</span>
          <a href='#' className='hover:underline'>
            Cookie
          </a>
        </div>
      </div>
    </aside>
  )
}

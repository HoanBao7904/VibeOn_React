import { useContext, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '~/contexts/app.contexts'
import CreatePostModal from './CreatePostModal'

const NAV_ITEMS = [
  { icon: 'home', label: 'Trang chủ', link: '/' },
  { icon: 'tag', label: 'Khám phá', link: '/search' },
  { icon: 'notifications', label: 'Thông báo', link: '/notifications' },
  { icon: 'mail', label: 'Tin nhắn', link: '/messages' },
  { icon: 'history', label: 'Lịch sử', link: '/historys' },
  {
    icon: 'person_add',
    label: 'Gợi ý theo dõi',
    link: '/suggestions'
  },
  { icon: 'person', label: 'Hồ sơ', link: '/me' },
  { icon: 'pending', label: 'Thêm', link: '/more' }
]

export default function SidebarLeft() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { profile, logout } = useContext(AppContext)
  const navigate = useNavigate()

  const name = profile?.name ?? 'Người dùng'
  const username = profile?.username ?? ''
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((w: string) => w[0])
    .join('')
    .toUpperCase()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const chuyenHuong = () => {
    navigate('/me')
  }

  return (
    <>
      <aside className='sticky top-14 flex h-[calc(100vh-3.5rem)] w-[68px] shrink-0 select-none flex-col justify-between px-1 pb-4 xl:w-[275px] xl:px-3'>
        <div className='flex flex-col gap-2 pt-3'>
          <nav className='flex flex-col gap-1'>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.label}
                to={item.link}
                end={item.link === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-full p-3 transition-colors ${
                    isActive
                      ? 'bg-[#252a30] font-bold text-[#dee3ea]'
                      : 'text-[#bfc7d3] hover:bg-[#252a30] hover:text-[#dee3ea]'
                  }`
                }
              >
                <span className='material-symbols-outlined text-[26px]'>{item.icon}</span>
                <span className='hidden text-[17px] font-bold xl:inline'>{item.label}</span>
              </NavLink>
            ))}
          </nav>
          <button
            onClick={() => setIsModalOpen(true)}
            className='mt-3 flex h-12 w-full items-center justify-center rounded-full bg-[#1d9bf0] font-bold text-[#003050] hover:bg-[#99cbff] active:scale-95'
          >
            <span className='material-symbols-outlined text-[24px] xl:hidden'>edit</span>
            <span className='hidden xl:inline'>Đăng Vibe</span>
          </button>
        </div>

        {/* Khu vực user + nút đăng xuất */}
        <div className='flex flex-col gap-1'>
          <button
            onClick={handleLogout}
            className='flex w-full items-center gap-3 rounded-full p-3 text-left text-[#ffb4ab] transition-colors hover:bg-[#ffb4ab]/10'
          >
            <span className='material-symbols-outlined text-[24px]'>logout</span>
            <span className='hidden text-[15px] font-semibold xl:inline'>Đăng xuất</span>
          </button>

          <div className='flex cursor-pointer items-center justify-between rounded-full p-2 hover:bg-[#252a30]'>
            <button onClick={chuyenHuong}>
              <div className='flex items-center gap-2'>
                <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#99cbff] font-bold text-[#003354]'>
                  {/* {initials} */}

                  {profile?.avatar ? (
                    <img src={profile.avatar} alt={initials} className='h-full w-full rounded-full object-cover' />
                  ) : (
                    initials
                  )}
                </div>
                <div className='hidden flex-col text-left xl:flex'>
                  <span className='max-w-[130px] truncate text-sm font-semibold'>{name}</span>
                  <span className='max-w-[130px] truncate text-[13px] text-[#bfc7d3]'>@{username}</span>
                </div>
                {/* <span className='material-symbols-outlined hidden text-[#bfc7d3] xl:inline'>more_horiz</span> */}
              </div>
            </button>
          </div>
        </div>
      </aside>
      <CreatePostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}

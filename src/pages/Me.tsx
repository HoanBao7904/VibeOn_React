import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import authApi from '~/apis/auth.api'
import FollowModal from '~/components/FollowModal/FollowModal'
import ProfileAvatarUpload from '~/components/ProfileAvatarUpload/ProfileAvatarUpload'
import ProfileCoverUpload from '~/components/ProfileCoverUpload/ProfileCoverUpload'
import TweetList from '~/components/TweetList'

const TABS = ['Bài Đăng', 'Bài Đăng Lại']

export default function Me() {
  const [modalType, setModalType] = useState<'follower' | 'following' | null>(null)

  const [activeTab, setActiveTab] = useState(0)
  const { data } = useQuery({
    queryKey: ['users/me'],
    queryFn: authApi.getMeApi
  })

  const dataMe = data?.data.result
  const totalFollowers = data?.data.totalFollower
  const totalFollowings = data?.data.totalFollowing

  const name = dataMe?.name ?? 'Người dùng'
  const username = dataMe?.username ?? ''

  // const initials = name
  //   .split(' ')
  //   .slice(0, 2)
  //   .map((w: string) => w[0])
  //   .join('')
  //   .toUpperCase()

  const birthday = dataMe?.date_of_birth
    ? new Date(dataMe.date_of_birth).toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
      })
    : ''

  const [openEdit, setOpenEdit] = useState(false)
  // const [copied, setCopied] = useState(false)

  // const handleCopy = () => {
  //   navigator.clipboard.writeText(`@${username}`).then(() => {
  //     setCopied(true)
  //     setTimeout(() => setCopied(false), 1800)
  //   })
  // }

  return (
    <>
      {/* Ảnh bìa */}
      <div className='relative z-0 h-44 w-full overflow-hidden bg-gradient-to-r from-[#0a0f14] via-[#1b2025] to-[#171c21] sm:h-52'>
        {/* <button className='absolute right-3 top-3 flex items-center gap-1 rounded-full bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur-md transition-colors hover:bg-background'>
          <span className='material-symbols-outlined text-[16px] text-[#99cbff]'>add_a_photo</span>
          <span>Thêm ảnh bìa</span>
        </button> */}
        <ProfileCoverUpload cover={dataMe?.cover_photo} />
      </div>

      {/* Thông tin cá nhân */}
      <div className='relative z-10 px-3 pb-4'>
        <div className='-mt-16 mb-3 flex items-end justify-between sm:-mt-20'>
          <div className='relative z-20 h-32 w-32 rounded-full bg-background p-1 shadow-xl sm:h-36 sm:w-36'>
            <div className='flex h-full w-full items-center justify-center rounded-full bg-gradient-to-tr from-[#252a30] via-[#1b2025] to-[#30353b]'>
              <ProfileAvatarUpload avatar={dataMe?.avatar} />
              {/* <span className='select-none text-[32px] font-black tracking-tight text-[#99cbff]'>{initials}</span> */}
            </div>
            {/* <ProfileAvatarUpload avatar={dataMe?.avatar} /> */}
          </div>
          <div className='relative z-20 flex items-center gap-1 pb-1'>
            <button className='flex h-10 w-10 items-center justify-center rounded-full bg-[#1b2025] transition-colors hover:bg-[#252a30]'>
              <span className='material-symbols-outlined text-[20px]'>more_horiz</span>
            </button>
            <button className='flex h-10 w-10 items-center justify-center rounded-full bg-[#1b2025] transition-colors hover:bg-[#252a30]'>
              <span className='material-symbols-outlined text-[18px]'>share</span>
            </button>
            <Link
              className='flex h-10 items-center justify-center rounded-full bg-[#30353b] px-5 text-sm font-semibold text-white transition-all hover:bg-[#3f454c] active:scale-95'
              to={'/me/edit'}
            >
              Chỉnh sửa hồ sơ
            </Link>
          </div>
        </div>

        <div className='flex flex-col gap-0.5'>
          <div className='flex flex-col gap-1'>
            <div className='flex flex-wrap items-center gap-2'>
              <h1 className='text-2xl font-bold tracking-tight text-white'>{name}</h1>

              <div
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                  dataMe?.verify ? 'bg-[#4adf9d]/15 text-[#4adf9d]' : 'bg-[#252a30] text-[#89919d]'
                }`}
              >
                <span className='material-symbols-outlined text-[14px]'>
                  {dataMe?.verify ? 'verified' : 'verified_user'}
                </span>
                <span>{dataMe?.verify ? 'Đã xác minh' : 'Chưa xác minh'}</span>
              </div>
            </div>

            <div className='flex items-center gap-4 text-[14px]'>
              {/* Bấm vào Đang theo dõi -> Mở Modal Following */}
              <button onClick={() => setModalType('following')} className='text-[#bfc7d3] hover:underline'>
                <strong className='text-white'>{totalFollowings}</strong> Đang theo dõi
              </button>

              {/* Bấm vào Người theo dõi -> Mở Modal Follower */}
              <button onClick={() => setModalType('follower')} className='text-[#bfc7d3] hover:underline'>
                <strong className='text-white'>{totalFollowers}</strong> Người theo dõi bạn
              </button>
            </div>
          </div>
        </div>

        <div className='mt-3 grid grid-cols-1 gap-x-4 gap-y-1 text-[13px] text-[#bfc7d3] sm:grid-cols-2'>
          {birthday && (
            <div className='flex items-center gap-1'>
              <span className='material-symbols-outlined text-[18px] text-[#ffb1c5]'>cake</span>
              <span>Sinh ngày {birthday}</span>
            </div>
          )}
          {dataMe?.location ? (
            <div className='flex items-center gap-1'>
              <span className='material-symbols-outlined text-[18px] text-[#89919d]'>location_on</span>
              <button className='text-left text-[#99cbff] hover:underline'>{dataMe?.location}</button>
            </div>
          ) : (
            <div className='flex items-center gap-1'>
              <span className='material-symbols-outlined text-[18px] text-[#89919d]'>location_on</span>
              <button className='text-left text-[#99cbff] hover:underline'>Thêm vị trí</button>
            </div>
          )}

          {dataMe?.website ? (
            <div className='flex items-center gap-1'>
              <span className='material-symbols-outlined text-[18px] text-[#89919d]'>link</span>
              <a
                href={dataMe.website}
                target='_blank'
                rel='noopener noreferrer'
                className='text-left text-[#99cbff] hover:underline'
              >
                {dataMe.website}
              </a>
            </div>
          ) : (
            <div className='flex items-center gap-1'>
              <span className='material-symbols-outlined text-[18px] text-[#89919d]'>link</span>
              <button className='text-left text-[#99cbff] hover:underline'>Thêm liên kết trang web</button>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      {/* Tabs */}
      <div className='flex w-full items-center border-b border-[#30353b]/50 bg-background px-2 sm:px-4 [&::-webkit-scrollbar]:hidden'>
        {TABS.map((tab, i) => (
          <button
            key={tab}
            type='button'
            onClick={() => setActiveTab(i)}
            className={`group relative flex-1 whitespace-nowrap py-3.5 text-center text-[15px] font-semibold outline-none transition-colors ${
              activeTab === i ? 'text-[#dee3ea]' : 'text-[#bfc7d3] hover:bg-[#171c21]/60 hover:text-[#dee3ea]'
            }`}
          >
            {tab}

            {/* Thanh gạch chân màu xanh của tab đang active */}
            {activeTab === i && (
              <span className='absolute bottom-0 left-1/2 h-1 w-16 -translate-x-1/2 rounded-full bg-[#1d9bf0]' />
            )}

            {/* Hiệu ứng hover nhẹ để dễ nhận biết */}
            {activeTab !== i && (
              <span className='absolute bottom-0 left-1/2 h-1 w-0 -translate-x-1/2 rounded-full bg-[#bfc7d3]/40 transition-all duration-200 group-hover:w-10' />
            )}
          </button>
        ))}
      </div>

      {/* Nội dung tab */}
      <TweetList type={activeTab === 0 ? 'post' : 'repost'} />

      {/* Modal chỉnh sửa hồ sơ */}
      {openEdit && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm'
          onClick={() => setOpenEdit(false)}
        >
          <div
            className='flex max-h-[90vh] w-full max-w-[550px] flex-col overflow-hidden rounded-3xl bg-[#171c21] shadow-2xl'
            onClick={(e) => e.stopPropagation()}
          >
            <div className='flex items-center justify-between bg-[#1b2025] px-4 py-3'>
              <div className='flex items-center gap-3'>
                <button
                  onClick={() => setOpenEdit(false)}
                  className='flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-[#30353b]'
                >
                  <span className='material-symbols-outlined text-[20px]'>close</span>
                </button>
                <span className='text-[17px] font-bold'>Chỉnh sửa hồ sơ</span>
              </div>
              <button
                onClick={() => setOpenEdit(false)}
                className='rounded-full bg-[#dee3ea] px-4 py-1 text-sm font-semibold text-background transition-all hover:bg-[#bfc7d3]'
              >
                Lưu
              </button>
            </div>

            <div className='flex flex-col gap-4 overflow-y-auto p-4'>
              <div className='flex h-32 w-full items-center justify-center rounded-2xl bg-[#252a30]'>
                <button className='flex h-10 w-10 items-center justify-center rounded-full bg-black/60 transition-colors hover:bg-black/80'>
                  <span className='material-symbols-outlined text-[20px]'>add_a_photo</span>
                </button>
              </div>

              <div className='flex flex-col gap-1 rounded-xl bg-[#1b2025] p-2'>
                <label className='text-xs font-medium text-[#89919d]'>Tên</label>
                <input type='text' defaultValue={name} className='bg-transparent text-[15px] outline-none' />
              </div>
              <div className='flex flex-col gap-1 rounded-xl bg-[#1b2025] p-2'>
                <label className='text-xs font-medium text-[#89919d]'>Tên người dùng</label>
                <input type='text' defaultValue={username} className='bg-transparent text-[15px] outline-none' />
              </div>
              <div className='flex flex-col gap-1 rounded-xl bg-[#1b2025] p-2'>
                <label className='text-xs font-medium text-[#89919d]'>Tiểu sử</label>
                <textarea
                  rows={3}
                  placeholder='Giới thiệu đôi nét về bản thân...'
                  className='resize-none bg-transparent text-[15px] outline-none placeholder:text-[#89919d]'
                />
              </div>
              <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
                <div className='flex flex-col gap-1 rounded-xl bg-[#1b2025] p-2'>
                  <label className='text-xs font-medium text-[#89919d]'>Vị trí</label>
                  <input
                    type='text'
                    placeholder='Đà Nẵng, Việt Nam'
                    className='bg-transparent text-[15px] outline-none placeholder:text-[#89919d]'
                  />
                </div>
                <div className='flex flex-col gap-1 rounded-xl bg-[#1b2025] p-2'>
                  <label className='text-xs font-medium text-[#89919d]'>Trang web</label>
                  <input
                    type='text'
                    placeholder='https://'
                    className='bg-transparent text-[15px] outline-none placeholder:text-[#89919d]'
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* hiển thị modalFollow */}
      {modalType && <FollowModal isOpen onClose={() => setModalType(null)} type={modalType} ownerName={name} />}
    </>
  )
}

import { useState } from 'react'
import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import InfiniteScroll from 'react-infinite-scroll-component' // Thư viện cuộn vô hạn
import { NotificationType } from '~/types/enum.type'
import { timeAgo } from '~/utils/time'
import apiNotifacations from '~/apis/notifacations'

export default function Notifications() {
  const queryClient = useQueryClient()
  const [activeTab, setActiveTab] = useState<'all' | 'unread'>('all')

  // 1. Dùng useInfiniteQuery để phân trang
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } = useInfiniteQuery({
    queryKey: ['notifications'], // Bạn có thể thêm activeTab vào đây nếu API hỗ trợ lọc
    queryFn: ({ pageParam }) => apiNotifacations.getNotifications({ page: pageParam, limit: 10 }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page = 1, total_page = 1 } = lastPage.data.result
      return page < total_page ? page + 1 : undefined // Hết trang thì trả về undefined
    },
    // Gộp dữ liệu các trang thành 1 mảng phẳng
    select: (data) => ({
      notifications: data.pages.flatMap((page) => page.data.result.notifications)
    })
  })

  const notifications = data?.notifications || []

  // Mutation đánh dấu đã đọc
  const readMutation = useMutation({
    mutationFn: (id: string) => apiNotifacations.readNotification({ _id: id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
    }
  })

  const filteredNotifications = activeTab === 'unread' ? notifications.filter((n) => !n.read) : notifications

  const handleNotificationClick = (id: string, isRead: boolean) => {
    if (!isRead) {
      readMutation.mutate(id)
    }
  }

  const renderIcon = (type: string) => {
    switch (type) {
      case NotificationType.LIKE:
        return { icon: 'favorite', color: 'text-[#ff5693]', bg: 'bg-[#ff5693]/15', text: 'đã thích bài viết của bạn' }
      case NotificationType.COMMENT:
        return {
          icon: 'chat_bubble',
          color: 'text-[#1d9bf0]',
          bg: 'bg-[#1d9bf0]/15',
          text: 'đã bình luận về bài viết của bạn'
        }
      case NotificationType.FOLLOW:
        return { icon: 'person_add', color: 'text-[#4adf9d]', bg: 'bg-[#4adf9d]/15', text: 'đã bắt đầu theo dõi bạn' }
      case NotificationType.RETWEET:
        return { icon: 'repeat', color: 'text-[#4adf9d]', bg: 'bg-[#4adf9d]/15', text: 'đã retweet bài viết của bạn' }
      case NotificationType.BOOKMARK:
        return { icon: 'bookmark', color: 'text-[#99cbff]', bg: 'bg-[#99cbff]/15', text: 'đã lưu bài viết của bạn' }
      case NotificationType.QUOTE_TWEET:
        return {
          icon: 'format_quote',
          color: 'text-[#99cbff]',
          bg: 'bg-[#99cbff]/15',
          text: 'đã trích dẫn bài viết của bạn'
        }
      case NotificationType.MENTION:
        return { icon: 'alternate_email', color: 'text-[#ffb1c5]', bg: 'bg-[#ffb1c5]/15', text: 'đã nhắc đến bạn' }
      default:
        return { icon: 'notifications', color: 'text-white', bg: 'bg-[#252a30]', text: 'đã tương tác với bạn' }
    }
  }

  if (isLoading) return <div className='p-8 text-center text-white'>Đang tải...</div>

  return (
    <main className='max-w-2xl mx-auto min-h-screen border-x border-[#3f4851] bg-[#0f1419] flex flex-col font-sans text-[#dee3ea]'>
      {/* HEADER & TABS */}
      <header className='sticky top-0 z-20 bg-[#0f1419]/80 backdrop-blur-md border-b border-[#3f4851]'>
        {/* ... Phần Header giữ nguyên ... */}
        <div className='flex items-center justify-between px-4 pt-3.5 pb-2.5'>
          <h1 className='text-[20px] font-bold text-white'>Thông báo</h1>
          <span className='text-[12px] text-[#bfc7d3]'>{notifications.filter((n) => !n.read).length} chưa đọc</span>
        </div>
        <div className='flex items-center gap-2 px-4 pb-3 overflow-x-auto no-scrollbar'>
          <button
            onClick={() => setActiveTab('all')}
            className={`h-8 px-4 rounded-full text-[14px] font-medium transition-all ${activeTab === 'all' ? 'bg-[#1d9bf0] text-white' : 'bg-[#252a30] text-[#bfc7d3]'}`}
          >
            Tất cả
          </button>
          <button
            onClick={() => setActiveTab('unread')}
            className={`h-8 px-4 rounded-full text-[14px] font-medium transition-all ${activeTab === 'unread' ? 'bg-[#1d9bf0] text-white' : 'bg-[#252a30] text-[#bfc7d3]'}`}
          >
            Chưa đọc
          </button>
        </div>
      </header>

      {/* DANH SÁCH THÔNG BÁO & PHÂN TRANG */}
      <div id='notification-scroll' className='flex-1 overflow-y-auto'>
        {filteredNotifications.length === 0 ? (
          <p className='p-8 text-center text-[#bfc7d3]'>Không có thông báo nào.</p>
        ) : (
          <InfiniteScroll
            dataLength={filteredNotifications.length}
            next={() => !isFetchingNextPage && fetchNextPage()}
            hasMore={!!hasNextPage}
            loader={<div className='py-4 text-center text-[14px] text-[#1d9bf0]'>Đang tải thêm...</div>}
            endMessage={<p className='py-6 text-center text-[13px] text-[#bfc7d3]'>Đã hiển thị toàn bộ thông báo.</p>}
            scrollableTarget='notification-scroll' // Cuộn trong vùng div này
          >
            {filteredNotifications.map((noti) => {
              const { icon, color, bg, text } = renderIcon(noti.type)
              const isRead = noti.read
              const sender = noti.sender
              const tweet = noti.tweet

              return (
                <div
                  key={noti._id}
                  onClick={() => handleNotificationClick(noti._id, isRead)}
                  className={`relative px-4 py-3.5 cursor-pointer border-b border-[#3f4851] transition-colors ${
                    !isRead ? 'bg-[#1d9bf0]/5 hover:bg-[#171c21]' : 'hover:bg-[#171c21]'
                  }`}
                >
                  {/* ... Toàn bộ nội dung bên trong thẻ div giữ nguyên ... */}
                  <div className='flex items-start gap-3'>
                    <div className={`flex-shrink-0 w-9 h-9 rounded-full ${bg} flex items-center justify-center mt-0.5`}>
                      <span
                        className={`material-symbols-outlined text-[20px] ${color}`}
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        {icon}
                      </span>
                    </div>
                    <div className='flex-1 min-w-0'>
                      <div className='flex items-start justify-between gap-2'>
                        <div className='flex items-center gap-2.5 min-w-0'>
                          {sender.avatar ? (
                            <img src={sender.avatar} className='w-9 h-9 rounded-full object-cover' />
                          ) : (
                            <div className='w-9 h-9 rounded-full bg-[#252a30] flex items-center justify-center text-white font-bold'>
                              {sender.name.charAt(0)}
                            </div>
                          )}
                          <div className='min-w-0'>
                            <div className='flex items-center gap-1.5'>
                              <span className='text-[15px] font-bold text-white truncate'>{sender.name}</span>
                              <span className='text-[13px] text-[#bfc7d3] truncate'>@{sender.username}</span>
                            </div>
                            <p className='text-[15px] text-[#bfc7d3] mt-0.5'>
                              {text} <span className='text-[#89919d]'>•</span>{' '}
                              <span className='text-[13px] text-[#89919d]'>{timeAgo(noti.created_at)}</span>
                            </p>
                          </div>
                        </div>
                        {!isRead && <span className='w-2.5 h-2.5 rounded-full bg-[#1d9bf0] flex-shrink-0 mt-2' />}
                      </div>
                      {tweet && (
                        <Link
                          to={`/tweet/${tweet._id}`}
                          className='block mt-3 p-3 rounded-xl bg-[#1b2025] border border-[#3f4851]/80 hover:bg-[#252a30] transition-colors'
                        >
                          <p className='text-[15px] text-white leading-relaxed line-clamp-3'>{tweet.content}</p>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </InfiniteScroll>
        )}
      </div>
    </main>
  )
}

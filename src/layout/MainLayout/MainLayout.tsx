import logoImg from '~/imgs/a.png'

import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import SidebarLeft from '~/components/SidebarLeft'
import SidebarRight from '~/components/SidebarRight'

interface Props {
  children?: ReactNode
}

export default function MainLayout({ children }: Props) {
  return (
    <div className='flex min-h-screen flex-col bg-background text-[#dee3ea] antialiased'>
      {/* Header */}
      <header className='sticky top-0 z-50 h-14 shrink-0 border-b border-[#252a30]/70 bg-[#0b0f14]/80 backdrop-blur-xl'>
        {/* đường gradient mảnh phía trên */}
        <div className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent' />

        <div className='mx-auto flex h-full w-full max-w-[1280px] items-center justify-between px-4'>
          {/* Logo */}
          <Link to='/' className='group flex items-center gap-2.5'>
            {/* Icon từ a.png */}
            <span className='relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 via-indigo-500/20 to-purple-500/20 ring-1 ring-white/10 transition-transform duration-200 group-hover:scale-105'>
              <span className='absolute inset-0 rounded-xl bg-blue-500/20 opacity-0 blur-md transition-opacity duration-200 group-hover:opacity-100' />
              <img src={logoImg} alt='VibeOn' className='relative h-6 w-6 rounded-lg object-cover' />
            </span>

            {/* Wordmark gradient */}
            <span className='text-xl font-extrabold tracking-tight leading-none'>
              <span className='bg-gradient-to-r from-white via-blue-100 to-blue-300 bg-clip-text text-transparent'>
                Vibe
              </span>
              <span className='bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent'>On</span>
            </span>

            {/* Badge (tuỳ chọn) */}
            <span className='hidden rounded-full border border-blue-400/30 bg-blue-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-300 sm:inline-block'>
              Beta
            </span>
          </Link>

          {/* Chỗ này sau này có thể thêm search / nút đăng nhập / avatar */}
          <div className='flex items-center gap-3'>{/* <UserMenu /> */}</div>
        </div>
      </header>

      {/* Vùng 3 cột */}
      <div className='mx-auto flex w-full max-w-[1280px] flex-1 justify-between'>
        <SidebarLeft />

        <div className='flex min-w-0 flex-1 justify-center'>
          <main className='min-h-[calc(100vh-3.5rem)] w-full max-w-[600px] border-x border-[#252a30] bg-background'>
            {children}
          </main>

          <SidebarRight />
        </div>
      </div>
    </div>
  )
}

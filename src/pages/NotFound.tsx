import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className='relative flex min-h-screen w-full flex-1 items-center justify-center overflow-hidden bg-[#0f1419] px-4 py-12 text-[#dee3ea] md:px-8'>
      {/* Hiệu ứng nền mờ (Ambient Glow) */}
      <div className='pointer-events-none absolute inset-0 flex items-center justify-center'>
        <div className='h-96 w-96 rounded-full bg-[#1d9bf0]/10 blur-3xl'></div>
      </div>

      <div className='relative z-10 flex w-full max-w-xl flex-col items-center text-center'>
        {/* Sóng âm ngắt kết nối + 404 */}
        <div className='mb-6 flex flex-col items-center'>
          <div className='mb-4 flex items-center gap-1.5 rounded-full border border-[#3f4851] bg-[#1b2025] px-4 py-2'>
            <span className='wave-bar h-3 w-1 rounded-full bg-[#1d9bf0]'></span>
            <span className='wave-bar wave-bar-delay-1 h-5 w-1 rounded-full bg-[#1d9bf0]'></span>
            <span className='h-2 w-1 rounded-full bg-[#3f4851]'></span>
            <span className='material-symbols-outlined mx-1 text-[#1d9bf0]'>signal_disconnected</span>
            <span className='h-2 w-1 rounded-full bg-[#3f4851]'></span>
            <span className='wave-bar wave-bar-delay-2 h-5 w-1 rounded-full bg-[#1d9bf0]'></span>
            <span className='wave-bar wave-bar-delay-3 h-3 w-1 rounded-full bg-[#1d9bf0]'></span>
          </div>

          <div className='select-none font-extrabold tracking-tight' style={{ fontSize: '96px', lineHeight: '1' }}>
            <span className='bg-gradient-to-r from-[#1d9bf0] via-[#99cbff] to-[#cfe5ff] bg-clip-text text-transparent'>
              404
            </span>
          </div>
        </div>

        {/* Tiêu đề chính */}
        <h1 className='mb-3 text-[32px] font-extrabold leading-9 tracking-tight text-white'>
          Ôi! Tần số này không tìm thấy
        </h1>

        {/* Mô tả */}
        <p className='mb-6 max-w-md text-[17px] leading-6 text-[#bfc7d3]'>
          Đường dẫn bạn truy cập có thể đã bị xóa, đổi tên hoặc nhập sai địa chỉ URL.
        </p>

        {/* Badge đường dẫn lỗi */}
        <div className='mb-8 inline-flex max-w-full items-center gap-2 overflow-hidden rounded-full border border-[#3f4851] bg-[#1b2025] px-3.5 py-1.5'>
          <span className='h-2 w-2 shrink-0 rounded-full bg-[#ff5693]'></span>
          <code className='truncate text-[12px] font-medium leading-3.5 text-[#bfc7d3]'>
            duong-dan-khong-ton-tai • 404 Not Found
          </code>
        </div>

        {/* Nút hành động */}
        <div className='flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row'>
          <Link
            to='/'
            className='inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1d9bf0] px-7 text-[15px] font-bold text-white transition-all duration-150 hover:opacity-90 active:scale-95 sm:w-auto'
          >
            <span className='material-symbols-outlined'>home</span>
            <span>Quay về Trang chủ</span>
          </Link>
        </div>
      </div>
    </main>
  )
}

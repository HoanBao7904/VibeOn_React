// // components/CreatePostModal.tsx
// import { useState, useContext, useRef } from 'react'
// import { useMutation, useQueryClient } from '@tanstack/react-query'
// import { toast } from 'react-toastify'
// import { AppContext } from '~/contexts/app.contexts'
// import tweetsApi from '~/apis/tweets.api'

// interface Props {
//   isOpen: boolean
//   onClose: () => void
// }

// export default function CreatePostModal({ isOpen, onClose }: Props) {
//   const { profile } = useContext(AppContext)
//   const [content, setContent] = useState('')
//   const [previewImage, setPreviewImage] = useState<string | null>(null)
//   const fileInputRef = useRef<HTMLInputElement>(null)
//   const queryClient = useQueryClient()

//   const name = profile?.name ?? 'Người dùng'
//   // const username = profile?.username ?? ''
//   const initials = name
//     .split(' ')
//     .slice(0, 2)
//     .map((w: string) => w[0])
//     .join('')
//     .toUpperCase()

//   const createPostMutation = useMutation({
//     mutationFn: (body: { content: string; image?: File }) => tweetsApi.createTweet(body),
//     onSuccess: () => {
//       toast.success('Đăng Vibe thành công!')
//       queryClient.invalidateQueries({ queryKey: ['posts'] })
//       // reset form
//       setContent('')
//       setPreviewImage(null)
//       onClose()
//     },
//     onError: () => {
//       toast.error('Đăng Vibe thất bại, thử lại sau!')
//     }
//   })

//   if (!isOpen) return null

//   const handleChooseImage = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
//     if (!file.type.startsWith('image/')) {
//       toast.error('Chỉ chọn file ảnh!')
//       return
//     }
//     const reader = new FileReader()
//     reader.onload = () => setPreviewImage(reader.result as string)
//     reader.readAsDataURL(file)
//   }

//   const handleSubmit = () => {
//     if (!content.trim()) {
//       toast.error('Nội dung không được để trống')
//       return
//     }
//     const file = fileInputRef.current?.files?.[0]
//     createPostMutation.mutate({ content: content.trim(), image: file })
//   }

//   return (
//     <div className='fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-16' onClick={onClose}>
//       {/* Modal box — stopPropagation để click vào trong không bị đóng */}
//       <div className='w-full max-w-[600px] rounded-2xl bg-[#16181c] p-4 shadow-xl' onClick={(e) => e.stopPropagation()}>
//         {/* Header */}
//         <div className='mb-4 flex items-center justify-between'>
//           <button onClick={onClose} className='rounded-full p-2 text-[#bfc7d3] hover:bg-[#252a30]'>
//             <span className='material-symbols-outlined'>close</span>
//           </button>
//           <span className='text-lg font-bold'>Đăng Vibe</span>
//           <div className='w-10' /> {/* spacer cân bằng */}
//         </div>

//         {/* User info + textarea */}
//         <div className='flex gap-3'>
//           <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#99cbff] font-bold text-[#003354]'>
//             {initials}
//           </div>
//           <div className='flex-1'>
//             <textarea
//               value={content}
//               onChange={(e) => setContent(e.target.value)}
//               placeholder='Chuyện gì đang xảy ra trong tần số của bạn?...'
//               rows={4}
//               maxLength={500}
//               className='w-full resize-none bg-transparent text-[17px] text-white outline-none placeholder:text-[#89919d]'
//             />
//             <div className='text-right text-xs text-[#89919d]'>{content.length}/500</div>

//             {/* Preview ảnh */}
//             {previewImage && (
//               <div className='relative mt-2'>
//                 <img src={previewImage} alt='preview' className='max-h-[300px] w-full rounded-xl object-cover' />
//                 <button
//                   onClick={() => {
//                     setPreviewImage(null)
//                     if (fileInputRef.current) fileInputRef.current.value = ''
//                   }}
//                   className='absolute right-2 top-2 rounded-full bg-black/60 p-1 text-white hover:bg-black/80'
//                 >
//                   <span className='material-symbols-outlined text-sm'>close</span>
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Footer: chọn ảnh + nút đăng */}
//         <div className='mt-4 flex items-center justify-between border-t border-[#2f3336] pt-3'>
//           <label className='cursor-pointer rounded-full p-2 text-[#1d9bf0] hover:bg-[#1d9bf0]/10'>
//             <span className='material-symbols-outlined'>image</span>
//             <input ref={fileInputRef} type='file' accept='image/*' className='hidden' onChange={handleChooseImage} />
//           </label>

//           <button
//             onClick={handleSubmit}
//             disabled={!content.trim() || createPostMutation.isPending}
//             className='rounded-full bg-[#1d9bf0] px-5 py-1.5 font-bold text-[#003050] hover:bg-[#99cbff] disabled:opacity-50'
//           >
//             {createPostMutation.isPending ? 'Đang đăng...' : 'Đăng Vibe'}
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// components/CreatePostModal/CreatePostModal.tsx
import { useEffect } from 'react'
import CreateTweet from '~/pages/CreateTweet'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export default function CreatePostModal({ isOpen, onClose }: Props) {
  // Khoá scroll body khi mở modal
  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [isOpen])

  // Đóng bằng phím Esc
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className='fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-14' onClick={onClose}>
      <div
        className='w-full max-w-[600px] overflow-hidden rounded-2xl bg-[#0a0f14] shadow-xl'
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header modal */}
        <div className='flex items-center justify-between border-b border-[#30353b]/60 px-4 py-3'>
          <button
            type='button'
            onClick={onClose}
            className='flex h-9 w-9 items-center justify-center rounded-full text-[#bfc7d3] hover:bg-[#252a30]'
          >
            <span className='material-symbols-outlined'>close</span>
          </button>
          <span className='text-[17px] font-bold'>Đăng Vibe</span>
          <div className='w-9' />
        </div>

        {/* Nội dung: tái sử dụng CreateTweet */}
        <CreateTweet autoFocus onSuccess={onClose} />
      </div>
    </div>
  )
}

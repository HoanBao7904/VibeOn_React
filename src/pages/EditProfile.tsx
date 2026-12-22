import { yupResolver } from '@hookform/resolvers/yup'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import authApi from '~/apis/auth.api'
import EditableField from '~/components/EditableField/EditableField'
import { updateMeRule, type UpdateFormData } from '~/rules/auth.rule'
import type { errorResponse } from '~/types/auth.type'
import { setProfile } from '~/utils/auth'
import { isAxiosUnprocessableEntityError } from '~/utils/utils'

export type EditTableField =
  'name' | 'date_of_birth' | 'bio' | 'location' | 'website' | 'username' | 'avatar' | 'cover_photo'

export default function EditProfile() {
  const [editingField, setEditingField] = useState<EditTableField | null>(null)

  const queryClient = useQueryClient()

  const {
    register,
    setError,
    reset, //cập nhập lại value của trường đó khi hủy thao tác
    handleSubmit
  } = useForm<UpdateFormData>({
    resolver: yupResolver(updateMeRule),
    defaultValues: {
      name: '',
      username: '',
      bio: '',
      location: '',
      website: '',
      date_of_birth: ''
    }
  })

  const { data } = useQuery({
    queryKey: ['me'],
    queryFn: () => authApi.getMeApi()
  })
  const me = data?.data.result

  const updateMutation = useMutation({
    mutationFn: authApi.patchUpdateMe
  })

  // Bấm nút Sửa: đưa form về giá trị hiện tại từ server rồi mở ô sửa
  const handleOpenEditName = (field: EditTableField) => {
    reset({
      name: me?.name ?? '',
      username: me?.username ?? '',
      bio: me?.bio ?? '',
      location: me?.location ?? '',
      website: me?.website ?? '',
      date_of_birth: me?.date_of_birth ? me.date_of_birth.slice(0, 10) : ''
    })
    setEditingField(field)
  }

  // Bấm Hủy: bỏ phần gõ dở, đóng ô
  const handleCancelName = () => {
    reset({
      name: me?.name ?? '',
      username: me?.username ?? '',
      bio: me?.bio ?? '',
      location: me?.location ?? '',
      website: me?.website ?? '',
      date_of_birth: me?.date_of_birth ? me.date_of_birth.slice(0, 10) : ''
    })
    setEditingField(null)
  }

  const onSubmit = handleSubmit((formData) => {
    if (!editingField) return

    const field = editingField
    let value = formData[field]

    if (field === 'date_of_birth' && value) {
      value = new Date(value).toISOString()
    }

    updateMutation.mutate(
      { [field]: value },
      {
        // 1. Nhận response từ API PATCH
        onSuccess: async (response) => {
          // 2. Lấy đúng cục data user mới từ API (như bạn gửi ở trên: result.value)
          const updatedUser = response.data.data?.value

          // 3. Bơm thẳng vào cache của React Query để UI lập tức đổi tên
          await queryClient.invalidateQueries({ queryKey: ['me'] })

          // 4. Cập nhật localStorage
          if (updatedUser) {
            setProfile(updatedUser)
          }

          // 5. Đóng form và báo thành công
          setEditingField(null)
          toast.success('Cập nhật thành công')
        },
        onError: (error) => {
          if (isAxiosUnprocessableEntityError<errorResponse>(error)) {
            const msg = error.response?.data.error?.[field]?.msg ?? 'Giá trị không hợp lệ'
            setError(field, { message: msg })
          }
        }
      }
    )
  })
  return (
    <div className='flex h-full w-full overflow-hidden bg-[#0a0e14] text-[#f1f5f9] font-sans antialiased selection:bg-[#1d9bf0]/30 selection:text-white'>
      {/* BEGIN: LeftMiniSidebar */}
      {/* <aside className='w-[72px] xl:w-[80px] border-r border-[#233044]/70 flex flex-col justify-between items-center py-6 px-2 bg-[#0d121a] shrink-0 z-20'>
        <div className='flex flex-col items-center gap-7 w-full'>
          <a className='p-2.5 rounded-2xl hover:bg-[#111721] transition-all duration-300 group' href='#' title='VibeOn'>
            <div className='w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-[1.5px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform flex items-center justify-center'>
              <div className='w-full h-full bg-[#0a0e14] rounded-[10px] flex items-center justify-center'>
                <svg
                  className='w-6 h-6 text-cyan-400'
                  fill='none'
                  stroke='currentColor'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='2.2'
                  viewBox='0 0 24 24'
                >
                  <path d='M2 10s3-5 5-5c3 0 4 10 7 10 2 0 4-5 6-5 1 0 2 1 2 1'></path>
                  <circle cx='12' cy='12' r='9' strokeOpacity='0.3'></circle>
                </svg>
              </div>
            </div>
          </a>

          <nav className='flex flex-col items-center gap-4 w-full'>
            <a
              className='p-3 text-[#94a3b8] hover:text-white hover:bg-[#111721]/80 rounded-xl transition group'
              href='#'
              title='Trang chủ'
            >
              <svg
                className='w-6 h-6 group-hover:scale-110 transition-transform'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                viewBox='0 0 24 24'
              >
                <path
                  d='M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                ></path>
              </svg>
            </a>
            <a
              className='p-3 text-[#94a3b8] hover:text-white hover:bg-[#111721]/80 rounded-xl transition group'
              href='#'
              title='Khám phá'
            >
              <svg
                className='w-6 h-6 group-hover:scale-110 transition-transform'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                viewBox='0 0 24 24'
              >
                <path
                  d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                ></path>
              </svg>
            </a>
            <a
              className='p-3 text-[#94a3b8] hover:text-white hover:bg-[#111721]/80 rounded-xl transition group'
              href='#'
              title='Vibe Reels'
            >
              <svg
                className='w-6 h-6 group-hover:scale-110 transition-transform'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                viewBox='0 0 24 24'
              >
                <path
                  d='M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                ></path>
                <path d='M21 12a9 9 0 11-18 0 9 9 0 0118 0z' strokeLinecap='round' strokeLinejoin='round'></path>
              </svg>
            </a>
            <a
              className='p-3 text-[#94a3b8] hover:text-white hover:bg-[#111721]/80 rounded-xl transition relative group'
              href='#'
              title='Tin nhắn'
            >
              <svg
                className='w-6 h-6 group-hover:scale-110 transition-transform'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                viewBox='0 0 24 24'
              >
                <path
                  d='M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                ></path>
              </svg>
              <span className='absolute top-2.5 right-2.5 w-2 h-2 bg-[#1d9bf0] rounded-full animate-ping'></span>
              <span className='absolute top-2.5 right-2.5 w-2 h-2 bg-[#1d9bf0] rounded-full'></span>
            </a>
            <a
              className='p-3 text-[#94a3b8] hover:text-white hover:bg-[#111721]/80 rounded-xl transition group'
              href='#'
              title='Thông báo'
            >
              <svg
                className='w-6 h-6 group-hover:scale-110 transition-transform'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                viewBox='0 0 24 24'
              >
                <path
                  d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                ></path>
              </svg>
            </a>
            <a
              className='p-3 text-[#94a3b8] hover:text-white hover:bg-[#111721]/80 rounded-xl transition group'
              href='#'
              title='Tạo bài viết mới'
            >
              <svg
                className='w-6 h-6 group-hover:scale-110 transition-transform'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                viewBox='0 0 24 24'
              >
                <path d='M12 4v16m8-8H4' strokeLinecap='round' strokeLinejoin='round'></path>
              </svg>
            </a>
            <a
              className='p-3 text-[#94a3b8] hover:text-white hover:bg-[#111721]/80 rounded-xl transition group'
              href='#'
              title='Trang cá nhân'
            >
              <div className='w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 p-[1.5px]'>
                <div className='w-full h-full bg-[#111721] rounded-full flex items-center justify-center text-xs font-bold text-cyan-300'>
                  HB
                </div>
              </div>
            </a>
          </nav>
        </div>

        <div className='flex flex-col items-center gap-3 w-full'>
          <a
            className='p-3 text-[#1d9bf0] bg-[#1d9bf0]/10 rounded-2xl border border-[#1d9bf0]/30 shadow-inner group'
            href='#'
            title='Cài đặt'
          >
            <svg className='w-6 h-6' fill='none' stroke='currentColor' strokeWidth='2.2' viewBox='0 0 24 24'>
              <path
                d='M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'
                strokeLinecap='round'
                strokeLinejoin='round'
              ></path>
              <path d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' strokeLinecap='round' strokeLinejoin='round'></path>
            </svg>
          </a>
        </div>
      </aside> */}

      {/* BEGIN: SettingsNavigationColumn */}

      {/* BEGIN: MainContentEditProfile */}
      <main className='flex-1 overflow-y-auto bg-[#0a0e14] p-6 lg:p-12 relative flex justify-center'>
        <div className='w-full max-w-2xl pb-24'>
          <div className='mb-8 flex items-center justify-between border-b border-[#233044]/50 pb-4'>
            <div className='flex flex-col gap-1.5'>
              <div className='flex items-center gap-3'>
                <button
                  type='button'
                  onClick={() => window.history.back()}
                  className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1b2025] text-[#dee3ea] transition-colors hover:bg-[#30353b] active:scale-95'
                  aria-label='Quay lại'
                >
                  <span className='material-symbols-outlined text-[22px]'>arrow_back</span>
                </button>
                <h2 className='text-2xl font-bold tracking-tight text-white lg:text-3xl'>Chỉnh sửa hồ sơ</h2>
              </div>
              <p className='text-sm text-[#94a3b8]'>
                Cập nhật thông tin cá nhân và định danh hiển thị trên VibeOn Network
              </p>
            </div>
          </div>

          <div className='space-y-6'>
            {/* NAME */}

            <EditableField
              type='text'
              editingField='name'
              activeEditingField={editingField}
              register={register}
              onsubmit={onSubmit}
              onCancel={handleCancelName}
              onOpenEdit={() => handleOpenEditName('name')}
              disabled={updateMutation.isPending}
              isLoading={updateMutation.isPending}
              me={me}
              label='Tên người dùng'
            />
            {/* USERNAME */}

            <EditableField
              type='text'
              editingField='username'
              activeEditingField={editingField}
              register={register}
              onsubmit={onSubmit}
              onCancel={handleCancelName}
              onOpenEdit={() => handleOpenEditName('username')}
              disabled={updateMutation.isPending}
              isLoading={updateMutation.isPending}
              me={me}
              label='Tên người dùng'
            />

            {/* BIO */}
            <EditableField
              type='text'
              editingField='bio'
              activeEditingField={editingField}
              register={register}
              onsubmit={onSubmit}
              onCancel={handleCancelName}
              onOpenEdit={() => handleOpenEditName('bio')}
              disabled={updateMutation.isPending}
              isLoading={updateMutation.isPending}
              me={me}
              label='Tiểu sử'
            />

            {/* LOCATION & WEBSITE */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              {/* Location */}

              <EditableField
                type='text'
                editingField='location'
                activeEditingField={editingField}
                register={register}
                onsubmit={onSubmit}
                onCancel={handleCancelName}
                onOpenEdit={() => handleOpenEditName('location')}
                disabled={updateMutation.isPending}
                isLoading={updateMutation.isPending}
                me={me}
                label='Vị trí'
              />

              {/* Website */}

              <EditableField
                type='text'
                editingField='website'
                activeEditingField={editingField}
                register={register}
                onsubmit={onSubmit}
                onCancel={handleCancelName}
                onOpenEdit={() => handleOpenEditName('website')}
                disabled={updateMutation.isPending}
                isLoading={updateMutation.isPending}
                me={me}
                label='Trang Web'
              />
            </div>

            {/* DOB */}
            <EditableField
              type='date'
              editingField='date_of_birth'
              activeEditingField={editingField}
              register={register}
              onsubmit={onSubmit}
              onCancel={handleCancelName}
              onOpenEdit={() => handleOpenEditName('date_of_birth')}
              disabled={updateMutation.isPending}
              isLoading={updateMutation.isPending}
              me={me}
              label='Ngày Sinh'
            />
          </div>
        </div>
      </main>
    </div>
  )
}

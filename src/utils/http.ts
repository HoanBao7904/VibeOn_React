import type { RegisterAndLoginResponse } from '~/types/auth.type'
import { clearStorage, getAccessToken, getRefreshToken, setAccessToken, setRefetchToken } from './auth'
import { toast } from 'react-toastify'
import type { AxiosError, AxiosInstance } from 'axios'
import config from '~/contexts/config.contexts'
import axios from 'axios'
import authApi from '~/apis/auth.api'
import type { RetryableConfig } from '~/types/utils.type'
class Http {
  instance: AxiosInstance
  private accessToken: string
  private refreshToken: string

  // chống spam nhiều request refresh cùng lúc
  private refreshTokenRequest: Promise<RegisterAndLoginResponse> | null

  constructor() {
    this.accessToken = getAccessToken() || ''
    this.refreshToken = getRefreshToken() || ''

    this.refreshTokenRequest = null

    this.instance = axios.create({
      baseURL: config.BASEURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json'
      }
    })

    // REQUEST INTERCEPTOR
    this.instance.interceptors.request.use(
      (config) => {
        if (this.accessToken && config.headers) {
          config.headers.Authorization = `Bearer ${this.accessToken}`
        }

        return config
      },
      (error) => Promise.reject(error)
    )

    // RESPONSE INTERCEPTOR
    this.instance.interceptors.response.use(
      async (response) => {
        const url = response.config.url

        if (url?.endsWith('/login') || url?.endsWith('/register')) {
          const data = response.data as RegisterAndLoginResponse

          this.accessToken = data.result?.access_token

          this.refreshToken = data.result?.refresh_token

          setAccessToken(this.accessToken)
          setRefetchToken(this.refreshToken)
        }

        if (url?.endsWith('/logout')) {
          this.accessToken = ''
          this.refreshToken = ''

          clearStorage()
        }

        return response
      },

      async (error: AxiosError) => {
        const response = error.response

        const originalRequest = error.config as RetryableConfig | undefined //dòng này axios trả về cấu hình lỗi chi tiết

        if (response?.status !== 422) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const data: any = response?.data

          const message = data?.message || error.message

          if (response?.status !== 401) {
            toast.error(message)
          }
        }

        const isRefreshTokenRequest = originalRequest?.url?.includes('/users/refresh-token')

        if (
          response?.status === 401 &&
          !isRefreshTokenRequest &&
          originalRequest &&
          !originalRequest?.hasRetried &&
          this.refreshToken
        ) {
          originalRequest.hasRetried = true

          try {
            /**
             * chỉ tạo request refresh đầu tiên
             */
            if (!this.refreshTokenRequest) {
              this.refreshTokenRequest = authApi
                .refreshToken({ refresh_Token: this.refreshToken })
                .then((res) => {
                  console.log(res.data)
                  return res.data
                })
                .finally(() => {
                  this.refreshTokenRequest = null
                })
            }

            /**
             * tất cả request cùng await
             */
            const refreshData = await this.refreshTokenRequest

            const { access_token, refresh_token } = refreshData.result

            /**
             * update memory
             */
            this.accessToken = access_token

            this.refreshToken = refresh_token

            /**
             * update localStorage
             */
            setAccessToken(access_token)
            setRefetchToken(refresh_token)

            /**
             * update request cũ
             */
            originalRequest.headers.Authorization = `Bearer ${access_token}`

            /**
             * retry request
             */
            return this.instance(originalRequest)
          } catch (refreshError) {
            this.accessToken = ''
            this.refreshToken = ''

            clearStorage()

            toast.error('Phiên đăng nhập đã hết hạn')

            window.location.href = '/login'

            return Promise.reject(refreshError)
          }
        }

        return Promise.reject(error)
      }
    )
  }
}

export const http = new Http().instance //tạo một instance của class Http và gán vào biến http

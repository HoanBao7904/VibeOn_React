import type { GetNotifacations } from '~/types/notification.types'
import type { SuccessReponseApi1 } from '~/types/utils.type'
import { http } from '~/utils/http'

interface Params {
  page?: number
  limit?: number
}

const apiNotifacations = {
  getNotifications(params: Params) {
    return http.get<SuccessReponseApi1<GetNotifacations>>('/notifications', { params })
  },
  readNotification(body: { _id: string }) {
    return http.put('/notifications/readNotifacation', body)
  }
}

export default apiNotifacations

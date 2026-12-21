import type { ParamsConfig } from '~/types/utils.type'
import useQueryParams from './useQueryParams'
import { isUndefined, omitBy } from 'lodash'

export type queryConfig = {
  [key in keyof ParamsConfig]: string
}

export default function useQueryConfig() {
  const queryPrams: queryConfig = useQueryParams() //lấy url lun là string
  const queryConfig: queryConfig = omitBy(
    {
      //thz omitby ai undefined thì nó ko lấy
      page: queryPrams.page || '1',
      limit: queryPrams.limit || '10', //hiển thị số items
      content: queryPrams.content,
      media_type: queryPrams.media_type,
      people_follow: queryPrams.people_follow
    },
    isUndefined
  )
  return queryConfig
}

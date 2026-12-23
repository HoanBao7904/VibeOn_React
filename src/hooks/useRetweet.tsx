import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import tweetsApi from '~/apis/tweets.api'

export function useRetweet() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ tweet_id, isRetweeted }: { tweet_id: string; isRetweeted: boolean }) => {
      if (isRetweeted) {
        return tweetsApi.unRetweet(tweet_id)
      }
      return tweetsApi.retweet(tweet_id)
    },

    onSuccess: (_, variables) => {
      toast.success(variables.isRetweeted ? 'Đã hủy Retweet' : 'Đã Retweet')
      queryClient.invalidateQueries({ queryKey: ['tweets/newsfeed'] })
      queryClient.invalidateQueries({ queryKey: ['history-post'] })
    },

    onError: () => {
      toast.error('Thao tác thất bại, thử lại sau!')
    }
  })
}

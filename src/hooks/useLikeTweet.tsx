import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import apiLikes from '~/apis/likes.api'

export function useLikeTweet() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ tweet_id, isLiked }: { tweet_id: string; isLiked: boolean }) => {
      return isLiked ? apiLikes.unLikeTweet(tweet_id) : apiLikes.likeTweet(tweet_id)
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tweets/newsfeed'] })
      queryClient.invalidateQueries({ queryKey: ['history-post'] })
    },

    onError: () => {
      toast.error('Thao tác thất bại, thử lại sau!')
    }
  })
}

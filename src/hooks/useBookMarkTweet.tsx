import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import apiBooks from '~/apis/books.api'

export function useBookMarkTweet() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ tweet_id, isBookmarked }: { tweet_id: string; isBookmarked: boolean }) => {
      return isBookmarked ? apiBooks.unBookMarkTweet(tweet_id) : apiBooks.bookMarkTweet(tweet_id)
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

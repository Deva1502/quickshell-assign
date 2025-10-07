import { useCallback } from 'react';

export const useInfiniteScroll = (ref, loadMore, dependency) => {
  return useCallback(() => {
    if (!ref.current) return;
    const { scrollTop, scrollHeight, clientHeight } = ref.current;
    if (scrollTop + clientHeight >= scrollHeight * 0.8) {
      loadMore();
    }
  }, [ref, loadMore, dependency]);
};

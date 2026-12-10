import { useCallback } from 'react'
import useSWR from 'swr'
import { loadStore, saveStore, STORE_KEY } from '@/helpers/local-storage.js'

const swrOptions = {
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
}

export function useToolData() {
  const { data: store, mutate } = useSWR(STORE_KEY, loadStore, swrOptions)

  const commit = useCallback(
    (updater) =>
      mutate(
        (current) => {
          if (!current) throw new Error('Toolbox data is not loaded yet.')
          const next = updater(current)
          saveStore(next)
          return next
        },
        { revalidate: false },
      ),
    [mutate],
  )

  return { store, commit }
}

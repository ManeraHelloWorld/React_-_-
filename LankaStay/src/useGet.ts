import { useEffect, useState } from 'react'
import { api, errorText } from './api'

export type RequestState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'data'; data: T }

export function useGet<T>(url: string) {
  const [state, setState] = useState<RequestState<T>>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const [lastUrl, setLastUrl] = useState(url)

  useEffect(() => {
    let active = true

    async function load() {
      try {
        const response = await api.get<T>(url)
        if (active) setState({ status: 'data', data: response.data })
      } catch (error) {
        if (active) setState({ status: 'error', message: errorText(error) })
      }
      if (active) setLastUrl(url)
    }

    load()
    return () => { active = false }
  }, [url, attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt(attempt + 1)
  }

  const loading: RequestState<T> = { status: 'loading' }
  return { state: lastUrl === url ? state : loading, retry }
}

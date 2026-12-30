import s from '../App.module.css'

interface ErrorProps {
  message: string
  retry: () => void
}

export function RequestError({ message, retry }: ErrorProps) {
  return (
    <div className={s.notice} role="alert">
      <p>{message}</p>
      <button className={s.secondary} onClick={retry}>Повторить</button>
    </div>
  )
}

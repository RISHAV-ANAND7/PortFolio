import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    document.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'))
  }, [])
}

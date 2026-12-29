'use client'

import { useEffect, useRef } from 'react'

/**
 * Many buttons here disappear once pressed, which would drop keyboard focus to
 * the top of the page. When that happens, move focus to the element marked
 * `data-focus-home` inside the container, or to the container itself.
 */
export function useKeepFocus<T extends HTMLElement>() {
  const container = useRef<T>(null)
  useEffect(() => {
    const root = container.current!
    let last: Node | null = null
    const remember = (event: FocusEvent) => {
      last = event.target as Node
    }
    const observer = new MutationObserver(() => {
      if (!last || last.isConnected || document.activeElement !== document.body) return
      last = null
      const home = root.querySelector<HTMLElement>('[data-focus-home]') ?? root
      home.focus({ preventScroll: true })
    })
    root.addEventListener('focusin', remember)
    observer.observe(root, { childList: true, subtree: true })
    return () => {
      root.removeEventListener('focusin', remember)
      observer.disconnect()
    }
  }, [])
  return container
}

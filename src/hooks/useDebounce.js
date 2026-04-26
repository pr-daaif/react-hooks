import { useState, useEffect, use } from 'react'

/**
 * @param {any}    value — la valeur à déboncer (ex : searchQuery)
 * @param {number} delay — délai en millisecondes (ex : 400)
 * @returns {any}  debouncedValue
 */
export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

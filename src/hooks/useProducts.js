import { useState, useEffect } from 'react'

const BASE_URL = 'https://dummyjson.com/products'
export const PAGE_SIZE = 12

/**
 * @param {string} searchQuery — mot-clé de recherche (vide = parcourir)
 * @param {number} page        — numéro de page, 1-based
 * @returns {{ products: Array, total: number, loading: boolean, error: string|null }}
 */
export function useProducts(searchQuery, page) {
  const [products, setProducts] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    const skip = (page - 1) * PAGE_SIZE
    const url = searchQuery
      ? `${BASE_URL}/search?q=${searchQuery}&limit=${PAGE_SIZE}&skip=${skip}`
      : `${BASE_URL}?limit=${PAGE_SIZE}&skip=${skip}`

    fetch(url)
      .then(res => res.json())
      .then(data => {
        setProducts(data.products)
        setTotal(data.total)
      })
      .catch(err => {
        setError(err.message)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [searchQuery, page])

  return {products, total, loading, error}
}

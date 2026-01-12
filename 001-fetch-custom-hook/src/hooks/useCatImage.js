import { useState, useEffect } from 'react'

const API_URL =
  "https://cataas.com/cat/says/hello?fontSize=50&fontColor=red&json=true";

export const useCatImage = () => {
  const [catImage, setCatImage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    handleFetchCatImage()
  }, [])

  const handleFetchCatImage = async () => {
    setIsLoading(true)
    const response = await fetch(API_URL)
    const data = await response.json()
    setCatImage(data.url)
    setIsLoading(false)
  }

  return { catImage, isLoading, handleFetchCatImage }
}
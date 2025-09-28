"use client"

import { useAuth } from "@/contexts/auth-context"

export function useUserStorage() {
  const { user } = useAuth()

  const getStorageKey = (key: string) => {
    if (!user) return key
    return `user-${user.id}-${key}`
  }

  const getItem = (key: string) => {
    const storageKey = getStorageKey(key)
    return localStorage.getItem(storageKey)
  }

  const setItem = (key: string, value: string) => {
    const storageKey = getStorageKey(key)
    localStorage.setItem(storageKey, value)
  }

  const removeItem = (key: string) => {
    const storageKey = getStorageKey(key)
    localStorage.removeItem(storageKey)
  }

  return { getItem, setItem, removeItem, user }
}

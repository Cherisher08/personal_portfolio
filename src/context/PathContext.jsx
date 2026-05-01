import { createContext, useContext, useState } from 'react'
import { PATH_THEMES } from '../lib/theme'

const PathContext = createContext(null)

export function PathProvider({ children }) {
  const [activePath, setActivePath] = useState('none')
  const theme = PATH_THEMES[activePath]

  return (
    <PathContext.Provider value={{ activePath, setActivePath, theme }}>
      {children}
    </PathContext.Provider>
  )
}

export function usePath() {
  const ctx = useContext(PathContext)
  if (!ctx) throw new Error('usePath must be used inside PathProvider')
  return ctx
}

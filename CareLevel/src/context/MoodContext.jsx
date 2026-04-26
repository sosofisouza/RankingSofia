import { createContext, useContext, useState } from 'react'

const MoodContext = createContext(null)

export function MoodProvider({ children }) {
  const [statusHoje, setStatusHoje] = useState('Normal')

  return (
    <MoodContext.Provider value={{ statusHoje, setStatusHoje }}>
      {children}
    </MoodContext.Provider>
  )
}

export function useMoodContext() {
  return useContext(MoodContext)
}

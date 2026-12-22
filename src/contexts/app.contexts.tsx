import type React from 'react'
import { createContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import authApi from '~/apis/auth.api'
import type { User } from '~/types/user.type'
import { clearStorage, getAccessToken, getProfile, getRefreshToken, localStorageEventTarget } from '~/utils/auth'

interface AppContextInterface {
  isAuthenticated: boolean
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>
  profile: User | null
  setProfile: React.Dispatch<React.SetStateAction<User | null>>
  logout: () => Promise<void>
}

const init: AppContextInterface = {
  isAuthenticated: Boolean(getAccessToken()),
  setIsAuthenticated: () => null,
  profile: getProfile(),
  setProfile: () => null,
  logout: async () => {}
}

// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext<AppContextInterface>(init)
//vì sao thz createContext cần giá trị init:vì khi mà ta không truyền value vào thì sẽ lấy thz init

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(init.isAuthenticated)
  const [profile, setProfile] = useState<User | null>(init.profile)
  const navigate = useNavigate()
  // const logout = async () => {
  //   const refetchToken = getRefreshToken()
  //   try {
  //     if (refetchToken) {
  //       await authApi.logoutAccount({ refresh_Token })
  //     }
  //   } catch (error) {
  //     console.error('Lỗi khi gọi API logout:', error)
  //   } finally {
  //     setIsAuthenticated(false)
  //     setProfile(null)
  //     clearStorage()
  //     navigate('/login')
  //   }
  // }
  useEffect(() => {
    const handleClearStorage = () => {
      setIsAuthenticated(false)
      setProfile(null)
      navigate('/login')
    }
    localStorageEventTarget.addEventListener('ClearStorage', handleClearStorage)
    return () => {
      localStorageEventTarget.removeEventListener('ClearStorage', handleClearStorage)
    }
  }, [navigate])

  const logout = async () => {
    const refresh_token = getRefreshToken()
    try {
      if (refresh_token) {
        await authApi.logoutAccount({ refresh_token })
      }
    } catch (err) {
      console.error('Lỗi khi gọi API logout:', err)
    } finally {
      clearStorage() // sẽ tự dispatch ClearStorage → useEffect ở trên lo setState + navigate
    }
  }

  return (
    <AppContext.Provider value={{ isAuthenticated, profile, setIsAuthenticated, setProfile, logout }}>
      {children}
    </AppContext.Provider>
  )
}

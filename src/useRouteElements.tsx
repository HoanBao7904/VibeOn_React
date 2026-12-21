import { useRoutes } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Me from './pages/Me'
import MainLayout from './layout/MainLayout/MainLayout'
import EditProfile from './pages/EditProfile'
import LoginOauth from './pages/LoginOauth'

import EmailVerifyPending from './pages/EmailVerifyPending'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import HomeFeeds from './pages/HomeFeeds'
import HistoryPage from './pages/HistoryPage'
import Notifications from './pages/Notifications'
import RandomListAccounts from './pages/RandomListAcsounts'
import SearchAdvanced from './pages/SearchAdvenced'

export default function useRouteElements() {
  const routeElement = useRoutes([
    {
      path: '/',
      element: (
        <MainLayout>
          <HomeFeeds />
        </MainLayout>
      )
    },
    {
      path: '/register',
      element: <Register />
    },
    {
      path: '/login',
      element: <Login />
    },
    {
      path: '/login/oauth',
      element: <LoginOauth />
    },
    {
      path: '/me',
      element: (
        <MainLayout>
          <Me />
        </MainLayout>
      )
    },
    {
      path: '/historys',
      element: (
        <MainLayout>
          <HistoryPage />
        </MainLayout>
      )
    },
    {
      path: '/me/edit/',
      element: <EditProfile />
    },
    {
      path: '/verify-email',
      element: <EmailVerifyPending />
    },
    {
      path: '/forgot-password',
      element: <ForgotPassword />
    },
    {
      path: '/reset-password',
      element: <ResetPassword />
    },
    {
      path: '/notifications',
      element: (
        <MainLayout>
          <Notifications />
        </MainLayout>
      )
    },
    {
      path: '/suggestions',
      element: (
        <MainLayout>
          <RandomListAccounts />
        </MainLayout>
      )
    },
    {
      path: '/search',
      element: (
        <MainLayout>
          <SearchAdvanced />
        </MainLayout>
      )
    }
  ])
  return routeElement
}

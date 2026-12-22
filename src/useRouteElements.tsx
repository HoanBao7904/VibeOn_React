import { Outlet, useRoutes, Navigate } from 'react-router-dom'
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
import { AppContext } from './contexts/app.contexts'
import { useContext } from 'react'
import SearchAdvanced from './pages/SearchAdvenced'
import NotFound from './pages/NotFound'

// eslint-disable-next-line react-refresh/only-export-components
const ProtectedRouter = () => {
  const { isAuthenticated } = useContext(AppContext)
  //nếu ko có access token thì ra lại trang login ngược lại thì tới tiếp
  return isAuthenticated ? <Outlet /> : <Navigate to='/login' />
}

// eslint-disable-next-line react-refresh/only-export-components
const RejectedRoute = () => {
  const { isAuthenticated } = useContext(AppContext)
  return !isAuthenticated ? <Outlet /> : <Navigate to='/' />
}

export default function useRouteElements() {
  const routeElement = useRoutes([
    //các route công khai
    {
      index: true, //nhận diện đây thz chính xếp ở đâu cx được
      path: '/', // đường dẫn gốc
      element: (
        <MainLayout>
          <HomeFeeds />
        </MainLayout>
      )
    },
    // Các route cần đăng nhập (Protected)
    {
      element: <ProtectedRouter />,
      children: [
        {
          path: '/notifications',
          element: (
            <MainLayout>
              <Notifications />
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
          path: 'me/edit/',

          element: (
            <MainLayout>
              <EditProfile />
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
          path: '/suggestions',
          element: (
            <MainLayout>
              <RandomListAccounts />
            </MainLayout>
          )
        }
      ]
    },
    //Các route chặn khi đã đăng nhập (Rejected)
    {
      element: <RejectedRoute />,
      children: [
        {
          path: '/login',
          element: <Login />
        },
        {
          path: 'register',
          element: <Register />
        },
        {
          path: '/login/oauth',
          element: <LoginOauth />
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
        }
      ]
    },
    // Bắt tất cả URL sai -> 404
    {
      path: '*',
      element: <NotFound />
    }
  ])
  return routeElement
}

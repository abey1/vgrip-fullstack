import { LoginForm } from '../components/auth/LoginForm'
import type { LoginDto } from '../features/auth/auth.types'
import { useNavigate } from 'react-router-dom'
import { useAppSelector } from '../hooks/hooks'
import {useEffect} from 'react'
import { refreshToken } from '../features/auth/auth.api'
import { getAccessToken } from '../api/axios'
import { useAppDispatch } from '../hooks/hooks'

interface LoginPageProps {
  onSubmit?: (values: LoginDto) => void
  onForgotPassword?: () => void
  onCreateAccount?: () => void
}

function useAuth(dispatch: any) {
    const {isAuthenticated} = useAppSelector((state) => state.auth)
    const navigate = useNavigate()
    useEffect(() => {
        async function getRefreshToken() {
        // console.log('getRefreshToken called once')
        // console.log("access token=====>", getAccessToken())
        // dispatch is sent to refreshToken api call to set isauthenticated to true
            await refreshToken(dispatch)
        }
        getRefreshToken()
    }, [])
    useEffect(() => {
        // isAuthenticated is set to true by refreshToken api call
        if (isAuthenticated) {
            // console.log('internally saved token =====>', getAccessToken())
            navigate('/campaigns')
        }
    }, [isAuthenticated, navigate])
}

export function LoginPage({
  onSubmit,
  onForgotPassword,
  onCreateAccount,
}: LoginPageProps) {
    // this dispatch is created to make the refreshtoken api call set isauthenticated to true
    const dispatch = useAppDispatch()
    //dispatch sent to useAuth hook to make the refreshtoken api call set isauthenticated to true
    useAuth(dispatch)

    
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="flex items-center justify-center px-4 py-16 sm:py-24">
        <LoginForm
         
          onForgotPassword={onForgotPassword}
          onCreateAccount={onCreateAccount}
        />
      </main>
    </div>
  )
}

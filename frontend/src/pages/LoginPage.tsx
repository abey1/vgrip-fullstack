import { LoginForm } from '../components/auth/LoginForm'
import type { LoginDto } from '../features/auth/auth.types'
import { useNavigate } from 'react-router-dom'
import { useAppSelector } from '../hooks/hooks'
import {useEffect} from 'react'

interface LoginPageProps {
  onSubmit?: (values: LoginDto) => void
  onForgotPassword?: () => void
  onCreateAccount?: () => void
}

function useAuth() {
    const {isAuthenticated} = useAppSelector((state) => state.auth)
    const navigate = useNavigate()
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/campaigns')
        }
    }, [isAuthenticated, navigate])
}

export function LoginPage({
  onSubmit,
  onForgotPassword,
  onCreateAccount,
}: LoginPageProps) {

    useAuth()

    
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

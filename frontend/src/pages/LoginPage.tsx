import { LoginForm, type LoginFormValues } from '../components/auth/LoginForm'

interface LoginPageProps {
  onSubmit?: (values: LoginFormValues) => void
  onForgotPassword?: () => void
  onCreateAccount?: () => void
}

export function LoginPage({
  onSubmit,
  onForgotPassword,
  onCreateAccount,
}: LoginPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="flex items-center justify-center px-4 py-16 sm:py-24">
        <LoginForm
          onSubmit={onSubmit}
          onForgotPassword={onForgotPassword}
          onCreateAccount={onCreateAccount}
        />
      </main>
    </div>
  )
}

import { useState, type FormEvent } from 'react'
import { Eye, EyeOff, Lock, User } from 'lucide-react'
import { Button } from '../ui/Button'
import { Card, CardHeader } from '../ui/Card'
import { Checkbox } from '../../components/ui/Checkbox'
import { Input } from '../ui/Input'

export interface LoginFormValues {
  username: string
  password: string
  rememberMe: boolean
}

interface LoginFormProps {
  onSubmit?: (values: LoginFormValues) => void
  onForgotPassword?: () => void
  onCreateAccount?: () => void
}

export function LoginForm({
  onSubmit,
  onForgotPassword,
  onCreateAccount,
}: LoginFormProps) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit?.({ username, password, rememberMe })
  }

  return (
    <Card className="w-full max-w-md p-8 sm:p-10">
      <CardHeader
        align="center"
        icon={<Lock className="size-5" />}
        title="Welcome back"
        description="Sign in to manage your campaigns and keep your lead pipeline moving."
      />

      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          label="Username"
          autoComplete="username"
          placeholder="e.g. alex.morgan"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          leftIcon={<User className="size-4" />}
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          leftIcon={<Lock className="size-4" />}
          rightIcon={
            showPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )
          }
          onRightIconClick={() => setShowPassword((prev) => !prev)}
          rightIconLabel={showPassword ? 'Hide password' : 'Show password'}
        />

        <div className="flex items-center justify-between gap-3">
          <Checkbox
            label="Remember me"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
          />
          <button
            type="button"
            onClick={onForgotPassword}
            className="text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            Forgot password?
          </button>
        </div>

        <Button type="submit" variant="primary" size="lg" fullWidth>
          Sign in
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        New to VGRIP?{' '}
        <button
          type="button"
          onClick={onCreateAccount}
          className="font-medium text-teal-600 hover:text-teal-700"
        >
          Create an account
        </button>
      </p>
    </Card>
  )
}

import { useState, type FormEvent } from 'react'
import { Eye, EyeOff, Lock, Mail, UserPlus, User } from 'lucide-react'
import { Button } from '../ui/Button'
import { Card, CardHeader } from '../ui/Card'
import { Input } from '../ui/Input'

export interface SignupFormValues {
  username: string
  email: string
  password: string
  confirmPassword: string
}

interface SignupFormProps {
  onSubmit?: (values: SignupFormValues) => void
  onSignIn?: () => void
}

export function SignupForm({ onSubmit, onSignIn }: SignupFormProps) {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit?.({ username, email, password, confirmPassword })
  }

  return (
    <Card className="w-full max-w-md p-8 sm:p-10">
      <CardHeader
        align="center"
        icon={<UserPlus className="size-5" />}
        title="Create your account"
        description="Set up your VGRIP workspace and start building your campaign pipeline."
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
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          leftIcon={<Mail className="size-4" />}
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          placeholder="Create a password"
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

        <Input
          label="Confirm password"
          type={showConfirmPassword ? 'text' : 'password'}
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          leftIcon={<Lock className="size-4" />}
          rightIcon={
            showConfirmPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )
          }
          onRightIconClick={() => setShowConfirmPassword((prev) => !prev)}
          rightIconLabel={
            showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
          }
        />

        <Button type="submit" variant="primary" size="lg" fullWidth>
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onSignIn}
          className="font-medium text-teal-600 hover:text-teal-700"
        >
          Sign in
        </button>
      </p>
    </Card>
  )
}

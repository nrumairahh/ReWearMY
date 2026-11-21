import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Info, Lock, Mail, User } from 'lucide-react'
import { Button, Card, Input, LeafDecor } from '@/components/ui'
import { Logo } from '@/components/layout'
import { isSupabaseConfigured } from '@/lib/supabaseClient'
import { useAuth } from '@/hooks/useAuth'
import { sendPasswordReset, signInWithEmail, signUpWithEmail } from '@/services/authService'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(mode, values) {
  const errors = {}
  if (mode === 'register' && values.fullName.trim().length < 2) errors.fullName = 'Please enter your full name.'
  if (!EMAIL_PATTERN.test(values.email)) errors.email = 'Enter a valid email address.'
  if (mode === 'register') {
    if (values.password.length < 8) errors.password = 'Use at least 8 characters.'
    if (values.confirmPassword !== values.password) errors.confirmPassword = 'Passwords do not match.'
  } else if (!values.password) {
    errors.password = 'Enter your password.'
  }
  return errors
}

const COPY = {
  login: {
    title: 'Welcome back!',
    subtitle: 'Sign in to continue',
    submit: 'Sign in',
    switchText: 'Don’t have an account?',
    switchLabel: 'Sign up',
    switchTo: '/register',
  },
  register: {
    title: 'Create your account',
    subtitle: 'Join ReWearMY to buy, sell and donate clothing',
    submit: 'Create account',
    switchText: 'Already have an account?',
    switchLabel: 'Sign in',
    switchTo: '/login',
  },
}

/** One page for both /login and /register. Pass mode="login" | "register". */
export default function AuthPage({ mode = 'login' }) {
  const copy = COPY[mode]
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, demoAvailable, signInDemo } = useAuth()

  const [values, setValues] = useState({ fullName: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [notice, setNotice] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const redirectTo = location.state?.from?.pathname ?? '/dashboard'
  if (isAuthenticated) return <Navigate to={redirectTo} replace />

  const setField = (field) => (event) => setValues((prev) => ({ ...prev, [field]: event.target.value }))

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError('')
    setNotice('')
    const found = validate(mode, values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSubmitting(true)
    try {
      if (mode === 'login') {
        await signInWithEmail(values)
        navigate(redirectTo, { replace: true })
      } else {
        const { session } = await signUpWithEmail(values)
        if (session) navigate('/dashboard', { replace: true })
        else setNotice('Account created! Check your email to confirm your address, then sign in.')
      }
    } catch (error) {
      setFormError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleForgotPassword = async () => {
    setFormError('')
    setNotice('')
    if (!EMAIL_PATTERN.test(values.email)) {
      setErrors({ email: 'Enter your email above first, then click “Forgot password?”.' })
      return
    }
    try {
      await sendPasswordReset(values.email)
      setNotice('If that email has an account, a reset link is on its way.')
    } catch (error) {
      setFormError(error.message)
    }
  }

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-sage via-canvas to-canvas">
      <LeafDecor />
      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md items-center px-4 py-10 sm:px-0">
        <Card padding="lg" className="w-full">
          <div className="mb-6 flex flex-col items-center gap-2 text-center">
            <Logo />
            <h1 className="mt-2 text-2xl md:text-3xl">{copy.title}</h1>
            <p className="text-sm text-ink-soft">{copy.subtitle}</p>
          </div>

          {!isSupabaseConfigured && (
            <p className="mb-4 flex gap-2 rounded-control bg-warning-soft p-3 text-sm text-warning" role="note">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                Sign-in is not connected yet. Add your Supabase keys to <code>.env</code> to enable it.
              </span>
            </p>
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            {mode === 'register' && (
              <Input
                label="Full name"
                autoComplete="name"
                leftIcon={User}
                placeholder="Aisyah Rahman"
                value={values.fullName}
                onChange={setField('fullName')}
                error={errors.fullName}
              />
            )}
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              leftIcon={Mail}
              placeholder="you@example.com"
              value={values.email}
              onChange={setField('email')}
              error={errors.email}
            />
            <Input
              label="Password"
              type="password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              leftIcon={Lock}
              placeholder={mode === 'login' ? 'Your password' : 'At least 8 characters'}
              value={values.password}
              onChange={setField('password')}
              error={errors.password}
            />
            {mode === 'register' && (
              <Input
                label="Confirm password"
                type="password"
                autoComplete="new-password"
                leftIcon={Lock}
                value={values.confirmPassword}
                onChange={setField('confirmPassword')}
                error={errors.confirmPassword}
              />
            )}

            {mode === 'login' && (
              <button
                type="button"
                onClick={handleForgotPassword}
                className="-mt-1 self-end text-sm font-medium text-primary hover:underline"
              >
                Forgot password?
              </button>
            )}

            {formError && (
              <p role="alert" className="rounded-control bg-danger-soft p-3 text-sm text-danger">
                {formError}
              </p>
            )}
            {notice && (
              <p role="status" className="rounded-control bg-sage p-3 text-sm text-primary">
                {notice}
              </p>
            )}

            <Button type="submit" size="lg" fullWidth loading={submitting}>
              {copy.submit}
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-ink-faint">
            <span className="h-px flex-1 bg-line" />
            or continue with
            <span className="h-px flex-1 bg-line" />
          </div>

          {/* Social login needs extra Supabase provider setup, so these stay disabled for now. */}
          <div className="grid grid-cols-3 gap-2">
            {['Google', 'Facebook', 'Apple'].map((provider) => (
              <Button key={provider} variant="outline" size="sm" disabled title="Coming soon">
                {provider}
              </Button>
            ))}
          </div>

          {demoAvailable && (
            <div className="mt-5 rounded-control border border-dashed border-primary/40 bg-sage/50 p-3 text-center">
              <Button variant="secondary" size="sm" fullWidth onClick={signInDemo}>
                Continue as demo user
              </Button>
              <p className="mt-2 text-xs text-ink-soft">
                Developer preview only. This button disappears once Supabase is connected and never ships in the final build.
              </p>
            </div>
          )}

          <p className="mt-6 text-center text-sm text-ink-soft">
            {copy.switchText}{' '}
            <Link to={copy.switchTo} state={location.state} className="font-semibold text-primary hover:underline">
              {copy.switchLabel}
            </Link>
          </p>
        </Card>
      </div>
    </div>
  )
}

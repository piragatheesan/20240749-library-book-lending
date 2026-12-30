import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import FormField from '../components/FormField'
import PageTitle from '../components/PageTitle'
import { useAuthStore } from '../store/authStore'

function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState({ username: false, password: false })
  const login = useAuthStore((state) => state.login)
  const navigate = useNavigate()

  const usernameError = username.trim().length < 3 ? 'Username must be at least 3 characters' : ''
  const passwordError = password.length < 6 ? 'Password must be at least 6 characters' : ''
  const hasErrors = usernameError !== '' || passwordError !== ''

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (hasErrors) return
    login()
    navigate('/')
  }

  return (
    <section>
      <PageTitle text="Login" />
      <form onSubmit={handleSubmit} noValidate>
        <FormField id="username" label="Username" value={username}
          error={touched.username ? usernameError : undefined}
          onChange={setUsername}
          onBlur={() => setTouched({ ...touched, username: true })} />
        <FormField id="password" label="Password" type="password" value={password}
          error={touched.password ? passwordError : undefined}
          onChange={setPassword}
          onBlur={() => setTouched({ ...touched, password: true })} />
        <Button type="submit" label="Log in" disabled={hasErrors} />
      </form>
    </section>
  )
}

export default LoginPage
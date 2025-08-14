import React, { useState } from 'react'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from 'firebase/auth'
import { auth } from '../firebaseConfig'
import { useNavigate } from 'react-router-dom'

const Auth = ({ setUser }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLogin, setIsLogin] = useState(true)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      let userCredential
      if (isLogin) {
        userCredential = await signInWithEmailAndPassword(auth, email, password)
      } else {
        userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        )
      }
      setUser(userCredential.user)
      navigate('/posts')
    } catch (error) {
      console.error('Ошибка аутентификации:', error)
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>{isLogin ? 'Вход' : 'Регистрация'}</h2>
        <input
          type="email"
          value={email}
          placeholder="email"
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          value={password}
          placeholder="password"
          required
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">
          {isLogin ? 'Войти' : 'Зарегистрироваться'}
        </button>
        <p className="change-login" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Создать аккаунт' : 'У меня уже есть аккаунт'}
        </p>
      </form>
    </div>
  )
}

export default Auth

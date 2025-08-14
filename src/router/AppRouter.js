import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from '../components/Home'
import '../styles/Nav.css'
import Blog from '../components/Blog'
import Auth from '../components/Auth'
import { auth } from '../firebaseConfig'
import ProtectedRoute from './ProtectedRoute'
import { onAuthStateChanged } from 'firebase/auth'

const AppRouter = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  if (loading) return <p>Загрузка...</p>

  return (
    <Router>
      <nav>
        <Link to="/">Главная</Link>
        <Link to="/posts">Блог</Link>
        {!user ? (
          <Link to="/login">Войти</Link>
        ) : (
          <button onClick={() => auth.signOut().then(() => setUser(null))}>
            Выйти
          </button>
        )}
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/posts"
          element={<ProtectedRoute user={user} element={<Blog />} />}
        />
        <Route path="/login" element={<Auth setUser={setUser} />} />
      </Routes>
    </Router>
  )
}

export default AppRouter

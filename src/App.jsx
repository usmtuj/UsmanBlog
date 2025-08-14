import React from 'react'
import './styles/App.css'
import './styles/PostList.css'
import './styles/Home.css'
import './styles/Form.css'
import { useState, useEffect } from 'react'
import AppRouter from './router/AppRouter'

function App() {
  return (
    <div className="Blog">
      <AppRouter />
    </div>
  )
}

export default App

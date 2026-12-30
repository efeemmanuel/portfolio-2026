import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/geist'
import './index.css'
import App from './App.jsx'
import { startMotion } from './lib/motion.js'
import { startTracking } from './lib/track.js'

startMotion()
startTracking()
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>,
)

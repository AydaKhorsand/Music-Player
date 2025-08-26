import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import MusicPlayer from './MusicPlayer.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <MusicPlayer />
  </>,
)

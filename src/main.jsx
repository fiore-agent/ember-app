import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// Remove default Vite styles
import './index.css'

createRoot(document.getElementById('root')).render(<App />)

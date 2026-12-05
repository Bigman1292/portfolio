// Blog pages (built by blog.ts) are plain HTML. This adds the site's styles and the same theme switch.
import { createRoot } from 'react-dom/client'
import './index.css'
import ThemeToggle from './components/ThemeToggle'

createRoot(document.getElementById('theme-toggle')!).render(<ThemeToggle />)

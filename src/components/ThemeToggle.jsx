import { Sun, Moon } from 'lucide-react'

/*
  ThemeToggle Component
  - Takes 'darkMode' (boolean) and 'setDarkMode' (function) as props
  - Toggles a CSS class on the <body> element to switch themes
  - Uses CSS variables defined in index.css for smooth transitions
*/

function ThemeToggle({ darkMode, setDarkMode }) {
  const handleToggle = () => {
    setDarkMode(!darkMode)
    // Toggle the 'dark-theme' class on the body element
    document.body.classList.toggle('dark-theme')
  }

  return (
    <button
      id="theme-toggle"
      className="theme-toggle-btn"
      onClick={handleToggle}
      title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {darkMode ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}

export default ThemeToggle

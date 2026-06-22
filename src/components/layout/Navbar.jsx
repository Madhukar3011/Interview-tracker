import { NavLink } from 'react-router-dom'
import { useInterview } from '../../context/InterviewContext'

const links = [
  { to: '/', label: 'Dashboard', icon: '📊' },
  { to: '/practice', label: 'Practice', icon: '💪' },
  { to: '/interview', label: 'Mock Interview', icon: '🎯' },
  { to: '/roadmap', label: 'Roadmap', icon: '🗺️' },
  { to: '/journal', label: 'Journal', icon: '📓' },
  { to: '/companies', label: 'Companies', icon: '🏢' },
  { to: '/bookmarks', label: 'Bookmarks', icon: '🔖' },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
]

export default function Navbar() {
  const { theme, setTheme, bookmarks } = useInterview()

  const toggleTheme = () => {
    setTheme(theme === 'corporate' ? 'dark' : 'corporate')
  }

  return (
    <div className="navbar bg-base-100 shadow-lg sticky top-0 z-50">
      <div className="navbar-start">
        <div className="dropdown lg:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to}>{link.icon} {link.label}</NavLink>
              </li>
            ))}
          </ul>
        </div>
        <NavLink to="/" className="btn btn-ghost text-xl font-bold gap-2">
          <span>🚀</span> InterviewPrep
        </NavLink>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-0">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `text-xs ${isActive ? 'active font-semibold' : ''}`
                }
              >
                {link.icon} {link.label}
                {link.to === '/bookmarks' && bookmarks.length > 0 && (
                  <span className="badge badge-primary badge-xs">{bookmarks.length}</span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="navbar-end gap-2">
        <button type="button" className="btn btn-ghost btn-circle" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'corporate' ? '🌙' : '☀️'}
        </button>
      </div>
    </div>
  )
}

import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { User } from '@/types'
import { authApi } from '@/lib/api'

export default function Header() {
  const [user, setUser] = useState<User | null>(null)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const navigate = useNavigate()

  // Function to update user state
  const updateUserState = () => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (error) {
        console.error('Error parsing user data:', error)
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
      }
    } else {
      setUser(null)
    }
  }

  useEffect(() => {
    // Initial check
    updateUserState()

    // Listen for storage changes (when login happens in another tab or programmatically)
    const handleStorageChange = () => {
      updateUserState()
    }

    // Listen for custom login event
    const handleLoginEvent = () => {
      updateUserState()
    }

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('userLoggedIn', handleLoginEvent)
    window.addEventListener('userLoggedOut', handleLoginEvent)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('userLoggedIn', handleLoginEvent)
      window.removeEventListener('userLoggedOut', handleLoginEvent)
    }
  }, [])

  const handleLogout = async () => {
    try {
      await authApi.logout()
      setUser(null)
      setShowUserMenu(false)
      
      // Dispatch custom event to notify other components
      window.dispatchEvent(new Event('userLoggedOut'))
      
      navigate('/')
    } catch (error) {
      console.error('Logout error:', error)
      // Still remove local data even if API call fails
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      setUser(null)
      
      // Dispatch custom event
      window.dispatchEvent(new Event('userLoggedOut'))
      
      navigate('/')
    }
  }

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-gray-900">
            EdBlogs2
          </Link>
          
          <div className="flex items-center space-x-6">
            <nav className="hidden md:flex space-x-6">
              <Link to="/" className="text-gray-600 hover:text-gray-900">
                Home
              </Link>
              <Link to="/blog" className="text-gray-600 hover:text-gray-900">
                Blog
              </Link>
            </nav>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 focus:outline-none"
                >
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                    {user.first_name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden md:block">{user.first_name}</span>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border">
                    <div className="px-4 py-2 border-b">
                      <p className="text-sm font-medium text-gray-900">
                        {user.first_name} {user.last_name}
                      </p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
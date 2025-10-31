import { useState } from 'react'
import Link from 'next/link'
import { FaHome, FaShoppingBag, FaList, FaPlus, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa'

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navItems = [
    { name: 'Dashboard', href: '/admin', icon: <FaHome /> },
    { name: 'Products', href: '/admin/products', icon: <FaShoppingBag /> },
    { name: 'View Products', href: '/products', icon: <FaList /> },
  ]

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const handleLogout = () => {
    // In a real app, you would implement actual logout logic
    window.location.href = '/'
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile sidebar toggle */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-md text-yellow-400 bg-black shadow border-2 border-yellow-400"
        >
          {sidebarOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed md:relative z-40 w-64 bg-black text-yellow-400 h-full transition-transform duration-300 transform border-r-2 border-yellow-400 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-4 border-b border-yellow-400">
          <h1 className="text-xl font-bold">E-Shop Admin</h1>
        </div>
        <nav className="mt-6">
          <ul>
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="flex items-center px-4 py-3 hover:bg-yellow-400 hover:text-black transition-colors"
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              <button
                onClick={handleLogout}
                className="w-full flex items-center px-4 py-3 hover:bg-yellow-400 hover:text-black transition-colors"
              >
                <span className="mr-3"><FaSignOutAlt /></span>
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 md:ml-0">
        <div className="p-6">
          {children}
        </div>
      </main>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-50 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
    </div>
  )
}

export default AdminLayout
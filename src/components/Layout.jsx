import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import AuthModal from './AuthModal'
import { useAuth } from '../contexts/AuthContext'

function Layout() {
  const { authModalOpen } = useAuth()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {authModalOpen && <AuthModal />}
    </div>
  )
}

export default Layout

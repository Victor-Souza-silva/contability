import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { 
  LayoutDashboard, 
  Users, 
  Receipt, 
  FileText, 
  LogOut, 
  User,
  Building,
  UserCheck,
  UserCog,
  Shield
} from 'lucide-react'

const Layout = ({ children }) => {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/clients', label: 'Clientes', icon: Users },
    { path: '/transactions', label: 'Lançamentos', icon: Receipt },
    { path: '/companies', label: 'Empresas', icon: Building },
    { path: '/hr-dashboard', label: 'RH Dashboard', icon: UserCog },
    { path: '/reports', label: 'Relatórios', icon: FileText },
    ...(user?.role === 'admin' ? [{ path: '/users', label: 'Usuários', icon: Shield }] : [])
  ]

  return (
    <div className="main-layout" style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <div className="sidebar" style={{
        width: '250px',
        padding: '20px 8px',
        boxShadow: '2px 0 20px rgba(0,0,0,0.1)'
      }}>
        <div style={{ 
          padding: '0 12px', 
          marginBottom: '30px', 
          borderBottom: '1px solid rgba(255, 255, 255, 0.2)', 
          paddingBottom: '20px' 
        }}>
          <h2 style={{ 
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontSize: '20px', 
            fontWeight: 'bold',
            margin: 0
          }}>
            Sistema Contábil
          </h2>
          <p style={{ 
            color: '#4a5568', 
            fontSize: '12px', 
            margin: '5px 0 0 0',
            fontWeight: '500'
          }}>
            Gestão Completa
          </p>
        </div>
        
        <nav>
          {menuItems.map(item => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '14px 12px',
                  textDecoration: 'none',
                  color: isActive ? '#667eea' : '#4a5568',
                  backgroundColor: isActive ? 'rgba(102, 126, 234, 0.1)' : 'transparent',
                  borderRadius: '12px',
                  marginBottom: '8px',
                  fontSize: '14px',
                  fontWeight: isActive ? '600' : '500',
                  border: isActive ? '1px solid rgba(102, 126, 234, 0.2)' : '1px solid transparent',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.target.style.backgroundColor = 'rgba(102, 126, 234, 0.05)'
                    e.target.style.color = '#667eea'
                    e.target.style.transform = 'translateX(5px)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.target.style.backgroundColor = 'transparent'
                    e.target.style.color = '#4a5568'
                    e.target.style.transform = 'translateX(0px)'
                  }
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {isActive && (
                  <div style={{
                    position: 'absolute',
                    right: '8px',
                    width: '4px',
                    height: '4px',
                    backgroundColor: '#667eea',
                    borderRadius: '50%'
                  }} />
                )}
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <header style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '20px 30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}>
          <div style={{ flex: 1 }} />
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 16px',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              borderRadius: '12px',
              color: '#2d3748'
            }}>
              <User size={20} />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ color: '#2d3748', fontWeight: '600', lineHeight: '1.2' }}>{user?.name}</span>
                <span style={{ 
                  color: '#718096', 
                  fontSize: '12px', 
                  fontWeight: '500',
                  lineHeight: '1.2'
                }}>
                  {user?.role === 'admin' ? 'Administrador' : user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)} - {user?.department}
                </span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              style={{
                background: 'linear-gradient(135deg, #e53e3e, #c53030)',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 16px',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(229, 62, 62, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)'
                e.target.style.boxShadow = '0 6px 20px rgba(229, 62, 62, 0.4)'
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0px)'
                e.target.style.boxShadow = '0 4px 15px rgba(229, 62, 62, 0.3)'
              }}
            >
              <LogOut size={16} />
              Sair
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main style={{
          flex: 1,
          padding: '30px',
          background: 'transparent',
          overflow: 'auto',
          color: '#2d3748'
        }}>
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
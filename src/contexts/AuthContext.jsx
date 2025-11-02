import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Verificar se há um usuário logado no localStorage
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  // Base de usuários simulada - em produção viria de uma API
  const users = [
    {
      id: 1,
      name: 'Victor Vasconcelos',
      email: 'victor@contabilidade.com',
      password: 'admin123',
      role: 'admin',
      department: 'Administração',
      clientPortfolio: [], // Admin tem acesso a todos
      permissions: ['all']
    },
    {
      id: 2,
      name: 'Maria Silva',
      email: 'maria@contabilidade.com',
      password: 'maria123',
      role: 'contador',
      department: 'Contábil',
      clientPortfolio: [1, 3, 5], // IDs dos clientes que ela gerencia
      permissions: ['clients', 'transactions', 'reports']
    },
    {
      id: 3,
      name: 'João Santos',
      email: 'joao@contabilidade.com',
      password: 'joao123',
      role: 'analista',
      department: 'Fiscal',
      clientPortfolio: [2, 4, 6],
      permissions: ['clients', 'transactions']
    },
    {
      id: 4,
      name: 'Ana Costa',
      email: 'ana@contabilidade.com',
      password: 'ana123',
      role: 'rh',
      department: 'Recursos Humanos',
      clientPortfolio: [1, 2, 3, 4, 5, 6], // RH gerencia funcionários de todos os clientes
      permissions: ['companies', 'employees', 'hr-dashboard']
    }
  ]

  const login = async (email, password) => {
    try {
      // Simulação de login - em produção, seria uma chamada para API
      const foundUser = users.find(u => u.email === email && u.password === password)
      
      if (foundUser) {
        const userData = {
          id: foundUser.id,
          name: foundUser.name,
          email: foundUser.email,
          role: foundUser.role,
          department: foundUser.department,
          clientPortfolio: foundUser.clientPortfolio,
          permissions: foundUser.permissions
        }
        
        setUser(userData)
        setIsAuthenticated(true)
        localStorage.setItem('user', JSON.stringify(userData))
        return { success: true }
      } else {
        return { success: false, message: 'Email ou senha inválidos' }
      }
    } catch (error) {
      return { success: false, message: 'Erro ao fazer login' }
    }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('user')
  }

  // Funções para gerenciar usuários (apenas admins)
  const getAllUsers = () => {
    if (user?.role !== 'admin') return []
    return users.map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      department: u.department,
      clientPortfolio: u.clientPortfolio,
      permissions: u.permissions
    }))
  }

  const updateUserPortfolio = (userId, clientIds) => {
    if (user?.role !== 'admin') return false
    const userIndex = users.findIndex(u => u.id === userId)
    if (userIndex !== -1) {
      users[userIndex].clientPortfolio = clientIds
      return true
    }
    return false
  }

  const hasPermission = (permission) => {
    if (!user) return false
    if (user.role === 'admin') return true
    return user.permissions.includes(permission) || user.permissions.includes('all')
  }

  const canAccessClient = (clientId) => {
    if (!user) return false
    if (user.role === 'admin') return true
    return user.clientPortfolio.includes(clientId)
  }

  const getUserClients = () => {
    if (!user) return []
    if (user.role === 'admin') return [] // Admin tem acesso a todos, retorna vazio para indicar "todos"
    return user.clientPortfolio
  }

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
    getAllUsers,
    updateUserPortfolio,
    hasPermission,
    canAccessClient,
    getUserClients
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
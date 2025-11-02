import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export const DataProvider = ({ children }) => {
  const { user, getUserClients, canAccessClient } = useAuth()
  const [allClients, setAllClients] = useState([])
  const [allTransactions, setAllTransactions] = useState([])
  const [employees, setEmployees] = useState([])
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(false)

  // Dados filtrados baseados no usuário
  const clients = user?.role === 'admin' 
    ? allClients 
    : allClients.filter(client => canAccessClient(client.id))
    
  const transactions = user?.role === 'admin'
    ? allTransactions
    : allTransactions.filter(transaction => canAccessClient(transaction.clientId))

  // Dados iniciais simulados
  useEffect(() => {
    const initialClients = [
      {
        id: 1,
        name: 'Empresa ABC Ltda',
        email: 'contato@abc.com.br',
        phone: '(11) 99999-9999',
        cnpj: '12.345.678/0001-90',
        address: 'Rua das Flores, 123 - São Paulo/SP',
        createdAt: '2024-01-15',
        responsibleUserId: 2,
        responsibleUserName: 'Maria Silva'
      },
      {
        id: 2,
        name: 'Comercial XYZ',
        email: 'financeiro@xyz.com.br',
        phone: '(11) 88888-8888',
        cnpj: '98.765.432/0001-10',
        address: 'Av. Paulista, 456 - São Paulo/SP',
        createdAt: '2024-02-10',
        responsibleUserId: 3,
        responsibleUserName: 'João Santos'
      },
      {
        id: 3,
        name: 'Tech Innovation S.A.',
        email: 'contato@techinnovation.com.br',
        phone: '(21) 97777-7777',
        cnpj: '11.222.333/0001-44',
        address: 'Av. das Nações Unidas, 789 - Rio de Janeiro/RJ',
        createdAt: '2024-03-05',
        responsibleUserId: 2,
        responsibleUserName: 'Maria Silva'
      },
      {
        id: 4,
        name: 'Serviços Digitais Ltda',
        email: 'admin@servicosdigitais.com.br',
        phone: '(31) 96666-6666',
        cnpj: '22.333.444/0001-55',
        address: 'Rua dos Tecnicos, 321 - Belo Horizonte/MG',
        createdAt: '2024-03-20',
        responsibleUserId: 3,
        responsibleUserName: 'João Santos'
      },
      {
        id: 5,
        name: 'Consultoria Empresarial',
        email: 'contato@consultoriaempresarial.com.br',
        phone: '(41) 95555-5555',
        cnpj: '33.444.555/0001-66',
        address: 'Av. das Américas, 1500 - Curitiba/PR',
        createdAt: '2024-04-10',
        responsibleUserId: 2,
        responsibleUserName: 'Maria Silva'
      },
      {
        id: 6,
        name: 'Indústria e Comércio ABC',
        email: 'financeiro@industriaabc.com.br',
        phone: '(51) 94444-4444',
        cnpj: '44.555.666/0001-77',
        address: 'Distrito Industrial, 2000 - Porto Alegre/RS',
        createdAt: '2024-04-25',
        responsibleUserId: 3,
        responsibleUserName: 'João Santos'
      }
    ]

    const initialTransactions = [
      {
        id: 1,
        clientId: 1,
        clientName: 'Empresa ABC Ltda',
        type: 'receita',
        category: 'Vendas',
        description: 'Venda de produtos',
        amount: 5000.00,
        date: '2024-10-01',
        createdAt: '2024-10-01T10:00:00Z'
      },
      {
        id: 2,
        clientId: 1,
        clientName: 'Empresa ABC Ltda',
        type: 'despesa',
        category: 'Fornecedores',
        description: 'Compra de matéria-prima',
        amount: 2000.00,
        date: '2024-10-02',
        createdAt: '2024-10-02T14:30:00Z'
      },
      {
        id: 3,
        clientId: 2,
        clientName: 'Comercial XYZ',
        type: 'receita',
        category: 'Serviços',
        description: 'Prestação de serviços',
        amount: 3500.00,
        date: '2024-09-28',
        createdAt: '2024-09-28T16:45:00Z'
      }
    ]

    const initialCompanies = [
      {
        id: 1,
        name: 'Tech Solutions Ltda',
        cnpj: '11.222.333/0001-44',
        address: 'Av. Tecnologia, 1000 - São Paulo/SP',
        phone: '(11) 3000-1000',
        email: 'rh@techsolutions.com.br',
        createdAt: '2024-01-10'
      },
      {
        id: 2,
        name: 'Inovação Digital S.A.',
        cnpj: '22.333.444/0001-55',
        address: 'Rua Inovação, 500 - Rio de Janeiro/RJ',
        phone: '(21) 3000-2000',
        email: 'recursos.humanos@inovacao.com.br',
        createdAt: '2024-01-20'
      }
    ]

    const initialEmployees = [
      {
        id: 1,
        clientId: 1,
        clientName: 'Empresa ABC Ltda',
        name: 'João Silva Santos',
        cpf: '123.456.789-00',
        rg: '12.345.678-9',
        birthDate: '1990-05-15',
        admissionDate: '2024-01-15',
        position: 'Contador Senior',
        department: 'Contabilidade',
        salary: 8000.00,
        status: 'ativo',
        email: 'joao.silva@abc.com.br',
        phone: '(11) 99999-1111',
        address: 'Rua das Flores, 123 - São Paulo/SP',
        createdAt: '2024-01-15',
        notices: [
          {
            id: 1,
            type: 'info',
            title: 'Treinamento Obrigatório',
            message: 'Participar do treinamento de segurança até 15/10/2024',
            date: '2024-10-01',
            read: false,
            priority: 'medium'
          },
          {
            id: 2,
            type: 'success',
            title: 'Avaliação de Performance',
            message: 'Excelente desempenho no último trimestre!',
            date: '2024-09-30',
            read: true,
            priority: 'low'
          }
        ]
      },
      {
        id: 2,
        clientId: 1,
        clientName: 'Empresa ABC Ltda',
        name: 'Maria Oliveira Costa',
        cpf: '987.654.321-00',
        rg: '98.765.432-1',
        birthDate: '1985-08-22',
        admissionDate: '2024-02-01',
        position: 'Assistente Contábil',
        department: 'Contabilidade',
        salary: 4500.00,
        status: 'ativo',
        email: 'maria.oliveira@abc.com.br',
        phone: '(11) 99999-2222',
        address: 'Av. Central, 456 - São Paulo/SP',
        createdAt: '2024-02-01',
        notices: [
          {
            id: 1,
            type: 'warning',
            title: 'Documentos Pendentes',
            message: 'Atualizar documentos pessoais até 10/10/2024',
            date: '2024-09-30',
            read: false,
            priority: 'high'
          }
        ]
      },
      {
        id: 3,
        clientId: 2,
        clientName: 'Comercial XYZ',
        name: 'Pedro Santos Lima',
        cpf: '456.789.123-00',
        rg: '45.678.912-3',
        birthDate: '1992-03-10',
        admissionDate: '2024-01-20',
        rescissionDate: '2024-09-15',
        position: 'Analista Financeiro',
        department: 'Financeiro',
        salary: 6000.00,
        status: 'desligado',
        email: 'pedro.santos@xyz.com.br',
        phone: '(11) 99999-3333',
        address: 'Rua do Comércio, 789 - São Paulo/SP',
        createdAt: '2024-01-20',
        notices: [
          {
            id: 1,
            type: 'error',
            title: 'Rescisão Efetivada',
            message: 'Processo de rescisão finalizado em 15/09/2024',
            date: '2024-09-15',
            read: true,
            priority: 'high'
          }
        ]
      }
    ]

    // Funcionários para empresas (companyId)
    const companyEmployees = [
      {
        id: 101,
        companyId: 1,
        companyName: 'Tech Solutions Ltda',
        name: 'Ana Carolina Ferreira',
        cpf: '111.222.333-44',
        rg: '11.222.333-4',
        birthDate: '1988-07-12',
        admissionDate: '2024-03-01',
        position: 'Desenvolvedora Full Stack',
        department: 'Tecnologia',
        salary: 12000.00,
        status: 'ativo',
        email: 'ana.ferreira@techsolutions.com.br',
        phone: '(11) 98888-1111',
        address: 'Av. Paulista, 1000 - São Paulo/SP',
        createdAt: '2024-03-01',
        notices: [
          {
            id: 1,
            type: 'info',
            title: 'Nova Tecnologia',
            message: 'Treinamento em React 18 agendado para próxima semana',
            date: '2024-10-01',
            read: false,
            priority: 'medium'
          }
        ]
      },
      {
        id: 102,
        companyId: 1,
        companyName: 'Tech Solutions Ltda',
        name: 'Carlos Eduardo Silva',
        cpf: '222.333.444-55',
        rg: '22.333.444-5',
        birthDate: '1985-12-03',
        admissionDate: '2024-01-15',
        position: 'Gerente de TI',
        department: 'Tecnologia',
        salary: 15000.00,
        status: 'ativo',
        email: 'carlos.silva@techsolutions.com.br',
        phone: '(11) 98888-2222',
        address: 'Rua da Tecnologia, 500 - São Paulo/SP',
        createdAt: '2024-01-15',
        notices: [
          {
            id: 1,
            type: 'warning',
            title: 'Renovação de Certificação',
            message: 'Certificação AWS vence em 30 dias',
            date: '2024-09-28',
            read: false,
            priority: 'high'
          }
        ]
      },
      {
        id: 103,
        companyId: 2,
        companyName: 'Inovação Digital S.A.',
        name: 'Fernanda Santos Costa',
        cpf: '333.444.555-66',
        rg: '33.444.555-6',
        birthDate: '1990-04-18',
        admissionDate: '2024-02-01',
        position: 'UX/UI Designer',
        department: 'Design',
        salary: 9000.00,
        status: 'ativo',
        email: 'fernanda.costa@inovacao.com.br',
        phone: '(21) 98888-3333',
        address: 'Av. Atlântica, 2000 - Rio de Janeiro/RJ',
        createdAt: '2024-02-01',
        notices: []
      }
    ]

    // Combinar funcionários de clientes e empresas
    const allEmployees = [...initialEmployees, ...companyEmployees]

    setAllClients(initialClients)
    setAllTransactions(initialTransactions)
    setCompanies(initialCompanies)
    setEmployees(allEmployees)
  }, [])

  // Funções para clientes
  const addClient = (clientData) => {
    if (!user) return null
    
    const newClient = {
      ...clientData,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
      responsibleUserId: user.id, // Quem criou o cliente é responsável inicialmente
      responsibleUserName: user.name
    }
    setAllClients(prev => [...prev, newClient])
    return newClient
  }

  const updateClient = (id, clientData) => {
    if (!user || (!canAccessClient(id) && user.role !== 'admin')) return false
    
    setAllClients(prev => prev.map(client => 
      client.id === id ? { ...client, ...clientData } : client
    ))
    return true
  }

  const deleteClient = (id) => {
    if (!user || (!canAccessClient(id) && user.role !== 'admin')) return false
    
    setAllClients(prev => prev.filter(client => client.id !== id))
    // Também remove as transações do cliente
    setAllTransactions(prev => prev.filter(transaction => transaction.clientId !== id))
    return true
  }

  // Função para alterar responsável pelo cliente (apenas admin)
  const changeClientResponsible = (clientId, newResponsibleUserId, newResponsibleUserName) => {
    if (!user || user.role !== 'admin') return false
    
    setAllClients(prev => prev.map(client => 
      client.id === clientId 
        ? { ...client, responsibleUserId: newResponsibleUserId, responsibleUserName: newResponsibleUserName }
        : client
    ))
    return true
  }

  // Funções para transações
  const addTransaction = (transactionData) => {
    if (!user || !canAccessClient(transactionData.clientId)) return null
    
    const client = allClients.find(c => c.id === transactionData.clientId)
    const newTransaction = {
      ...transactionData,
      id: Date.now(),
      clientName: client ? client.name : 'Cliente não encontrado',
      createdAt: new Date().toISOString(),
      createdBy: user.id,
      createdByName: user.name
    }
    setAllTransactions(prev => [...prev, newTransaction])
    return newTransaction
  }

  const updateTransaction = (id, transactionData) => {
    const transaction = allTransactions.find(t => t.id === id)
    if (!user || !transaction || !canAccessClient(transaction.clientId)) return false
    
    setAllTransactions(prev => prev.map(transaction => 
      transaction.id === id ? { ...transaction, ...transactionData } : transaction
    ))
    return true
  }

  const deleteTransaction = (id) => {
    const transaction = allTransactions.find(t => t.id === id)
    if (!user || !transaction || !canAccessClient(transaction.clientId)) return false
    
    setAllTransactions(prev => prev.filter(transaction => transaction.id !== id))
    return true
  }

  // Funções para empresas
  const addCompany = (companyData) => {
    const newCompany = {
      ...companyData,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    }
    setCompanies(prev => [...prev, newCompany])
    return newCompany
  }

  const updateCompany = (id, companyData) => {
    setCompanies(prev => prev.map(company => 
      company.id === id ? { ...company, ...companyData } : company
    ))
  }

  const deleteCompany = (id) => {
    setCompanies(prev => prev.filter(company => company.id !== id))
    // Também remove os funcionários da empresa
    setEmployees(prev => prev.filter(employee => employee.companyId !== id))
  }

  // Funções para funcionários
  const addEmployee = (employeeData) => {
    const company = companies.find(c => c.id === employeeData.companyId)
    const newEmployee = {
      ...employeeData,
      id: Date.now(),
      companyName: company ? company.name : 'Empresa não encontrada',
      status: 'ativo',
      createdAt: new Date().toISOString()
    }
    setEmployees(prev => [...prev, newEmployee])
    return newEmployee
  }

  const updateEmployee = (id, employeeData) => {
    setEmployees(prev => prev.map(employee => {
      if (employee.id === id) {
        const company = companies.find(c => c.id === employeeData.companyId)
        return { 
          ...employee, 
          ...employeeData,
          companyName: company ? company.name : employee.companyName
        }
      }
      return employee
    }))
  }

  const deleteEmployee = (id) => {
    setEmployees(prev => prev.filter(employee => employee.id !== id))
  }

  const rescindEmployee = (id, rescissionData) => {
    setEmployees(prev => prev.map(employee => 
      employee.id === id ? { 
        ...employee, 
        status: 'desligado',
        rescissionDate: rescissionData.rescissionDate,
        rescissionReason: rescissionData.rescissionReason
      } : employee
    ))
  }

  const reactivateEmployee = (id) => {
    setEmployees(prev => prev.map(employee => 
      employee.id === id ? { 
        ...employee, 
        status: 'ativo',
        rescissionDate: null,
        rescissionReason: null
      } : employee
    ))
  }

  // Funções para relatórios
  const getFinancialSummary = () => {
    const totalReceitas = transactions
      .filter(t => t.type === 'receita')
      .reduce((sum, t) => sum + t.amount, 0)
    
    const totalDespesas = transactions
      .filter(t => t.type === 'despesa')
      .reduce((sum, t) => sum + t.amount, 0)
    
    const saldoLiquido = totalReceitas - totalDespesas

    return {
      totalReceitas,
      totalDespesas,
      saldoLiquido,
      totalClientes: clients.length,
      totalTransacoes: transactions.length
    }
  }

  const getTransactionsByPeriod = (startDate, endDate) => {
    return transactions.filter(transaction => {
      const transactionDate = new Date(transaction.date)
      const start = new Date(startDate)
      const end = new Date(endDate)
      return transactionDate >= start && transactionDate <= end
    })
  }

  const getTransactionsByClient = (clientId) => {
    return transactions.filter(transaction => transaction.clientId === clientId)
  }

  const getEmployeesByClient = (clientId) => {
    return employees.filter(employee => employee.clientId === clientId)
  }

  const getEmployeesByCompany = (companyId) => {
    return employees.filter(employee => employee.companyId === companyId)
  }

  const getActiveEmployees = () => {
    return employees.filter(employee => employee.status === 'ativo')
  }

  const getRescindedEmployees = () => {
    return employees.filter(employee => employee.status === 'desligado')
  }

  const getHRSummary = () => {
    const totalEmployees = employees.length
    const activeEmployees = employees.filter(e => e.status === 'ativo').length
    const rescindedEmployees = employees.filter(e => e.status === 'desligado').length
    const totalCompanies = companies.length
    const totalPayroll = employees
      .filter(e => e.status === 'ativo')
      .reduce((sum, e) => sum + e.salary, 0)
    
    const totalNotices = employees.reduce((total, emp) => 
      total + (emp.notices ? emp.notices.length : 0), 0
    )
    const unreadNotices = employees.reduce((total, emp) => 
      total + (emp.notices ? emp.notices.filter(notice => !notice.read).length : 0), 0
    )
    const urgentNotices = employees.reduce((total, emp) => 
      total + (emp.notices ? emp.notices.filter(notice => !notice.read && notice.priority === 'high').length : 0), 0
    )

    return {
      totalEmployees,
      activeEmployees,
      rescindedEmployees,
      totalCompanies,
      totalPayroll,
      totalNotices,
      unreadNotices,
      urgentNotices
    }
  }

  // Função para adicionar aviso a um funcionário
  const addNoticeToEmployee = (employeeId, notice) => {
    setEmployees(prevEmployees => 
      prevEmployees.map(emp => {
        if (emp.id === employeeId) {
          const notices = emp.notices || []
          const newNotice = {
            ...notice,
            id: Math.max(0, ...notices.map(n => n.id)) + 1,
            date: new Date().toISOString().split('T')[0],
            read: false
          }
          return { ...emp, notices: [...notices, newNotice] }
        }
        return emp
      })
    )
  }

  // Função para marcar aviso como lido
  const markNoticeAsRead = (employeeId, noticeId) => {
    setEmployees(prevEmployees => 
      prevEmployees.map(emp => {
        if (emp.id === employeeId) {
          const notices = emp.notices ? emp.notices.map(notice => 
            notice.id === noticeId ? { ...notice, read: true } : notice
          ) : []
          return { ...emp, notices }
        }
        return emp
      })
    )
  }

  // Função para remover aviso
  const removeNotice = (employeeId, noticeId) => {
    setEmployees(prevEmployees => 
      prevEmployees.map(emp => {
        if (emp.id === employeeId) {
          const notices = emp.notices ? emp.notices.filter(notice => notice.id !== noticeId) : []
          return { ...emp, notices }
        }
        return emp
      })
    )
  }

  // Função para atualizar status do funcionário
  const updateEmployeeStatus = (employeeId, newStatus, additionalData = {}) => {
    setEmployees(prevEmployees => 
      prevEmployees.map(emp => {
        if (emp.id === employeeId) {
          const updatedEmployee = { ...emp, status: newStatus, ...additionalData }
          
          // Adicionar aviso automático quando o status muda
          const notices = emp.notices || []
          const statusNotice = {
            id: Math.max(0, ...notices.map(n => n.id)) + 1,
            type: newStatus === 'ativo' ? 'success' : newStatus === 'inativo' ? 'warning' : 'error',
            title: `Status Alterado para ${newStatus}`,
            message: `Status do funcionário foi alterado para ${newStatus}`,
            date: new Date().toISOString().split('T')[0],
            read: false,
            priority: 'medium'
          }
          
          return { ...updatedEmployee, notices: [...notices, statusNotice] }
        }
        return emp
      })
    )
  }

  // Função para obter estatísticas de um cliente
  const getClientStats = (clientId) => {
    const clientEmployees = getEmployeesByClient(clientId)
    const activeEmployees = clientEmployees.filter(emp => emp.status === 'ativo').length
    const totalNotices = clientEmployees.reduce((total, emp) => 
      total + (emp.notices ? emp.notices.length : 0), 0
    )
    const unreadNotices = clientEmployees.reduce((total, emp) => 
      total + (emp.notices ? emp.notices.filter(notice => !notice.read).length : 0), 0
    )
    const urgentNotices = clientEmployees.reduce((total, emp) => 
      total + (emp.notices ? emp.notices.filter(notice => !notice.read && notice.priority === 'high').length : 0), 0
    )
    const totalPayroll = clientEmployees
      .filter(emp => emp.status === 'ativo')
      .reduce((sum, emp) => sum + emp.salary, 0)
    
    return {
      totalEmployees: clientEmployees.length,
      activeEmployees,
      inactiveEmployees: clientEmployees.length - activeEmployees,
      totalNotices,
      unreadNotices,
      urgentNotices,
      totalPayroll
    }
  }

  // Compatibilidade - manter função antiga mas redirecionando
  const getCompanyStats = (companyId) => {
    return getClientStats(companyId)
  }

  // Função para obter avisos por prioridade
  const getNoticesByPriority = (clientId = null) => {
    const targetEmployees = clientId ? getEmployeesByClient(clientId) : employees
    const allNotices = targetEmployees.reduce((notices, emp) => {
      if (emp.notices) {
        return [...notices, ...emp.notices.map(notice => ({
          ...notice,
          employeeName: emp.name,
          employeeId: emp.id
        }))]
      }
      return notices
    }, [])
    
    return {
      high: allNotices.filter(n => n.priority === 'high' && !n.read),
      medium: allNotices.filter(n => n.priority === 'medium' && !n.read),
      low: allNotices.filter(n => n.priority === 'low' && !n.read)
    }
  }

  const value = {
    clients,
    transactions,
    employees,
    companies,
    loading,
    addClient,
    updateClient,
    deleteClient,
    changeClientResponsible,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    addCompany,
    updateCompany,
    deleteCompany,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    rescindEmployee,
    reactivateEmployee,
    updateEmployeeStatus,
    getFinancialSummary,
    getTransactionsByPeriod,
    getTransactionsByClient,
    getEmployeesByClient,
    getEmployeesByCompany, // Compatibilidade
    getActiveEmployees,
    getRescindedEmployees,
    getClientStats,
    getCompanyStats, // Compatibilidade
    getHRSummary,
    addNoticeToEmployee,
    markNoticeAsRead,
    removeNotice,
    getNoticesByPriority
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}
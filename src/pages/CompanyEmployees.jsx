import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../contexts/DataContext'
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  Bell, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Edit, 
  Trash2,
  Eye,
  EyeOff,
  MessageSquare,
  ArrowLeft,
  TrendingUp,
  AlertCircle,
  Info
} from 'lucide-react'

const CompanyEmployees = () => {
  const { companyId } = useParams()
  const navigate = useNavigate()
  const { 
    companies, 
    employees, 
    getEmployeesByCompany, 
    getCompanyStats,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    updateEmployeeStatus,
    addNoticeToEmployee,
    markNoticeAsRead,
    removeNotice,
    getNoticesByPriority
  } = useData()

  // Verificar se os dados foram carregados
  if (!companies || companies.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="card text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Carregando dados...</h3>
          <p className="text-gray-500">Aguarde enquanto carregamos as informações.</p>
        </div>
      </div>
    )
  }

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showEmployeeModal, setShowEmployeeModal] = useState(false)
  const [showNoticeModal, setShowNoticeModal] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [showNotices, setShowNotices] = useState(false)

  const company = companies.find(c => c.id === parseInt(companyId))
  const companyEmployees = getEmployeesByCompany(parseInt(companyId)) || []
  const companyStats = getCompanyStats(parseInt(companyId)) || {
    totalEmployees: 0,
    activeEmployees: 0,
    unreadNotices: 0,
    totalPayroll: 0
  }
  const priorityNotices = getNoticesByPriority(parseInt(companyId)) || { high: [], medium: [], low: [] }



  const [employeeForm, setEmployeeForm] = useState({
    name: '',
    cpf: '',
    rg: '',
    birthDate: '',
    admissionDate: '',
    position: '',
    department: '',
    salary: '',
    email: '',
    phone: '',
    address: '',
    status: 'ativo'
  })

  const [noticeForm, setNoticeForm] = useState({
    type: 'info',
    title: '',
    message: '',
    priority: 'medium'
  })

  useEffect(() => {
    // Só redireciona se temos dados carregados mas a empresa não existe
    if (companies.length > 0 && !company) {
      navigate('/companies')
    }
  }, [company, companies, companyId, navigate])

  const filteredEmployees = companyEmployees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.department.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || employee.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleAddEmployee = (e) => {
    e.preventDefault()
    const newEmployee = {
      ...employeeForm,
      companyId: parseInt(companyId),
      companyName: company.name,
      salary: parseFloat(employeeForm.salary)
    }
    addEmployee(newEmployee)
    setEmployeeForm({
      name: '',
      cpf: '',
      rg: '',
      birthDate: '',
      admissionDate: '',
      position: '',
      department: '',
      salary: '',
      email: '',
      phone: '',
      address: '',
      status: 'ativo'
    })
    setShowEmployeeModal(false)
  }

  const handleUpdateEmployee = (e) => {
    e.preventDefault()
    const updatedEmployee = {
      ...employeeForm,
      salary: parseFloat(employeeForm.salary)
    }
    updateEmployee(editingEmployee.id, updatedEmployee)
    setEditingEmployee(null)
    setShowEmployeeModal(false)
  }

  const handleAddNotice = (e) => {
    e.preventDefault()
    addNoticeToEmployee(selectedEmployee.id, noticeForm)
    setNoticeForm({
      type: 'info',
      title: '',
      message: '',
      priority: 'medium'
    })
    setShowNoticeModal(false)
  }

  const openEditModal = (employee) => {
    setEditingEmployee(employee)
    setEmployeeForm({
      name: employee.name,
      cpf: employee.cpf,
      rg: employee.rg,
      birthDate: employee.birthDate,
      admissionDate: employee.admissionDate,
      position: employee.position,
      department: employee.department,
      salary: employee.salary.toString(),
      email: employee.email,
      phone: employee.phone,
      address: employee.address,
      status: employee.status
    })
    setShowEmployeeModal(true)
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'ativo':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'inativo':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case 'desligado':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />
    }
  }

  const getNoticeIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Info className="h-4 w-4 text-blue-500" />
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  if (!company) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="card text-center">
          <div className="p-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <Users className="h-10 w-10 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Empresa não encontrada</h3>
          <p className="text-gray-500 mb-4">A empresa solicitada não foi encontrada no sistema.</p>
          <button
            onClick={() => navigate('/companies')}
            className="btn"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar para Empresas
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate('/companies')}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
          >
            <ArrowLeft className="h-5 w-5" />
            Voltar para Empresas
          </button>
        </div>
        
        <div className="card mb-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
              <Users className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-1">
                Funcionários - {company.name}
              </h1>
              <p className="text-gray-600 text-lg">{company.cnpj}</p>
            </div>
          </div>
        </div>

        {/* Stats Table */}
        <div className="card mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">Resumo Executivo</h3>
          </div>

          <div className="overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-6 font-semibold text-gray-700 bg-gray-50/50">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
                      Métrica
                    </div>
                  </th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-700 bg-gray-50/50">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-green-600 rounded-full"></div>
                      Valor
                    </div>
                  </th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-700 bg-gray-50/50">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full"></div>
                      Status
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <span className="font-medium text-gray-800">Total de Funcionários</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="text-2xl font-bold text-gray-800">{companyStats.totalEmployees}</span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                      companyStats.totalEmployees > 0 
                        ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                        : 'bg-gray-100 text-gray-600 border border-gray-200'
                    }`}>
                      {companyStats.totalEmployees > 0 ? 'Ativo' : 'Vazio'}
                    </span>
                  </td>
                </tr>

                <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-r from-green-500 to-green-600 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-white" />
                      </div>
                      <span className="font-medium text-gray-800">Funcionários Ativos</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="text-2xl font-bold text-green-700">{companyStats.activeEmployees}</span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                      companyStats.activeEmployees === companyStats.totalEmployees && companyStats.totalEmployees > 0
                        ? 'bg-green-100 text-green-800 border border-green-200' 
                        : companyStats.activeEmployees > 0
                        ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                        : 'bg-red-100 text-red-800 border border-red-200'
                    }`}>
                      {companyStats.activeEmployees === companyStats.totalEmployees && companyStats.totalEmployees > 0
                        ? '100% Ativo' 
                        : companyStats.activeEmployees > 0
                        ? 'Parcial'
                        : 'Inativo'
                      }
                    </span>
                  </td>
                </tr>

                <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg">
                        <Bell className="h-5 w-5 text-white" />
                      </div>
                      <span className="font-medium text-gray-800">Avisos Pendentes</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`text-2xl font-bold ${
                      companyStats.unreadNotices > 0 ? 'text-orange-600' : 'text-gray-600'
                    }`}>
                      {companyStats.unreadNotices}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                      companyStats.unreadNotices === 0
                        ? 'bg-green-100 text-green-800 border border-green-200'
                        : companyStats.unreadNotices <= 3
                        ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                        : 'bg-red-100 text-red-800 border border-red-200'
                    }`}>
                      {companyStats.unreadNotices === 0
                        ? 'Em Dia'
                        : companyStats.unreadNotices <= 3
                        ? 'Atenção'
                        : 'Urgente'
                      }
                    </span>
                  </td>
                </tr>

                <tr className="hover:bg-gray-50/30 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg">
                        <TrendingUp className="h-5 w-5 text-white" />
                      </div>
                      <span className="font-medium text-gray-800">Folha Salarial</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="text-2xl font-bold text-green-700">
                      R$ {companyStats.totalPayroll.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                      companyStats.totalPayroll > 0
                        ? 'bg-green-100 text-green-800 border border-green-200'
                        : 'bg-gray-100 text-gray-600 border border-gray-200'
                    }`}>
                      {companyStats.totalPayroll > 0 ? 'Ativo' : 'Zero'}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-6 justify-between items-start">
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setShowEmployeeModal(true)}
              className="btn flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Novo Funcionário
            </button>
            
            <button
              onClick={() => setShowNotices(!showNotices)}
              className="btn btn-secondary flex items-center gap-2 relative"
            >
              <Bell className="h-4 w-4" />
              {showNotices ? 'Ocultar' : 'Ver'} Avisos
              {companyStats.unreadNotices > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold">
                  {companyStats.unreadNotices}
                </span>
              )}
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Buscar funcionários..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-control pl-10 min-w-[300px]"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="form-control min-w-[150px]"
            >
              <option value="all">Todos os Status</option>
              <option value="ativo">Ativos</option>
              <option value="inativo">Inativos</option>
              <option value="desligado">Desligados</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notices Panel */}
      {showNotices && (
        <div className="mb-8 card">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg">
              <Bell className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">Avisos Pendentes</h3>
          </div>
          
          {companyStats.unreadNotices === 0 ? (
            <div className="text-center py-8">
              <CheckCircle className="mx-auto h-12 w-12 text-green-400 mb-3" />
              <p className="text-gray-500 text-lg">Nenhum aviso pendente</p>
              <p className="text-gray-400 text-sm">Todos os avisos foram lidos</p>
            </div>
          ) : (
            <div className="space-y-6">
              {priorityNotices.high.length > 0 && (
                <div>
                  <h4 className="font-semibold text-red-800 mb-4 flex items-center gap-2 text-lg">
                    <AlertTriangle className="h-5 w-5" />
                    Alta Prioridade ({priorityNotices.high.length})
                  </h4>
                  <div className="space-y-3">
                    {priorityNotices.high.map((notice) => (
                      <div key={`${notice.employeeId}-${notice.id}`} className="bg-red-50 p-3 rounded border border-red-200">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-red-800">{notice.title}</p>
                            <p className="text-sm text-red-600">{notice.message}</p>
                            <p className="text-xs text-red-500 mt-1">
                              {notice.employeeName} - {notice.date}
                            </p>
                          </div>
                          <button
                            onClick={() => markNoticeAsRead(notice.employeeId, notice.id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <CheckCircle className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {priorityNotices.medium.length > 0 && (
                <div>
                  <h4 className="font-semibold text-yellow-800 mb-2 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Média Prioridade ({priorityNotices.medium.length})
                  </h4>
                  <div className="space-y-2">
                    {priorityNotices.medium.map((notice) => (
                      <div key={`${notice.employeeId}-${notice.id}`} className="bg-yellow-50 p-3 rounded border border-yellow-200">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-yellow-800">{notice.title}</p>
                            <p className="text-sm text-yellow-700">{notice.message}</p>
                            <p className="text-xs text-yellow-600 mt-1">
                              {notice.employeeName} - {notice.date}
                            </p>
                          </div>
                          <button
                            onClick={() => markNoticeAsRead(notice.employeeId, notice.id)}
                            className="text-yellow-600 hover:text-yellow-800"
                          >
                            <CheckCircle className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Employees List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-blue-600 rounded-lg">
              <Users className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">
              Lista de Funcionários ({filteredEmployees.length})
            </h2>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Funcionário
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Cargo & Departamento
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Avisos
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Salário
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {employee.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{employee.name}</div>
                        <div className="text-sm text-gray-500">{employee.email}</div>
                        <div className="text-xs text-gray-400">{employee.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{employee.position}</div>
                      <div className="text-sm text-gray-500">{employee.department}</div>
                      <div className="text-xs text-gray-400">Admissão: {new Date(employee.admissionDate).toLocaleDateString('pt-BR')}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(employee.status)}
                      <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full border ${
                        employee.status === 'ativo' ? 'bg-green-50 text-green-700 border-green-200' :
                        employee.status === 'inativo' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                        'bg-red-50 text-red-700 border-red-200'
                      }`}>
                        {employee.status.charAt(0).toUpperCase() + employee.status.slice(1)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`p-1 rounded-full ${
                        employee.notices && employee.notices.filter(n => !n.read).length > 0 ? 'bg-yellow-100' : 'bg-gray-100'
                      }`}>
                        <Bell className={`h-4 w-4 ${
                          employee.notices && employee.notices.filter(n => !n.read).length > 0 ? 'text-yellow-600' : 'text-gray-400'
                        }`} />
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        {employee.notices ? employee.notices.filter(n => !n.read).length : 0}
                      </span>
                      {employee.notices && employee.notices.some(n => !n.read && n.priority === 'high') && (
                        <div className="p-1 bg-red-100 rounded-full">
                          <AlertTriangle className="h-3 w-3 text-red-600" />
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">
                      R$ {employee.salary.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          setSelectedEmployee(employee)
                          setShowNoticeModal(true)
                        }}
                        className="p-2 text-purple-600 hover:text-purple-800 hover:bg-purple-50 rounded-lg transition-all"
                        title="Adicionar Aviso"
                      >
                        <MessageSquare className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => openEditModal(employee)}
                        className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-all"
                        title="Editar Funcionário"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Tem certeza que deseja excluir ${employee.name}?`)) {
                            deleteEmployee(employee.id)
                          }
                        }}
                        className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-all"
                        title="Excluir Funcionário"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredEmployees.length === 0 && (
          <div className="text-center py-12">
            <div className="p-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Users className="h-10 w-10 text-gray-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhum funcionário encontrado</h3>
            <p className="text-gray-500 mb-4">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tente ajustar os filtros de busca ou limpar os filtros.'
                : 'Esta empresa ainda não possui funcionários cadastrados.'
              }
            </p>
            {(!searchTerm && statusFilter === 'all') && (
              <button
                onClick={() => setShowEmployeeModal(true)}
                className="btn"
              >
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Primeiro Funcionário
              </button>
            )}
          </div>
        )}
      </div>

      {/* Employee Modal */}
      {showEmployeeModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-xl">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    {editingEmployee ? 'Editar Funcionário' : 'Novo Funcionário'}
                  </h2>
                  <p className="text-blue-100">
                    {editingEmployee ? 'Atualize as informações do funcionário' : 'Preencha os dados do novo funcionário'}
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(95vh-140px)]">
              <form onSubmit={editingEmployee ? handleUpdateEmployee : handleAddEmployee}>
                {/* Dados Pessoais */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <div className="p-1 bg-blue-100 rounded-lg">
                      <Users className="h-4 w-4 text-blue-600" />
                    </div>
                    Dados Pessoais
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="form-group">
                      <label className="form-label">Nome Completo *</label>
                      <input
                        type="text"
                        value={employeeForm.name}
                        onChange={(e) => setEmployeeForm({...employeeForm, name: e.target.value})}
                        className="form-control"
                        placeholder="Ex: João Silva Santos"
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">CPF *</label>
                      <input
                        type="text"
                        value={employeeForm.cpf}
                        onChange={(e) => setEmployeeForm({...employeeForm, cpf: e.target.value})}
                        className="form-control"
                        placeholder="000.000.000-00"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">RG *</label>
                      <input
                        type="text"
                        value={employeeForm.rg}
                        onChange={(e) => setEmployeeForm({...employeeForm, rg: e.target.value})}
                        className="form-control"
                        placeholder="00.000.000-0"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Data de Nascimento *</label>
                      <input
                        type="date"
                        value={employeeForm.birthDate}
                        onChange={(e) => setEmployeeForm({...employeeForm, birthDate: e.target.value})}
                        className="form-control"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input
                        type="email"
                        value={employeeForm.email}
                        onChange={(e) => setEmployeeForm({...employeeForm, email: e.target.value})}
                        className="form-control"
                        placeholder="funcionario@empresa.com"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Telefone *</label>
                      <input
                        type="text"
                        value={employeeForm.phone}
                        onChange={(e) => setEmployeeForm({...employeeForm, phone: e.target.value})}
                        className="form-control"
                        placeholder="(11) 99999-9999"
                        required
                      />
                    </div>

                    <div className="md:col-span-2 form-group">
                      <label className="form-label">Endereço Completo *</label>
                      <input
                        type="text"
                        value={employeeForm.address}
                        onChange={(e) => setEmployeeForm({...employeeForm, address: e.target.value})}
                        className="form-control"
                        placeholder="Rua, número, bairro, cidade - Estado"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Dados Profissionais */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <div className="p-1 bg-green-100 rounded-lg">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    </div>
                    Dados Profissionais
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="form-group">
                      <label className="form-label">Data de Admissão *</label>
                      <input
                        type="date"
                        value={employeeForm.admissionDate}
                        onChange={(e) => setEmployeeForm({...employeeForm, admissionDate: e.target.value})}
                        className="form-control"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Status</label>
                      <select
                        value={employeeForm.status}
                        onChange={(e) => setEmployeeForm({...employeeForm, status: e.target.value})}
                        className="form-control"
                      >
                        <option value="ativo">✅ Ativo</option>
                        <option value="inativo">⏸️ Inativo</option>
                        <option value="desligado">❌ Desligado</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Cargo *</label>
                      <input
                        type="text"
                        value={employeeForm.position}
                        onChange={(e) => setEmployeeForm({...employeeForm, position: e.target.value})}
                        className="form-control"
                        placeholder="Ex: Analista de Sistemas"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Departamento *</label>
                      <input
                        type="text"
                        value={employeeForm.department}
                        onChange={(e) => setEmployeeForm({...employeeForm, department: e.target.value})}
                        className="form-control"
                        placeholder="Ex: Tecnologia da Informação"
                        required
                      />
                    </div>

                    <div className="md:col-span-2 form-group">
                      <label className="form-label">Salário (R$) *</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">R$</span>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={employeeForm.salary}
                          onChange={(e) => setEmployeeForm({...employeeForm, salary: e.target.value})}
                          className="form-control pl-10"
                          placeholder="0,00"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Botões de Ação */}
                <div className="flex gap-4 pt-6 border-t border-gray-200">
                  <button
                    type="submit"
                    className="btn flex-1 flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="h-4 w-4" />
                    {editingEmployee ? 'Atualizar Funcionário' : 'Cadastrar Funcionário'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowEmployeeModal(false)
                      setEditingEmployee(null)
                    }}
                    className="btn btn-secondary flex-1 flex items-center justify-center gap-2"
                  >
                    <XCircle className="h-4 w-4" />
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Notice Modal */}
      {showNoticeModal && selectedEmployee && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">
              Adicionar Aviso - {selectedEmployee.name}
            </h2>
            
            <form onSubmit={handleAddNotice}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
                  <select
                    value={noticeForm.type}
                    onChange={(e) => setNoticeForm({...noticeForm, type: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-lg"
                  >
                    <option value="info">Informação</option>
                    <option value="success">Sucesso</option>
                    <option value="warning">Aviso</option>
                    <option value="error">Erro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prioridade</label>
                  <select
                    value={noticeForm.priority}
                    onChange={(e) => setNoticeForm({...noticeForm, priority: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-lg"
                  >
                    <option value="low">Baixa</option>
                    <option value="medium">Média</option>
                    <option value="high">Alta</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                  <input
                    type="text"
                    value={noticeForm.title}
                    onChange={(e) => setNoticeForm({...noticeForm, title: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mensagem</label>
                  <textarea
                    value={noticeForm.message}
                    onChange={(e) => setNoticeForm({...noticeForm, message: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-lg h-24"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  type="submit"
                  className="flex-1 bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700"
                >
                  Adicionar Aviso
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNoticeModal(false)
                    setSelectedEmployee(null)
                  }}
                  className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default CompanyEmployees
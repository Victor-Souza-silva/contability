import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../contexts/DataContext'
import { 
  Users, 
  Plus, 
  ArrowLeft,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Calendar,
  Mail,
  Phone,
  MapPin,
  Building,
  FileText,
  DollarSign,
  UserCheck,
  UserX,
  Edit,
  Trash2,
  Eye
} from 'lucide-react'

const ClientOverview = () => {
  const { clientId } = useParams()
  const navigate = useNavigate()
  const { 
    clients,
    getEmployeesByClient, 
    getClientStats,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    rescindEmployee,
    reactivateEmployee
  } = useData()

  const [activeTab, setActiveTab] = useState('overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showEmployeeModal, setShowEmployeeModal] = useState(false)
  const [showRescissionModal, setShowRescissionModal] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [editingEmployee, setEditingEmployee] = useState(null)

  const client = clients.find(c => c.id === parseInt(clientId))
  const clientEmployees = getEmployeesByClient(parseInt(clientId)) || []
  const clientStats = getClientStats(parseInt(clientId)) || {
    totalEmployees: 0,
    activeEmployees: 0,
    totalPayroll: 0
  }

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

  const [rescissionForm, setRescissionForm] = useState({
    rescissionDate: '',
    rescissionReason: ''
  })

  // Verificar se os dados foram carregados
  if (!clients || clients.length === 0) {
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

  useEffect(() => {
    // Só redireciona se temos dados carregados mas o cliente não existe
    if (clients.length > 0 && !client) {
      navigate('/clients')
    }
  }, [client, clients, clientId, navigate])

  const filteredEmployees = clientEmployees.filter(employee => {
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
      clientId: parseInt(clientId),
      clientName: client.name,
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

  const handleRescission = (e) => {
    e.preventDefault()
    rescindEmployee(selectedEmployee.id, rescissionForm)
    setRescissionForm({
      rescissionDate: '',
      rescissionReason: ''
    })
    setShowRescissionModal(false)
    setSelectedEmployee(null)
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

  const openRescissionModal = (employee) => {
    setSelectedEmployee(employee)
    setRescissionForm({
      rescissionDate: new Date().toISOString().split('T')[0],
      rescissionReason: ''
    })
    setShowRescissionModal(true)
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'ativo':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'inativo':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />
      case 'desligado':
        return <UserX className="h-4 w-4 text-red-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />
    }
  }

  if (!client) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="card text-center">
          <div className="p-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <Building className="h-10 w-10 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Cliente não encontrado</h3>
          <p className="text-gray-500 mb-4">O cliente solicitado não foi encontrado no sistema.</p>
          <button
            onClick={() => navigate('/clients')}
            className="btn"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar para Clientes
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
            onClick={() => navigate('/clients')}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
          >
            <ArrowLeft className="h-5 w-5" />
            Voltar para Clientes
          </button>
        </div>
        
        {/* Client Info Card */}
        <div className="card mb-6">
          <div className="flex items-start gap-6">
            <div className="p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
              <Building className="h-10 w-10 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{client.name}</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <FileText className="h-4 w-4" />
                  <span>CNPJ: {client.cnpj}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="h-4 w-4" />
                  <span>{client.email}</span>
                </div>
                {client.phone && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="h-4 w-4" />
                    <span>{client.phone}</span>
                  </div>
                )}
                {client.address && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{client.address}</span>
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                <Calendar className="h-4 w-4" />
                <span>Cadastrado em: {new Date(client.createdAt).toLocaleDateString('pt-BR')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="card mb-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-3 font-medium transition-colors border-b-2 ${
                activeTab === 'overview'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Eye className="h-4 w-4 mr-2 inline" />
              Visão Geral
            </button>
            <button
              onClick={() => setActiveTab('employees')}
              className={`px-6 py-3 font-medium transition-colors border-b-2 ${
                activeTab === 'employees'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Users className="h-4 w-4 mr-2 inline" />
              Funcionários ({clientStats.totalEmployees})
            </button>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Stats Overview */}
          <div className="card">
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
                      <span className="text-2xl font-bold text-gray-800">{clientStats.totalEmployees}</span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                        clientStats.totalEmployees > 0 
                          ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                          : 'bg-gray-100 text-gray-600 border border-gray-200'
                      }`}>
                        {clientStats.totalEmployees > 0 ? 'Ativo' : 'Vazio'}
                      </span>
                    </td>
                  </tr>

                  <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-r from-green-500 to-green-600 rounded-lg">
                          <UserCheck className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-medium text-gray-800">Funcionários Ativos</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-2xl font-bold text-green-700">{clientStats.activeEmployees}</span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                        clientStats.activeEmployees === clientStats.totalEmployees && clientStats.totalEmployees > 0
                          ? 'bg-green-100 text-green-800 border border-green-200' 
                          : clientStats.activeEmployees > 0
                          ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                          : 'bg-red-100 text-red-800 border border-red-200'
                      }`}>
                        {clientStats.activeEmployees === clientStats.totalEmployees && clientStats.totalEmployees > 0
                          ? '100% Ativo' 
                          : clientStats.activeEmployees > 0
                          ? 'Parcial'
                          : 'Inativo'
                        }
                      </span>
                    </td>
                  </tr>

                  <tr className="hover:bg-gray-50/30 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg">
                          <DollarSign className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-medium text-gray-800">Folha Salarial</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-2xl font-bold text-green-700">
                        R$ {clientStats.totalPayroll.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                        clientStats.totalPayroll > 0
                          ? 'bg-green-100 text-green-800 border border-green-200'
                          : 'bg-gray-100 text-gray-600 border border-gray-200'
                      }`}>
                        {clientStats.totalPayroll > 0 ? 'Ativo' : 'Zero'}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg">
                <Plus className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Ações Rápidas</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => {
                  setActiveTab('employees')
                  setShowEmployeeModal(true)
                }}
                className="p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center group"
              >
                <Plus className="h-8 w-8 text-gray-400 group-hover:text-blue-500 mx-auto mb-2" />
                <h4 className="font-medium text-gray-700 group-hover:text-blue-700">Adicionar Funcionário</h4>
                <p className="text-sm text-gray-500 mt-1">Cadastrar novo funcionário</p>
              </button>

              <button
                onClick={() => setActiveTab('employees')}
                className="p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all text-center group"
              >
                <Users className="h-8 w-8 text-gray-400 group-hover:text-green-500 mx-auto mb-2" />
                <h4 className="font-medium text-gray-700 group-hover:text-green-700">Gerenciar Funcionários</h4>
                <p className="text-sm text-gray-500 mt-1">Ver lista completa</p>
              </button>

              <button className="p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all text-center group">
                <FileText className="h-8 w-8 text-gray-400 group-hover:text-purple-500 mx-auto mb-2" />
                <h4 className="font-medium text-gray-700 group-hover:text-purple-700">Gerar Relatório</h4>
                <p className="text-sm text-gray-500 mt-1">Relatórios do cliente</p>
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'employees' && (
        <div className="space-y-8">
          {/* Employee Actions */}
          <div className="flex flex-col sm:flex-row gap-6 justify-between items-start">
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setShowEmployeeModal(true)}
                className="btn flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Novo Funcionário
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative">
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

          {/* Employees Table */}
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
                        <div className="font-semibold text-gray-900">
                          R$ {employee.salary.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => openEditModal(employee)}
                            className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-all"
                            title="Editar Funcionário"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          {employee.status === 'ativo' && (
                            <button
                              onClick={() => openRescissionModal(employee)}
                              className="p-2 text-orange-600 hover:text-orange-800 hover:bg-orange-50 rounded-lg transition-all"
                              title="Rescindir"
                            >
                              <UserX className="h-4 w-4" />
                            </button>
                          )}
                          {employee.status === 'desligado' && (
                            <button
                              onClick={() => reactivateEmployee(employee.id)}
                              className="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-lg transition-all"
                              title="Reativar"
                            >
                              <UserCheck className="h-4 w-4" />
                            </button>
                          )}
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
                    : 'Este cliente ainda não possui funcionários cadastrados.'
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
        </div>
      )}

      {/* Employee Modal */}
      {showEmployeeModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/95 backdrop-filter backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden border border-white/20">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6 text-white">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-xl">
                  <Users className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">
                    {editingEmployee ? 'Editar Funcionário' : 'Novo Funcionário'}
                  </h2>
                  <p className="text-blue-100">
                    {editingEmployee ? 'Atualize as informações do funcionário' : 'Preencha os dados do novo funcionário'}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-8 overflow-y-auto max-h-[calc(90vh-140px)]">
              <form onSubmit={editingEmployee ? handleUpdateEmployee : handleAddEmployee}>
                {/* Personal Information Section */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    Informações Pessoais
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="form-group">
                      <label className="form-label flex items-center gap-2">
                        <Users className="h-4 w-4 text-gray-500" />
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        value={employeeForm.name}
                        onChange={(e) => setEmployeeForm({...employeeForm, name: e.target.value})}
                        className="form-control"
                        placeholder="Digite o nome completo"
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
                      <label className="form-label flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        Data de Nascimento *
                      </label>
                      <input
                        type="date"
                        value={employeeForm.birthDate}
                        onChange={(e) => setEmployeeForm({...employeeForm, birthDate: e.target.value})}
                        className="form-control"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Professional Information Section */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    Informações Profissionais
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

                    <div className="form-group">
                      <label className="form-label">Salário *</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={employeeForm.salary}
                        onChange={(e) => setEmployeeForm({...employeeForm, salary: e.target.value})}
                        className="form-control"
                        placeholder="0.00"
                        required
                      />
                    </div>

                    <div className="form-group md:col-span-2">
                      <label className="form-label">Status</label>
                      <select
                        value={employeeForm.status}
                        onChange={(e) => setEmployeeForm({...employeeForm, status: e.target.value})}
                        className="form-control"
                      >
                        <option value="ativo">Ativo</option>
                        <option value="inativo">Inativo</option>
                        <option value="desligado">Desligado</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Contact Information Section */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    Informações de Contato
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                        placeholder="(00) 00000-0000"
                        required
                      />
                    </div>

                    <div className="form-group md:col-span-2">
                      <label className="form-label">Endereço *</label>
                      <input
                        type="text"
                        value={employeeForm.address}
                        onChange={(e) => setEmployeeForm({...employeeForm, address: e.target.value})}
                        className="form-control"
                        placeholder="Rua, número, bairro, cidade - UF"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-6 border-t border-gray-200">
                  <button
                    type="submit"
                    className="btn flex-1 flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="h-5 w-5" />
                    {editingEmployee ? 'Atualizar Funcionário' : 'Cadastrar Funcionário'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowEmployeeModal(false)
                      setEditingEmployee(null)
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
                    }}
                    className="btn btn-secondary flex-1 flex items-center justify-center gap-2"
                  >
                    <UserX className="h-5 w-5" />
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Rescission Modal */}
      {showRescissionModal && selectedEmployee && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">
              Rescindir Funcionário - {selectedEmployee.name}
            </h2>
            
            <form onSubmit={handleRescission}>
              <div className="space-y-4">
                <div className="form-group">
                  <label className="form-label">Data da Rescisão *</label>
                  <input
                    type="date"
                    value={rescissionForm.rescissionDate}
                    onChange={(e) => setRescissionForm({...rescissionForm, rescissionDate: e.target.value})}
                    className="form-control"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Motivo da Rescisão *</label>
                  <textarea
                    value={rescissionForm.rescissionReason}
                    onChange={(e) => setRescissionForm({...rescissionForm, rescissionReason: e.target.value})}
                    className="form-control"
                    rows="4"
                    placeholder="Descreva o motivo da rescisão..."
                    required
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  type="submit"
                  className="btn bg-red-600 hover:bg-red-700 flex-1"
                >
                  Confirmar Rescisão
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowRescissionModal(false)
                    setSelectedEmployee(null)
                  }}
                  className="btn btn-secondary flex-1"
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

export default ClientOverview
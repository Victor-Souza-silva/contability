import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'
import { 
  Users, 
  Shield, 
  Edit, 
  Save, 
  X, 
  UserPlus,
  Settings,
  Briefcase,
  Mail,
  Phone,
  Building2,
  CheckCircle,
  AlertCircle,
  Key,
  User
} from 'lucide-react'

const UserManagement = () => {
  const { user, getAllUsers, updateUserPortfolio } = useAuth()
  const { clients, changeClientResponsible } = useData()
  const [editingUser, setEditingUser] = useState(null)
  const [selectedClients, setSelectedClients] = useState([])
  const [showResponsibleModal, setShowResponsibleModal] = useState(false)
  const [selectedClient, setSelectedClient] = useState(null)

  const users = getAllUsers()

  const handleEditPortfolio = (userToEdit) => {
    setEditingUser(userToEdit)
    setSelectedClients(userToEdit.clientPortfolio || [])
  }

  const handleSavePortfolio = () => {
    if (editingUser) {
      updateUserPortfolio(editingUser.id, selectedClients)
      setEditingUser(null)
      setSelectedClients([])
    }
  }

  const handleClientResponsibleChange = (clientId, newResponsibleId) => {
    const newResponsible = users.find(u => u.id === parseInt(newResponsibleId))
    if (newResponsible) {
      changeClientResponsible(clientId, newResponsible.id, newResponsible.name)
      setShowResponsibleModal(false)
      setSelectedClient(null)
    }
  }

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'contador':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'analista':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'rh':
        return 'bg-orange-100 text-orange-800 border-orange-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin':
        return <Shield className="h-4 w-4" />
      case 'contador':
        return <Briefcase className="h-4 w-4" />
      case 'analista':
        return <Settings className="h-4 w-4" />
      case 'rh':
        return <Users className="h-4 w-4" />
      default:
        return <User className="h-4 w-4" />
    }
  }

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="card text-center">
          <div className="p-4 bg-gradient-to-r from-red-100 to-red-200 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <Shield className="h-10 w-10 text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Acesso Negado</h3>
          <p className="text-gray-500 mb-4">Apenas administradores podem acessar esta página.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="card mb-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl">
              <Users className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-1">
                Gerenciamento de Usuários
              </h1>
              <p className="text-gray-600 text-lg">Controle de acesso e carteira de clientes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Users Management */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Users List */}
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
              <Users className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">Usuários do Sistema</h2>
          </div>

          <div className="space-y-4">
            {users.map((userItem) => (
              <div key={userItem.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {userItem.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{userItem.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Mail className="h-3 w-3" />
                        {userItem.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                        <Building2 className="h-3 w-3" />
                        {userItem.department}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full border ${getRoleColor(userItem.role)}`}>
                      {getRoleIcon(userItem.role)}
                      <span className="ml-1 capitalize">{userItem.role}</span>
                    </span>
                    
                    {userItem.role !== 'admin' && (
                      <button
                        onClick={() => handleEditPortfolio(userItem)}
                        className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-all"
                        title="Editar Carteira"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Carteira de Clientes:</span>
                    <span className="text-sm text-gray-600">
                      {userItem.role === 'admin' 
                        ? 'Acesso Total' 
                        : `${userItem.clientPortfolio?.length || 0} cliente(s)`
                      }
                    </span>
                  </div>
                  
                  {userItem.role !== 'admin' && userItem.clientPortfolio?.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {userItem.clientPortfolio.slice(0, 3).map(clientId => {
                        const client = clients.find(c => c.id === clientId)
                        return client ? (
                          <span key={clientId} className="inline-flex px-2 py-1 text-xs bg-blue-50 text-blue-700 rounded border border-blue-200">
                            {client.name}
                          </span>
                        ) : null
                      })}
                      {userItem.clientPortfolio.length > 3 && (
                        <span className="inline-flex px-2 py-1 text-xs bg-gray-50 text-gray-600 rounded border border-gray-200">
                          +{userItem.clientPortfolio.length - 3} mais
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Responsibility Management */}
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg">
              <Briefcase className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">Responsáveis por Cliente</h2>
          </div>

          <div className="space-y-3">
            {clients.map((client) => {
              const responsible = users.find(u => u.id === client.responsibleUserId)
              return (
                <div key={client.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{client.name}</h4>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                        <User className="h-3 w-3" />
                        <span>Responsável: {responsible?.name || 'Não atribuído'}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedClient(client)
                        setShowResponsibleModal(true)
                      }}
                      className="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-lg transition-all"
                      title="Alterar Responsável"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Edit Portfolio Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/95 backdrop-filter backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden border border-white/20">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6 text-white">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-xl">
                  <Briefcase className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Editar Carteira de Clientes</h2>
                  <p className="text-blue-100">
                    Definir quais clientes {editingUser.name} pode gerenciar
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-8 overflow-y-auto max-h-[calc(90vh-140px)]">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Selecione os clientes:</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto border border-gray-200 rounded-lg p-4">
                  {clients.map((client) => (
                    <label key={client.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedClients.includes(client.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedClients(prev => [...prev, client.id])
                          } else {
                            setSelectedClients(prev => prev.filter(id => id !== client.id))
                          }
                        }}
                        className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{client.name}</div>
                        <div className="text-sm text-gray-500">{client.cnpj}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6 border-t border-gray-200">
                <button
                  onClick={handleSavePortfolio}
                  className="btn flex-1 flex items-center justify-center gap-2"
                >
                  <Save className="h-5 w-5" />
                  Salvar Alterações
                </button>
                <button
                  onClick={() => {
                    setEditingUser(null)
                    setSelectedClients([])
                  }}
                  className="btn btn-secondary flex-1 flex items-center justify-center gap-2"
                >
                  <X className="h-5 w-5" />
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Change Responsible Modal */}
      {showResponsibleModal && selectedClient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">
              Alterar Responsável - {selectedClient.name}
            </h2>
            
            <div className="space-y-4">
              <div className="form-group">
                <label className="form-label">Novo Responsável *</label>
                <select
                  onChange={(e) => handleClientResponsibleChange(selectedClient.id, e.target.value)}
                  className="form-control"
                  defaultValue=""
                >
                  <option value="">Selecione um usuário</option>
                  {users.map(userItem => (
                    <option key={userItem.id} value={userItem.id}>
                      {userItem.name} - {userItem.role}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={() => {
                  setShowResponsibleModal(false)
                  setSelectedClient(null)
                }}
                className="btn btn-secondary flex-1"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserManagement
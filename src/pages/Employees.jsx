import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Filter, 
  UserX, 
  UserCheck, 
  Mail, 
  Phone,
  Calendar,
  DollarSign,
  Building
} from 'lucide-react'

const Employees = () => {
  const { 
    employees, 
    companies, 
    addEmployee, 
    updateEmployee, 
    deleteEmployee, 
    rescindEmployee,
    reactivateEmployee
  } = useData()
  
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCompany, setFilterCompany] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [showRescissionModal, setShowRescissionModal] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [rescindingEmployee, setRescindingEmployee] = useState(null)
  const [formData, setFormData] = useState({
    companyId: '',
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
    address: ''
  })
  const [rescissionData, setRescissionData] = useState({
    rescissionDate: new Date().toISOString().split('T')[0],
    rescissionReason: ''
  })

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = 
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.cpf.includes(searchTerm) ||
      employee.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.companyName.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' || employee.status === filterStatus
    const matchesCompany = filterCompany === 'all' || employee.companyId === parseInt(filterCompany)
    
    return matchesSearch && matchesStatus && matchesCompany
  }).sort((a, b) => a.name.localeCompare(b.name))

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const employeeData = {
      ...formData,
      salary: parseFloat(formData.salary),
      companyId: parseInt(formData.companyId)
    }
    
    if (editingEmployee) {
      updateEmployee(editingEmployee.id, employeeData)
    } else {
      addEmployee(employeeData)
    }
    
    resetForm()
  }

  const handleRescission = (e) => {
    e.preventDefault()
    rescindEmployee(rescindingEmployee.id, rescissionData)
    setShowRescissionModal(false)
    setRescindingEmployee(null)
    setRescissionData({
      rescissionDate: new Date().toISOString().split('T')[0],
      rescissionReason: ''
    })
  }

  const resetForm = () => {
    setFormData({
      companyId: '',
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
      address: ''
    })
    setEditingEmployee(null)
    setShowModal(false)
  }

  const handleEdit = (employee) => {
    setEditingEmployee(employee)
    setFormData({
      companyId: employee.companyId.toString(),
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
      address: employee.address
    })
    setShowModal(true)
  }

  const handleDelete = (employee) => {
    if (window.confirm(`Tem certeza que deseja excluir o funcionário ${employee.name}?`)) {
      deleteEmployee(employee.id)
    }
  }

  const handleRescind = (employee) => {
    setRescindingEmployee(employee)
    setShowRescissionModal(true)
  }

  const handleReactivate = (employee) => {
    if (window.confirm(`Tem certeza que deseja reativar o funcionário ${employee.name}?`)) {
      reactivateEmployee(employee.id)
    }
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const calculateWorkTime = (admissionDate, rescissionDate = null) => {
    const start = new Date(admissionDate)
    const end = rescissionDate ? new Date(rescissionDate) : new Date()
    const diffTime = Math.abs(end - start)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    const years = Math.floor(diffDays / 365)
    const months = Math.floor((diffDays % 365) / 30)
    
    if (years > 0) {
      return `${years} ano${years > 1 ? 's' : ''} e ${months} mês${months !== 1 ? 'es' : ''}`
    }
    return `${months} mês${months !== 1 ? 'es' : ''}`
  }

  const Modal = () => (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        width: '600px',
        maxWidth: '90vw',
        maxHeight: '90vh',
        overflow: 'auto'
      }}>
        <h3 style={{ marginBottom: '20px' }}>
          {editingEmployee ? 'Editar Funcionário' : 'Novo Funcionário'}
        </h3>
        
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div className="form-group">
              <label className="form-label">Empresa *</label>
              <select
                className="form-control"
                value={formData.companyId}
                onChange={(e) => setFormData({...formData, companyId: e.target.value})}
                required
              >
                <option value="">Selecione uma empresa</option>
                {companies.map(company => (
                  <option key={company.id} value={company.id}>
                    {company.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Nome Completo *</label>
              <input
                type="text"
                className="form-control"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">CPF *</label>
              <input
                type="text"
                className="form-control"
                value={formData.cpf}
                onChange={(e) => setFormData({...formData, cpf: e.target.value})}
                placeholder="000.000.000-00"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">RG *</label>
              <input
                type="text"
                className="form-control"
                value={formData.rg}
                onChange={(e) => setFormData({...formData, rg: e.target.value})}
                placeholder="00.000.000-0"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Data de Nascimento *</label>
              <input
                type="date"
                className="form-control"
                value={formData.birthDate}
                onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Data de Admissão *</label>
              <input
                type="date"
                className="form-control"
                value={formData.admissionDate}
                onChange={(e) => setFormData({...formData, admissionDate: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Cargo *</label>
              <input
                type="text"
                className="form-control"
                value={formData.position}
                onChange={(e) => setFormData({...formData, position: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Departamento *</label>
              <select
                className="form-control"
                value={formData.department}
                onChange={(e) => setFormData({...formData, department: e.target.value})}
                required
              >
                <option value="">Selecione um departamento</option>
                <option value="Administração">Administração</option>
                <option value="Recursos Humanos">Recursos Humanos</option>
                <option value="Tecnologia">Tecnologia</option>
                <option value="Vendas">Vendas</option>
                <option value="Marketing">Marketing</option>
                <option value="Financeiro">Financeiro</option>
                <option value="Operações">Operações</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Salário *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                className="form-control"
                value={formData.salary}
                onChange={(e) => setFormData({...formData, salary: e.target.value})}
                required
                placeholder="0,00"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Telefone</label>
              <input
                type="text"
                className="form-control"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="(11) 99999-9999"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Endereço</label>
            <textarea
              className="form-control"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              rows="2"
              placeholder="Endereço completo"
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetForm}
            >
              Cancelar
            </button>
            <button type="submit" className="btn">
              {editingEmployee ? 'Atualizar' : 'Cadastrar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )

  const RescissionModal = () => (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        width: '400px',
        maxWidth: '90vw'
      }}>
        <h3 style={{ marginBottom: '20px' }}>Rescisão de Contrato</h3>
        <p style={{ marginBottom: '20px', color: '#6c757d' }}>
          Funcionário: <strong>{rescindingEmployee?.name}</strong>
        </p>
        
        <form onSubmit={handleRescission}>
          <div className="form-group">
            <label className="form-label">Data da Rescisão *</label>
            <input
              type="date"
              className="form-control"
              value={rescissionData.rescissionDate}
              onChange={(e) => setRescissionData({...rescissionData, rescissionDate: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Motivo da Rescisão</label>
            <select
              className="form-control"
              value={rescissionData.rescissionReason}
              onChange={(e) => setRescissionData({...rescissionData, rescissionReason: e.target.value})}
            >
              <option value="">Selecione um motivo</option>
              <option value="Pedido de demissão">Pedido de demissão</option>
              <option value="Demissão sem justa causa">Demissão sem justa causa</option>
              <option value="Demissão por justa causa">Demissão por justa causa</option>
              <option value="Término de contrato">Término de contrato</option>
              <option value="Aposentadoria">Aposentadoria</option>
              <option value="Outros">Outros</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setShowRescissionModal(false)
                setRescindingEmployee(null)
              }}
            >
              Cancelar
            </button>
            <button type="submit" className="btn btn-danger">
              Confirmar Rescisão
            </button>
          </div>
        </form>
      </div>
    </div>
  )

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '30px'
      }}>
        <div>
          <h1 style={{ margin: '0', color: '#2c3e50' }}>Gestão de Funcionários</h1>
          <p style={{ color: '#6c757d', margin: '5px 0 0 0' }}>
            Controle de admissões, rescisões e dados pessoais
          </p>
        </div>
        <button
          className="btn"
          onClick={() => setShowModal(true)}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Plus size={18} />
          Novo Funcionário
        </button>
      </div>

      {/* Filtros */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '15px', alignItems: 'end' }}>
          <div style={{ position: 'relative' }}>
            <Search 
              size={18} 
              style={{ 
                position: 'absolute', 
                left: '12px', 
                top: '50%', 
                transform: 'translateY(-50%)',
                color: '#6c757d'
              }} 
            />
            <input
              type="text"
              className="form-control"
              placeholder="Pesquisar por nome, CPF, cargo ou empresa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '40px' }}
            />
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Filter size={18} style={{ color: '#6c757d' }} />
            <select
              className="form-control"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={{ width: '120px' }}
            >
              <option value="all">Todos</option>
              <option value="ativo">Ativos</option>
              <option value="desligado">Desligados</option>
            </select>
          </div>

          <div>
            <select
              className="form-control"
              value={filterCompany}
              onChange={(e) => setFilterCompany(e.target.value)}
              style={{ width: '200px' }}
            >
              <option value="all">Todas as Empresas</option>
              {companies.map(company => (
                <option key={company.id} value={company.id}>
                  {company.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Lista de Funcionários */}
      <div className="card">
        {filteredEmployees.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px',
            color: '#6c757d'
          }}>
            {searchTerm || filterStatus !== 'all' || filterCompany !== 'all' ? (
              <>
                <Search size={48} style={{ marginBottom: '16px' }} />
                <h4>Nenhum funcionário encontrado</h4>
                <p>Tente ajustar os filtros de pesquisa</p>
              </>
            ) : (
              <>
                <UserCheck size={48} style={{ marginBottom: '16px' }} />
                <h4>Nenhum funcionário cadastrado</h4>
                <p>Comece adicionando seu primeiro funcionário</p>
              </>
            )}
          </div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gap: '20px',
            gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))'
          }}>
            {filteredEmployees.map(employee => (
              <div 
                key={employee.id}
                style={{
                  border: '1px solid #e3e6f0',
                  borderRadius: '8px',
                  padding: '20px',
                  backgroundColor: employee.status === 'ativo' ? '#ffffff' : '#f8f9fa',
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'flex-start',
                  marginBottom: '15px'
                }}>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: '0 0 5px 0', color: '#2c3e50' }}>{employee.name}</h4>
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '5px' }}>
                      <span style={{
                        display: 'inline-block',
                        backgroundColor: employee.status === 'ativo' ? '#d4edda' : '#f8d7da',
                        color: employee.status === 'ativo' ? '#155724' : '#721c24',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: '500'
                      }}>
                        {employee.status === 'ativo' ? 'Ativo' : 'Desligado'}
                      </span>
                    </div>
                    <p style={{ margin: '0', fontSize: '14px', color: '#6c757d' }}>
                      {employee.position} • {employee.department}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => handleEdit(employee)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#007bff',
                        cursor: 'pointer',
                        padding: '4px'
                      }}
                    >
                      <Edit size={16} />
                    </button>
                    {employee.status === 'ativo' ? (
                      <button
                        onClick={() => handleRescind(employee)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#ffc107',
                          cursor: 'pointer',
                          padding: '4px'
                        }}
                        title="Rescindir contrato"
                      >
                        <UserX size={16} />
                      </button>
                    ) : (
                      <button
                        onClick={() => handleReactivate(employee)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#28a745',
                          cursor: 'pointer',
                          padding: '4px'
                        }}
                        title="Reativar funcionário"
                      >
                        <UserCheck size={16} />
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(employee)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#dc3545',
                        cursor: 'pointer',
                        padding: '4px'
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Building size={14} style={{ color: '#6c757d' }} />
                  <span style={{ fontSize: '14px' }}>{employee.companyName}</span>
                </div>

                <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <DollarSign size={14} style={{ color: '#6c757d' }} />
                  <span style={{ fontSize: '14px', fontWeight: '500' }}>{formatCurrency(employee.salary)}</span>
                </div>

                <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Calendar size={14} style={{ color: '#6c757d' }} />
                  <span style={{ fontSize: '14px' }}>
                    Admitido em: {new Date(employee.admissionDate).toLocaleDateString('pt-BR')}
                  </span>
                </div>

                {employee.rescissionDate && (
                  <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Calendar size={14} style={{ color: '#dc3545' }} />
                    <span style={{ fontSize: '14px' }}>
                      Desligado em: {new Date(employee.rescissionDate).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                )}

                <div style={{ marginBottom: '10px', fontSize: '14px', color: '#6c757d' }}>
                  <strong>Tempo de trabalho:</strong> {calculateWorkTime(employee.admissionDate, employee.rescissionDate)}
                </div>

                {employee.email && (
                  <div style={{ marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Mail size={14} style={{ color: '#6c757d' }} />
                    <span style={{ fontSize: '14px' }}>{employee.email}</span>
                  </div>
                )}

                {employee.phone && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={14} style={{ color: '#6c757d' }} />
                    <span style={{ fontSize: '14px' }}>{employee.phone}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && <Modal />}
      {showRescissionModal && <RescissionModal />}
    </div>
  )
}

export default Employees
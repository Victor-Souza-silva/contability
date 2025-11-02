import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../contexts/DataContext'
import { Building, Plus, Search, Edit, Trash2, Mail, Phone, MapPin, Users, Bell, AlertTriangle } from 'lucide-react'

const Companies = () => {
  const navigate = useNavigate()
  const { companies, addCompany, updateCompany, deleteCompany, getCompanyStats, getEmployeesByCompany } = useData()
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingCompany, setEditingCompany] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    cnpj: '',
    address: '',
    phone: '',
    email: ''
  })

  const filteredCompanies = companies.filter(company =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.cnpj.includes(searchTerm) ||
    company.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingCompany) {
      updateCompany(editingCompany.id, formData)
    } else {
      addCompany(formData)
    }
    
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: '',
      cnpj: '',
      address: '',
      phone: '',
      email: ''
    })
    setEditingCompany(null)
    setShowModal(false)
  }

  const handleEdit = (company) => {
    setEditingCompany(company)
    setFormData({
      name: company.name,
      cnpj: company.cnpj,
      address: company.address,
      phone: company.phone,
      email: company.email
    })
    setShowModal(true)
  }

  const handleDelete = (company) => {
    const employeeCount = getEmployeesByCompany(company.id).length
    const message = employeeCount > 0 
      ? `Tem certeza que deseja excluir a empresa ${company.name}? Isso também excluirá ${employeeCount} funcionário(s).`
      : `Tem certeza que deseja excluir a empresa ${company.name}?`
    
    if (window.confirm(message)) {
      deleteCompany(company.id)
    }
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
        width: '500px',
        maxWidth: '90vw',
        maxHeight: '90vh',
        overflow: 'auto'
      }}>
        <h3 style={{ marginBottom: '20px' }}>
          {editingCompany ? 'Editar Empresa' : 'Nova Empresa'}
        </h3>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Razão Social *</label>
            <input
              type="text"
              className="form-control"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">CNPJ *</label>
            <input
              type="text"
              className="form-control"
              value={formData.cnpj}
              onChange={(e) => setFormData({...formData, cnpj: e.target.value})}
              placeholder="00.000.000/0001-00"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email *</label>
            <input
              type="email"
              className="form-control"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Telefone</label>
            <input
              type="text"
              className="form-control"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="(11) 3000-0000"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Endereço</label>
            <textarea
              className="form-control"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              rows="3"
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
              {editingCompany ? 'Atualizar' : 'Cadastrar'}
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
          <h1 style={{ margin: '0', color: '#2c3e50' }}>Gestão de Empresas</h1>
          <p style={{ color: '#6c757d', margin: '5px 0 0 0' }}>
            Gerencie as empresas do grupo
          </p>
        </div>
        <button
          className="btn"
          onClick={() => setShowModal(true)}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Plus size={18} />
          Nova Empresa
        </button>
      </div>

      {/* Barra de Pesquisa */}
      <div className="card" style={{ marginBottom: '20px' }}>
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
            placeholder="Pesquisar por razão social, CNPJ ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '40px' }}
          />
        </div>
      </div>

      {/* Lista de Empresas */}
      <div className="card">
        {filteredCompanies.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px',
            color: '#6c757d'
          }}>
            {searchTerm ? (
              <>
                <Search size={48} style={{ marginBottom: '16px' }} />
                <h4>Nenhuma empresa encontrada</h4>
                <p>Tente ajustar os termos da pesquisa</p>
              </>
            ) : (
              <>
                <Building size={48} style={{ marginBottom: '16px' }} />
                <h4>Nenhuma empresa cadastrada</h4>
                <p>Comece adicionando sua primeira empresa</p>
              </>
            )}
          </div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gap: '20px',
            gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))'
          }}>
            {filteredCompanies.map(company => {
              const employeeCount = getEmployeesByCompany(company.id).length
              
              return (
                <div 
                  key={company.id}
                  style={{
                    border: '1px solid #e3e6f0',
                    borderRadius: '8px',
                    padding: '20px',
                    backgroundColor: '#ffffff',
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
                      <h4 style={{ margin: '0 0 5px 0', color: '#2c3e50' }}>{company.name}</h4>
                      <div style={{ 
                        display: 'inline-block',
                        backgroundColor: '#e3f2fd',
                        color: '#1976d2',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: '500'
                      }}>
                        {employeeCount} funcionário{employeeCount !== 1 ? 's' : ''}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => navigate(`/companies/${company.id}/employees`)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#7c3aed',
                          cursor: 'pointer',
                          padding: '4px'
                        }}
                        title="Gerenciar funcionários"
                      >
                        <Users size={16} />
                      </button>
                      <button
                        onClick={() => handleEdit(company)}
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
                      <button
                        onClick={() => handleDelete(company)}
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
                    <span style={{ fontSize: '14px', fontWeight: '500' }}>CNPJ:</span>
                    <span style={{ fontSize: '14px' }}>{company.cnpj}</span>
                  </div>

                  <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Mail size={14} style={{ color: '#6c757d' }} />
                    <span style={{ fontSize: '14px' }}>{company.email}</span>
                  </div>

                  {company.phone && (
                    <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Phone size={14} style={{ color: '#6c757d' }} />
                      <span style={{ fontSize: '14px' }}>{company.phone}</span>
                    </div>
                  )}

                  {company.address && (
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '15px' }}>
                      <MapPin size={14} style={{ color: '#6c757d', marginTop: '2px' }} />
                      <span style={{ fontSize: '14px', lineHeight: '1.4' }}>{company.address}</span>
                    </div>
                  )}

                  <div style={{ 
                    paddingTop: '15px', 
                    borderTop: '1px solid #f0f0f0',
                    fontSize: '12px',
                    color: '#6c757d'
                  }}>
                    Cadastrada em: {new Date(company.createdAt).toLocaleDateString('pt-BR')}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {showModal && <Modal />}
    </div>
  )
}

export default Companies
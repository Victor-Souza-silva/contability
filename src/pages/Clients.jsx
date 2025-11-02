import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../contexts/DataContext'
import { Plus, Edit, Trash2, Search, Mail, Phone, MapPin, Users } from 'lucide-react'

const Clients = () => {
  const navigate = useNavigate()
  const { clients, addClient, updateClient, deleteClient } = useData()
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingClient, setEditingClient] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cnpj: '',
    address: ''
  })

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.cnpj.includes(searchTerm)
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingClient) {
      updateClient(editingClient.id, formData)
    } else {
      addClient(formData)
    }
    
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      cnpj: '',
      address: ''
    })
    setEditingClient(null)
    setShowModal(false)
  }

  const handleEdit = (client) => {
    setEditingClient(client)
    setFormData({
      name: client.name,
      email: client.email,
      phone: client.phone,
      cnpj: client.cnpj,
      address: client.address
    })
    setShowModal(true)
  }

  const handleDelete = (client) => {
    if (window.confirm(`Tem certeza que deseja excluir o cliente ${client.name}?`)) {
      deleteClient(client.id)
    }
  }

  const formatCNPJ = (cnpj) => {
    return cnpj.replace(/^(\\d{2})(\\d{3})(\\d{3})(\\d{4})(\\d{2})$/, '$1.$2.$3/$4-$5')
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
          {editingClient ? 'Editar Cliente' : 'Novo Cliente'}
        </h3>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nome/Razão Social *</label>
            <input
              type="text"
              className="form-control"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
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
              placeholder="(11) 99999-9999"
            />
          </div>

          <div className="form-group">
            <label className="form-label">CNPJ *</label>
            <input
              type="text"
              className="form-control"
              value={formData.cnpj}
              onChange={(e) => setFormData({...formData, cnpj: e.target.value})}
              placeholder="12.345.678/0001-90"
              required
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
              {editingClient ? 'Atualizar' : 'Cadastrar'}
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
          <h1 style={{ margin: '0', color: '#2c3e50' }}>Clientes</h1>
          <p style={{ color: '#6c757d', margin: '5px 0 0 0' }}>
            Gerencie seus clientes
          </p>
        </div>
        <button
          className="btn"
          onClick={() => setShowModal(true)}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Plus size={18} />
          Novo Cliente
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
            placeholder="Pesquisar por nome, email ou CNPJ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '40px' }}
          />
        </div>
      </div>

      {/* Lista de Clientes */}
      <div className="card">
        {filteredClients.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px',
            color: '#6c757d'
          }}>
            {searchTerm ? (
              <>
                <Search size={48} style={{ marginBottom: '16px' }} />
                <h4>Nenhum cliente encontrado</h4>
                <p>Tente ajustar os termos da pesquisa</p>
              </>
            ) : (
              <>
                <Plus size={48} style={{ marginBottom: '16px' }} />
                <h4>Nenhum cliente cadastrado</h4>
                <p>Comece adicionando seu primeiro cliente</p>
              </>
            )}
          </div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gap: '20px',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))'
          }}>
            {filteredClients.map(client => (
              <div 
                key={client.id}
                onClick={() => navigate(`/clients/${client.id}`)}
                style={{
                  border: '1px solid #e3e6f0',
                  borderRadius: '8px',
                  padding: '20px',
                  backgroundColor: '#ffffff',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  cursor: 'pointer'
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
                  <h4 style={{ margin: '0', color: '#2c3e50' }}>{client.name}</h4>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleEdit(client)
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#007bff',
                        cursor: 'pointer',
                        padding: '4px'
                      }}
                      title="Editar Cliente"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDelete(client)
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#dc3545',
                        cursor: 'pointer',
                        padding: '4px'
                      }}
                      title="Excluir Cliente"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Mail size={14} style={{ color: '#6c757d' }} />
                  <span style={{ fontSize: '14px' }}>{client.email}</span>
                </div>

                {client.phone && (
                  <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={14} style={{ color: '#6c757d' }} />
                    <span style={{ fontSize: '14px' }}>{client.phone}</span>
                  </div>
                )}

                <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '14px', fontWeight: '500' }}>CNPJ:</span>
                  <span style={{ fontSize: '14px' }}>{client.cnpj}</span>
                </div>

                {client.address && (
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <MapPin size={14} style={{ color: '#6c757d', marginTop: '2px' }} />
                    <span style={{ fontSize: '14px', lineHeight: '1.4' }}>{client.address}</span>
                  </div>
                )}

                <div style={{ 
                  marginTop: '15px', 
                  paddingTop: '15px', 
                  borderTop: '1px solid #f0f0f0',
                  fontSize: '12px',
                  color: '#6c757d'
                }}>
                  Cadastrado em: {new Date(client.createdAt).toLocaleDateString('pt-BR')}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && <Modal />}
    </div>
  )
}

export default Clients
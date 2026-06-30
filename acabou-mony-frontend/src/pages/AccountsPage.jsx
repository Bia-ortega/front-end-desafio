import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import accountService from '../services/accountService';
import './AccountsPage.css';

function AccountsPage() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await accountService.listAllAccounts?.(0, 100);
      setAccounts(response?.content || []);
    } catch (err) {
      console.error('Erro ao carregar contas:', err);
      setError('Erro ao carregar contas.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="accounts-page">
      <div className="page-header">
        <div className="page-title">
          <h1>🏦 Contas</h1>
          <p>Gerencie suas contas bancárias</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading-spinner">
          <div className="spinner"></div>
        </div>
      ) : accounts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🏦</div>
          <h3>Nenhuma conta encontrada</h3>
          <p>Você ainda não possui contas criadas</p>
        </div>
      ) : (
        <div className="cards-grid">
          {accounts.map((account) => (
            <div 
              key={account.id} 
              className="card-item"
              onClick={() => navigate(`/accounts/${account.id}`)}
            >
              <div className="card-item-header">
                <h3 className="card-item-title">Conta #{account.id}</h3>
                <span className={`card-item-status ${account.ativa ? 'active' : 'inactive'}`}>
                  {account.ativa ? 'Ativa' : 'Inativa'}
                </span>
              </div>
              <div className="card-item-content">
                <div className="card-item-row">
                  <span className="card-item-label">Titular</span>
                  <span className="card-item-value">{account.titular || 'N/A'}</span>
                </div>
                <div className="card-item-row">
                  <span className="card-item-label">Saldo</span>
                  <span className="card-item-value">R$ {(account.saldo || 0).toFixed(2)}</span>
                </div>
                <div className="card-item-row">
                  <span className="card-item-label">Tipo</span>
                  <span className="card-item-value">{account.tipo || 'Corrente'}</span>
                </div>
              </div>
              <div className="card-item-actions">
                <button className="btn-sm" onClick={(e) => { e.stopPropagation(); navigate(`/accounts/${account.id}`); }}>Ver Detalhes</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AccountsPage;
                <span className="balance-amount">
                  {formatCurrency(account.saldo)}
                </span>
              </div>

              <div className="account-info-row">
                <div className="info-item">
                  <span className="info-label">Usuário ID</span>
                  <span className="info-value">{account.usuarioId || '-'}</span>
                </div>
              </div>

              <button
                onClick={() => handleViewAccount(account.id)}
                className="btn-view-account"
              >
                Ver Detalhes
              </button>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={handlePreviousPage}
            disabled={page === 0}
            className="btn-pagination"
          >
            ← Anterior
          </button>
          <span className="pagination-info">
            Página {page + 1} de {totalPages}
          </span>
          <button
            onClick={handleNextPage}
            disabled={page >= totalPages - 1}
            className="btn-pagination"
          >
            Próxima →
          </button>
        </div>
      )}
    </div>
  );
}

export default AccountsPage;

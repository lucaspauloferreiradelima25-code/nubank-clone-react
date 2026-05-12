import React, { useState } from 'react';
import { Eye, EyeOff, HelpCircle, Mail, QrCode, Smartphone, Landmark, ArrowUpRight, Heart, BarChart2, ShieldCheck, ChevronRight } from 'lucide-react';
import './App.css';

function App() {
  const [showBalance, setShowBalance] = useState(true);

  const toggleBalance = () => setShowBalance(!showBalance);

  return (
    <div className="app-container">
      {/* HEADER */}
      <header className="header">
        <div className="header-top">
          <div className="avatar">👤</div>
          <div className="header-icons">
            <div onClick={toggleBalance} style={{ cursor: 'pointer' }}>
              {showBalance ? <Eye size={24} /> : <EyeOff size={24} />}
            </div>
            <HelpCircle size={24} />
            <Mail size={24} />
          </div>
        </div>
        <div className="user-greeting">Olá, Lucas Paulo</div>
      </header>

      {/* SHORTCUTS / ACÕES RÁPIDAS */}
      <div className="shortcuts">
        <div className="shortcut-item">
          <div className="shortcut-icon"><QrCode size={28} color="#000" /></div>
          <span className="shortcut-label">Área Pix</span>
        </div>
        <div className="shortcut-item">
          <div className="shortcut-icon"><QrCode size={28} color="#000" /></div>
          <span className="shortcut-label">Pagar</span>
        </div>
        <div className="shortcut-item">
          <div className="shortcut-icon"><Landmark size={28} color="#000" /></div>
          <span className="shortcut-label">Pegar Emprestado</span>
        </div>
        <div className="shortcut-item">
          <div className="shortcut-icon"><ArrowUpRight size={28} color="#000" /></div>
          <span className="shortcut-label">Transferir</span>
        </div>
        <div className="shortcut-item">
          <div className="shortcut-icon"><Smartphone size={28} color="#000" /></div>
          <span className="shortcut-label">Recarga</span>
        </div>
        <div className="shortcut-item">
          <div className="shortcut-icon"><Heart size={28} color="#000" /></div>
          <span className="shortcut-label">Doação</span>
        </div>
      </div>

      <div className="main-content">
        {/* CONTA */}
        <div className="card">
          <div className="card-title-row">
            <span className="card-label">Conta</span>
            <ChevronRight size={20} color="#666" />
          </div>
          <div className="balance-large">
            {showBalance ? 'R$ 1.250,00' : <div className="balance-hidden"></div>}
          </div>
        </div>

        <div className="info-banner">
          <Smartphone size={20} /> 
          <p className="info-text">Meus cartões</p>
        </div>

        {/* CARTÃO DE CRÉDITO */}
        <div className="card">
          <div className="card-title-row">
            <span className="card-label">Cartão de Crédito</span>
            <ChevronRight size={20} color="#666" />
          </div>
          <p className="credit-limit">Fatura atual</p>
          <div className="credit-value">
            {showBalance ? 'R$ 450,20' : <div className="balance-hidden" style={{backgroundColor: '#e5e5e5'}}></div>}
          </div>
          <p className="credit-limit" style={{marginTop: '4px'}}>
            Limite disponível: {showBalance ? 'R$ 5.549,80' : '••••'}
          </p>
        </div>

        {/* INVESTIMENTOS */}
        <div className="card">
          <div className="card-title-row">
            <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <BarChart2 size={20} />
              <span className="card-label">Investimentos</span>
            </div>
            <ChevronRight size={20} color="#666" />
          </div>
          <p className="info-text">O seu dinheiro está rendendo 100% do CDI.</p>
        </div>

        {/* SEGUROS */}
        <div className="card">
          <div className="card-title-row">
            <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <ShieldCheck size={20} />
              <span className="card-label">Seguros</span>
            </div>
            <ChevronRight size={20} color="#666" />
          </div>
          <p className="info-text">Segurança para você no dia a dia.</p>
        </div>
      </div>

      {/* BARRA INFERIOR */}
      <nav className="bottom-nav">
        <ArrowUpRight size={24} color="#830ad1" />
        <Landmark size={24} color="#666" />
        <Smartphone size={24} color="#666" />
      </nav>
    </div>
  );
}

export default App;
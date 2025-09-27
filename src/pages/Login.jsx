import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email || !senha) {
      alert('Preencha todos os campos!');
      return;
    }

    if (login(email, senha)) {
      alert('Login realizado com sucesso!');
      navigate('/');
    } else {
      alert('E-mail ou senha incorretos!');
    }
  };

  return (
    <div className="login-page">
      <main className="login-container">
        <h1>Entrar na EcoBloom</h1>
        <form onSubmit={handleSubmit}>
          <label className="input-label">
            <i className="fas fa-envelope"></i>
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label className="input-label">
            <i className="fas fa-lock"></i>
            <input
              type="password"
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </label>
          <button type="submit">Entrar</button>
        </form>
        <p className="signup-text">
          Ainda não tem conta? <Link to="/cadastro">Cadastre-se</Link>
        </p>
      </main>
    </div>
  );
}
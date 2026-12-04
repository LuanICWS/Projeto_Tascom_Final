import { useState } from 'react';
import { api, setToken } from './api';

export default function Login({ onEntrar }) {
  const [modo, setModo] = useState('login');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    setErro('');
    setCarregando(true);
    try {
      if (modo === 'cadastro') {
        await api('/auth/cadastro', { method: 'POST', body: { nome, email, senha } });
      }
      const { access_token } = await api('/auth/login', {
        method: 'POST',
        body: { email, senha },
      });
      setToken(access_token);
      onEntrar();
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="card login-box">
      <h1>Finanças</h1>
      <p>{modo === 'login' ? 'Entre na sua conta' : 'Crie sua conta'}</p>

      <form onSubmit={enviar}>
        {modo === 'cadastro' && (
          <>
            <label>Nome</label>
            <input value={nome} onChange={(e) => setNome(e.target.value)} required />
          </>
        )}

        <label>E-mail</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label>Senha</label>
        <input
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        {erro && <div className="erro">{erro}</div>}

        <button className="btn-full" disabled={carregando}>
          {carregando ? 'Aguarde...' : modo === 'login' ? 'Entrar' : 'Cadastrar e entrar'}
        </button>
      </form>

      <button
        className="btn-link"
        type="button"
        onClick={() => {
          setErro('');
          setModo(modo === 'login' ? 'cadastro' : 'login');
        }}
      >
        {modo === 'login' ? 'Não tenho conta' : 'Já tenho conta'}
      </button>
    </div>
  );
}
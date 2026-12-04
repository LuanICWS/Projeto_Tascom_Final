import { useState } from 'react';
import Login from './login';
import Painel from './Painel';
import { getToken, setToken } from './api';

export default function App() {
  const [logado, setLogado] = useState(Boolean(getToken()));

  function sair() {
    setToken(null);
    setLogado(false);
  }

  return logado ? (
    <Painel onSair={sair} />
  ) : (
    <Login onEntrar={() => setLogado(true)} />
  );
}
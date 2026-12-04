const API = 'http://localhost:3000';

export function getToken() {
  return localStorage.getItem('token');
}

export function setToken(token) {
  if (token) localStorage.setItem('token', token);
  else localStorage.removeItem('token');
}

export async function api(caminho, opcoes = {}) {
  const token = getToken();
  const resposta = await fetch(API + caminho, {
    method: opcoes.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: opcoes.body ? JSON.stringify(opcoes.body) : undefined,
  });

  const texto = await resposta.text();
  const dados = texto ? JSON.parse(texto) : null;

  if (!resposta.ok) {
    const mensagem = Array.isArray(dados?.message)
      ? dados.message.join(', ')
      : dados?.message;
    const erro = new Error(mensagem || 'Erro inesperado');
    erro.status = resposta.status;
    throw erro;
  }
  return dados;
}
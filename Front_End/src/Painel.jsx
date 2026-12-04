import { useEffect, useState } from 'react';
import { api } from './api';

const real = (n) =>
  Number(n).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const dataBR = (iso) => iso.split('-').reverse().join('/');

export default function Painel({ onSair }) {
  const [categorias, setCategorias] = useState([]);
  const [gastos, setGastos] = useState([]);
  const [erro, setErro] = useState('');

  const [nomeCategoria, setNomeCategoria] = useState('');
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [data, setData] = useState(new Date().toLocaleDateString('en-CA'));
  const [categoriaId, setCategoriaId] = useState('');

  function tratar(err) {
    if (err.status === 401) onSair();
    else setErro(err.message);
  }

  async function carregar() {
    try {
      const [c, g] = await Promise.all([api('/categorias'), api('/gastos')]);
      setCategorias(c);
      setGastos(g);
    } catch (err) {
      tratar(err);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function criarCategoria(e) {
    e.preventDefault();
    setErro('');
    try {
      await api('/categorias', { method: 'POST', body: { nome: nomeCategoria } });
      setNomeCategoria('');
      carregar();
    } catch (err) {
      tratar(err);
    }
  }

  async function apagarCategoria(id) {
    setErro('');
    try {
      await api(`/categorias/${id}`, { method: 'DELETE' });
      carregar();
    } catch (err) {
      tratar(err);
    }
  }

  async function criarGasto(e) {
    e.preventDefault();
    setErro('');
    try {
      const body = { descricao, valor: Number(valor), data };
      if (categoriaId) body.categoriaId = Number(categoriaId);
      await api('/gastos', { method: 'POST', body });
      setDescricao('');
      setValor('');
      setCategoriaId('');
      carregar();
    } catch (err) {
      tratar(err);
    }
  }

  async function apagarGasto(id) {
    setErro('');
    try {
      await api(`/gastos/${id}`, { method: 'DELETE' });
      carregar();
    } catch (err) {
      tratar(err);
    }
  }

  const total = gastos.reduce((soma, g) => soma + Number(g.valor), 0);

  return (
    <div className="container">
      <header className="topo">
        <h1>Finanças</h1>
        <button className="btn-claro" onClick={onSair}>Sair</button>
      </header>

      {erro && <div className="erro">{erro}</div>}

      <div className="card resumo">
        <span>Total gasto</span>
        <strong>{real(total)}</strong>
      </div>

      <div className="grade">
        <section className="card">
          <h2>Novo gasto</h2>
          <form onSubmit={criarGasto}>
            <label>Descrição</label>
            <input
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              maxLength={100}
              required
            />
            <label>Valor (R$)</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              required
            />
            <label>Data</label>
            <input
              type="date"
              value={data}
              onChange={(e) => setData(e.target.value)}
              required
            />
            <label>Categoria (opcional)</label>
            <select value={categoriaId} onChange={(e) => setCategoriaId(e.target.value)}>
              <option value="">Sem categoria</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>{c.nome}</option>
              ))}
            </select>
            <button className="btn-full">Adicionar gasto</button>
          </form>
        </section>

        <section className="card">
          <h2>Categorias</h2>
          <form onSubmit={criarCategoria} className="linha">
            <input
              placeholder="Ex.: Mercado"
              value={nomeCategoria}
              onChange={(e) => setNomeCategoria(e.target.value)}
              maxLength={50}
              required
            />
            <button>Criar</button>
          </form>
          <ul className="chips">
            {categorias.map((c) => (
              <li key={c.id}>
                {c.nome}
                <button className="x" title="Apagar" onClick={() => apagarCategoria(c.id)}>
                  ×
                </button>
              </li>
            ))}
            {categorias.length === 0 && <li className="vazio">Nenhuma categoria ainda</li>}
          </ul>
        </section>
      </div>

      <section className="card">
        <h2>Meus gastos</h2>
        {gastos.length === 0 ? (
          <p className="vazio">Nenhum gasto cadastrado.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Categoria</th>
                <th>Data</th>
                <th className="valor">Valor</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {gastos.map((g) => (
                <tr key={g.id}>
                  <td>{g.descricao}</td>
                  <td>
                    {g.categoria ? <span className="badge">{g.categoria.nome}</span> : '-'}
                  </td>
                  <td>{dataBR(g.data)}</td>
                  <td className="valor">{real(g.valor)}</td>
                  <td>
                    <button className="btn-apagar" onClick={() => apagarGasto(g.id)}>
                      Apagar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
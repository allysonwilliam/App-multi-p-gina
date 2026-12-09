import { useParams, Link } from 'react-router-dom';

const BANCO_ITENS = {
  1: { titulo: 'Fundamentos do React', categoria: 'Frontend', carga: '8 horas', descricao: 'Aprenda a estruturar interfaces declarativas divididas em componentes reutilizáveis.' },
  2: { titulo: 'Estilização com Tailwind CSS', categoria: 'UI / Design', carga: '6 horas', descricao: 'Construa interfaces modernas e responsivas diretamente no JSX sem sair do componente.' },
  3: { titulo: 'Gerenciamento de Estado', categoria: 'Hooks', carga: '10 horas', descricao: 'Domine o ciclo de re-renderização, formulários controlados e elevação de estado entre irmãos.' },
  4: { titulo: 'Roteamento SPA', categoria: 'Navegação', carga: '8 horas', descricao: 'Crie aplicações multi-página fluidas utilizando rotas aninhadas, Outlet e parâmetros dinâmicos.' },
};

export function Detalhes() {
  const { id } = useParams();
  const item = BANCO_ITENS[id];

  return (
    <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-4">
        <div>
          <span className="text-xs font-bold uppercase text-blue-600">Rota Dinâmica (/item/:id)</span>
          <h1 className="text-2xl font-bold text-gray-800 mt-1">
            {item ? item.titulo : 'Item não encontrado'}
          </h1>
        </div>
        <div className="bg-blue-600 text-white px-4 py-2 rounded-lg font-mono text-sm font-bold">
          ID capturado da URL: {id}
        </div>
      </div>

      {item ? (
        <div className="space-y-3 text-gray-700">
          <p><strong>Categoria:</strong> {item.categoria}</p>
          <p><strong>Carga Horária:</strong> {item.carga}</p>
          <p className="leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-200">
            {item.descricao}
          </p>
        </div>
      ) : (
        <p className="text-red-600 bg-red-50 p-4 rounded-lg border border-red-200">
          Nenhum item cadastrado com o ID <strong>{id}</strong>. Tente acessar os IDs 1, 2, 3 ou 4.
        </p>
      )}

      <div className="pt-2 flex gap-3">
        <Link
          to="/listagem"
          className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm font-semibold rounded-lg transition-colors"
        >
          ← Voltar para Listagem
        </Link>
        <Link
          to="/"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors"
        >
          Ir para Home
        </Link>
      </div>
    </section>
  );
}

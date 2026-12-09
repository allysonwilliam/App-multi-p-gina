import { Link } from 'react-router-dom';

const ITENS_CATALOGO = [
  { id: 1, titulo: 'Fundamentos do React', categoria: 'Frontend', resumo: 'Componentes, JSX, Props e árvore virtual.' },
  { id: 2, titulo: 'Estilização com Tailwind CSS', categoria: 'UI / Design', resumo: 'Classes utilitárias e layouts responsivos.' },
  { id: 3, titulo: 'Gerenciamento de Estado', categoria: 'Hooks', resumo: 'useState, imutabilidade e Lifting State Up.' },
  { id: 4, titulo: 'Roteamento SPA', categoria: 'Navegação', resumo: 'React Router, NavLink, Outlet e useParams.' },
];

export function Listagem() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Listagem de Módulos</h1>
        <p className="text-sm text-gray-600">Clique em "Ver Detalhes" para acessar a rota dinâmica /item/:id</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {ITENS_CATALOGO.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">
                {item.categoria} • ID #{item.id}
              </span>
              <h2 className="text-lg font-bold text-gray-800 mt-2">{item.titulo}</h2>
              <p className="text-sm text-gray-600 mt-1">{item.resumo}</p>
            </div>
            <Link
              to={`/item/${item.id}`}
              className="inline-block text-center px-4 py-2 bg-gray-800 hover:bg-gray-900 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Ver Detalhes (ID {item.id})
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

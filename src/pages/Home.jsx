import { Link } from 'react-router-dom';

export function Home() {
  return (
    <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center space-y-4">
      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full uppercase">
        Single Page Application (SPA)
      </span>
      <h1 className="text-3xl font-bold text-gray-800">
        Bem-vindo ao Catálogo Interativo
      </h1>
      <p className="text-gray-600 max-w-xl mx-auto leading-relaxed">
        Navegue entre as páginas usando a barra fixa no topo e observe como a URL muda instantaneamente sem recarregar o navegador.
      </p>
      <div className="pt-2">
        <Link
          to="/listagem"
          className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow transition-colors"
        >
          Explorar Listagem de Itens
        </Link>
      </div>
    </section>
  );
}

import { NavLink, Outlet } from 'react-router-dom';

export function Layout() {
  const estiloLink = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-white text-blue-700 shadow-sm'
        : 'text-blue-100 hover:bg-blue-600 hover:text-white'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 text-gray-800">
      <header className="sticky top-0 z-50 bg-blue-700 text-white shadow-md">
        <nav className="max-w-5xl mx-auto px-4 py-4 flex flex-wrap justify-between items-center gap-4">
          <span className="text-xl font-bold tracking-tight">Catálogo SPA</span>
          <div className="flex items-center gap-2">
            <NavLink to="/" end className={estiloLink}>
              Home
            </NavLink>
            <NavLink to="/listagem" className={estiloLink}>
              Listagem
            </NavLink>
            <NavLink to="/item/1" className={estiloLink}>
              Detalhes (Ex: ID 1)
            </NavLink>
          </div>
        </nav>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
        <Outlet />
      </main>

      <footer className="bg-gray-800 text-gray-300 text-center py-4 text-sm">
        <p>Aplicação Multi-página com React Router & Tailwind CSS - 2026</p>
      </footer>
    </div>
  );
}

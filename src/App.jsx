import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Listagem } from './pages/Listagem';
import { Detalhes } from './pages/Detalhes';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/listagem" element={<Listagem />} />
          <Route path="/item/:id" element={<Detalhes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

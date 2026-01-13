import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import home from './paginas/home';
import sobre from './paginas/sobre';
import contacto from './paginas/contacto';

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/sobre">Sobre nosotros</Link>
        <Link to="/contacto">Contacto</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<sobre />} />
        <Route path="/contacto" element={<contacto />} />
      </Routes>
    </Router>
  );
}

export default App;

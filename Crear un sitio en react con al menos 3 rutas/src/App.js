import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Home from './paginas/home';
import Sobre from './paginas/sobre';
import Contacto from './paginas/contacto';
import './App.css';
function App() {
  return (
    <Router>
      <nav>
        <NavLink to="/" end>
          Inicio
        </NavLink>
        <NavLink to="/sobre">
          Acerca
        </NavLink>
        <NavLink to="/contacto">
          Contacto
        </NavLink>
      </nav>

      <Routes>
<Route path="/" element={<Home />} />
<Route path="/sobre" element={<Sobre />} />
<Route path="/contacto" element={<Contacto />} />
      </Routes>
    </Router>
  );
}

export default App;
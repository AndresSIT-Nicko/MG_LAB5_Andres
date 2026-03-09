import './App.css'
import { Link } from "react-router-dom";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import Contact from './Pages/Contact';
function App() {
  return (
    <BrowserRouter>
      <nav className='nav nav a nav b nav s nav g :hover'>
        <Link to="/">Home</Link> | {" "}
        <Link to="/About">About</Link> | {" "}
        <Link to="/Services">Service</Link> | {" "}
        <Link to="/Contact">Contact</Link> 
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="About" element={<About />} />
        <Route path="Services" element={<Services />} />
        <Route path="Contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App

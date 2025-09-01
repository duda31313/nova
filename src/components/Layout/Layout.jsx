import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css"

export default function Layout() {
    return (
  <div className="container">
    <header className="header">
        <nav className="nav">
         <NavLink to="/" end className="Link">Home</NavLink>
         <NavLink to="/about" end className="Link">Sobre</NavLink>
         <NavLink to="/users" end className="Link">Usuários</NavLink>
     </nav>
    </header>

<main className="main">
    <Outlet />
</main>

<footer className="footer">
    {new Date().getFullYear()} Rotas no React
</footer>
 </div>
    );

}
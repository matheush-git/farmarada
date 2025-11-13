import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full flex justify-center py-4 bg-blue-900 text-white">
      <div className="container flex justify-between items-center mx-8 text-lg">
        <Link to="/home" className="text-2xl font-bold">
          Farmácia Camarada
        </Link>
        <div className="flex gap-6 items-center">
          <Link to="/temas" className="hover:underline">
            Temas
          </Link>
          <Link to="/cadastrartema" className="hover:underline">
            Cadastrar Tema
          </Link>
          <Link to="/perfil" className="hover:underline">
            Perfil
          </Link>
          <button className="hover:underline">Sair</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

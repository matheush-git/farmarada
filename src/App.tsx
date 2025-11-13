import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Importações de Categoria
import ListaCategorias from "./components/categoria/listacategoria/ListaCategoria";
import FormCategoria from "./components/categoria/formcategoria/FormCategoria";
import DeletarCategoria from "./components/categoria/deletarcategoria/DeletarCategoria";

// Importações de Produto
import ListaProdutos from "./components/produto/listaProduto/ListaProduto";
import FormProduto from "./components/produto/formProduto/FormProduto";
import DeletarProduto from "./components/produto/deletarProduto/DeletarProduto";


function App() {
  return (
    <>
      <ToastContainer />
      <BrowserRouter>
        <Navbar />
        <div className="min-h-[80vh]">
          <Routes>
            {/* ROTAS PRINCIPAIS */}
            <Route path="/" element={<Home />} /> 
            <Route path="/home" element={<Home />} />
            {/* Adicione rotas de autenticação (Login e Cadastro) aqui: */}
            {/* <Route path="/login" element={<Login />} /> */}
            {/* <Route path="/cadastro" element={<Cadastro />} /> */}


            {/* ROTAS DE CATEGORIA */}
            <Route path="/categorias" element={<ListaCategorias />} />
            <Route path="/cadastrarcategoria" element={<FormCategoria />} />
            <Route path="/editarcategoria/:id" element={<FormCategoria />} />
            <Route
              path="/deletarcategoria/:id"
              element={<DeletarCategoria />}
            />

            {/* ROTAS DE PRODUTO */}
            <Route path="/produtos" element={<ListaProdutos />} />
            <Route path="/cadastrarproduto" element={<FormProduto />} />
            <Route path="/editarproduto/:id" element={<FormProduto />} />
            <Route path="/deletarproduto/:id" element={<DeletarProduto />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
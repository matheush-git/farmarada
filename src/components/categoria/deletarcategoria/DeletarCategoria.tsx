import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import { buscar, deletar } from "../../../services/Service";
import { ClipLoader } from "react-spinners";
import { ToastAlerta } from "../../../utils/ToastAlerta";

function DeletarCategoria() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
  const [isLoading, setIsLoading] = useState(false);

  async function buscarPorId(id: string) {
    try {
      await buscar(`/categorias/${id}`, setCategoria);
    } catch (error) {
      ToastAlerta("Erro ao buscar categoria.", "erro");
    }
  }

  useEffect(() => {
    if (id) buscarPorId(id);
  }, [id]);

  async function deletarCategoria() {
    setIsLoading(true);
    try {
      await deletar(`/categorias/${id}`);
      ToastAlerta("Categoria apagada com sucesso!", "sucesso");
      navigate("/categorias");
    } catch (error) {
      ToastAlerta("Erro ao apagar categoria.", "erro");
    } finally {
      setIsLoading(false);
    }
  }

  function cancelar() {
    navigate("/categorias");
  }

  return (
    <div className="container w-1/3 mx-auto">
      <h1 className="text-4xl text-center my-4">Deletar Categoria</h1>
      <p className="text-center font-semibold mb-4">
        Confirma a remoção permanente desta categoria?
      </p>

      <div className="border flex flex-col rounded-2xl overflow-hidden justify-between">
        <header className="py-2 px-6 bg-blue-900 text-white font-bold text-2xl">
          Categoria
        </header>
        <p className="p-8 text-3xl bg-gray-200 h-full">
          {categoria.descricao || "Carregando..."}
        </p>

        <div className="flex">
          <button
            className="w-full bg-red-600 hover:bg-red-700 text-white py-2"
            onClick={cancelar}
          >
            Não
          </button>
          <button
            className="w-full bg-blue-600 hover:bg-blue-800 text-white flex items-center justify-center"
            onClick={deletarCategoria}
          >
            {isLoading ? <ClipLoader color="#ffffff" size={24} /> : "Sim"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeletarCategoria;

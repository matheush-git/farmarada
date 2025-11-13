import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Produto from "../../../models/Produto";
import { buscar, deletar } from "../../../services/Service";
import { ClipLoader } from "react-spinners";
import { ToastAlerta } from "../../../utils/ToastAlerta";

function DeletarProduto() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [produto, setProduto] = useState<Produto>({} as Produto);
  const [isLoading, setIsLoading] = useState(false);

  async function buscarPorId(id: string) {
    try {
      await buscar(`/produtos/${id}`, setProduto);
    } catch (error) {
      ToastAlerta("Erro ao buscar produto.", "erro");
    }
  }

  useEffect(() => {
    if (id) buscarPorId(id);
  }, [id]);

  async function deletarProduto() {
    setIsLoading(true);
    try {
      await deletar(`/produtos/${id}`);
      ToastAlerta("Produto apagado com sucesso!", "sucesso");
      navigate("/produtos");
    } catch (error) {
      ToastAlerta("Erro ao apagar produto.", "erro");
    } finally {
      setIsLoading(false);
    }
  }

  function cancelar() {
    navigate("/produtos");
  }

  return (
    <div className="container w-1/3 mx-auto">
      <h1 className="text-4xl text-center my-4">Deletar Produto</h1>
      <p className="text-center font-semibold mb-4">
        Confirma a remoção permanente deste produto?
      </p>

      <div className="border flex flex-col rounded-2xl overflow-hidden justify-between">
        <header className="py-2 px-6 bg-blue-900 text-white font-bold text-2xl">
          {produto.nome}
        </header>
        <div className="p-8 bg-gray-200 text-lg">
          <p><strong>Preço:</strong> R$ {produto.preco?.toFixed(2)}</p>
          <p><strong>Categoria:</strong> {produto.categoria?.descricao}</p>
        </div>

        <div className="flex">
          <button
            className="w-full bg-red-600 hover:bg-red-700 text-white py-2"
            onClick={cancelar}
          >
            Não
          </button>
          <button
            className="w-full bg-blue-600 hover:bg-blue-800 text-white flex items-center justify-center"
            onClick={deletarProduto}
          >
            {isLoading ? <ClipLoader color="#ffffff" size={24} /> : "Sim"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeletarProduto;

import { useState, useEffect } from "react";
import type Produto from "../../../models/Produto";
import { buscar } from "../../../services/Service";
import CardProduto from "../cardproduto/CardProduto";
import { SyncLoader } from "react-spinners";
import { ToastAlerta } from "../../../utils/ToastAlerta";

function ListaProdutos() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    buscar("/produtos", setProdutos)
      .catch(() => ToastAlerta("Erro ao carregar produtos", "erro"))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="container mx-auto">
      {isLoading ? (
        <div className="flex justify-center my-8">
          <SyncLoader color="#1e3a8a" size={32} />
        </div>
      ) : produtos.length === 0 ? (
        <p className="text-center text-3xl my-8">Nenhum produto encontrado!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {produtos.map(p => (
            <CardProduto key={p.id} produto={p} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ListaProdutos;

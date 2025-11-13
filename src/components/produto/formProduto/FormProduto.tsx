import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import type Produto from "../../../models/Produto";
import type Categoria from "../../../models/Categoria";
import { buscar, cadastrar, atualizar } from "../../../services/Service";
import { ToastAlerta } from "../../../utils/ToastAlerta";

function FormProduto() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [produto, setProduto] = useState<Produto>({
    id: 0,
    nome: "",
    descricao: "",
    preco: 0,
    foto: "",
    categoria: null,
  });

  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    buscar("/categorias", setCategorias).catch(() =>
      ToastAlerta("Erro ao buscar categorias", "erro")
    );

    if (id) {
      buscar(`/produtos/${id}`, (data: Produto) => {
        setProduto(data);
        setCategoria(data.categoria);
      }).catch(() => ToastAlerta("Erro ao carregar produto", "erro"));
    }
  }, [id]);

  function atualizarEstado(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setProduto(prev => ({
      ...prev,
      [name]: name === "preco" ? Number(value) : value,
    }));
  }

  function handleChangeCategoria(e: ChangeEvent<HTMLSelectElement>) {
    const catId = Number(e.target.value);
    const cat = categorias.find(c => c.id === catId) || null;
    setCategoria(cat);
    setProduto(prev => ({ ...prev, categoria: cat }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!produto.categoria) {
      ToastAlerta("Selecione uma categoria", "info");
      return;
    }

    setIsLoading(true);
    try {
      if (id) {
        await atualizar(`/produtos/${id}`, produto, () => {});
        ToastAlerta("Produto atualizado com sucesso", "sucesso");
      } else {
        await cadastrar("/produtos", produto, () => {});
        ToastAlerta("Produto cadastrado com sucesso", "sucesso");
      }
      navigate("/produtos");
    } catch (error) {
      ToastAlerta("Erro ao salvar produto", "erro");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container flex flex-col mx-auto items-center">
      <h1 className="text-4xl text-center my-8">{id ? "Editar Produto" : "Cadastrar Produto"}</h1>

      <form className="flex flex-col w-1/2 gap-4" onSubmit={onSubmit}>
        <input
          type="text"
          name="nome"
          placeholder="Nome do produto"
          value={produto.nome}
          onChange={atualizarEstado}
          className="border-2 border-gray-700 rounded p-2"
          required
        />
        <input
          type="text"
          name="descricao"
          placeholder="Descrição"
          value={produto.descricao}
          onChange={atualizarEstado}
          className="border-2 border-gray-700 rounded p-2"
          required
        />
        <input
          type="number"
          name="preco"
          placeholder="Preço"
          step={0.01}
          value={produto.preco}
          onChange={atualizarEstado}
          className="border-2 border-gray-700 rounded p-2"
          required
        />
        <select
          name="categoria"
          value={categoria?.id || ""}
          onChange={handleChangeCategoria}
          className="border-2 border-gray-700 rounded p-2"
          required
        >
          <option value="" disabled>
            Selecione uma categoria
          </option>
          {categorias.map(c => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}
        </select>

        <button
          type="submit"
          disabled={isLoading}
          className="bg-blue-600 hover:bg-blue-800 text-white py-2 rounded flex justify-center"
        >
          {isLoading ? <ClipLoader color="#fff" size={20} /> : id ? "Atualizar" : "Cadastrar"}
        </button>
      </form>
    </div>
  );
}

export default FormProduto;

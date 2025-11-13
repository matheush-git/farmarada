import { useState, useEffect, useMemo, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import type Categoria from "../../../models/Categoria";
import { buscar, cadastrar, atualizar } from "../../../services/Service";
import { ToastAlerta } from "../../../utils/ToastAlerta";

function FormCategoria() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const initialCategoria: Categoria = useMemo(() => ({
    id: 0,
    nome: "",
    descricao: "",
    produto: null,
  }), []);

  const [categoria, setCategoria] = useState<Categoria>(initialCategoria);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    if (id) {
      setIsFetching(true);
      buscar(`/categorias/${id}`, (data: Categoria) => {
        setCategoria(data);
        setIsFetching(false);
      }).catch(() => {
        ToastAlerta("Erro ao carregar categoria", "erro");
        setIsFetching(false);
      });
    } else {
      setCategoria(initialCategoria);
    }
  }, [id]);

  function atualizarEstado(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setCategoria(prev => ({ ...prev, [name]: value }));
  }

  function validar(): string[] {
    const erros: string[] = [];
    if (!categoria.nome?.trim()) erros.push("Nome é obrigatório");
    if (!categoria.descricao?.trim()) erros.push("Descrição é obrigatória");
    return erros;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;

    const erros = validar();
    if (erros.length) {
      erros.forEach(msg => ToastAlerta(msg, "info"));
      return;
    }

    setIsSubmitting(true);
    try {
      if (id) {
        await atualizar(`/categorias/${id}`, categoria, setCategoria);
        ToastAlerta("Categoria atualizada com sucesso!", "sucesso");
      } else {
        await cadastrar("/categorias", categoria, setCategoria);
        ToastAlerta("Categoria cadastrada com sucesso!", "sucesso");
      }
      navigate("/categorias");
    } catch (error) {
      ToastAlerta("Erro ao salvar categoria.", "erro");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="container flex flex-col items-center mx-auto">
      <h1 className="text-4xl text-center my-8">{id ? "Editar Categoria" : "Cadastrar Categoria"}</h1>

      <form className="flex flex-col w-full max-w-xl gap-4" onSubmit={onSubmit}>
        <div className="flex flex-col gap-2">
          <label htmlFor="nome">Nome</label>
          <input
            id="nome"
            name="nome"
            type="text"
            value={categoria.nome}
            onChange={atualizarEstado}
            className="border-2 border-gray-700 rounded p-2"
            disabled={isFetching || isSubmitting}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="descricao">Descrição</label>
          <textarea
            id="descricao"
            name="descricao"
            value={categoria.descricao}
            onChange={atualizarEstado}
            className="border-2 border-gray-700 rounded p-2"
            disabled={isFetching || isSubmitting}
            required
          />
        </div>

        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => navigate("/categorias")}
            className="w-1/2 py-2 bg-gray-500 hover:bg-gray-700 text-white rounded"
            disabled={isSubmitting || isFetching}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="w-1/2 py-2 bg-blue-600 hover:bg-blue-800 text-white rounded flex justify-center items-center"
            disabled={isSubmitting || isFetching}
          >
            {isSubmitting ? <ClipLoader color="#fff" size={24} /> : id ? "Atualizar" : "Cadastrar"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormCategoria;

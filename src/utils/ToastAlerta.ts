import { toast } from "react-toastify";

export function ToastAlerta(mensagem: string, tipo: string) {
  switch (tipo) {
    case "sucesso":
      toast.success(mensagem, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: false,
        theme: "colored", // Usa a cor verde padrão para sucesso
        progress: undefined,
      });
      break;
    case "erro":
      toast.error(mensagem, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        theme: "colored", // Usa a cor vermelha padrão para erro
        progress: undefined,
      });
      break;
    case "info":
    default:
      toast.info(mensagem, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        theme: "colored", // Usa a cor azul/ciano padrão para informação
        progress: undefined,
      });
      break;
  }
}
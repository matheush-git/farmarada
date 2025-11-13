import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";
import FormProduto from "../formProduto/FormProduto";

function ModalProduto() {
  return (
    <Popup
      modal
      trigger={
        <button className="border rounded px-4 py-2 hover:bg-white hover:text-blue-800 cursor-pointer">
          Novo Produto
        </button>
      }
      contentStyle={{
        borderRadius: "1rem",
        padding: "2rem",
        width: "500px",
        maxWidth: "90%",
      }}
      lockScroll
      nested
    >
      {(close: () => void) => (
        <div>
          <button
            onClick={close}
            className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 font-bold"
          >
            X
          </button>
          <FormProduto />
        </div>
      )}
    </Popup>
  );
}

export default ModalProduto;

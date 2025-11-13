import { InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react";

function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="flex justify-center bg-blue-900 text-white">
      <div className="container flex flex-col items-center py-4">
        <p className="text-xl font-bold">
          Farmácia Camarada | Copyright: {anoAtual}
        </p>
        <p className="text-lg mt-2">Acesse nossas redes sociais</p>
        <div className="flex gap-4 mt-2">
          <a
            href="https://www.linkedin.com/in/matheushnrque"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedinLogoIcon size={48} weight="bold" />
          </a>
          <a
            href="https://www.instagram.com/matheuzh"
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramLogoIcon size={48} weight="bold" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

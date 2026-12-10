
import { useContext, useState, useEffect, useRef } from "react";
import "../../Estilo/estilo.css";
import usuario from "../../assets/usuario.png";
import { Link, useNavigate } from "react-router-dom";
import { UsuarioLogadoContext } from "../../contexts/contextAuth";

export function Dropdown() {
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const items = [
    "Perfil",
    "Meus Mangás",
    "Minhas Negociações",
    "Sair"
  ];

  const rotas: Record<string, string> = {
  "Perfil": "/Perfil/editar",
  "Meus Mangás": "/MeusMangas",
  "Minhas Negociações": "/MinhasNegociacoes",
  "Sair": "/"
};

  const login = useContext(UsuarioLogadoContext);




  // Fecha o dropdown ao clicar fora dele
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Fecha o menu e navega para Home
  function handleSelect(item: string) {
    console.log("Selecionado:", item);

    setIsOpen(false);

    const rota = rotas[item];

    if (rota) {
        navigate(rota);
    }
}

  return (
    <div className="dropdown" ref={dropdownRef}>

      <div
        className="dropdown-btn"
        onClick={() => setIsOpen((prev) => login?.id ? !prev : prev)}
      >
        {login?.id ? (
          <div >
            <img
              className="img__usuario"
              src={login.avatarUrl}
              alt="página do usuario"
            />
          </div>
        ) : (
          <Link to="/Login">
            <img
              className="icone__usuario"
              src={usuario}
              alt="página do usuario"
            />
          </Link>
        )}
      </div>

      {isOpen && (
        <ul className="dropdown-menu">
          {items.map((item) => (
            <li key={item}>
              <button
                type="button"
                className="dropdown-item"
                onClick={() => handleSelect(item)}
              >
                {item}
              </button>
            </li> 
          ))}
        </ul>
      )}

    </div>
  );
}

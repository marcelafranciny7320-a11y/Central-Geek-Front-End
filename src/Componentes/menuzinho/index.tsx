import { useContext, useState } from "react";
import "../../Estilo/estilo.css";
import usuario from "../../assets/usuario.png";
import { Link } from "react-router-dom";
import { UsuarioLogadoContext } from "../../contexts/contextAuth";

export function Dropdown() {
  const [isOpen, setIsOpen] = useState(false);

  const items = ["Perfil", "Configurações", "Sair"];

  function handleSelect(item: any) {
    console.log("Selecionado:", item);
    setIsOpen(false);
  }

  const login = useContext(UsuarioLogadoContext);

  return (
    <div className="dropdown">

      <div
        className="dropdown-btn"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {login?.id ? (
                            <Link to="/Perfil/editar">
                                <img className="img__usuario" src={login.avatarUrl} alt="página do usuario" />
                            </Link>

                        ) : (
                            <Link to="/Login">
                                <img className="icone__usuario" src={usuario} alt="página do usuario" />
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


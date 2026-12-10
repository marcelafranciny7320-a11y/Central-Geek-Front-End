
import { useContext, useEffect, useState } from "react";
import MeuManga from "../Componentes/MeuManga/index";
import { listarMeusMangas } from "../api";
import type { MangaDTO } from "../api";
import { UsuarioLogadoContext } from "../contexts/contextAuth";

function MeusMangas() {

    const [mangas, setMangas] = useState<MangaDTO[]>([]);
    const [erro, setErro] = useState("");

    const login = useContext(UsuarioLogadoContext);

    useEffect(() => {

        async function carregarMangas() {
            try {
                console.log("Login:", login);
                console.log("ID do usuário:", login?.id);

                if (!login?.id) return;

                const dados = await listarMeusMangas(login.id) || [];

                console.log("Resposta da API:", dados);
                console.log("Quantidade:", dados.length);

                setMangas(dados);

            } catch (error) {
                console.error("Erro na API:", error);
                setErro(String(error));
            }
        }

        carregarMangas();

    }, [login?.id]);

    return (
        <div>

            <div className="MeusMangas-Superior">
                <h1>
                    Meus <span>Mangas</span>
                </h1>

                <h2>
                    Gerencie seus mangás anunciados no Central Geek
                </h2>
            </div>

            {erro && <p>Erro: {erro}</p>}

            <div className="MeusMangas-Inferior">

                {mangas.map((manga) => (
                    <MeuManga
                        key={manga.ID}
                        manga={manga}
                    />
                ))}

            </div>

        </div>
    );
}

export default MeusMangas;

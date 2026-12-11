import { useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { listarMeusMangas, type MangaDTO } from "../api";
import { UsuarioLogadoContext } from "../contexts/contextAuth";

function Negociar() {
    const navigate = useNavigate();

    const login = useContext(UsuarioLogadoContext);

    const [mangas, setMangas] = useState<MangaDTO[]>([]);
    const [mangaSelecionadoId, setMangaSelecionadoId] = useState("");

    useEffect(() => {

        async function carregarMangas() {

            if (!login?.id) return;

            try {
                const dados = await listarMeusMangas(login.id) || [];
                setMangas(dados);

            } catch (erro) {
                console.error("Erro ao carregar mangás:", erro);
            }
        }

        carregarMangas();

    }, [login?.id]);

    const mangaSelecionado = mangas.find(
        manga => manga.ID === mangaSelecionadoId
    );

    return (
        <div className="Negociar">

            <div className="Negociar-Cabecalho">
                <h1>Negociar mangá</h1>

                <p>
                    Cadastre seu mangá e encontre pessoas interessadas em negociar.
                </p>
            </div>

            <div className="Negociar-Conteudo">

                <div className="Negociar-Formulario">

                    <h2>Informações do mangá</h2>

                    <div className="Negociar-Campo">

                        <label>Selecione um mangá da sua coleção</label>

                        <select
                            value={mangaSelecionadoId}
                            onChange={(e) => setMangaSelecionadoId(e.target.value)}
                        >
                            <option value="">Escolha um mangá</option>

                            {mangas.map((manga) => (
                                <option key={manga.ID} value={manga.ID}>
                                    {manga.TITLE} - Volume {manga.VOLUME_NUMBER}
                                </option>
                            ))}

                        </select>

                    </div>

                    {mangaSelecionado && (

                        <div className="Negociar-Resumo">

                            <div className="Negociar-Imagem">
                                <img
                                    src={mangaSelecionado.COVER_IMAGE_URL}
                                    alt={`Capa do mangá ${mangaSelecionado.TITLE}`}
                                />
                            </div>

                            <div className="Negociar-Informacoes">

                                <h3>{mangaSelecionado.TITLE}</h3>

                                <p>
                                    Volume {mangaSelecionado.VOLUME_NUMBER}
                                </p>

                                <p>{mangaSelecionado.AUTHOR}</p>

                            </div>

                        </div>

                    )}

                    <div className="Negociar-Campo">

                        <label>Condição do exemplar</label>

                        <select>
                            <option>Selecione a condição</option>
                            <option>Novo</option>
                            <option>Excelente</option>
                            <option>Muito bom</option>
                            <option>Bom</option>
                            <option>Regular</option>
                        </select>

                    </div>

                    <div className="Negociar-Campo">

                        <label>O que você procura em troca?</label>

                        <select>
                            <option>Qualquer mangá</option>
                            <option>Um volume específico</option>
                            <option>Uma coleção específica</option>
                            <option>Troca com volta em dinheiro</option>
                        </select>

                    </div>

                    <div className="Negociar-Campo">

                        <label>Descrição adicional</label>

                        <textarea
                            rows={5}
                            placeholder="Descreva o estado do mangá e o que você procura..."
                        />

                    </div>

                                   
                    <div className="Negociar-Campo">

                        <label>Cidade</label>

                        <input
                            type="text"
                            value={login?.city || "Cidade não cadastrada"}
                            readOnly
                        />

                    </div>

                    <div className="Negociar-Campo">

                        <label>Estado</label>

                        <input
                            type="text"
                            value={login?.state || "Estado não cadastrado"}
                            readOnly
                        />

                    </div>


                    <div className="Negociar-Acoes">

                        <button onClick={() => navigate("/MeusMangas")} className="Negociar-Cancelar">
                            Cancelar
                        </button>

                        <button className="Negociar-Publicar">
                            Disponibilizar para negociação
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Negociar;

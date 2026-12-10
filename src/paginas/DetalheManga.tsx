import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { buscarMangaPorId, type MangaDTO } from "../api";

function DetalheManga() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [manga, setManga] = useState<MangaDTO | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        let ativo = true;

        async function carregarManga() {
            if (!id) {
                if (ativo) {
                    setErro("ID do mangá não informado.");
                    setCarregando(false);
                }
                return;
            }

            try {
                setCarregando(true);
                setErro("");

                const mangaEncontrado = await buscarMangaPorId(id);

                if (ativo) {
                    setManga(mangaEncontrado);
                }
            } catch (error) {
                if (ativo) {
                    setErro(
                        error instanceof Error
                            ? error.message
                            : "Erro ao carregar os dados do mangá."
                    );
                }
            } finally {
                if (ativo) {
                    setCarregando(false);
                }
            }
        }

        carregarManga();

        return () => {
            ativo = false;
        };
    }, [id]);

    if (carregando) {
        return (
            <div className="pagina-detalhe">
                <p>Carregando informações do mangá...</p>
            </div>
        );
    }

    if (erro || !manga) {
        return (
            <div className="pagina-detalhe">
                <button className="btn-voltar" onClick={() => navigate(-1)}>
                    Voltar
                </button>
                <p role="alert">{erro || "Mangá não encontrado."}</p>
            </div>
        );
    }

    return (
        <div className="pagina-detalhe">
            <button className="btn-voltar" onClick={() => navigate(-1)}>
                Voltar
            </button>

            <div className="detalheManga-superior box">
                <div className="image-detalhe-container">
                    <img
                        className="detalheManga-image"
                        src={manga.COVER_IMAGE_URL}
                        alt={`Capa do mangá ${manga.TITLE}`}
                    />
                </div>

                <div>
                    <h1>{manga.TITLE}</h1>
                    <h2>
                        Volume: <b>{manga.VOLUME_NUMBER}</b>
                    </h2>
                    <p>Autor: <b>{manga.AUTHOR}</b></p>
                    <p>Editora: <b>{manga.PUBLISHER}</b></p>
                    <p>Gênero: <b>{manga.GENRE}</b></p>
                    <p>Condição: <b>{manga.USE_CONDITION}</b></p>

                    <button
                        className="botao-comprar"
                        onClick={() => alert("Em breve você poderá entrar em contato com o proprietário.")}
                    >
                        Comprar Agora
                    </button>
                </div>
            </div>

            <div className="detalheManga-inferior box">
                <div className="inferior-esquerda">
                    <h1>Detalhes da Obra</h1>

                    <p className="label-nome-obra">Nome da Obra:</p>
                    <h1 className="text-titulo-obra">
                        <b>{manga.TITLE}</b>
                    </h1>

                    <p className="label-nome-obra">Autor:</p>
                    <h1 className="text-titulo-obra">
                        <b>{manga.AUTHOR}</b>
                    </h1>

                    <p className="label-nome-obra">Sinopse:</p>
                    <p>{manga.SYNOPSIS || "Sem sinopse cadastrada."}</p>
                </div>

                <div className="inferior-direita">
                    <p className="label-nome-obra">Volume:</p>
                    <h1 className="text-titulo-obra">
                        <b>{manga.VOLUME_NUMBER}</b>
                    </h1>

                    <p className="label-nome-obra">ISBN:</p>
                    <h1 className="text-titulo-obra">
                        <b>{manga.ISBN}</b>
                    </h1>

                    <p className="label-nome-obra">Observações:</p>
                    <p>{manga.NOTES || "Nenhuma observação cadastrada."}</p>

                    <button
                        onClick={() => navigate("/CadastrarManga")}
                        className="btn-adicionar"
                    >
                        Adicionar
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DetalheManga;
import { useNavigate } from "react-router-dom";
import { excluirManga as excluirMangaAPI, type MangaDTO } from "../../api";

type Props = {
    manga: MangaDTO;
};

function MeuManga({ manga }: Props) {
    const navegador = useNavigate();

    async function handleExcluirManga(mangaId: string) {
        const confirmar = window.confirm(
            "Tem certeza que deseja excluir este mangá?"
        );

        if (!confirmar) return;

        try {
            await excluirMangaAPI(mangaId);

            alert("Mangá excluído com sucesso!");

            navegador("/MeusMangas");

        } catch (error) {
            console.error("Erro ao excluir o mangá:", error);

            alert(
                "Ocorreu um erro ao excluir o mangá. Por favor, tente novamente."
            );
        }
    }

    function editarManga(mangaId: string) {
        navegador(`/mangas/${mangaId}/editar`);
    }




    return (
        <div className="MeuManga">

            <div className="MeuManga-Imagem">
                <img
                    src={manga.COVER_IMAGE_URL}
                    alt={`Capa do mangá ${manga.TITLE}`}
                />
            </div>

            <div className="MeuManga-Informacoes">
                <h3>{manga.TITLE}</h3>

                <p>Volume: <b>{manga.VOLUME_NUMBER}</b></p>
                <p>Autor: <b>{manga.AUTHOR}</b></p>
                <p>Editora: <b>{manga.PUBLISHER}</b></p>
                <p>ISBN: <b>{manga.ISBN}</b></p>
            </div>

            <br />

            <div className="MeuManga-Botoes">
                <button
                    className="MeuManga-Botao-Editar"
                    onClick={() => editarManga(manga.ID)}
                >
                    Editar
                </button>

                <button
                    onClick={() => handleExcluirManga(manga.ID)}
                    className="MeuManga-Botao-Excluir"
                >
                    Excluir
                </button>
            </div>

            <button className="MeuManga-Botao-Detalhes">
                Anunciar
            </button>

        </div>
    );
}

export default MeuManga;


<<<<<<< HEAD
import type { MangaDTO } from "../../api";
import { Link } from "react-router-dom";
=======
import { useNavigate } from "react-router-dom";
import { excluirManga as excluirMangaAPI, type MangaDTO } from "../../api";
>>>>>>> f685fdbbc98b715341ed8d9a2e20a321f266a107

type Props = {
    manga: MangaDTO;
};

function MeuManga({ manga }: Props) {
    const navigate = useNavigate();

    async function handleExcluirManga(mangaId: string) {
        const confirmar = window.confirm(
            "Tem certeza que deseja excluir este mangá?"
        );

        if (!confirmar) return;

        try {
            await excluirMangaAPI(mangaId);

            alert("Mangá excluído com sucesso!");

            // navigate("/MeusMangas");

        } catch (error) {
            console.error("Erro ao excluir o mangá:", error);

            alert(
                "Ocorreu um erro ao excluir o mangá. Por favor, tente novamente."
            );
        }
    }


    function useNavigate(){

    }

    function editarManga(mangaId: string) {
        // navigate();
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
                <Link className="MeuManga-Botao-Editar" to={`/mangas/${manga.ID}/editar`}>
                    Editar
                </Link>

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

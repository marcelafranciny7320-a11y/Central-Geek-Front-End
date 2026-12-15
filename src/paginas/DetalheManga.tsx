
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    X,
    MessageCircle,
    Copy,
    Check,
    Mail
} from "lucide-react";

import {
    buscarMangaPorId,
    type MangaDTO
} from "../api";

function DetalheManga() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [manga, setManga] = useState<MangaDTO | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    const [modalAberto, setModalAberto] = useState(false);
    const [copiado, setCopiado] = useState("");

    // Carrega os dados do mangá e do proprietário
    useEffect(() => {
        let ativo = true;

        async function carregarDados() {
            if (!id) {
                setErro("ID do mangá não informado.");
                setCarregando(false);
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

        carregarDados();

        return () => {
            ativo = false;
        };
    }, [id]);

    // Fecha o modal com ESC
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setModalAberto(false);
            }
        }

        if (modalAberto) {
            window.addEventListener("keydown", handleKeyDown);
        }

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [modalAberto]);

    async function copiarTexto(texto: string, campo: string) {
        try {
            await navigator.clipboard.writeText(texto);
            setCopiado(campo);

            setTimeout(() => setCopiado(""), 2000);
        } catch {
            setErro("Não foi possível copiar a informação.");
        }
    }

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
                <button
                    className="btn-voltar"
                    onClick={() => navigate(-1)}
                >
                    Voltar
                </button>

                <p role="alert">
                    {erro || "Mangá não encontrado."}
                </p>
            </div>
        );
    }

    // Dados do proprietário vindos do próprio GET do mangá
    const proprietario = manga.OWNER;

    const nomeProprietario =
        proprietario?.DISPLAY_NAME || "Proprietário";

    const telefone = proprietario?.PHONE_NUMBER || "";
    const email = proprietario?.EMAIL || "";

    const iniciais = nomeProprietario
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((nome) => nome[0].toUpperCase())
        .join("");

    // Prepara o número para o WhatsApp
    const numeroLimpo = telefone.replace(/\D/g, "");

    const numeroWhatsApp =
        numeroLimpo.length === 10 || numeroLimpo.length === 11
            ? `55${numeroLimpo}`
            : numeroLimpo;

    const mensagemWhats = encodeURIComponent(
        `Olá ${nomeProprietario}! Vi seu mangá "${manga.TITLE}" (Vol. ${manga.VOLUME_NUMBER}) na Central Geek e tenho interesse.`
    );

    const linkWhatsApp =
        `https://wa.me/${numeroWhatsApp}?text=${mensagemWhats}`;

    return (
        <div className="pagina-detalhe">
            <button
                className="btn-voltar"
                onClick={() => navigate(-1)}
            >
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
                        onClick={() => setModalAberto(true)}
                    >
                        Comprar Agora
                    </button>
                </div>
            </div>

            <div className="detalheManga-inferior box">
                <div className="inferior-esquerda">
                    <h1>Detalhes da Obra</h1>

                    <p className="label-nome-obra">
                        Nome da Obra:
                    </p>
                    <h2 className="text-titulo-obra">
                        {manga.TITLE}
                    </h2>

                    <p className="label-nome-obra">Autor:</p>
                    <h2 className="text-titulo-obra">
                        {manga.AUTHOR}
                    </h2>

                    <p className="label-nome-obra">Sinopse:</p>
                    <p>
                        {manga.SYNOPSIS || "Sem sinopse cadastrada."}
                    </p>
                </div>

                <div className="inferior-direita">
                    <p className="label-nome-obra">Volume:</p>
                    <h2 className="text-titulo-obra">
                        {manga.VOLUME_NUMBER}
                    </h2>

                    <p className="label-nome-obra">ISBN:</p>
                    <h2 className="text-titulo-obra">
                        {manga.ISBN}
                    </h2>

                    <p className="label-nome-obra">Editora:</p>
                    <h2 className="text-titulo-obra">
                        {manga.PUBLISHER}
                    </h2>

                    <p className="label-nome-obra">Condição:</p>
                    <h2 className="text-titulo-obra">
                        {manga.USE_CONDITION}
                    </h2>

                    <p className="label-nome-obra">Observações:</p>
                    <p>
                        {manga.NOTES || "Nenhuma observação cadastrada."}
                    </p>
                </div>
            </div>

            {/* MODAL DE CONTATO */}
            {modalAberto && (
                <div
                    className="modal-contato-overlay"
                    onClick={() => setModalAberto(false)}
                >
                    <div
                        className="modal-contato-box"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            className="modal-contato-fechar"
                            onClick={() => setModalAberto(false)}
                            aria-label="Fechar modal"
                        >
                            <X size={22} />
                        </button>

                        <h2>Informações de Contato</h2>

                        <p className="modal-contato-subtitulo">
                            Entre em contato com o proprietário
                            para negociar a obra.
                        </p>

                        {proprietario ? (
                            <>
                                <div className="modal-contato-usuario">
                                    <div className="modal-contato-avatar">
                                        {iniciais || "PR"}
                                    </div>

                                    <div className="modal-contato-dados">
                                        <strong>
                                            {nomeProprietario}
                                        </strong>
                                        <span>{telefone || "Telefone não informado"}</span>
                                        <span>{email || "E-mail não informado"}</span>
                                    </div>
                                </div>

                                {telefone && numeroWhatsApp && (
                                    <a
                                        href={linkWhatsApp}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-modal-whatsapp"
                                    >
                                        <MessageCircle size={20} />
                                        Conversar no WhatsApp
                                    </a>
                                )}

                                <div className="modal-contato-acoes">
                                    {telefone && (
                                        <button
                                            type="button"
                                            className="btn-modal-secundario"
                                            onClick={() =>
                                                copiarTexto(telefone, "telefone")
                                            }
                                        >
                                            {copiado === "telefone"
                                                ? <Check size={16} />
                                                : <Copy size={16} />}

                                            {copiado === "telefone"
                                                ? "Copiado!"
                                                : "Copiar telefone"}
                                        </button>
                                    )}

                                    {email && (
                                        <>
                                            <button
                                                type="button"
                                                className="btn-modal-secundario"
                                                onClick={() =>
                                                    copiarTexto(email, "email")
                                                }
                                            >
                                                {copiado === "email"
                                                    ? <Check size={16} />
                                                    : <Copy size={16} />}

                                                {copiado === "email"
                                                    ? "Copiado!"
                                                    : "Copiar e-mail"}
                                            </button>

                                            <a
                                                href={`mailto:${email}?subject=${encodeURIComponent(
                                                    `Interesse no mangá ${manga.TITLE}`
                                                )}`}
                                                className="btn-modal-secundario"
                                            >
                                                <Mail size={16} />
                                                Enviar E-mail
                                            </a>
                                        </>
                                    )}
                                </div>
                            </>
                        ) : (
                            <p role="alert">
                                Dados de contato indisponíveis.
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default DetalheManga;

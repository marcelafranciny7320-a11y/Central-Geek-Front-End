import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { X, MessageCircle, Copy, Check, Mail } from "lucide-react";
import { listarMangas } from "../api";
import type { tpCards } from "../types/cards";
import "../Estilo/estilo.css";

function Manga() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const [manga, setManga] = useState<tpCards | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    // Estados do Modal de Contato
    const [modalAberto, setModalAberto] = useState(false);
    const [copiado, setCopiado] = useState(false);

    useEffect(() => {
        async function carregarManga() {
            try {
                setCarregando(true);
                setErro("");

                const mangas = await listarMangas();
                const mangaEncontrado = mangas.find(
                    (item) => item.ID === id
                );
                if (!mangaEncontrado) {
                    setErro("Mangá não encontrado.");
                    return;
                }

                setManga(mangaEncontrado);
            } catch (error) {
                setErro(
                    error instanceof Error
                        ? error.message
                        : "Erro ao carregar os dados do mangá."
                );
            } finally {
                setCarregando(false);
            }
        }

        carregarManga();
    }, [id]);

    // Fechar modal ao apertar ESC
    useEffect(() => {
        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === "Escape") setModalAberto(false);
        }
        if (modalAberto) {
            window.addEventListener("keydown", handleKeyDown);
        }
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [modalAberto]);

    if (carregando) {
        return (
            <div className="pagina-manga">
                <p>Carregando informações do mangá...</p>
            </div>
        );
    }

    if (erro || !manga) {
        return (
            <div className="pagina-manga">
                <button
                    className="btn-voltar-manga"
                    onClick={() => navigate(-1)}
                >
                    Voltar
                </button>

                <p role="alert">{erro || "Mangá não encontrado."}</p>
            </div>
        );
    }

    // Dados do proprietário (ajuste os nomes dos campos conforme seu types/cards.ts)
    const dadosManga = manga as any;
    const nomeProprietario = dadosManga.ownerName || dadosManga.user?.name || "Proprietário";
    const telefoneProprietario = dadosManga.ownerPhone || dadosManga.user?.phone || "+55 (11) 99999-9999";
    const emailProprietario = dadosManga.ownerEmail || dadosManga.user?.email || "contato@centralgeek.com";

    // Gera iniciais para o avatar (ex: "João Vítor" -> "JV")
    const iniciais = nomeProprietario
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((n: string) => n[0].toUpperCase())
        .join("");

    // Link direto para o WhatsApp com mensagem pronta
    const numeroLimpo = telefoneProprietario.replace(/\D/g, "");
    const mensagemWhats = encodeURIComponent(
        `Olá ${nomeProprietario}! Vi seu mangá "${manga.title}" (Vol. ${manga.volumeNumber}) na Central Geek e tenho interesse.`
    );
    const linkWhatsApp = `https://wa.me/${numeroLimpo}?text=${mensagemWhats}`;

    function handleCopiarNumero() {
        navigator.clipboard.writeText(telefoneProprietario);
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
    }

    return (
        <div className="pagina-manga">
            <button
                className="btn-voltar-manga"
                onClick={() => navigate(-1)}
            >
                Voltar
            </button>

            <div className="manga-container">
                <div className="manga-capa">
                    <img
                        src={manga.COVER_IMAGE_URL}
                        alt={`Capa do mangá ${manga.TITLE}`}
                    />
                </div>

                <div className="manga-informacoes">
                    <h1>{manga.TITLE}</h1>

                    <p className="manga-autor">
                        Por {manga.AUTHOR}
                    </p>

                    <p className="manga-genero">
                        Gênero: {manga.GENRE}
                    </p>

                    <div className="manga-detalhes-lista">
                        <p>
                            <span>Volume:</span> {manga.VOLUME_NUMBER}
                        </p>

                        <p>
                            <span>Editora:</span> {manga.PUBLISHER}
                        </p>

                        <p>
                            <span>ISBN:</span> {manga.ISBN}
                        </p>

                        <p>
                            <span>Condição:</span> {manga.USE_CONDITION}
                        </p>
                    </div>

                    <div className="manga-botoes">
                        <button
                            className="btn-comprar-manga"
                            onClick={() => setModalAberto(true)}
                        >
                            Entrar em contato com o proprietário
                        </button>
                    </div>
                </div>

                <div className="manga-detalhes">
                    <h2>Detalhes da obra</h2>

                    <div className="manga-detalhes-lista">
                        <p>
                            <span>Nome da obra:</span> {manga.TITLE}
                        </p>

                        <p>
                            <span>Autor:</span> {manga.AUTHOR}
                        </p>

                        <p>
                            <span>Volume:</span> {manga.VOLUME_NUMBER}
                        </p>

                        <p>
                            <span>Editora:</span> {manga.PUBLISHER}
                        </p>

                        <p>
                            <span>ISBN:</span> {manga.ISBN}
                        </p>

                        <p>
                            <span>Condição:</span> {manga.USE_CONDITION}
                        </p>

                        {verMais && (
                            <>
                                <p>
                                    <span>Gênero:</span> {manga.GENRE}
                                </p>

                                <p>
                                    <span>Sinopse:</span>{" "}
                                    {manga.SYNOPSIS || "Sem sinopse cadastrada."}
                                </p>

                                <p>
                                    <span>Observações:</span>{" "}
                                    {manga.NOTES|| "Nenhuma observação cadastrada."}
                                </p>

                                <p>
                                   
                                </p>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* MODAL DE CONTATO DO PROPRIETÁRIO */}
            {modalAberto && (
                <div
                    className="modal-contato-overlay"
                    onClick={() => setModalAberto(false)}
                >
                    <div
                        className="modal-contato-box"
                        onClick={(e) => e.stopPropagation()}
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
                            Entre em contato com o proprietário para negociar a obra.
                        </p>

                        <div className="modal-contato-usuario">
                            <div className="modal-contato-avatar">
                                {iniciais || "PR"}
                            </div>
                            <div className="modal-contato-dados">
                                <strong>{nomeProprietario} (Proprietário)</strong>
                                <span>{telefoneProprietario}</span>
                            </div>
                        </div>

                        <a
                            href={linkWhatsApp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-modal-whatsapp"
                        >
                            <MessageCircle size={20} />
                            Conversar no WhatsApp
                        </a>

                        <div className="modal-contato-acoes">
                            <button
                                type="button"
                                className="btn-modal-secundario"
                                onClick={handleCopiarNumero}
                            >
                                {copiado ? <Check size={16} /> : <Copy size={16} />}
                                {copiado ? "Copiado!" : "Copiar número"}
                            </button>

                            <a
                                href={`mailto:${emailProprietario}?subject=${encodeURIComponent(`Interesse no mangá ${manga.title}`)}`}
                                className="btn-modal-secundario"
                            >
                                <Mail size={16} />
                                Enviar E-mail
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Manga;
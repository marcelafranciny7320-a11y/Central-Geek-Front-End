const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

// Tipos dos mangás

export interface MangaDTO {
    ID: string;
    TITLE: string;
    VOLUME_NUMBER: number;
    ISBN: string;
    AUTHOR: string;
    PUBLISHER: string;
    GENRE: string;
    SYNOPSIS: string;
    COVER_IMAGE_URL: string;
    USE_CONDITION: string;
    OWNER_ID: string;
    NOTES: string;
}

export interface CriarMangaDTO {
    TITLE: string;
    VOLUME_NUMBER: number;
    ISBN: string;
    AUTHOR: string;
    PUBLISHER: string;
    GENRE: string;
    SYNOPSIS: string;
    COVER_IMAGE_URL: string;
    USE_CONDITION: string;
    OWNER_ID: string;
    NOTES: string;
}

interface RespostaListaMangas {
    message: string;
    mangas: MangaDTO[];
}

interface RespostaMangaPorId {
    message: string;
    manga: MangaDTO;
}

export interface RespostaCadastroManga {
    message: string;
    manga: string;
}

// Tipos de usuários

export interface UsuarioDTO {
    ID?: string;
    EMAIL: string;
    USERNAME: string;
    PASSWORDHASH: string;
    DISPLAY_NAME: string;
    BIO?: string;
    AVATAR_URL?: string;
    CITY?: string;
    STATE?: string;
    PHONE_NUMBER: string;
    
}

export interface RespostaLogin {
    usuario: UsuarioDTO;
}

export interface LoginDTO {
    EMAIL: string;
    PASSWORDHASH: string;
}

// Função central para requisições

async function requisicaoAPI<T>(
    endpoint: string,
    metodo: string = "GET",
    dados?: unknown
): Promise<T> {
    const resposta = await fetch(`${API_URL}${endpoint}`, {
    method: metodo,
    headers: {
        ...(dados !== undefined
            ? { "Content-Type": "application/json" }
            : {}),
    },
    ...(dados !== undefined
        ? { body: JSON.stringify(dados) }
        : {}),
    });

    if (!resposta.ok) {
        const mensagem = await resposta.text();

        throw new Error(
            mensagem || `Erro na API: ${resposta.status}`
        );
    }

    if (resposta.status === 204) {
        return undefined as T;
    }

    const texto = await resposta.text();

    if (!texto) {
        return undefined as T;
    }

    return JSON.parse(texto) as T;
}

// MANGÁS

export async function listarMangas(): Promise<MangaDTO[]> {
    const resposta = await requisicaoAPI<RespostaListaMangas>("/mangas");

    return resposta.mangas;
}

export async function buscarMangaPorId(id: string): Promise<MangaDTO> {
    const resposta = await requisicaoAPI<RespostaMangaPorId>(`/mangas/${id}`);

    if (!resposta.manga) {
        throw new Error(resposta.message || "Mangá não encontrado.");
    }

    return resposta.manga;
}
export async function listarMeusMangas(id: string): Promise<MangaDTO[]> {
    const resposta = await requisicaoAPI<RespostaListaMangas>(`/mangas/usuario/${id}`);

    return resposta.mangas;
}

export function cadastrarManga(dados: CriarMangaDTO) {
    return requisicaoAPI<RespostaCadastroManga>(
        "/mangas",
        "POST",
        dados
    );
}

export function atualizarManga(
    id: string,
    dados: Partial<CriarMangaDTO>
) {
    return requisicaoAPI<unknown>(`/mangas/${id}`, "PUT", dados);
}

export function excluirManga(id: string) {
    return requisicaoAPI<void>(`/mangas/${id}`, "DELETE");
}

// USUÁRIOS

export function cadastrarUsuario(dados: UsuarioDTO) {
    return requisicaoAPI<unknown>("/usuarios", "POST", dados);
}

export async function loginUsuario(dados: LoginDTO) {
    const retorno = await requisicaoAPI<RespostaLogin>("/usuarios/login", "POST", dados);
    return retorno.usuario
}

// NEGOCIAÇÕES

export function listarNegociacoes<T = unknown>() {
    return requisicaoAPI<T>("/negociacoes");
}

export function criarNegociacao<T = unknown>(dados: unknown) {
    return requisicaoAPI<T>("/negociacoes", "POST", dados);
}
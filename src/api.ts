const API_URL = (
    import.meta.env.VITE_API_URL || "https://central-geek-back-end.onrender.com"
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
    OWNER?: ProprietarioMangaDTO;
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

export interface AlteraMangaDTO {
    TITLE?: string;
    VOLUME_NUMBER?: number;
    ISBN?: string;
    AUTHOR?: string;
    PUBLISHER?: string;
    GENRE?: string;
    SYNOPSIS?: string;
    COVER_IMAGE_URL?: string;
    USE_CONDITION?: string;
    OWNER_ID?: string;
    NOTES?: string;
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

export interface ProprietarioMangaDTO {
    ID: string;
    EMAIL: string;
    DISPLAY_NAME: string;
    PHONE_NUMBER: string;
    AVATAR_URL?: string;
}

// Tipos de usuários

export interface UsuarioDTO {
    ID?: string;
    EMAIL: string;
    USERNAME: string;
    PASSWORDHASH?: string;
    DISPLAY_NAME: string;
    BIO?: string;
    AVATAR_URL?: string;
    CITY?: string;
    STATE?: string;
    PHONE_NUMBER: string; 
}

export interface alteraUsuarioDTO {
    USERNAME?: string;
    DISPLAY_NAME?: string;
    EMAIL?: string;
    AVATAR_URL?: string;
    BIO?: string;
    CITY?: string;
    STATE?: string;
    PHONE_NUMBER?: string;
}

export interface RespostaLogin {
    message: string;
    usuario: UsuarioDTO | null;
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
    const isFormData = typeof FormData !== "undefined" && dados instanceof FormData;

    const resposta = await fetch(`${API_URL}${endpoint}`, {
        method: metodo,
        headers: {
            ...(dados !== undefined && !isFormData
                ? { "Content-Type": "application/json" }
                : {}),
        },
        ...(dados !== undefined
            ? { body: isFormData ? dados : JSON.stringify(dados) }
            : {}),
    });

    if (!resposta.ok) {
        const texto = await resposta.text();

        try {
            const corpo = JSON.parse(texto);
            const mensagem = Array.isArray(corpo.message)
                ? corpo.message.join("\n")
                : corpo.message;
            throw new Error(mensagem || `Erro na API: ${resposta.status}`);
        } catch (error) {
            if (error instanceof Error) {
                throw error;
            }
            throw new Error(texto || `Erro na API: ${resposta.status}`);
        }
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

    return resposta.mangas.map(normalizarManga);
}

export async function buscarMangaPorId(id: string): Promise<MangaDTO> {
    const resposta = await requisicaoAPI<RespostaMangaPorId>(`/mangas/${id}`);

    if (!resposta.manga) {
        throw new Error(resposta.message || "Mangá não encontrado.");
    }

    return normalizarManga(resposta.manga);
}

export async function listarMeusMangas(id: string): Promise<MangaDTO[]> {
    const resposta = await requisicaoAPI<RespostaListaMangas>(`/mangas/usuario/${id}`);

    return resposta.mangas.map(normalizarManga);
}

export async function cadastrarManga(dados: Partial<CriarMangaDTO>, coverImageUrl: File | null = null) {
    const formData = new FormData();

    Object.entries(dados).forEach(([campo, valor]) => {
        if (valor !== undefined && valor !== null) {
            formData.append(campo, String(valor));
        }
    });

    if (coverImageUrl) {
        formData.append("coverImageUrl", coverImageUrl, coverImageUrl.name);
    }

    return await requisicaoAPI<unknown>("/mangas", "POST", formData);
}

export async function atualizarManga(id: string, dados: Partial<AlteraMangaDTO>, coverImageUrl: File | null) {
    const formData = new FormData();

    Object.entries(dados).forEach(([campo, valor]) => {
        if (valor !== undefined && valor !== null) {
            formData.append(campo, String(valor));
        }
    });

    if (coverImageUrl) {
        formData.append("coverImageUrl", coverImageUrl, coverImageUrl.name);
    }

    return await requisicaoAPI<RespostaAtualizacaoManga>(`/mangas/${id}`, "PUT", formData);
}

export async function excluirManga(id: string) {
    return await requisicaoAPI<void>(`/mangas/${id}`, "DELETE");
}

// USUÁRIOS

export async function cadastrarUsuario(dados: UsuarioDTO, avatarFile: File | null = null) {
    const formData = new FormData();

    Object.entries(dados).forEach(([campo, valor]) => {
        if (campo !== "ID" && campo !== "AVATAR_URL" && valor !== undefined && valor !== null) {
            formData.append(campo, String(valor));
        }
    });

    if (avatarFile) {
        formData.append("avatarFile", avatarFile, avatarFile.name);
    }

    return await requisicaoAPI<unknown>("/usuarios", "POST", formData);
}

export async function loginUsuario(dados: LoginDTO): Promise<UsuarioDTO> {
    const retorno = await requisicaoAPI<RespostaLogin>("/usuarios/login", "POST", dados);

    if (!retorno.usuario) {
        throw new Error(retorno.message || "Email ou senha incorretos.");
    }

    return {
        ...retorno.usuario,
        AVATAR_URL: resolverUrlArquivo(retorno.usuario.AVATAR_URL),
    };
}

export async function atualizarUsuario(id: string, dados: Partial<alteraUsuarioDTO>, avatarFile: File | null) {
    const formData = new FormData();

    Object.entries(dados).forEach(([campo, valor]) => {
        if (campo !== "AVATAR_URL" && valor !== undefined && valor !== null) {
            formData.append(campo, String(valor));
        }
    });

    if (avatarFile) {
        formData.append("avatarFile", avatarFile, avatarFile.name);
    }

    return await requisicaoAPI<RespostaAtualizacaoUsuario>(`/usuarios/${id}`, "PUT", formData);
}

// NEGOCIAÇÕES

export async function listarNegociacoes<T = unknown>() {
    return await requisicaoAPI<T>("/negociacoes");
}

export async function criarNegociacao<T = unknown>(dados: unknown) {
    return await requisicaoAPI<T>("/negociacoes", "POST", dados);
}

// Normalização de URLs

export function resolverUrlArquivo(url?: string): string {
    if (!url) return "";

    if (/^(https?:|data:|blob:)\/\//.test(url) || url.startsWith("data:") || url.startsWith("blob:")) {
        return url;
    }

    return `${API_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

function normalizarManga(manga: MangaDTO): MangaDTO {
    return {
        ...manga,
        COVER_IMAGE_URL: resolverUrlArquivo(manga.COVER_IMAGE_URL),
        OWNER_ID: manga.OWNER_ID ?? manga.OWNER?.ID ?? "",
        OWNER: manga.OWNER
            ? {
                ...manga.OWNER,
                AVATAR_URL: resolverUrlArquivo(manga.OWNER.AVATAR_URL),
            }
            : undefined,
    };
}

// Respostas de Atualização

export interface RespostaAtualizacaoUsuario {
    id: string;
    avatarUrl?: string;
    message: string;
}

export interface RespostaAtualizacaoManga {
    id: string;
    coverImageUrl?: string;
    message: string;
}
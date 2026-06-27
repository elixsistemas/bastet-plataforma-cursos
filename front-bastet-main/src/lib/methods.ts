import router from '@/config/routes'
import type { Curso, Usuario } from "./mockup";

const MOCKED = router.root === '#';

function getToken(){
    if(typeof window === 'undefined'){
        return '';
    }

    return window.localStorage.getItem('token') || '';
}

function salvarSessao(usuario: any){
    if(typeof window === 'undefined'){
        return;
    }

    if(usuario?.token){
        window.localStorage.setItem('token', usuario.token);
    }

    if(usuario?.id){
        window.localStorage.setItem('idUsuario', String(usuario.id));
    }
}

function normalizarCurso(curso: any): Curso{
    const inicio = typeof curso.inicio === 'string' && curso.inicio.includes('/')
        ? new Date(curso.inicio.split('/').reverse().join('-') + 'T00:00:00')
        : new Date(curso.inicio);

    return {
        ...curso,
        descricao: curso.descricao || curso['descrição'],
        inicio
    }
}

async function request(path:string, options : {
    method?: string,
    body?: any
} = { method: "GET" }){
    const token = getToken();
    const url = `${ router.root }${ path }`;

    const response = await fetch(url, {
        method: options.method || 'GET',
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        credentials: 'include',
        body: options.body ? JSON.stringify(options.body) : undefined
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json') ? await response.json() : {};

    if(!response.ok){
        return {
            ...data,
            statusCode: response.status,
            error: data?.mensagem || 'Erro na requisicao'
        }
    }

    return data;
}

export async function getSession() : Promise< any >{
    if(typeof window === 'undefined'){
        return null;
    }

    return {
        token: window.localStorage.getItem('token'),
        idUsuario: window.localStorage.getItem('idUsuario')
    }
}

export async function CreateUser({ nome, email, senha, nascimento } : Usuario ) : Promise<Usuario | any>{
    if(MOCKED){
        return { nome, email, senha, nascimento }
    }

    return await request( router["criar-usuario"]() , {
        method: "POST",
        body: {
            nome,
            email,
            senha,
            nascimento
        }
    });
}

export async function Login({ email, senha } : { email: string, senha : string }){
    if(MOCKED){
        return { id: '1', email, nome: 'Usuario teste', token: 'mock' }
    }

    const result = await request( router["login"]() , {
        method: "POST",
        body: { email, senha }
    });

    salvarSessao(result);

    return result;
}

export async function ListarCursos({ filtro } : { filtro?: string } = {}){
    if(MOCKED){
        const { CursosMockup } = await import('./mockup');
        return CursosMockup;
    }

    const result = await request( router["listar-cursos"]( filtro ));

    if(Array.isArray(result)){
        return result.map(normalizarCurso);
    }

    return [];
}

export async function Inscricao({ idCurso } : { idCurso : string }){
    return await request( router["inscrever-curso"]( idCurso ), {
        method: 'POST'
    });
}

export async function Cancelar({ idCurso } : { idCurso : string }){
    return await request( router["cancelar-curso"]( idCurso ), {
        method: 'DELETE'
    });
}

export async function MeusCursos({ idUsuario }:{ idUsuario : string }){
    const result = await request( router["meus-cursos"]( idUsuario ));

    if(Array.isArray(result)){
        return result.map(normalizarCurso);
    }

    return result;
}

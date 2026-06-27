export default {
    'root': process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000', //Rota da API
    'criar-usuario': () => '/usuarios', //url de criar usuários
    'login': () => '/login', //url de login
    'listar-cursos': ( filtro ?: any ) => filtro ? `/cursos?${ new URLSearchParams({ filtro }).toString() }` : '/cursos', //url de listar cursos
    'inscrever-curso': ( idCurso : string ) => `/cursos/${ idCurso }`, //url de se inscrever em curso,
    'cancelar-curso': ( idCurso : string ) => `/cursos/${ idCurso }`, //url de cancelar inscricao
    'meus-cursos': ( idUsuario : string ) => `/${ idUsuario }`, //url de listar meus cursos
}

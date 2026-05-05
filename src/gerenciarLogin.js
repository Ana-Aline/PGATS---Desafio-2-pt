const usuarios = [{
    id: 1,
    nome: 'João Silva',
    email: 'joao.silva@valido.com',
    senha: 'senha123',
    expirado: false
},{
    id: 2,
    nome: 'Fulano de Tal',
    email: 'fulano.tal@valido.com',
    senha: 'senha123',
    expirado: true
},{
    id: 3,
    nome: 'Deltrano Pereira',
    email: 'deltrano.pereira@valido.com',
    senha: 'senha3',
    expirado: false
}]

export function realizarLogin(email, senha){
    for(let i = 0; i < usuarios.length; i++){
        if(usuarios[i].email === email){
            if(usuarios[i].expirado){
                throw new Error('Renove suas credenciais.');
            }
            if(usuarios[i].senha === senha){
                return 'Login realizado com sucesso.';
            }
            else{
                throw new Error('Credenciais incorretas.');
            }
        }
    }
    throw new Error('Credenciais incorretas.');
}
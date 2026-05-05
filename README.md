# PGATS - Desafio 2: Validação de Login

## Objetivo

Este projeto implementa uma função de validação de login em JavaScript, utilizando Node.js. O objetivo principal é verificar credenciais de usuários (email e senha) contra um conjunto de dados pré-definidos, retornando mensagens apropriadas para diferentes cenários de autenticação.

## Descrição Técnica

### Estrutura do Projeto

- **`src/gerenciarLogin.js`**: Contém a função `realizarLogin` e um vetor de usuários de exemplo.
- **`test/gerenciarLogin.test.js`**: Conjunto de testes automatizados utilizando Mocha e Node.js assert.
- **`package.json`**: Configuração do projeto Node.js com dependências e scripts.

### Função `realizarLogin`

A função recebe dois parâmetros: `email` (string) e `senha` (string). Ela itera sobre um vetor de usuários e:

1. **Busca o usuário pelo email**: Se o email não for encontrado, lança um erro "Credenciais incorretas."
2. **Verifica expiração**: Se o usuário for encontrado mas `expirado` for `true`, lança um erro "Renove suas credenciais."
3. **Valida senha**: Se a senha corresponder, retorna "Login realizado com sucesso."; caso contrário, lança "Credenciais incorretas."

### Dados de Usuários

O vetor `usuarios` contém objetos com as seguintes propriedades:
- `id`: Identificador único (number)
- `nome`: Nome do usuário (string)
- `email`: Email do usuário (string)
- `senha`: Senha do usuário (string)
- `expirado`: Flag booleana indicando se as credenciais expiraram (boolean)

Exemplo de usuário:
```javascript
{
    id: 1,
    nome: 'João Silva',
    email: 'joao.silva@valido.com',
    senha: 'senha123',
    expirado: false
}
```

## Testes

Os testes cobrem os cenários mínimos de validação:

1. **Login com sucesso**: Usuário válido com email e senha corretos.
2. **Credencial expirada**: Usuário encontrado, mas com `expirado: true`.
3. **Usuário não encontrado**: Email não existente no vetor.
4. **Senha incorreta**: Email encontrado, mas senha errada.

Os testes são executados utilizando Mocha e podem ser rodados com o comando `npm test`.

## Pré-requisitos

- Node.js (versão 14 ou superior)
- npm (geralmente instalado com Node.js)

## Como Clonar e Executar

### 1. Clonar o Repositório

Abra um terminal e execute o seguinte comando para clonar o repositório:

```bash
git clone https://github.com/Ana-Aline/PGATS---Desafio-2-pt.git
```

### 2. Navegar para o Diretório do Projeto

```bash
cd PGATS---Desafio-2-pt
```

### 3. Instalar Dependências

Instale as dependências do projeto utilizando npm:

```bash
npm install
```

### 4. Executar os Testes

Para validar a funcionalidade, execute os testes automatizados:

```bash
npm test
```

Este comando irá rodar o Mocha e executar todos os testes definidos em `test/gerenciarLogin.test.js`. Se todos os testes passarem, a implementação está correta.

## Uso da Função

Para utilizar a função em outro módulo:

```javascript
import { realizarLogin } from './src/gerenciarLogin.js';

try {
    const resultado = realizarLogin('joao.silva@valido.com', 'senha123');
    console.log(resultado); // "Login realizado com sucesso."
} catch (error) {
    console.error(error.message);
}
```

## Contribuição

Este é um projeto de desafio. Para contribuir, faça um fork do repositório, implemente suas melhorias e submeta um pull request.

## Licença

Este projeto está licenciado sob a ISC License.
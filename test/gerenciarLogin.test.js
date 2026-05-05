import assert from 'node:assert';
import { realizarLogin } from '../src/gerenciarLogin.js';

describe('Teste de gestão do login', function () {
    it('Realizar login com sucesso para usuário válido', function () {
        //arrange
        const emailValido = 'joao.silva@valido.com';
        const senhaValida = 'senha123';

        //act
        const resultado = realizarLogin(emailValido, senhaValida);

        //assert
        assert.equal(resultado, 'Login realizado com sucesso.');
    })

    it('Lançar erro quando a credencial estiver expirada', function () {
        //arrange
        const emailValido = 'fulano.tal@valido.com';
        const senhaExpirada = 'senha123';
        const mensagemEsperada = 'Renove suas credenciais.';

        //act - assert
        assert.throws( function () {
            realizarLogin(emailValido, senhaExpirada);
        },
        {
        name: 'Error',
        message: mensagemEsperada
        });
    })

    it('Retornar credenciais incorretas para usuário não encontrado', function () {
        //arrange
        const emailFalso = 'nao.existe@valido.com';
        const senhaAleatoria = 'qualquer';
        const mensagemEsperada = 'Credenciais incorretas.';

        //act - assert
        assert.throws( function () {
            realizarLogin(emailFalso, senhaAleatoria);
        },
        {
        name: 'Error',
        message: mensagemEsperada
        });
    })

    it('Retornar credenciais incorretas para senha incorreta de usuário existente', function () {
        //arrange
        const emailValido = 'joao.silva@valido.com';
        const senhaAleatoria = 'qualquer';
        const mensagemEsperada = 'Credenciais incorretas.';

        //act - assert
        assert.throws( function () {
            realizarLogin(emailValido, senhaAleatoria);
        },
        {
        name: 'Error',
        message: mensagemEsperada
        });
    })
})
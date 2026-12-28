# Contexto do projeto

**Túnel do Tempo** é um site de lembrança afetiva com identidade visual retrô,
inspirada em janelas de computadores antigos. O idioma do site é português
brasileiro.

## Referências do repositório

- Consulte o `README.md` para instruções de execução.
- Consulte o `package.json` para scripts, dependências e requisitos de ambiente.
- Verifique o código para conhecer a estrutura e as funcionalidades antes de
  fazer alterações.

## GitHub Flow

Siga o GitHub Flow em toda alteração.

1. Antes de começar, sincronize a `main` local com `origin/main` e crie uma
   branch de trabalho a partir da `main` atualizada.
2. Faça os commits na branch de trabalho, publique-a no `origin` e abra um
   pull request para a `main`.
3. Após confirmar o merge, volte para a `main`, atualize-a e exclua a branch
   de trabalho localmente e no `origin`.

## Testes

- Toda rota deve ter um teste E2E que faça requisições HTTP ao servidor real
  e use o PostgreSQL real, sem mocks do servidor ou do banco de dados.

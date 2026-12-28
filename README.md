# TabNews — Em construção

Site em Next.js 16.2.12 com App Router, React e CSS puro.
Requer Node.js 26.x. Com o nvm, execute `nvm install` na raiz do projeto.

```sh
npm install
docker compose up -d --wait postgres
npm run dev
```

Acesse http://localhost:3000.

Para verificar o código com ESLint:

```sh
npm run lint
```

Use `npm run format` para formatar os arquivos com Prettier e
`npm run format:check` para verificar a formatação.

O banco local requer Docker Compose e usa as credenciais de
`.env.development`. A rota `GET /api/v1/status` retorna a hora UTC em
`updated_at` e, em `dependencies.database`, a versão do PostgreSQL, o limite
de conexões do servidor e o total de conexões de clientes no banco atual,
incluindo a conexão da consulta.

Com `DATABASE_URL` definida, a rota usa essa URL com SSL por padrão e ignora
as variáveis `POSTGRES_*`. O parâmetro `sslmode` da URL prevalece sobre o
padrão. Para o PostgreSQL local sem SSL, use `sslmode=disable` na URL ou
deixe `DATABASE_URL` vazia.

Execute `npm test` para iniciar o PostgreSQL, gerar o build de produção e
rodar os testes E2E com Vitest. A suíte verifica a home, a rota de status e
uma URL inexistente. Ao final, o servidor HTTP é encerrado e o banco continua
disponível. Use `docker compose stop postgres` para pará-lo.

O `npm install` ativa o hook de pre-commit. O hook executa o ESLint nos
arquivos JavaScript e TypeScript adicionados ao stage e o Prettier nos
arquivos do stage com formato reconhecido. Se uma verificação falhar,
o commit é bloqueado até que você corrija o arquivo e rode `git add`
novamente.

Para executar em produção:

```sh
npm run build
npm start
```

- `app/layout.js`: idioma e metadados.
- `app/page.js`: página inicial renderizada enquanto a contagem é consultada na API pública do TabNews a cada acesso, sem cache do Next.js.
- `app/celebration.js`: confete com `react-confetti` carregado sob demanda, respeitando a preferência por movimento reduzido.
- `app/globals.css`: estilos e animações.

A contagem usa o cabeçalho `x-pagination-total-rows` de `https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1`. Se a API falhar ou demorar mais de oito segundos, a página apresenta uma mensagem de indisponibilidade.

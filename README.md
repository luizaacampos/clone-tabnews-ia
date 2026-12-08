# TabNews — Em construção

Site em Next.js 16.2.12 com App Router, React e CSS puro.
Requer Node.js 20.9 ou superior.

```sh
npm install
npm run dev
```

Acesse http://localhost:3000.

Para verificar o código com ESLint:

```sh
npm run lint
```

Use `npm run format` para formatar os arquivos com Prettier e
`npm run format:check` para verificar a formatação.

Execute `npm test` para gerar o build de produção e rodar os testes HTTP com
Vitest. O comando inicia o servidor em uma porta local livre, verifica se a home
retorna 200 com o título “Em construção” e se uma rota inexistente retorna 404.
Ao final, o Vitest encerra o servidor, inclusive se um teste falhar.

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

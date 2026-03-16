# NoFace

Aplicação web desenvolvida com Node.js que simula uma rede social de postagens anônimas.  
O projeto permite que qualquer usuário publique textos sem necessidade de cadastro ou login.

A aplicação utiliza renderização no servidor com Handlebars e armazena os dados em um banco MySQL através do ORM Sequelize.

## Objetivo do Projeto

Este projeto foi desenvolvido com fins de estudo para praticar:

- Node.js
- Express
- Sequelize
- integração com banco de dados MySQL
- template engine com Handlebars
- renderização server-side
- estruturação de aplicações backend
- implementação básica de SEO técnico

## Tecnologias Utilizadas

- Node.js
- Express
- Sequelize
- MySQL
- Express Handlebars
- HTML
- CSS

## Funcionalidades

- criação de postagens anônimas
- listagem de posts na página inicial
- ordenação automática por posts mais recentes
- renderização server-side com Handlebars
- interface visual inspirada na web dos anos 2000
- sitemap.xml para indexação em mecanismos de busca
- robots.txt para controle de rastreamento

## Funcionamento

O fluxo da aplicação funciona da seguinte forma:

1. O usuário acessa a página inicial.
2. Os posts armazenados no banco de dados são carregados e exibidos em ordem decrescente.
3. O usuário pode acessar a página de criação de post.
4. Ao enviar o formulário, os dados são enviados ao servidor.
5. O backend salva o conteúdo no banco de dados utilizando Sequelize.
6. Após a criação, o usuário é redirecionado para a página principal.

## SEO Técnico

O projeto inclui arquivos básicos de SEO técnico:

- `sitemap.xml` para facilitar a indexação das páginas
- `robots.txt` para controle de rastreamento por motores de busca

## Como Executar o Projeto

Clone o repositório:

```
git clone https://github.com/mateushahndev/noface.git
```

Acesse a pasta do projeto:

```
cd noface
```

Instale as dependências:

```
npm install
```

Execute o servidor:

```
nodemon server.js
```

Abra no navegador:

```
http://localhost:4042/
```

## Observação

Este projeto foi desenvolvido exclusivamente para fins de estudo, com foco em backend, banco de dados e renderização server-side utilizando Node.js.
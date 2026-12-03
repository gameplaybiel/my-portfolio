# Portfólio — Gabriel Conceição

Portfólio pessoal de desenvolvimento Full Stack, criado para apresentar minha formação, experiência profissional, projetos, habilidades e formas de contato. O visual é inspirado no Cleanfolio, com uma interface minimalista, responsiva e com temas claro e escuro.

## Tecnologias

- React 19 e JavaScript
- CSS puro, com variáveis para cores e temas
- Vite para desenvolvimento e build

## O que o portfólio apresenta

- **Apresentação:** nome, área de atuação e uma breve introdução.
- **Formação:** curso, instituição, período e detalhes da graduação.
- **Experiência profissional:** cargo, empresa, período, localidade e atividades.
- **Projetos:** descrição, tecnologias utilizadas e links para repositório ou demonstração, quando disponíveis.
- **Skills:** tecnologias e conhecimentos organizados por categoria.
- **Contato:** e-mail e links para redes profissionais.
- **Tema claro e escuro:** inicia de acordo com a preferência de aparência do sistema e pode ser alternado pelo botão no cabeçalho.
- **Layout responsivo:** adapta a navegação e o conteúdo para telas menores.

## Organização do projeto

```text
my-portfolio/
├── index.html
├── portfolio.js
├── vite.config.js
└── public/
   └── favicon.png
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    └── components/
        ├── Contacts/
        │   └── Contato.jsx
        ├── Formation/
        │   └── Formacao.jsx
        ├── Experience/
        │   └── Experience.jsx
        ├── Header/
        │   └── Header.jsx
        ├── Projects/
        │   └── Projetos.jsx
        └── Skills/
            └── Skills.jsx
```

O arquivo `portfolio.js`, na raiz do projeto, concentra as informações exibidas no site. Os componentes recebem esses dados e cuidam da apresentação de cada seção. `App.jsx` reúne as seções e controla o tema; `index.css` define estilos globais e cores dos temas, enquanto `App.css` contém os estilos do layout e dos componentes.

## Executar localmente

É necessário ter Node.js e npm instalados.

```bash
npm install
npm run dev
```

O Vite mostrará no terminal o endereço local para abrir no navegador.

## Build de produção

```bash
npm run build
```

Para visualizar localmente o resultado da build:

```bash
npm run preview
```

## Personalização

Edite `portfolio.js` para atualizar apresentação, formação, experiência, projetos, skills, e-mail e redes sociais. Os campos `repository`, `demo` e os endereços dos links podem ficar vazios enquanto não houver um endereço para exibir; os links correspondentes só aparecem quando preenchidos.

# 🎵 Spotify Clone — React + Vite

> Uma recriação fiel da interface do Spotify, construída com React 19 e Vite, explorando roteamento client-side, gerenciamento de estado e arquitetura de componentes.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 📸 Visão Geral

Este projeto replica a interface do Spotify com foco em fidelidade visual e boas práticas de desenvolvimento front-end. Conta com navegação entre páginas, barra de busca funcional e player de música interativo na parte inferior da tela.

---

## ✨ Funcionalidades

- 🏠 **Página Home** — Grid de álbuns e playlists em destaque
- 🔍 **Página de Busca** — Filtragem de músicas e artistas em tempo real
- 📚 **Biblioteca** — Seção de coleções do usuário
- ▶️ **Player** — Barra de player persistente na parte inferior com controles de reprodução
- 🎛️ **Sidebar** — Navegação lateral estilo Spotify
- 🔝 **TopBar** — Barra superior com campo de busca integrado

---

## 🏗️ Arquitetura

```
src/
├── components/
│   ├── Card/          # Cards de álbuns e playlists
│   ├── Player/        # Barra de player inferior
│   ├── Sidebar/       # Menu lateral de navegação
│   └── TopBar/        # Barra superior com busca
├── pages/
│   ├── Home/          # Página inicial
│   └── Search/        # Página de busca
├── data/              # Dados mockados (músicas, álbuns)
├── App.jsx            # Roteador e layout raiz
└── main.jsx           # Entry point
```

---

## 🚀 Como Rodar Localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) v18+
- npm

### Instalação

```bash
# Clone o repositório
git clone https://github.com/HarllenD/spotify-clone.git
cd spotify-clone

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:5173` no seu navegador.

### Scripts Disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento com HMR |
| `npm run build` | Gera o build de produção |
| `npm run preview` | Pré-visualiza o build de produção |
| `npm run lint` | Executa o linter (Oxlint) |

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| [React 19](https://react.dev/) | Biblioteca de UI |
| [Vite 8](https://vitejs.dev/) | Bundler e dev server |
| [React Router DOM v7](https://reactrouter.com/) | Roteamento SPA |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) | Linting ultra-rápido |
| CSS Modules | Estilização com escopo por componente |

---

## 📖 O que Aprendi

- Criação de roteador customizado baseado em estado sem mudança de URL
- Composição de componentes com props drilling controlado
- Separação de responsabilidades: layout, UI e lógica de negócio
- Uso de `useCallback` para otimizar re-renders em handlers

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir uma *issue* ou enviar um *pull request*.

---

## 📄 Licença

Este projeto está sob a licença MIT.

---

<p align="center">Feito com ❤️ por <a href="https://github.com/HarllenD">HarllenD</a></p>

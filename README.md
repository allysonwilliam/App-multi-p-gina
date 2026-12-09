# Catálogo Multi-página SPA com React Router

## Reflexão: Roteamento Tradicional HTML vs. Roteamento SPA com React Router

### 1. Roteamento Tradicional (Vários arquivos `.html`)
No modelo tradicional (Multi-Page Application), cada página do site corresponde a um arquivo `.html` separado no servidor (ex: `index.html`, `sobre.html`, `contato.html`).
* **Recarregamento completo:** Sempre que o usuário clica em um link, o navegador faz uma nova requisição HTTP ao servidor, descarta toda a página atual, baixa o novo HTML, recarrega folhas de estilo (CSS) e scripts (JS) e remonta a tela do zero.
* **Experiência interrompida:** Ocorre um breve "piscar" branco na tela durante a transição e qualquer estado temporário da interface (como menus abertos ou dados digitados) é perdido.

### 2. Roteamento SPA (Single Page Application) com React Router
Em uma SPA com React, existe apenas **um único arquivo `index.html`** carregado inicialmente.
* **Navegação instantânea sem reload:** O React Router intercepta os cliques nos links (`<Link>` e `<NavLink>`) e altera a URL usando a API de Histórico do navegador (`History API`), sem enviar uma nova requisição de página ao servidor.
* **Troca dinâmica de componentes:** Em vez de recarregar o documento inteiro, o React apenas desmonta o componente da rota antiga e renderiza o componente da nova rota dentro do `<Outlet />`, mantendo elementos fixos (como a NavBar e o Footer) intactos.
* **Melhor experiência e performance:** A transição entre páginas é imediata, fluida como um aplicativo nativo, e economiza tráfego de rede ao reaproveitar os recursos já carregados.

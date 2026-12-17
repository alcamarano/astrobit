# Arquitetura

Como as partes do AstroBit se organizam e conversam entre si.

## Visão geral

```
Navegador → Front-end (React)
              ↓  requisições HTTP com JSON + cookie com o token JWT
           Back-end (Spring Boot)
              ↓  JPA
           Banco de dados (PostgreSQL)
```

| Parte | Desenvolvimento | Produção |
| --- | --- | --- |
| Front-end | `localhost:5173` | Vercel |
| Back-end | `localhost:8080` | Render |
| Banco de dados | PostgreSQL local, porta `5432` | Neon |

O back-end **devolve apenas dados** (JSON). Quem desenha as telas é o front-end.

## Estrutura do repositório

```
astrobit/
  backend/    → API em Java com Spring Boot
  frontend/   → aplicação React
  docs/       → documentação
  README.md
```

## Back-end

### Camadas

O back-end é organizado em camadas, e cada uma tem uma única responsabilidade:

| Camada | Responsabilidade |
| --- | --- |
| **Controller** | Recebe a requisição HTTP, chama o service e devolve a resposta |
| **Service** | Aplica as regras de negócio |
| **Repository** | Lê e grava no banco de dados por meio do JPA |
| **Entity** | Representa uma tabela do banco em Java |
| **DTO** | Define o formato dos dados que a API recebe e devolve |

Uma requisição sempre percorre o mesmo caminho:

```
Requisição → Controller → Service → Repository → Banco de dados
Resposta   ← Controller ← Service ← Repository ←
```

Separar as responsabilidades deixa o código mais fácil de entender e de manter. Uma mudança de regra fica no service, e uma mudança no banco fica no repository, sem afetar as outras camadas.

### Pacotes

O código fica no pacote `br.com.astrobit.api`, com um subpacote por camada:

```
br.com.astrobit.api
  controller/   → endpoints da API
  service/      → regras de negócio
  repository/   → acesso ao banco
  entity/       → tabelas mapeadas
  dto/          → entrada e saída da API
  exception/    → exceções próprias e o tratamento global de erros
  config/       → configuração de segurança e do JWT
  security/     → geração do token JWT
```

### Configuração

A conexão com o banco e a chave do JWT são configuradas no `application.properties`, que lê os valores de **variáveis de ambiente**. Nenhuma senha ou chave fica no código.

| Variável | Para que serve |
| --- | --- |
| `DB_URL` | Endereço do banco (JDBC) |
| `DB_USERNAME` | Usuário do banco |
| `DB_PASSWORD` | Senha do banco |
| `JWT_SECRET` | Chave secreta que assina e confere os tokens JWT (Base64, 32 bytes) |

## Front-end

### Como a página é montada

O front-end é uma **SPA** (aplicação de página única): existe um só `index.html`, e o React desenha todas as telas dentro dele. Trocar de tela não recarrega a página.

```
index.html  →  <div id="root">
                  └─ main.tsx desenha o App ali dentro
                       └─ App e os demais componentes
```

### Rotas

As rotas usam o **React Router**. O `BrowserRouter` e o `AuthProvider` ficam no `main.tsx`, em volta do `App`, e cada tela vira um `Route` no `App`.

```
App
  ├─ Landing, Login e Cadastro   → telas públicas, com cabeçalho próprio
  ├─ ProtectedRoute              → sem ninguém logado, manda para o login
  │    └─ AppLayout              → cabeçalho e menu das telas internas
  │         └─ <Outlet />        → Início, Tarefas, Hábitos ou Perfil
  └─ path="*"                    → página 404
```

O `ProtectedRoute` funciona como um porteiro: sem ninguém logado, ele redireciona para `/login`; com alguém logado, mostra a rota de dentro. O `AppLayout` desenha o menu uma vez só, e o `<Outlet />` troca apenas o conteúdo do meio. No desktop o menu fica na barra superior; no celular, numa barra de abas fixa embaixo.

### Login no front-end

Quem está logado fica no **`AuthContext`**, que qualquer tela lê com o hook `useAuth()`, sem passar props de componente em componente.

```
contexts/
  AuthContext.ts    → o contexto e os tipos
  AuthProvider.tsx  → guarda a pessoa logada e as funções login e logout
  useAuth.ts        → atalho para as telas lerem o contexto
```

O contexto guarda só o que as telas mostram (nome e e-mail), **nunca o token**. O token vai num cookie httpOnly, que o navegador envia sozinho em cada requisição e que o JavaScript não consegue ler (ver [Token em cookie httpOnly](./decisoes.md#token-em-cookie-httponly)). Ao abrir o app, o front pergunta à API quem está logado.

### Pastas

```
src/
  assets/       → ícones e logo em SVG
  components/   → peças reutilizáveis (ex.: Button, Bit, TaskItem)
  pages/        → uma por tela, com o sufixo Page
  services/     → comunicação com a API
  contexts/     → dados compartilhados entre telas (usuário logado, tema)
  types/        → formato dos dados da API
  styles/       → CSS global e os CSS Modules dos componentes e das telas
```

Cada pasta passa a existir quando o primeiro arquivo entra nela.

### Estilos

- **`styles/global.css`**: as variáveis de cor, fonte, tamanho de texto, cantos e layout, com os mesmos nomes do Figma. O tema escuro é um bloco `[data-theme='dark']` que troca só as cores.
- **Classe `.container`**: limita o conteúdo a 1500px de largura e centraliza na tela. O respiro lateral cresce com a tela usando `clamp()`.
- **CSS Modules**: cada componente e cada tela têm o seu arquivo `.module.css` na pasta `styles/` (ex.: `styles/Bit.module.css`), e as classes dele só valem ali.
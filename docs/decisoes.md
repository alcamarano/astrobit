# Decisões técnicas

Registro das principais escolhas do AstroBit: **o que foi decidido, quais eram as alternativas e por quê**.

## Sumário

| Área | Decisão |
| --- | --- |
| Produto | [Escopo da primeira versão](#escopo-da-primeira-versão) |
| Produto | [Dias programados nos hábitos](#dias-programados-nos-hábitos) |
| Produto | [Idade mínima de 14 anos](#idade-mínima-de-14-anos) |
| Produto | [Marcar dias passados, nunca futuros](#marcar-dias-passados-nunca-futuros) |
| Produto | [Sequência que não quebra no dia de hoje](#sequência-que-não-quebra-no-dia-de-hoje) |
| Produto | [Hábitos em ordem alfabética](#hábitos-em-ordem-alfabética) |
| Front-end | [Vite + React Router em vez de Next.js](#vite--react-router-em-vez-de-nextjs) |
| Front-end | [Variáveis CSS em vez de Tailwind](#variáveis-css-em-vez-de-tailwind) |
| Front-end | [Modais para criar e editar](#modais-para-criar-e-editar) |
| Front-end | [Modais com a tag nativa `<dialog>`](#modais-com-a-tag-nativa-dialog) |
| Front-end | [Criação do projeto com Vite](#criação-do-projeto-com-vite) |
| Front-end | [Pastas organizadas por papel](#pastas-organizadas-por-papel) |
| Front-end | [Variáveis CSS com os nomes do Figma](#variáveis-css-com-os-nomes-do-figma) |
| Front-end | [Fontes pelo Google Fonts](#fontes-pelo-google-fonts) |
| Front-end | [Datas como texto AAAA-MM-DD](#datas-como-texto-aaaa-mm-dd) |
| Back-end | [Java e Spring Boot](#java-e-spring-boot) |
| Back-end | [Oracle JDK 25](#oracle-jdk-25) |
| Back-end | [Configuração do projeto no Spring Initializr](#configuração-do-projeto-no-spring-initializr) |
| Back-end | [Pacote base br.com.astrobit](#pacote-base-brcomastrobit) |
| Back-end | [DTOs em vez de devolver entidades](#dtos-em-vez-de-devolver-entidades) |
| Back-end | [Data de criação preenchida com @PrePersist](#data-de-criação-preenchida-com-prepersist) |
| Back-end | [E-mail salvo em minúsculas](#e-mail-salvo-em-minúsculas) |
| Back-end | [Cadastros simultâneos com o mesmo e-mail](#cadastros-simultâneos-com-o-mesmo-e-mail) |
| Back-end | [Dias programados com @ElementCollection](#dias-programados-com-elementcollection) |
| Back-end | [Sequência calculada na hora](#sequência-calculada-na-hora) |
| Segurança | [Variáveis de ambiente para configurações sensíveis](#variáveis-de-ambiente-para-configurações-sensíveis) |
| Segurança | [JWT para autenticação](#jwt-para-autenticação) |
| Segurança | [Token em cookie httpOnly](#token-em-cookie-httponly) |
| Segurança | [BCrypt para senhas](#bcrypt-para-senhas) |
| Segurança | [Senha entre 8 e 72 caracteres](#senha-entre-8-e-72-caracteres) |
| Segurança | [OAuth2 Resource Server para validar o token](#oauth2-resource-server-para-validar-o-token) |
| Segurança | [Token JWT com validade de 24 horas](#token-jwt-com-validade-de-24-horas) |
| Segurança | [Login apenas confere, sem regras de formato](#login-apenas-confere-sem-regras-de-formato) |
| API | [REST no nível 2 de Richardson](#rest-no-nível-2-de-richardson) |
| API | [Concluir tarefa com PATCH no recurso](#concluir-tarefa-com-patch-no-recurso) |
| API | [Tratamento global de erros](#tratamento-global-de-erros) |
| API | [Cada usuário acessa só os próprios dados](#cada-usuário-acessa-só-os-próprios-dados) |
| API | [Semana pedida por qualquer dia dela](#semana-pedida-por-qualquer-dia-dela) |
| API | [Marcar um dia responde 201 sem corpo](#marcar-um-dia-responde-201-sem-corpo) |
| Banco de dados | [PostgreSQL como banco de dados](#postgresql-como-banco-de-dados) |
| Banco de dados | [Flyway para migrations](#flyway-para-migrations) |
| Banco de dados | [UUIDv7 como chave primária](#uuidv7-como-chave-primária) |
| Banco de dados | [Nomes em inglês e com padrão](#nomes-em-inglês-e-com-padrão) |
| Banco de dados | [Exclusão em cascata](#exclusão-em-cascata) |
| Banco de dados | [Descrição com limite de 300 caracteres](#descrição-com-limite-de-300-caracteres) |
| Banco de dados | [Texto vazio salvo como null](#texto-vazio-salvo-como-null) |
| Banco de dados | [Tarefas de teste apagadas na V3](#tarefas-de-teste-apagadas-na-v3) |
| Banco de dados | [Sem índice extra em habit_days e habit_checks](#sem-índice-extra-em-habit_days-e-habit_checks) |
| Banco de dados | [Modelagem no ERD Tool do pgAdmin](#modelagem-no-erd-tool-do-pgadmin) |
| Publicação | [Neon, Render e Vercel](#neon-render-e-vercel) |

---

## Produto

### Escopo da primeira versão

- **Escolha:** a versão 1 entrega cadastro e login, tarefas, hábitos, painel Início, perfil, tema claro e escuro e layout para desktop e celular, tudo publicado.
- **Fica para depois:** rotina (blocos de horário por dia da semana), recuperação de senha e testes automáticos.
- **Por quê:** priorizar um núcleo completo e publicado em vez de muitas funcionalidades pela metade. A rotina segue o mesmo padrão técnico dos hábitos (tabela, API e tela), então entra como evolução sem retrabalho.

### Dias programados nos hábitos

- **Escolha:** cada hábito tem os dias da semana em que conta. Os outros dias são folga e não quebram a sequência.
- **Alternativa:** hábitos sempre diários.
- **Por quê:** nem todo hábito é diário (ex.: treinar 4 vezes por semana). Sem dias programados, a sequência quebraria nos dias de descanso.

### Idade mínima de 14 anos

- **Escolha:** o cadastro só aceita quem já completou 14 anos. A data de nascimento também precisa estar no passado (`@Past` no DTO).
- **Onde fica:** a idade é verificada no service, porque as anotações de validação não calculam "14 anos antes de hoje". Resposta `400`.
- **Por quê:** a LGPD exige consentimento dos pais para tratar dados de crianças (até 12 anos). Com o mínimo de 14, o projeto fica fora desse caso.

### Marcar dias passados, nunca futuros

- **Escolha:** um hábito pode ser marcado ou desmarcado em qualquer dia passado programado, mas nunca em um dia futuro (`@PastOrPresent`).
- **Alternativas:** liberar qualquer data; ou permitir marcar só o dia de hoje.
- **Por quê:** quem esqueceu de marcar ontem consegue corrigir, mas ninguém infla a sequência marcando dias que ainda não aconteceram.

### Sequência que não quebra no dia de hoje

- **Escolha:** a sequência conta os dias programados seguidos cumpridos, de hoje para trás. Dias de folga são pulados, e o dia de hoje sem marcação não quebra a contagem.
- **Por quê:** o dia ainda não acabou. Sem essa regra, a sequência zeraria toda manhã até a pessoa marcar o hábito.

### Hábitos em ordem alfabética

- **Escolha:** a lista de hábitos vem ordenada pelo nome.
- **Alternativa:** ordem de criação.
- **Por quê:** hábito não tem data como a tarefa, e a ordem alfabética facilita encontrar um hábito na lista.

## Front-end

### Vite + React Router em vez de Next.js

- **Escolha:** aplicação de página única (SPA) com Vite e React Router.
- **Alternativa:** Next.js.
- **Por quê:** o back-end já é Java. O Next.js se destaca quando ele mesmo é o servidor, o que duplicaria papéis. O app é usado depois do login, então SEO não é um requisito.

### Variáveis CSS em vez de Tailwind

- **Escolha:** CSS Modules + variáveis CSS.
- **Alternativa:** Tailwind CSS.
- **Por quê:** o tema claro e escuro se resolve com variáveis e um atributo `data-theme` no `<html>`. Tailwind só compensaria se fosse usado no projeto inteiro, e o objetivo é praticar CSS.

### Modais para criar e editar

- **Escolha:** toda criação e edição acontece em modal (gaveta inferior no celular).
- **Por quê:** a pessoa não sai da tela em que está, e o padrão fica igual em todo o app.

### Modais com a tag nativa `<dialog>`

- **Escolha:** o componente `Modal` usa a tag `<dialog>` do HTML, aberta com `showModal()`. O navegador fecha com Esc, prende o foco do teclado dentro do modal e desenha o fundo escurecido (`::backdrop`). No celular, o mesmo componente vira uma gaveta só com CSS.
- **Alternativas:** uma biblioteca como react-modal ou Radix Dialog; ou montar o modal com `div` e `position: fixed`, escrevendo à mão o Esc e o foco.
- **Por quê:** o comportamento de acessibilidade já vem pronto no navegador, sem dependência nova. Com `div`, seria preciso programar o foco preso, o Esc e esconder o resto da página do leitor de tela.
- **Cuidado:** o React controla quando o modal abre e fecha, e o `<dialog>` só avisa o `onClose` quando quem fechou foi o navegador (no Esc). Sem isso, a troca de um modal para outro (editar → apagar) fecharia os dois.

### Criação do projeto com Vite

- **Escolha:** `npm create vite@latest` com o modelo `react-ts` (React + TypeScript), ESLint como linter e sem o Vite DevTools.
- **Alternativas:** Oxlint, o linter sugerido pelo Vite; Create React App, descontinuado.
- **Por quê:** o ESLint é o padrão do mercado e tem muito mais documentação, o que ajuda quem está aprendendo. O Oxlint é mais rápido, mas ainda é menos usado. O Vite DevTools ficou de fora por ser um extra de diagnóstico, que pode entrar depois se fizer falta.

### Pastas organizadas por papel

- **Escolha:** `src/` dividida em `assets/`, `components/`, `pages/`, `services/`, `contexts/`, `types/` e `styles/`.
- **Alternativa:** organizar por funcionalidade (uma pasta para tarefas, outra para hábitos).
- **Por quê:** segue a mesma lógica das camadas do back-end, e o projeto é pequeno o bastante para a divisão por papel não ficar confusa. Os CSS Modules ficam todos em `styles/`, com o mesmo nome do componente ou da tela (`Bit.tsx` e `styles/Bit.module.css`).

### Variáveis CSS com os nomes do Figma

- **Escolha:** cores, fontes, tamanhos de texto e cantos viram variáveis no `styles/global.css`, com os mesmos nomes das variáveis do Figma (`color/primary` → `--color-primary`). O tema escuro é um bloco `[data-theme='dark']` que sobrescreve só as cores.
- **Por quê:** o design e o código falam a mesma língua, e uma mudança de cor no Figma tem um lugar só para ser aplicada. Para trocar de tema, basta colocar ou tirar o `data-theme="dark"` da tag `<html>`.

### Fontes pelo Google Fonts

- **Escolha:** Inter, Space Grotesk e Space Mono carregadas pelo Google Fonts, só com os pesos usados no Figma.
- **Alternativa:** baixar os arquivos das fontes para dentro do projeto.
- **Por quê:** é a forma mais simples de começar, e carregar só os pesos usados deixa a página mais leve. O `preconnect` abre a conexão com o Google mais cedo, para a fonte aparecer mais rápido.

### Datas como texto AAAA-MM-DD

- **Escolha:** as datas das tarefas ficam como texto `'AAAA-MM-DD'`, comparadas direto com `<` e `===`, e só viram `DD/MM/AAAA` na hora de mostrar.
- **Alternativa:** converter para `Date` com `new Date('AAAA-MM-DD')`.
- **Por quê:** o `new Date` lê esse formato como meia-noite em UTC, e no Brasil (UTC-3) a data volta como o dia anterior. Em texto não existe fuso, e a ordem dos caracteres já é a ordem das datas. É o mesmo formato que a API usa.

## Back-end

### Java e Spring Boot

- **Escolha:** Java com Spring Boot.
- **Alternativa:** Node.js com TypeScript.
- **Por quê:** aprofundar em Java e ter um back-end robusto, com um ecossistema muito usado no mercado. Um único back-end evita trabalho duplicado.

### Oracle JDK 25

- **Escolha:** Oracle JDK 25 (LTS).
- **Alternativas:** Eclipse Temurin, Oracle JDK 21.
- **Por quê:** versão LTS mais recente, gratuita sob a licença atual da Oracle até setembro de 2028. Em produção, o Java vem da imagem Docker, e o código roda igual.

### Configuração do projeto no Spring Initializr

- **Escolha:** Maven, Spring Boot 4.2.0, empacotamento Jar, configuração em `application.properties` e Java 25.
- **Dependências:** Spring Web, Spring Data JPA, PostgreSQL Driver, Flyway Migration e Validation. O Spring Security e o OAuth2 Resource Server foram adicionados depois, com a autenticação.
- **Alternativas:** Gradle no lugar do Maven; War no lugar do Jar; YAML no lugar do Properties.
- **Por quê:** Maven é o gerenciador mais comum no ecossistema Java. O Jar traz o servidor (Tomcat) embutido e roda direto no Render. Versões `SNAPSHOT` foram evitadas por ainda estarem em desenvolvimento.

### Pacote base br.com.astrobit

- **Escolha:** group `br.com.astrobit`, artifact `astrobit-api` e pacote raiz `br.com.astrobit.api`.
- **Alternativas:** `com.astrobit` e `io.github.alcamarano`.
- **Por quê:** o group segue a convenção do domínio invertido (`astrobit.com.br` → `br.com.astrobit`), comum em projetos brasileiros. O pacote raiz não usa hífen porque pacotes Java não aceitam esse caractere.

### DTOs em vez de devolver entidades

- **Escolha:** a API recebe e devolve objetos próprios (DTOs).
- **Alternativa:** expor as entidades JPA diretamente.
- **Por quê:** evita expor campos internos, como o hash da senha, e separa o formato da API do formato do banco.

### Data de criação preenchida com @PrePersist

- **Escolha:** um método anotado com `@PrePersist` na entidade preenche o `createdAt` com o momento atual, logo antes de salvar um registro novo (tarefas, usuários, hábitos e marcações).
- **Alternativa:** a anotação `@CreationTimestamp` do Hibernate.
- **Por quê:** com o `@CreationTimestamp`, a data só era gerada no momento do INSERT, e a resposta da API era montada antes disso, voltando com `createdAt: null` mesmo com o valor gravado no banco. Com o `@PrePersist`, o valor já existe no objeto desde o `save`.

### E-mail salvo em minúsculas

- **Escolha:** o e-mail passa por `trim()` e `toLowerCase()` no service, no cadastro e no login, antes de qualquer consulta.
- **Alternativa:** salvar e comparar o e-mail como veio.
- **Por quê:** e-mail não diferencia maiúsculas. Sem a conversão, `Ana@email.com` e `ana@email.com` seriam duas contas, e o `UNIQUE` do banco não perceberia.

### Cadastros simultâneos com o mesmo e-mail

- **Escolha:** além do `existsByEmail`, o salvamento usa `saveAndFlush` dentro de um `try/catch`, que traduz o erro do `UNIQUE` (`DataIntegrityViolationException`) em `409`.
- **Alternativas:** confiar só no `existsByEmail`; ou tratar a `DataIntegrityViolationException` no tratamento global de erros.
- **Por quê:** duas requisições ao mesmo tempo podem passar pela checagem antes de qualquer uma salvar. O `UNIQUE` protege os dados, mas a segunda responderia `500`. A tradução fica no service porque a exceção é genérica (também ocorre com `NOT NULL` e FK), e só ali se sabe que a causa é o e-mail repetido. O `saveAndFlush` força o INSERT dentro do `try`.
- **Também usado em:** marcação de hábitos, com o `UNIQUE (habit_id, check_date)` traduzido para `409` "Este dia já foi marcado.".

### Dias programados com @ElementCollection

- **Escolha:** os dias do hábito são um `Set<Short>` na entidade `Habit`, mapeado com `@ElementCollection` para a tabela `habit_days`.
- **Alternativa:** uma entidade própria para `habit_days`, com chave composta (`@EmbeddedId`).
- **Por quê:** a tabela só guarda números ligados ao hábito, sem id nem outros dados, e o `@ElementCollection` existe para esse caso. O tipo é `Short` porque a coluna é `smallint`: com `Integer`, a validação do Hibernate falha.

### Sequência calculada na hora

- **Escolha:** a sequência é calculada a cada listagem, a partir das marcações do hábito.
- **Alternativa:** guardar a sequência numa coluna e atualizá-la a cada marcação.
- **Por quê:** um valor calculado nunca fica desatualizado. Uma coluna precisaria ser corrigida em toda marcação, desmarcação, mudança nos dias programados e virada de dia.
- **Custo:** consultas por hábito a cada listagem. Irrelevante no volume de um usuário, mas é o ponto a otimizar se o projeto crescer.

## Segurança

### Variáveis de ambiente para configurações sensíveis

- **Escolha:** senhas, endereços de banco e chaves ficam em variáveis de ambiente; o código só referencia o nome delas (ex.: `${DB_PASSWORD}`).
- **Alternativa:** escrever os valores direto no `application.properties`.
- **Por quê:** o repositório é público, e tudo que entra no Git fica no histórico para sempre. Com variáveis de ambiente, o mesmo código roda no computador local e no Render; só mudam os valores, configurados fora do repositório.

### JWT para autenticação

- **Escolha:** o login devolve um token JWT, que o servidor confere a cada requisição, sem guardar sessão.
- **Alternativa:** sessão no servidor com cookie.
- **Por quê:** o JWT funciona sem guardar sessão no servidor (stateless), o que simplifica a API.
- **Como o token viaja:** até a fase do front-end, no cabeçalho `Authorization: Bearer`. Na integração com o front, ele passa para um cookie httpOnly (ver a decisão abaixo).

### Token em cookie httpOnly

- **Escolha:** o login devolve o JWT dentro de um cookie `HttpOnly`, `Secure` e `SameSite`. O navegador envia o cookie sozinho em toda requisição, e a API lê o token do cookie. O logout é uma rota que apaga o cookie.
- **Alternativa:** guardar o token no `localStorage` e enviá-lo no cabeçalho `Authorization`.
- **Por quê:** o app terá usuários reais, e o token é a chave da conta. No `localStorage`, qualquer script na página consegue ler o token, e um ataque XSS o roubaria. No cookie httpOnly, o JavaScript não tem acesso a ele.
- **Cuidado:** front (Vercel) e API (Render) ficam em domínios diferentes, e navegadores como o Safari bloqueiam cookies entre sites. Por isso a Vercel repassa as chamadas de `/api` para o Render, e o navegador enxerga um site só. Isso também dispensa o CORS.

### BCrypt para senhas

- **Escolha:** senhas guardadas como hash BCrypt.
- **Por quê:** a senha nunca é armazenada nem criptografada de forma reversível. O hash não pode ser desfeito, e o BCrypt é lento de propósito e usa salt, o que dificulta ataques.

### Senha entre 8 e 72 caracteres

- **Escolha:** `@Size(min = 8, max = 72)` no cadastro.
- **Por quê:** 8 é o mínimo recomendado para senhas. O máximo de 72 vem do BCrypt, que considera apenas os primeiros 72 bytes; acima disso, o restante seria ignorado sem aviso, e versões recentes do Spring Security recusam senhas maiores.

### OAuth2 Resource Server para validar o token

- **Escolha:** o módulo OAuth2 Resource Server do Spring Security, com `JwtEncoder` e `JwtDecoder` (Nimbus) e algoritmo HS256.
- **Alternativa:** um filtro próprio com uma biblioteca como a jjwt.
- **Por quê:** é a solução oficial do Spring. Ele confere assinatura e expiração e responde `401` sozinho, sem código de filtro escrito à mão. Por padrão ele lê o cabeçalho `Authorization`; um `BearerTokenResolver` próprio (`CookieTokenResolver`) faz ele ler o cookie. O HS256 usa uma chave secreta única para assinar e conferir, o que basta porque a mesma API faz as duas coisas.

### Token JWT com validade de 24 horas

- **Escolha:** o token expira 24 horas depois do login (`astrobit.jwt.expiration=24`).
- **Alternativas:** 1 hora (mais seguro, mas pede login várias vezes por dia) ou 7 dias (mais cômodo, mas um token vazado vale por uma semana).
- **Por quê:** sem refresh token (fora do escopo da versão 1), 24 horas equilibra segurança e comodidade: um login por dia, e um token vazado perde a validade logo.
- **Chave de assinatura:** aleatória, com 32 bytes (mínimo do HS256), na variável de ambiente `JWT_SECRET`. Cada ambiente tem a sua.

### Login apenas confere, sem regras de formato

- **Escolha:** o `LoginRequest` só tem `@NotBlank`, sem `@Email` e sem `@Size`. E-mail inexistente e senha errada respondem igual: `401` "E-mail ou senha inválidos.".
- **Alternativa:** repetir as validações do cadastro e responder cada caso com uma mensagem própria.
- **Por quê:** regras de formato servem para criar uma senha, não para conferir uma existente. Se o formato mudar no cadastro (ex.: senha mínima maior), contas antigas continuam entrando. E uma resposta única não revela quais e-mails estão cadastrados.

## API

### REST no nível 2 de Richardson

- **Escolha:** recursos identificados por URL, verbos HTTP e códigos de status corretos, e comunicação stateless com JWT.
- **Fora do escopo:** HATEOAS (nível 3), pouco usado na prática.

### Concluir tarefa com PATCH no recurso

- **Escolha:** `PATCH /api/tasks/{id}` com `{ "completed": true }` no corpo.
- **Alternativa:** `PATCH /api/tasks/{id}/complete`, com a ação na URL.
- **Por quê:** no REST, a URL nomeia o recurso e o verbo HTTP indica a ação. Alterar um campo do recurso é exatamente o papel do PATCH.

### Tratamento global de erros

- **Escolha:** uma classe com `@RestControllerAdvice` converte as exceções de todos os controllers em respostas com um formato único (`status`, `message` e `timestamp`).
- **Alternativa:** tratar os erros em cada controller, ou usar a resposta padrão do Spring.
- **Por quê:** o front-end sempre sabe onde ler a mensagem, e os códigos ficam corretos: dado inválido responde `400`, login inválido `401`, tarefa ou hábito inexistente `404` e conflito `409` (e-mail já cadastrado ou dia já marcado), cada um com sua mensagem. Erros inesperados respondem `500` com uma mensagem genérica; o detalhe fica apenas no log do servidor, para não expor informações internas.

### Cada usuário acessa só os próprios dados

- **Escolha:** o id do usuário vem do `sub` do token, nunca do corpo ou da URL. Toda consulta de tarefas e hábitos filtra por ele, e um registro de outro usuário responde `404`.
- **Alternativa:** receber o id do usuário na requisição; responder `403` para registro de outro usuário.
- **Por quê:** o token é assinado, então o `sub` não pode ser falsificado; um id enviado pelo cliente poderia ser trocado. O `404` não confirma que o registro existe, enquanto o `403` revelaria isso a quem tenta adivinhar ids.

### Semana pedida por qualquer dia dela

- **Escolha:** `GET /api/habits?week=AAAA-MM-DD` aceita qualquer data e a ajusta para a segunda-feira daquela semana. Sem o parâmetro, vale a semana atual.
- **Por quê:** o front não precisa calcular a segunda-feira, e um dia errado nunca gera uma semana quebrada.

### Marcar um dia responde 201 sem corpo

- **Escolha:** `POST /api/habits/{id}/checks` responde `201` sem corpo, e o desmarcar responde `204`.
- **Alternativa:** devolver o hábito atualizado, com a semana e a sequência.
- **Por quê:** mantém o service simples; o front atualiza a tela pedindo a lista de novo. Pode mudar na fase do front-end, se a segunda requisição fizer falta.

## Banco de dados

### PostgreSQL como banco de dados

- **Escolha:** PostgreSQL 18, instalado localmente no desenvolvimento e no Neon em produção.
- **Alternativas:** MySQL (relacional) e MongoDB (não relacional).
- **Por quê:** os dados do AstroBit são relacionais por natureza (um usuário tem tarefas e hábitos; um hábito tem dias programados e registros), então um banco relacional garante essas ligações com chaves estrangeiras e constraints. Um banco não relacional como o MongoDB deixaria essas garantias para o código. Entre os relacionais, o PostgreSQL é gratuito, de código aberto, robusto e muito usado no mercado; a versão 18 gera UUIDv7 nativamente; e o Neon oferece um plano gratuito permanente, o que permite usar o mesmo banco no desenvolvimento e em produção.

### Flyway para migrations

- **Escolha:** tabelas criadas e alteradas por migrations SQL versionadas.
- **Alternativa:** deixar o Hibernate criar as tabelas automaticamente.
- **Por quê:** o banco local e o de produção ficam sempre com a mesma estrutura, e o histórico de mudanças fica no Git, junto com o código.
- **Papel do Hibernate:** apenas valida (`spring.jpa.hibernate.ddl-auto=validate`). Ele não cria nem altera tabelas; ao iniciar, confere se as entidades Java correspondem às tabelas e, se algo não bater, a aplicação não sobe. O `update` foi descartado porque alteraria o banco sem histórico, e o `none` porque perderia essa conferência.

### UUIDv7 como chave primária

- **Escolha:** todas as tabelas com `id` do tipo `uuid` (UUIDv7), gerado pela aplicação com o `@UuidGenerator` do Hibernate; o `DEFAULT uuidv7()` do banco fica como reserva.
- **Alternativa:** `BIGINT` sequencial.
- **Por quê:** os ids aparecem nas URLs da API, e um número sequencial é fácil de adivinhar. O UUIDv7 é ordenado pelo tempo, então mantém os índices eficientes, ao contrário do UUID v4, que é aleatório. O PostgreSQL 18 gera esse tipo nativamente.
- **Custo:** 16 bytes em vez de 8 e ids menos legíveis na depuração. Irrelevante na escala do projeto.

### Nomes em inglês e com padrão

- **Escolha:** tabelas no plural, colunas em `snake_case`, chave estrangeira como `tabela_id` e constraints com prefixo (`pk_`, `fk_`, `uq_`, `ck_`, `idx_`).
- **Por quê:** é o padrão mais comum no mercado e combina com o código em inglês. Com prefixo, uma mensagem de erro já indica qual regra foi violada (ex.: `uq_users_email`).

### Exclusão em cascata

- **Escolha:** todas as chaves estrangeiras com `ON DELETE CASCADE`.
- **Alternativa:** `RESTRICT`, impedindo a exclusão enquanto houver registros ligados.
- **Por quê:** apagar a conta remove todos os dados da pessoa, e apagar um hábito remove os dias programados e o histórico. Não sobram dados órfãos.

### Descrição com limite de 300 caracteres

- **Escolha:** `description` de tarefas e hábitos como `varchar(300)`, com o mesmo limite no front-end e na validação do back-end.
- **Alternativa:** `text` sem limite.
- **Por quê:** sem limite, uma chamada direta à API poderia gravar textos enormes. 300 caracteres comportam com folga uma descrição detalhada. O limite existe nas três camadas: o front orienta o usuário, o back é a proteção principal e o banco é a última barreira.

### Texto vazio salvo como null

- **Escolha:** descrições vazias ou só com espaços são convertidas para `null` antes de salvar.
- **Alternativa:** salvar o texto como veio.
- **Por quê:** sem a conversão, "sem descrição" teria duas representações no banco (`null` e `""`), o que complica consultas e comparações. A regra fica em um método auxiliar do service, reutilizável para outros textos opcionais.

### Tarefas de teste apagadas na V3

- **Escolha:** a migration V3 apaga as tarefas existentes antes de criar a coluna `user_id` como `NOT NULL`.
- **Alternativas:** criar a coluna aceitando `null`; ou atribuir as tarefas antigas a um usuário padrão.
- **Por quê:** só existiam tarefas de teste, criadas antes do login. Uma coluna `NOT NULL` não pode ser criada com linhas sem valor, e aceitar `null` permitiria tarefas sem dono para sempre.

### Sem índice extra em habit_days e habit_checks

- **Escolha:** as duas tabelas não têm índice separado para `habit_id`.
- **Por quê:** a chave primária composta `(habit_id, day_of_week)` e o `UNIQUE (habit_id, check_date)` já criam índices que começam por `habit_id`, e um índice composto atende às buscas pela primeira coluna. Um índice separado seria repetido.

### Modelagem no ERD Tool do pgAdmin

- **Escolha:** diagrama feito no ERD Tool e salvo em [`banco-de-dados.pgerd`](./banco-de-dados.pgerd). O [`banco-de-dados.md`](./banco-de-dados.md) mostra o modelo em Mermaid.
- **Alternativas:** dbdiagram.io, draw.io.
- **Por quê:** já vem com o PostgreSQL, usa os tipos reais do banco e gera o SQL de referência.

## Publicação

### Neon, Render e Vercel

- **Escolha:** Neon (banco), Render (back-end) e Vercel (front-end).
- **Por quê:** planos gratuitos e deploy a partir do GitHub. O Neon tem plano gratuito permanente, enquanto o PostgreSQL gratuito do Render expira em 30 dias.
- **Limitação:** o servidor gratuito do Render hiberna após 15 minutos sem uso e leva cerca de 1 minuto para voltar. O front-end trata isso com a tela "Acordando a base...".
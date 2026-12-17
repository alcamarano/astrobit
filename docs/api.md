# API
 
API REST do AstroBit, construída com Java e Spring Boot. Todas as rotas começam com `/api` e trocam dados em **JSON**.
 
> ⚠️ Os endpoints que ainda não foram implementados aparecem só na tabela; os exemplos são adicionados conforme cada um fica pronto.
 
## Sumário
 
- [Visão geral](#visão-geral)
- [Autenticação](#autenticação)
- [Endpoints](#endpoints)
  - [Saúde](#saúde)
  - [Autenticação](#autenticação-1)
  - [Usuário](#usuário)
  - [Tarefas](#tarefas)
  - [Hábitos](#hábitos)
  - [Painel Início](#painel-início)
- [Códigos de resposta](#códigos-de-resposta)
- [Tratamento de erros](#tratamento-de-erros)
 
## Visão geral
 
| Item | Valor |
| --- | --- |
| Estilo | REST (nível 2 de Richardson) |
| Formato | JSON |
| Autenticação | JWT num cookie httpOnly (`astrobit_token`) |
| URL local | `http://localhost:8080/api` |
| URL em produção | *a definir* |
 
## Autenticação
 
1. Crie uma conta em `POST /api/auth/register` ou faça login em `POST /api/auth/login`.
2. A resposta traz o cabeçalho `Set-Cookie` com o token JWT num cookie `astrobit_token`, e o corpo traz os dados da pessoa (nunca o token).
3. O navegador guarda o cookie e o envia sozinho em todas as requisições para `/api`. Não é preciso montar nenhum cabeçalho.
4. Para sair, chame `POST /api/auth/logout`, que apaga o cookie.
 
```http
Set-Cookie: astrobit_token=<token>; Path=/api; Max-Age=86400; Secure; HttpOnly; SameSite=Lax
```
 
| Atributo | Para que serve |
| --- | --- |
| `HttpOnly` | O JavaScript da página não consegue ler o cookie; um ataque XSS não rouba o token |
| `Secure` | O cookie só viaja em HTTPS (os navegadores aceitam também em `localhost`) |
| `SameSite=Lax` | O navegador não envia o cookie em requisições que outros sites disparam (proteção contra CSRF) |
| `Path=/api` | O cookie só vai para as rotas da API |
| `Max-Age=86400` | 24 horas, a mesma validade do token |
 
Sem cookie, ou com token inválido ou expirado, a API responde `401 Unauthorized`. Nas rotas de `/api/auth`, o cookie é ignorado, para um token vencido não impedir um novo login.
 
Cada usuário só acessa os **próprios** dados. O usuário é identificado pelo token, nunca por um dado enviado na requisição.
 
## Endpoints
 
🔒 = exige estar logado (cookie com o token)
 
### Saúde
 
| Método | Rota | Descrição | |
| --- | --- | --- | :---: |
| `GET` | `/api/health` | Confirma que o servidor está no ar | |
 
### Autenticação
 
| Método | Rota | Descrição | |
| --- | --- | --- | :---: |
| `POST` | `/api/auth/register` | Cria uma conta e já entra logado | |
| `POST` | `/api/auth/login` | Faz login e entrega o cookie com o token | |
| `POST` | `/api/auth/logout` | Sai da conta e apaga o cookie | |
 
#### Cadastro
 
`POST /api/auth/register`
 
**Requisição**
 
```json
{
  "name": "Ana Souza",
  "email": "ana@email.com",
  "password": "minhasenha123",
  "birthDate": "2000-05-10"
}
```
 
| Campo | Obrigatório | Regra |
| --- | :---: | --- |
| `name` | sim | até 100 caracteres |
| `email` | sim | formato de e-mail, até 150 caracteres; salvo em minúsculas |
| `password` | sim | entre 8 e 72 caracteres |
| `birthDate` | sim | formato `AAAA-MM-DD`, no passado; idade mínima de 14 anos |
 
**Resposta `201 Created`**: o usuário criado, sem a senha, e o cabeçalho `Set-Cookie` com o token. A pessoa já sai do cadastro logada.
 
```json
{
  "id": "019ff0a2-3c41-7b2e-9d10-5f6a7b8c9d0e",
  "name": "Ana Souza",
  "email": "ana@email.com",
  "birthDate": "2000-05-10",
  "createdAt": "2026-11-30T18:20:05Z"
}
```
 
**Possíveis erros:** `400` (dados inválidos ou idade abaixo de 14 anos), `409` (e-mail já cadastrado).
 
#### Login
 
`POST /api/auth/login`
 
**Requisição**
 
```json
{
  "email": "ana@email.com",
  "password": "minhasenha123"
}
```
 
**Resposta `200 OK`**: os dados da pessoa no corpo e o token no cabeçalho `Set-Cookie`. O token vale por 24 horas.
 
```json
{
  "id": "019ff0a2-3c41-7b2e-9d10-5f6a7b8c9d0e",
  "name": "Ana Souza",
  "email": "ana@email.com",
  "birthDate": "2000-05-10",
  "createdAt": "2026-11-30T18:20:05Z"
}
```
 
**Possíveis erros:** `400` (campo vazio), `401` (e-mail ou senha inválidos; a mesma mensagem para os dois casos).
 
#### Logout
 
`POST /api/auth/logout`
 
Sem corpo na requisição.
 
**Resposta `204 No Content`**: sem corpo, com um `Set-Cookie` de `astrobit_token` vazio e `Max-Age=0`, que faz o navegador apagar o cookie. É `POST`, e não `GET`, para um link ou imagem em outro site não conseguir deslogar a pessoa.
 
### Usuário
 
| Método | Rota | Descrição | |
| --- | --- | --- | :---: |
| `GET` | `/api/me` | Dados do usuário logado | 🔒 |
| `PUT` | `/api/me` | Edita nome, e-mail e data de nascimento | 🔒 |
 
A rota é `/api/me`, e não `/api/users/{id}`: ela sempre fala de quem está logado, e o id vem do token. Não existe id na URL para alguém trocar.
 
#### Ver o perfil
 
`GET /api/me` 🔒
 
**Resposta `200 OK`**: os dados de quem está logado. O front usa esta rota ao abrir o app, para saber se ainda existe uma sessão.
 
```json
{
  "id": "019ff0a2-3c41-7b2e-9d10-5f6a7b8c9d0e",
  "name": "Ana Souza",
  "email": "ana@email.com",
  "birthDate": "2000-05-10",
  "createdAt": "2026-11-30T18:20:05Z"
}
```
 
**Possíveis erros:** `401` (sem login ou token expirado), `404` (a conta não existe mais).
 
#### Editar o perfil
 
`PUT /api/me` 🔒
 
**Requisição**
 
```json
{
  "name": "Ana Souza",
  "email": "ana@email.com",
  "birthDate": "2000-05-10"
}
```
 
| Campo | Obrigatório | Regra |
| --- | :---: | --- |
| `name` | sim | até 100 caracteres |
| `email` | sim | formato de e-mail, até 150 caracteres; salvo em minúsculas |
| `birthDate` | sim | formato `AAAA-MM-DD`, no passado; idade mínima de 14 anos |
 
A senha não é editada aqui.
 
**Resposta `200 OK`**: o usuário atualizado, no mesmo formato do `GET /api/me`.
 
**Possíveis erros:** `400` (dados inválidos ou idade abaixo de 14 anos), `401` (sem login), `404` (a conta não existe mais), `409` (o novo e-mail já é de outra conta).
 
### Tarefas
 
| Método | Rota | Descrição | |
| --- | --- | --- | :---: |
| `GET` | `/api/tasks?status=all\|pending\|done` | Lista as tarefas | 🔒 |
| `POST` | `/api/tasks` | Cria uma tarefa | 🔒 |
| `PUT` | `/api/tasks/{id}` | Edita uma tarefa | 🔒 |
| `PATCH` | `/api/tasks/{id}` | Marca ou desmarca como concluída | 🔒 |
| `DELETE` | `/api/tasks/{id}` | Apaga uma tarefa | 🔒 |
 
> Cada usuário só vê e altera as próprias tarefas. Uma tarefa de outro usuário responde `404`, como se não existisse. Sem token, todas as rotas respondem `401`.
 
#### Listar tarefas
 
`GET /api/tasks?status=all|pending|done` 🔒
 
| Parâmetro | Valores | Padrão |
| --- | --- | --- |
| `status` | `all` (todas), `pending` (pendentes), `done` (concluídas) | `all` |
 
As tarefas vêm ordenadas pela data (`dueDate`), da mais próxima para a mais distante.
 
**Resposta `200 OK`**
 
```json
[
  {
    "id": "019ff097-80cb-7d78-8694-93b9e1a973d2",
    "title": "Estudar SQL",
    "description": "Revisar chaves primárias e estrangeiras",
    "dueDate": "2026-11-20",
    "completed": false,
    "completedAt": null,
    "createdAt": "2026-11-19T14:32:10Z"
  }
]
```
 
#### Criar tarefa
 
`POST /api/tasks` 🔒
 
**Requisição**
 
```json
{
  "title": "Estudar SQL",
  "description": "Revisar chaves primárias e estrangeiras",
  "dueDate": "2026-11-20"
}
```
 
| Campo | Obrigatório | Regra |
| --- | :---: | --- |
| `title` | sim | até 150 caracteres |
| `description` | não | até 300 caracteres; vazio é salvo como `null` |
| `dueDate` | sim | formato `AAAA-MM-DD` |
 
**Resposta `201 Created`**: a tarefa criada, no mesmo formato da listagem.
 
**Possíveis erros:** `400` (título vazio, texto acima do limite, data ausente ou em formato inválido).
 
#### Editar tarefa
 
`PUT /api/tasks/{id}` 🔒
 
**Requisição:** os mesmos campos e regras do criar.
 
**Resposta `200 OK`**: a tarefa atualizada.
 
**Possíveis erros:** `400` (dados inválidos ou id em formato inválido), `404` (tarefa não encontrada ou de outro usuário).
 
#### Concluir ou desmarcar tarefa
 
`PATCH /api/tasks/{id}` 🔒
 
**Requisição**
 
```json
{
  "completed": true
}
```
 
Ao concluir, `completedAt` recebe o momento da conclusão. Ao desmarcar (`false`), volta a ser `null`.
 
**Resposta `200 OK`**: a tarefa atualizada.
 
**Possíveis erros:** `400` (campo `completed` ausente ou id em formato inválido), `404` (tarefa não encontrada ou de outro usuário).
 
#### Apagar tarefa
 
`DELETE /api/tasks/{id}` 🔒
 
**Resposta `204 No Content`**: sem corpo.
 
**Possíveis erros:** `400` (id em formato inválido), `404` (tarefa não encontrada ou de outro usuário).
 
### Hábitos
 
| Método | Rota | Descrição | |
| --- | --- | --- | :---: |
| `GET` | `/api/habits?week=2026-11-16` | Lista os hábitos com a semana, os dias programados e a sequência | 🔒 |
| `POST` | `/api/habits` | Cria um hábito com os dias programados | 🔒 |
| `PUT` | `/api/habits/{id}` | Edita nome, descrição e dias | 🔒 |
| `DELETE` | `/api/habits/{id}` | Apaga o hábito e o histórico | 🔒 |
| `POST` | `/api/habits/{id}/checks` | Marca um dia como cumprido | 🔒 |
| `DELETE` | `/api/habits/{id}/checks/{date}` | Desmarca um dia | 🔒 |
 
> Cada usuário só vê e altera os próprios hábitos. Um hábito de outro usuário responde `404`. Os dias da semana vão de `1` (segunda) a `7` (domingo).
 
#### Listar hábitos
 
`GET /api/habits?week=AAAA-MM-DD` 🔒
 
| Parâmetro | Valores | Padrão |
| --- | --- | --- |
| `week` | qualquer data da semana desejada; é ajustada para a segunda-feira | semana atual |
 
Os hábitos vêm em ordem alfabética pelo nome.
 
**Resposta `200 OK`**
 
```json
[
  {
    "id": "019ff2c4-1a2b-7c3d-8e4f-5a6b7c8d9e0f",
    "name": "Treinar",
    "description": "Academia ou corrida",
    "days": [1, 3, 5],
    "weekChecks": ["2026-11-30", "2026-12-02"],
    "streak": 2,
    "createdAt": "2026-11-28T10:15:00Z"
  }
]
```
 
| Campo | Descrição |
| --- | --- |
| `days` | dias programados, em ordem crescente |
| `weekChecks` | datas marcadas na semana pedida |
| `streak` | dias programados seguidos cumpridos até hoje; dias de folga não quebram, e hoje sem marcação também não |
 
#### Criar hábito
 
`POST /api/habits` 🔒
 
**Requisição**
 
```json
{
  "name": "Treinar",
  "description": "Academia ou corrida",
  "days": [1, 3, 5]
}
```
 
| Campo | Obrigatório | Regra |
| --- | :---: | --- |
| `name` | sim | até 100 caracteres |
| `description` | não | até 300 caracteres; vazio é salvo como `null` |
| `days` | sim | pelo menos um dia, cada um de `1` a `7` |
 
**Resposta `201 Created`**: o hábito criado, no mesmo formato da listagem, com `weekChecks` vazio e `streak` `0`.
 
**Possíveis erros:** `400` (nome vazio, texto acima do limite, nenhum dia ou dia fora de 1 a 7).
 
#### Editar hábito
 
`PUT /api/habits/{id}` 🔒
 
**Requisição:** os mesmos campos e regras do criar.
 
**Resposta `200 OK`**: o hábito atualizado, com a semana atual e a sequência.
 
**Possíveis erros:** `400` (dados inválidos ou id em formato inválido), `404` (hábito não encontrado ou de outro usuário).
 
#### Apagar hábito
 
`DELETE /api/habits/{id}` 🔒
 
Apaga também os dias programados e todo o histórico de marcações.
 
**Resposta `204 No Content`**: sem corpo.
 
**Possíveis erros:** `400` (id em formato inválido), `404` (hábito não encontrado ou de outro usuário).
 
#### Marcar um dia
 
`POST /api/habits/{id}/checks` 🔒
 
**Requisição**
 
```json
{
  "date": "2026-12-04"
}
```
 
O dia pode ser hoje ou um dia passado, desde que esteja programado no hábito.
 
**Resposta `201 Created`**: sem corpo. Para ver a semana e a sequência atualizadas, liste os hábitos de novo.
 
**Possíveis erros:** `400` (data ausente, data futura ou dia não programado), `404` (hábito não encontrado ou de outro usuário), `409` (dia já marcado).
 
#### Desmarcar um dia
 
`DELETE /api/habits/{id}/checks/{date}` 🔒
 
A data vai na URL, no formato `AAAA-MM-DD`.
 
**Resposta `204 No Content`**: sem corpo.
 
**Possíveis erros:** `400` (id ou data em formato inválido), `404` (hábito não encontrado, de outro usuário ou dia não marcado).
 
### Painel Início
 
| Método | Rota | Descrição | |
| --- | --- | --- | :---: |
| `GET` | `/api/summary/today` | Resumo de hoje: tarefas, hábitos e maior sequência | 🔒 |
 
## Códigos de resposta
 
### Sucesso
 
| Código | Quando |
| --- | --- |
| `200 OK` | Deu certo |
| `201 Created` | Recurso criado |
| `204 No Content` | Recurso apagado (sem corpo) |
 
### Erros do cliente (4xx)
 
| Código | Quando |
| --- | --- |
| `400 Bad Request` | Dado inválido (campo vazio, senha curta, idade abaixo de 14 anos, dia não programado, data futura) |
| `401 Unauthorized` | Sem cookie, token inválido ou expirado, ou e-mail e senha inválidos no login |
| `403 Forbidden` | Não usado: dado de outro usuário responde `404`, para não confirmar que ele existe |
| `404 Not Found` | Recurso não encontrado, ou rota que não existe |
| `409 Conflict` | Conflito (e-mail já cadastrado, dia já marcado) |
 
### Erros do servidor (5xx)
 
| Código | Quando | Origem |
| --- | --- | --- |
| `500 Internal Server Error` | Erro inesperado no servidor | API |
| `502 Bad Gateway` | O servidor não conseguiu falar com a aplicação | Hospedagem (Render) |
| `503 Service Unavailable` | Serviço indisponível, por exemplo banco fora do ar | API |
| `504 Gateway Timeout` | A aplicação demorou demais para responder | Hospedagem (Render) |
 
## Tratamento de erros
 
Todas as respostas de erro seguem o mesmo formato:
 
```json
{
  "status": 404,
  "message": "Tarefa não encontrada.",
  "timestamp": "2026-11-25T12:38:18.147Z"
}
```
 
- **4xx** é erro do cliente: o pedido veio errado e pode ser corrigido.
- **5xx** é erro do servidor: o pedido estava certo, mas algo falhou no back-end.
- Um tratador global de erros transforma cada falha conhecida no código 4xx adequado, com uma mensagem clara.
- Erros inesperados viram `500` com uma mensagem genérica. Detalhes internos (stack trace, SQL) nunca são enviados ao cliente: ficam apenas nos logs do servidor.
- O servidor gratuito hiberna após 15 minutos sem uso. Enquanto ele acorda, a primeira requisição pode responder `502`, `503` ou `504`, e o front-end tenta novamente automaticamente.
# TaskFlow — Backend

API REST do **TaskFlow**, um gerenciador de tarefas. Faz o CRUD completo da entidade `Tarefa` e salva os dados no MongoDB Atlas. É consumida pelo aplicativo mobile (repositório `taskflow-frontend`).

## Tecnologias

- Node.js
- Express
- MongoDB Atlas + Mongoose
- dotenv
- cors

## Pré-requisitos

- Node.js 18 ou superior (`node --version`)
- Uma conta gratuita no [MongoDB Atlas](https://www.mongodb.com/atlas)

## Instalação

```bash
npm install
```

## Configurar o MongoDB Atlas

1. No Atlas, crie um cluster gratuito (M0).
2. Em **Database Access**, crie um usuário e uma senha para o banco.
3. Em **Network Access**, adicione o IP de onde o servidor será executado (para fins de estudo, pode usar `0.0.0.0/0`, que libera qualquer IP).
4. Em **Database → Connect → Drivers**, copie a *connection string*.

## Configurar o `.env`

Copie o modelo e edite:

```bash
cp .env.example .env
```

Preencha `MONGODB_URI` com a connection string, trocando `<usuario>` e `<senha>` pelos dados do passo anterior (se a senha tiver caracteres especiais, como `@`, codifique-os). O nome `taskflow` no final da URI é o nome do banco. O arquivo `.env` está no `.gitignore` e **não deve ser enviado ao GitHub**.

## Iniciar o servidor

```bash
npm start
```

Em caso de sucesso, aparecem as mensagens `Conectado ao MongoDB Atlas` e `Servidor rodando na porta 3000`. Para reiniciar automaticamente ao salvar arquivos, use `npm run dev`.

## Modelo `Tarefa`

| Campo | Tipo | Observação |
|---|---|---|
| _id | ObjectId | Gerado automaticamente |
| titulo | String | Obrigatório |
| descricao | String | Opcional |
| concluida | Boolean | Padrão `false` |
| createdAt | Date | Gerado automaticamente |

## Endpoints

| Método | Endpoint | Operação | Sucesso |
|---|---|---|---|
| GET | /api/tarefas | Listar todas as tarefas | 200 |
| GET | /api/tarefas/:id | Buscar uma tarefa | 200 |
| POST | /api/tarefas | Cadastrar tarefa | 201 |
| PUT | /api/tarefas/:id | Editar tarefa | 200 |
| DELETE | /api/tarefas/:id | Excluir tarefa | 200 |

Erros: `400` (dados ou ID inválidos), `404` (tarefa/rota não encontrada) e `500` (erro interno). As respostas de erro têm o formato `{ "erro": "mensagem" }`.

## Exemplos de requisições (curl)

```bash
# Cadastrar
curl -X POST http://localhost:3000/api/tarefas \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Estudar Node","descricao":"Revisar Express"}'

# Listar
curl http://localhost:3000/api/tarefas

# Buscar por ID
curl http://localhost:3000/api/tarefas/<ID>

# Editar (marcar como concluída)
curl -X PUT http://localhost:3000/api/tarefas/<ID> \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Estudar Node","descricao":"Revisar Express","concluida":true}'

# Excluir
curl -X DELETE http://localhost:3000/api/tarefas/<ID>
```

> No Windows (PowerShell), prefira `curl.exe` ou use o Postman/Insomnia.

## Estrutura

```
taskflow-backend/
├── config/db.js         # conexão com o MongoDB
├── models/Tarefa.js     # model do Mongoose
├── routes/tarefas.js    # rotas do CRUD
├── server.js            # arquivo principal
├── .env.example
└── package.json
```

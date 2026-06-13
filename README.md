# Agenda Conste com React + API + Postgres

Este projeto agora possui:

- frontend em React + Vite
- backend em Express
- estrutura pronta para Postgres no Neon
- área de administrador com login
- fluxo de reservas com status `pending`, `confirmed` e `rejected`
- script para importar a planilha `reservas.xlsx`

## Fluxo atual

- o cliente faz uma solicitação de reserva
- a solicitação entra no banco como `pending`
- datas `pending` continuam disponíveis no calendário
- somente reservas `confirmed` bloqueiam a data
- o administrador pode confirmar ou rejeitar cada solicitação
- no painel admin existem botões para abrir mensagem de confirmação por WhatsApp e por e-mail

## Estrutura adicionada

- `server/`
  - API Express
  - conexão com Postgres
  - rotas públicas e de admin
  - schema SQL
- `scripts/`
  - migração do schema
  - importação do Excel
- `src/pages/`
  - página pública
  - página admin

## Variáveis de ambiente

Preencha o arquivo `.env` com os valores do seu Neon:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require
PORT=3001
JWT_SECRET=troque-esta-chave
ADMIN_EMAIL=admin@empresa-x.com
ADMIN_PASSWORD=troque-esta-senha
VITE_API_BASE_URL=http://127.0.0.1:3001
```

## Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Aplique o schema no banco:

```bash
npm run db:migrate
```

3. Se quiser importar sua planilha:

```bash
npm run db:import -- "C:\Users\vitor\Downloads\reservas.xlsx"
```

4. Rode frontend + backend juntos:

```bash
npm run dev
```

## Login do admin

O login do admin usa as credenciais definidas no `.env`:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

## Endpoints principais

- `GET /api/health`
- `GET /api/reservations/confirmed`
- `POST /api/reservations`
- `POST /api/admin/login`
- `GET /api/admin/reservations`
- `PATCH /api/admin/reservations/:id/status`

## Observação importante

O projeto já está estruturado para banco real, mas eu ainda não rodei a migração nem a importação no seu Neon porque falta você preencher a `DATABASE_URL` no `.env`.

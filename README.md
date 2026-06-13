# Demonstrador de Agenda de Reservas em React

Este repositório agora contém uma aplicação React com Vite para demonstrar a agenda de reservas de uma empresa de eventos X.

## O que foi implementado

- Agenda mensal de `2026` até `2030`
- Um evento por dia, com bloqueio visual e funcional para datas já reservadas
- Modal de confirmação com os campos:
  - nome
  - CPF
  - data de nascimento
  - telefone
  - e-mail
  - quantidade de pessoas
  - tipo do evento
- Persistência local usando `localStorage`
- Geração da mensagem de WhatsApp para o número de teste `19 98322-1943`
- Geração do e-mail de confirmação para o cliente via `mailto:`

## Como rodar

1. Instale as dependências com `npm install`
2. Rode o projeto com `npm run dev`
3. Abra a URL mostrada pelo Vite no navegador

## Observação importante sobre integrações

Como este projeto ainda é um demonstrador frontend, os envios foram implementados desta forma:

- WhatsApp: abre o `wa.me` com a mensagem pronta para envio
- E-mail: abre o cliente de e-mail padrão com a mensagem preenchida

Se você quiser, o próximo passo pode ser adicionar backend real para persistência compartilhada, envio automático de e-mail e integração oficial com WhatsApp.

# Gráfica Modelo — Sistema de Gestão (PREVIEW)

Preview de **layout/identidade visual** do sistema de gestão da **Gráfica Modelo**
(estoque, solicitações, compras, fornecedores, recebimentos, usuários/permissões).

> ⚠️ **Esta é uma casca visual para aprovação.** Os dados são **ilustrativos** e nada
> persiste. As telas servem para o cliente validar aparência, organização e navegação
> **antes** do desenvolvimento funcional.

## O que já está no preview
- Tela de **login** com a identidade da marca (verde/amarelo/vermelho).
- **Dashboard** com KPIs e gráficos (Chart.js).
- **Estoque** (tabela, status, ponto de reposição), **Solicitações** + formulário,
  **Central de Compras** (fluxo/kanban + comparativo de cotação), **Recebimento**,
  **Fornecedores**, **Relatórios** e **Configurações** (identidade, usuários,
  operacional, segurança, auditoria, backup).
- **Tema claro/escuro** e layout **responsivo** (desktop, tablet, celular).

## Próximas etapas (após aprovação do visual)
1. Modelagem e criação das tabelas no **Supabase** (PostgreSQL + RLS).
2. Reescrita funcional em **React + TypeScript + Tailwind** com **Supabase Auth/Storage**.
3. Publicação no **Vercel** (ou similar), com dados reais e regras de negócio.

## Stack do preview
HTML + CSS + JavaScript puro (estático). Sem build — servido direto pelo GitHub Pages.

---
Gráfica Modelo LTDA · Teófilo Otoni/MG

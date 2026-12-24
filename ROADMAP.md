# Roadmap — Sistema de Gestão Gráfica Modelo

## ✅ No preview (visual/navegável)
- Login, Meu Dia, Dashboard, Estoque (com **cobertura em dias**), Reposição sugerida,
  Solicitações, Central de Compras, Recebimento, Fornecedores, Etiquetas/QR,
  Relatórios (PDF/Excel reais), Curva ABC, Configurações.
- Cards clicáveis → fichas; ficha do material com **Kardex (extrato)**.
- Tema claro/escuro, responsivo (celular/tablet), PWA instalável.

## 🔜 Pendente — fase funcional (precisa de backend / Supabase)
Prioridade alta primeiro:

1. **Consumo por serviço / Ordem de Produção** — vincular baixa de material ao job
   impresso para obter **custo real** e apoiar a precificação. (maior valor p/ gráfica)
2. **Leitura de QR pelo celular** na prateleira: consultar ficha, solicitar reposição
   e lançar contagem de inventário direto do aparelho.
3. **Kardex real** (hoje ilustrativo) a partir das movimentações persistidas.
4. **Controle por lote e validade** (tintas, vernizes, colas) + alerta de vencimento.
5. **Consolidar solicitações** em cotação única (evita compra fragmentada/duplicada).
6. **Histórico de preço do fornecedor** no comparativo + "melhor custo total".
7. **Ordem de compra enviável** por e-mail/WhatsApp + follow-up automático de prazo.
8. **Conferência cega** no recebimento (digitar qtd sem ver a esperada).
9. **Notificações multicanal** (in-app + e-mail + WhatsApp) configuráveis por perfil.
10. **SLA por etapa** (tempo máximo em validação/cotação) com destaque de gargalo.
11. **Entrada por NF-e** (lê a nota e dá entrada automática).
12. **Ponte com o financeiro** (contas a pagar a partir da OC aprovada).
13. Ícones PNG dedicados do PWA (192/512) — hoje usa SVG.

## Próximas fases
- FASE 2: modelar e criar tabelas no Supabase (PostgreSQL + RLS, Auth, Storage).
- FASE 3: reescrita funcional React + TypeScript + Tailwind + Supabase; deploy Vercel.

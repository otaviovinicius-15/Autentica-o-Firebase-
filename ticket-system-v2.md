# Tarefa: Melhorias Avançadas no Sistema de Chamados (ticket-system-v2)

## 📌 Visão Geral
Adicionar sistema de comentários imutáveis, status detalhados, priorização de chamados e métricas interativas no dashboard do administrador, adotando princípios arquitetônicos rigorosos e uma interface de alta conversão (Anti-clichê, Brutalista/Tech).

## 🛠 Arquitetura Backend (Firebase)
1. **Regras de Segurança (`database.rules.json`)**: 
   - Habilitar o nó `comentarios` com permissão restrita a usuários autenticados para evitar que comentários pesem no payload de leitura principal do nó `chamados`.
2. **Modelo de Dados (Flattened)**:
   - `chamados/$ticketId`: 
     - Adição do campo `prioridade` (`Baixa`, `Média`, `Alta`, `Urgente`).
     - Atualização do campo `status` (`Aberto`, `Em Andamento`, `Aguardando Resposta do Cliente`, `Concluído`, `Cancelado`).
   - `comentarios/$ticketId/$commentId`: 
     - `texto`: string
     - `timestamp`: ServerValue
     - `autorEmail`: string

## 🎨 Design Frontend (Brutalist Tech)
1. **Paleta de Cores**: Slate/Charcoal Dark com detalhes em Neon Green e Sunset Orange (Prioridades/Status). Nada de roxo ou "Blue-SaaS" clichê. Bordas finas de 1px sólido (Anti-Glassmorphism genérico).
2. **Dashboard de Métricas (`admin.html`)**: Integração da stack `Chart.js` em um *grid* reativo. Gráficos de barras para o tempo / chamados abertos vs fechados.
3. **UX em Comentários`: Modais de visualização/interação com `opacity`/`transform` otimizados para GPU (`will-change`). Animações secas sem bounce ("Spring physics").

## 📋 Action Steps (Ordem de Execução)

- [ ] **Fase 1**: Ajustar `database.rules.json` adicionando nó `comentarios`.
- [ ] **Fase 2**: Atualizar `home.html` & `home.js`. (Combos de Prioridades, Interface de visualização de status, Abertura de Modal de Comentários).
- [ ] **Fase 3**: Atualizar `admin.html` & `admin.js`. (Painel de Métricas (Chart.js), Transição de status avançada, Inserção de Modal de Comentários).
- [ ] **Fase 4**: Polimento de `style.css` validando o Master Auditor de Design (Sem borders arredondados padrão, focando em bordas mais afiadas, brutalismo digital tech).

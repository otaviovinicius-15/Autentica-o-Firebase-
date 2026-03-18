# Tarefa: Melhorias Avançadas no Sistema de Chamados (user-navigation-tabs)

## 📌 Visão Geral
Transformar o `home.html` em uma Single Page Application (SPA) para um roteamento fluido e de alta performance entre as telas internas do usuário: "Dashboard", "Novo Chamado", "Meus Chamados" e "Perfil".

## 🛠 Funcionalidades e Arquitetura do Frontend
1. **Navegação SPA (Via JavaScript)**: 
   - Ao invés de carregar novas páginas, o JavaScript interceptará os cliques da sidebar (`.nav-item`) e exibirá/ocultará sessões do HTML encapsuladas sob a classe `.app-section`.
2. **Nova Organização de Páginas Internas (`home.html`)**:
   - **Dashboard**: Mostrará apenas um resumo métrico (quantos abertos, concluidos, etc.) baseado apenas nos tickets do usuário local.
   - **Novo Chamado**: Tela isolada focada somente na submissão com feedback animado de sucesso.
   - **Meus Chamados**: Listagem dos chamados recentes.
   - **Perfil**: Mostrar informações de autenticação (Email e DisplayName) e prover opção de Atualizar Nome e Redefinir Senha do Firebase Auth.

## 🎨 Design System e Resposta (Brutalist Tech)
1. **Ativação da Sidebar**: A aba ativa receberá a classe `.active` definida previamente no nosso `style.css` (fundo Acid Green com shadow inset).
2. **Animação na Troca de Telas (Fade-in-up)**: Inserir pequena animação na transição via CSS (`keyframes`) para dar fluidez.

## 📋 Action Steps
- [ ] **Fase 1**: Criar o plano de ação (`user-navigation-tabs.md`) e atualizar o `blueprint.md`.
- [ ] **Fase 2**: Modificar o layout do `home.html`, quebrando a `app-content` em seções independentes: `#section-dashboard`, `#section-new-ticket`, `#section-my-tickets` e `#section-profile`.
- [ ] **Fase 3**: Criar sistema de abas no `home.js`, gerenciar os dados do perfil e desvincular o carregamento antigo do Dashboard.
- [ ] **Fase 4**: Definir as animações CSS e estilo do painel do perfil.

# Blueprint: Sistema de Autenticação e Chamados de TI com Firebase

## Visão Geral

Este documento descreve a arquitetura e o plano de implementação para um sistema web de chamados de TI. A aplicação possui autenticação de usuários e armazenamento de dados em tempo real, utilizando HTML, CSS, JavaScript puro e Firebase.

## Funcionalidades Principais

- **Autenticação de Usuários:**
  - Cadastro com e-mail e senha.
  - Verificação de e-mail.
  - Login com e-mail e senha.
  - Logout.
- **Sistema de Chamados:**
  - **Usuário Padrão:**
    - Pode abrir novos chamados (ex: solicitar hardware, reportar problemas).
    - Pode visualizar o status dos seus próprios chamados.
  - **Administrador de TI:**
    - Acessa um dashboard exclusivo para ver todos os chamados abertos.
    - Pode marcar um chamado como "Concluído".
- **Banco de Dados em Tempo Real:**
  - Armazenamento de perfis de usuário e de chamados de TI.
- **Interface do Usuário:**
  - Telas separadas para Login, Cadastro, e Verificação.
  - Página do usuário para abrir e visualizar chamados.
  - Dashboard exclusivo para o administrador de TI.
  - Design moderno, responsivo e com boa usabilidade.

---

## Estrutura do Projeto

```
/
|-- index.html         # Tela de Login
|-- cadastro.html      # Tela de Cadastro
|-- verificacao.html   # Tela de Confirmação de E-mail
|-- home.html          # Página do Usuário (abrir/ver chamados)
|-- admin.html         # Dashboard do Administrador de TI
|-- css/
|   |-- style.css      # Estilos globais
|-- js/
|   |-- firebase.js    # Configuração e inicialização do Firebase
|   |-- auth.js        # Lógica de autenticação e sistema de chamados
|-- blueprint.md       # Este arquivo
```

---

### Fase 3: Detalhamento de Status, Comentários, Prioridades e Dashboard Avançado (ticket-system-v2)

1.  **Modelo de Dados & Regras (Firebase):** 
    - Adicionar nó plano `comentarios` com regras restritas para usuários autenticados.
    - Adicionar novo campo de `prioridade` (Baixa, Média, Alta, Urgente) no payload de criação.
2.  **Expansão da Página do Usuário (`home.html`):**
    - Formulário atualizado com seleção de Prioridade.
    - Nova interface para visualizar Status detalhados (Aberto, Em Andamento, Aguardando Resposta do Cliente, Cancelado, Concluído).
    - Modal interativo para visualização e adição de comentários imutáveis.
### Fase 4: Navbar e Navegação SPA Frontend (user-navigation-tabs)

1.  **Arquitetura Single Page Application (`home.html`):**
    - Conversão agressiva da interface de "Scrolling longo" em 4 abas logicamente separadas: `Dashboard`, `Novo Chamado`, `Meus Chamados` e `Perfil`.
    - As transições não recarregam a página (navegação in-memory feita pelo `home.js`).
2.  **Dashboard de Usuário:**
    - Exclusivo para mostrar métricas individuais ao usuário (Ex: "Abertos: 2", "Concluídos: 5").
3.  **Gestão de Perfil (Authentication Firebase):**
    - Inserção de uma página (aba) "Perfil" provendo funções de alteração de *Display Name* do Firebase e troca de Senha.
4.  **Estilização de Transições (`style.css`):**
    - Aplicação de keyframes de *fade-in-up* nas transições de abas, sem bounce de aceleração linear (`Spring physics` substituído por Bezier curves agressivas via css-transitions).

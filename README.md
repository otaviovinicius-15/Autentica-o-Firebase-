
# Sistema de Autenticação e Chamados com Firebase

##  Visão Geral

Este é um sistema web completo para gerenciamento de chamados de TI, construído com HTML, CSS e JavaScript puros, e integrado com os serviços de Autenticação e Realtime Database do Firebase. A aplicação apresenta uma interface moderna e intuitiva, com funcionalidades distintas para usuários padrão e administradores.

## ✨ Funcionalidades Principais

-   **Autenticação de Usuários:** Sistema seguro de cadastro e login.
-   **Roteamento por Função:**
    -   **Usuários Padrão:** Podem abrir novos chamados e acompanhar o status dos seus próprios tickets.
    -   **Administrador:** Possui um dashboard exclusivo para visualizar todos os chamados abertos no sistema e marcá-los como "Concluído".
-   **Banco de Dados em Tempo Real:** Utiliza o Firebase Realtime Database para salvar e sincronizar os chamados instantaneamente entre todos os usuários.
-   **Interface Moderna:** Design limpo, responsivo e agradável, focado na experiência do usuário.

## 🚀 Tecnologias Utilizadas

-   **Frontend:** HTML5, CSS3, JavaScript (ES6+)
-   **Backend & Banco de Dados:** Firebase (Authentication & Realtime Database)
-   **Versionamento:** Git & GitHub

## ⚙️ Como Começar

Para executar este projeto localmente, siga os passos abaixo:

### 1. Clone o Repositório

```bash
git clone https://github.com/otaviovinicius-15/Autentica-o-Firebase-.git
cd Autentica-o-Firebase-
```

### 2. Configure o Firebase

A parte mais importante da configuração é conectar o projeto ao seu próprio backend do Firebase.

1.  Crie um projeto no [console do Firebase](https://console.firebase.google.com/).
2.  Nas configurações do seu projeto, encontre e copie o objeto de configuração do seu aplicativo da web.
3.  Crie um novo arquivo no caminho `js/firebase-config.js`.
4.  Cole o seguinte código no arquivo, substituindo os valores do objeto `firebaseConfig` pelos valores do **seu** projeto:

```javascript
// js/firebase-config.js

const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_AUTH_DOMAIN",
  databaseURL: "SUA_DATABASE_URL",
  projectId: "SEU_PROJECT_ID",
  storageBucket: "SEU_STORAGE_BUCKET",
  messagingSenderId: "SEU_MESSAGING_SENDER_ID",
  appId: "SEU_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
```

> **Importante:** O arquivo `js/firebase-config.js` não é (e não deve ser) enviado para o GitHub por razões de segurança. O `.gitignore` está configurado para ignorá-lo.

### 3. Habilite a Autenticação e o Realtime Database

1.  No painel do Firebase, vá para a seção **Authentication** -> **Sign-in method** e habilite o provedor **Email/Senha**.
2.  Vá para a seção **Realtime Database**, crie um novo banco de dados e, na aba **Regras**, defina as regras de leitura e escrita para permitir acesso apenas a usuários autenticados:
    ```json
    {
      "rules": {
        "chamados": {
          ".read": "auth != null",
          ".write": "auth != null"
        }
      }
    }
    ```

### 4. Execute a Aplicação

Basta abrir o arquivo `index.html` em seu navegador de preferência.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para abrir uma *issue* ou enviar um *pull request*.


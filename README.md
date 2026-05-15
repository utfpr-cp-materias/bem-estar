# Bem-Estar App 💙 (Frontend)

Este é o repositório do frontend para a aplicação de gerenciamento de Bem-Estar, desenvolvido como projeto acadêmico. A aplicação foca no monitoramento emocional dos usuários através de um onboarding interativo e check-ins diários.

## Tecnologias Utilizadas

* **Next.js**
* **JavaScript** (ES6+)
* **Styled Components**
* **Axios**
* **React Context API** (Gerenciamento global de autenticação)
* **React Toastify** (Feedbacks visuais de erro e sucesso)

---

## Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:

1. [Node.js](https://nodejs.org/) (Versão 18 ou superior).
2. O **Backend** do projeto configurado e **rodando localmente na porta 3000**.

---

## Instalação e Configuração

1. **Clone o repositório:**
```bash
git clone https://github.com/utfpr-cp-materias/bem-estar.git
cd bem-estar

```


2. **Instale as dependências:**
```bash
npm install
```


3. **Configure as Variáveis de Ambiente:**
Na raiz do projeto, crie um arquivo chamado `.env` e adicione a URL da sua API:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

---

## Como rodar o projeto

**Atenção:** Devido às configurações de segurança de **CORS** da API, este frontend **precisa obrigatoriamente** rodar na porta **5173**.

Para iniciar o servidor de desenvolvimento, utilize:

```bash
npm run dev -- -p 5173

```

*Ou, se você já alterou o script no `package.json`:*

```bash
npm run dev

```

Acesse [http://localhost:5173](http://localhost:5173) no seu navegador.

---

## Estrutura (atual) do Projeto

* `/src/app`: Rotas da aplicação (Login, Cadastro, Questionário).
* `/src/components`: Componentes reutilizáveis (Button, Input, Header).
* `/src/contexts`: Gerenciamento de estado global (Autenticação e Instância API).
* `register/page.js`: Implementação de cadastro com tela intermediária de sucesso.
* `questionnaire/page.js`: Fluxo dinâmico de perguntas com barra de progresso.

---

## Observações Importantes

1. **Persistência de Login:** O token de acesso (JWT) é armazenado no `localStorage` para manter o usuário conectado mesmo após fechar o navegador.
2. **Segurança (CORS):** Caso encontre erros de requisição, verifique se o backend possui o `CORS_ORIGIN` configurado para `http://localhost:5173`.
3. **Backend Local:** Certifique-se de que o banco de dados PostgreSQL e o servidor Node.js (Backend) estejam ativos antes de realizar o login ou cadastro.

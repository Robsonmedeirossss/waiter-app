# Waiter App 🍔📱

Bem-vindo ao repositório do **Waiter App**! Um sistema completo para gerenciamento de pedidos em restaurantes, onde garçons podem registrar pedidos pelo aplicativo (Mobile) e os pedidos são acompanhados e atualizados em tempo real pelo caixa/cozinha em um painel administrativo (Web).

---

## Tecnologias Utilizadas

O projeto é dividido em três partes principais:

### API (Backend)
- **Node.js** com **Express**
- **TypeScript**
- **MongoDB** (com **Mongoose**) para banco de dados
- **Socket.io** para comunicação em tempo real via WebSockets (atualizações instantâneas de pedidos)
- **Zod** para validação de dados
- **Docker** facilitando a subida do banco de dados na máquina local

### Web (Frontend)
- **React** com provedor de build super-rápido **Vite**
- **TypeScript**
- **Styled Components** para estilização visual robusta
- **Axios** para requisições com a API
- **Socket.io-client** em conjunto com a API para atualizações em tempo real

### App (Mobile)
- **React Native** com **Expo**
- **TypeScript**
- **Styled Components** para aplicar os estilos de forma consistente
- **Axios** para se comunicar com o servidor

---

## Como Rodar o Projeto (Passo a Passo)

Siga os passos abaixo para executar a aplicação na sua máquina.

### 1. Pré-requisitos
Certifique-se de ter instalado em sua máquina:
- **Node.js**
- **Docker** + **Docker Compose**
- **Expo Go** instalado no seu celular (para testar o app mobile)

### 2. Rodando o Banco de Dados
Abra o terminal na pasta `api` e inicie o banco de dados MongoDB via Docker:
```bash
cd api
docker-compose up -d
```

### 3. Rodando o Backend (API)
Ainda na pasta `api`, com o banco de dados rodando, instale as dependências e inicie o servidor (Lembre-se de configurar o seu `.env`):
```bash
yarn install
yarn dev
```

### 4. Rodando o Painel Administrativo (Web)
Abra um **novo terminal**, navegue até a pasta `frontend`, instale tudo e execute o projeto:
```bash
cd frontend
yarn install
yarn dev
```

### 5. Rodando o Aplicativo (Mobile)
Por fim, abra **outro terminal** para rodar o aplicativo de celular do garçom:
```bash
cd app
yarn install
yarn start
```

Após o projeto iniciar, um QR code será gerado no terminal. Leia esse QR code usando o aplicativo **Expo Go** no seu celular, conectado na mesma rede de Wi-Fi, para acessar o aplicativo do garçom!

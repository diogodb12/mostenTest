# 🎬 Catálogo de filmes

API simples para gerenciamento de filmes, permitindo cadastrar e listar títulos, utilizando um banco de dados em arquivo JSON.

## ⚙️ Funcionalidades

- **Cadastrar filme** – ao preencher os campos e clicar no botão "Cadastrar", o filme é salvo no banco de dados.  
- **Listar filmes** – ao acessar a página, todos os filmes cadastrados são exibidos abaixo do hub.
- **Votação nos filmes cadastrados** – Permite votar com "Gostei" e "Não gostei" nos filmes cadastrados.  
- **Contagem de votos** – Exibe a contagem dos votos separados e no total.  

## 🕹️ Tecnologias Utilizadas

- **Node.js** – ambiente de execução JavaScript  
- **Express** – framework para criação de rotas e servidor HTTP  
- **LowDB** – banco de dados baseado em arquivo JSON  

## 💻 Como Executar o Projeto (terminal do VSCode)

1. **Clone o repositório**
   ```
   git clone https://github.com/seu-usuario/seu-projeto.git

2. **Acesse a pasta backend**
   ```
   cd backend

3. **instale as dependências**
   ```
   npm install

4. **Inicie o servidor**
   ```
   node server.js

  - O servidor estará rodando na porta 3000 por padrão.

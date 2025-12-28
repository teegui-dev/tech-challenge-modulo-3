# 📘 Tech Challenge – Módulo 3  


---

##  Tecnologias Utilizadas

- React  
- React Router DOM  
- Styled Components  
- Axios  
- Context API  
- JavaScript (ES6+)  
- HTML5  
- CSS3  

---

##  Estrutura do Projeto

```
src/
 ├── components/
 │   ├── Header.jsx
 │   ├── PostCard.jsx
 │   └── PrivateRoute.jsx
 ├── pages/
 │   ├── Home.jsx
 │   ├── Post.jsx
 │   ├── Login.jsx
 │   ├── CreatePost.jsx
 │   ├── EditPost.jsx
 │   └── Admin.jsx
 ├── context/
 │   └── AuthContext.jsx
 ├── services/
 │   └── api.js
 ├── styles/
 │   └── GlobalStyle.js
 ├── App.js
 └── index.js
```

---

##  Autenticação

Login fake para simulação de autenticação.

**Credenciais:**
- Email: `professor@fiap.com`
- Senha: `123456`

O token é salvo no `localStorage` e controlado via Context API.

---

##  Rotas Protegidas

- `/admin`
- `/create`
- `/edit/:id`

Usuários não autenticados são redirecionados para `/login`.

---

##  Funcionalidades

- Listagem de posts
- Busca por título
- Visualização de post
- Criação e edição de posts
- Exclusão de posts
- Login e logout
- Menu dinâmico
- Estilização com Styled Components

---

##  Como Executar

```bash
npm install
npm start
```

Acesse: `http://localhost:3000`



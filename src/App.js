import { BrowserRouter, Routes, Route } from "react-router-dom";


import Home from "./pages/Home";
import GlobalStyle from "./styles/GlobalStyle";
import Header from "./components/Header";
import Post from "./pages/Post";
import Login from "./pages/Login";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";
import Admin from "./pages/Admin";

import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
           <GlobalStyle />
  <Header />
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:id" element={<Post />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/create"
          element={
            <PrivateRoute>
              <CreatePost />
            </PrivateRoute>
          }
        />

        <Route
          path="/edit/:id"
          element={
            <PrivateRoute>
              <EditPost />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <Admin />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

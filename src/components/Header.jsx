import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import styled from "styled-components";
import { AuthContext } from "../context/AuthContext";

const HeaderContainer = styled.header`
  background: #222;
  padding: 15px;
`;

const Nav = styled.nav`
  display: flex;
  gap: 20px;
  align-items: center;

  a {
    color: #fff;
    font-weight: bold;
  }

  button {
    background: red;
    border: none;
    color: white;
    padding: 6px 12px;
    border-radius: 4px;
  }
`;

function Header() {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <HeaderContainer>
      <Nav>
        <Link to="/">Home</Link>

        {isAuthenticated ? (
          <>
            <Link to="/admin">Admin</Link>
            <Link to="/create">Criar Post</Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </Nav>
    </HeaderContainer>
  );
}

export default Header;

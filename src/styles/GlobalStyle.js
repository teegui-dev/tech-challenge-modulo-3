import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, Helvetica, sans-serif;
  }

  body {
    background-color: #f5f5f5;
    color: #333;
  }

  a {
    text-decoration: none;
    color: #0077cc;
  }

  button {
    cursor: pointer;
  }
`;

export default GlobalStyle;

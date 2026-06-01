import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  :root {
    --accent: #1e40ff;
    --accent-soft: #dce5ff;
    --accent-strong: #0f2ccf;
    --coral: #ff4d4f;
    --cream: #fff7e6;
    --focus: #ffe600;
    --ink: #0d1b3d;
    --lemon: #ffe600;
    --line: #eadfcb;
    --muted: #5d6680;
    --muted-strong: #33405f;
    --page: #fff7e6;
    --petal: #ffd1e4;
    --shadow-lifted: 0 22px 55px rgba(13, 27, 61, 0.16);
    --shadow-soft: 0 14px 34px rgba(13, 27, 61, 0.09);
    --surface: #fffdf7;
    --surface-muted: #f4ead8;
  }

  ::selection {
    background: var(--petal);
    color: var(--ink);
  }

  body {
    background: var(--page);
  }
`

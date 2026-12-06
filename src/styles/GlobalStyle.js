import { createGlobalStyle } from 'styled-components'
export const GlobalStyle = createGlobalStyle`
  *{box-sizing:border-box}
  html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
  body{margin:0;background:#eaf5fa;color:#102b3c;font-family:'DM Sans',sans-serif;overflow-x:hidden;-webkit-tap-highlight-color:transparent}
  body.no-scroll{overflow:hidden}
  img,svg,video{max-width:100%}
  button,input,select{font:inherit} button{cursor:pointer} ::selection{background:#bce8df}
  /* 16px inputs stop iOS Safari from zooming on focus; larger tap targets on touch screens */
  @media(max-width:850px){
    input,select{font-size:16px!important;min-height:42px}
    input[type="checkbox"]{min-height:auto;width:18px;height:18px}
    button{min-height:38px}
  }
`

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import "@mahdiyehnorouzi/ds-lit";
// import "@mahdiyehnorouzi/ds-lit/styles.css";
import { defineCustomElements } from "@mahdiyehnorouzi/ds-stencil/loader";

defineCustomElements(window);

console.log("ds-button:", customElements.get("ds-button"));


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

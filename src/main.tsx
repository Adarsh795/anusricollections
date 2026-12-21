import ReactDOM from 'react-dom/client'
import { RouterProvider } from "@tanstack/react-router";
import { router } from "./router";
import "@fontsource-variable/montserrat/index.css";
import "@fontsource-variable/playfair-display/index.css";
import "./globals.css";

const rootElement = document.getElementById('app')!

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(<RouterProvider router={router} />)
}

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { client } from "./appwrite.js";
import "./index.css";
import App from "./App.jsx";

client.ping().catch((error) => {
  console.error("Appwrite ping failed:", error);
});

createRoot(document.getElementById("root")).render(<App />);

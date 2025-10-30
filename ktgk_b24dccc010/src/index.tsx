import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { PostsProvider } from "./context/PostsContext";

createRoot(document.getElementById("root")!).render(
  <PostsProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </PostsProvider>
);

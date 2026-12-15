import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}/>
      {/* <Route path="/tasks" element={<Tasklist />} /> */}
      {/* <Route path="/calendar" element={<Calendar />} /> */}

    </Routes>
  </BrowserRouter>,
);

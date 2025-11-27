import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// ✅ jQuery Global সেটআপ
import $ from "jquery";
window.$ = window.jQuery = $;

// ✅ CSS
import "bootstrap/dist/css/bootstrap.min.css";
import "admin-lte/dist/css/AdminLTE.min.css";
import "admin-lte/dist/css/skins/_all-skins.min.css";

// ✅ jQuery load হওয়ার পর Bootstrap ইম্পোর্ট করুন
Promise.resolve().then(() => {
  import("bootstrap/dist/js/bootstrap.min.js");
  import("admin-lte/dist/js/adminlte.min.js");
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
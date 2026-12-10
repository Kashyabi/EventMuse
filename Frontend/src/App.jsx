import Home from "./pages/Home";
import Layout from "./components/layout/Layout";
import { Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>       
      </Route>
    </Routes>
  );
}
import { Route, Routes } from "react-router-dom";
import { Login } from "./page/Login";
import { Main } from "./page/Main";
import { Detail } from "./page/Detail";
import './index.css';
export function App() {
  return(
    <Routes>
      <Route path="/" element={<Login />}/>
      <Route path="/main/:key" element={<Main />}/>
      <Route path="/detail/:id" element={<Detail />}/>
    </Routes>
  )
}
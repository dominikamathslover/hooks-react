import "./App.css";
import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import Home from "./components/Home";
import Timer from "./components/Timer";
import Counter from "./components/Counter";
import Greeting from "./components/Greeting";
import ToDoList from "./components/ToDoList";
import Login from "./components/Login";
import Number from "./components/Number";
import ReducerCounter from "./components/ReducerCounter";
import ShowHide from "./components/ShowHide";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/number" element={<Number />} />
          <Route path="/setInterval" element={<Timer />} />
          <Route path="/calculator" element={<Counter />} />
          <Route path="/greeting" element={<Greeting />} />
          <Route path="/to-do-list" element={<ToDoList />} />
          <Route path="/count-reducer" element={<ReducerCounter />} />
          <Route path="/show-hide" element={<ShowHide />} />
          <Route path="/log-form" element={<Login />} />
          <Route path="/next" />
        </Route>
      </Routes>
    </>
  );
}

export default App;

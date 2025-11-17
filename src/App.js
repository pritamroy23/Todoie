import React from "react";
import Header from "./components/header";
import Todoitems from "./components/todoitems";
import Button from "./components/button";
import "./style.css";
const App = () =>
{
  // when we return multiple elements , we return inside paranthesis
  return (
    <div className="main-container">
      <Header/>
      <ul className="todo-items">
        <Todoitems/>
        <Todoitems/>
        <Todoitems/>
        <Todoitems/>
      </ul>
      <Button/>
    </div>
  );
};
export default App;
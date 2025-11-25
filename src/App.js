import React from "react";
import Header from "./components/header";
import Todoitems from "./components/todoitems";
import Button from "./components/button";
import CounterComponent from "./components/countercomponent";
import "./style.css";

const App = () =>
{
  // when we return multiple elements , we return inside paranthesis
  return (
    <div className="main-container">
      <CounterComponent/>
      <Header heading= "todoiee"/>
      <ul className="todo-items">
        <Todoitems text="eat" completed = "true"/>
        <Todoitems text="sleep"/>
        <Todoitems text="code"/>
        <Todoitems text="running"/>
      </ul>
      <Button/>
    </div>
  );
};
export default App;
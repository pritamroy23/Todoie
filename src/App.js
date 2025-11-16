import React from 'react';
import Header from './components/header';
import TodoItems from './components/todoitems';

const App = () =>
{
  // when we return multiple elements , we return inside paranthesis
  return (
    <div>
      <Header />
      <TodoItems />
    </div>
  );
};
export default App;
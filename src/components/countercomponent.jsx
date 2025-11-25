import React from 'react';
import {useState} from 'react';
const CounterComponent = () => {
    const [count, SetCount] = useState(0);
    
    
    return(
        <div>
            <p>count is {count}</p>
            <p>value is {count %2 === 0 ? 'even':'odd'}</p>
            <button onClick={ ()=> SetCount(count+1)}>increment</button>
            <button onClick={ ()=> SetCount(count-1)}>decrement</button>
            
        </div>

    );

}
export default CounterComponent;
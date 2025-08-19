import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]); 

  
  const updateCount = (newCount) => {
    setCount(newCount);
    setHistory((prev) => [...prev, newCount]); 
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => updateCount(count - 1)}>Decrease</button>
      <button onClick={() => updateCount(count + 1)}>Increase</button>
      <button onClick={() => updateCount(0)}>Reset</button>

      {/* display history */}
      <h3>History:</h3>
      <ul>
        {history.map((value, index) => (
          <li key={index}>{value}</li>
        ))}
      </ul>
    </div>
  );
}

export default Counter;

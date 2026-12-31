import React from 'react';

function App() {
  return (
    <div>
      <button type='button' className='btn'
        onClick={(e) => e.target.nextElementSibling.textContent = 'Hello World'}>Hello world</button>
      <h1></h1>
    </div>
  );
}

export default App;
import { useState } from 'react';
import './App.css';
import FlashcardComp from './FlashcardComp';

function App() {
  const [count, setCount] = useState(0)

  return (
    <body>
      <FlashcardComp></FlashcardComp>
    </body>
  );
}

export default App;

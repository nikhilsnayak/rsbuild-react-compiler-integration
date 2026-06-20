import { useRef } from 'react';
import './App.css';

const App = () => {
  const ref = useRef(1)
  return (
    <div className="content">
      <h1>Rsbuild with React</h1>
      <p>Start building amazing things with Rsbuild. ${ref.current}</p>
    </div>
  );
};

export default App;

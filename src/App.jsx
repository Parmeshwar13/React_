import './App.css'
import React from "react";


// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
import Increament from './pages/USESTATE';
import FORM from './pages/FORM';
function App(){
  const fruits = ['Apple', 'Banana', 'Cherry'];

  const listItems = [];
  for (let i = 0; i < fruits.length; i++) {
    listItems.push(<li key={i}>{fruits[i]}</li>);

    
  }
  const element = React.createElement(
    "div",
    { className: "container" },
    React.createElement("h1", null, "Heading"),
    React.createElement("p", null, "This is a paragraph")
  );
  return (<div>
  <h2>List using Loop</h2>
  <ul>{listItems}</ul>
  <h2>List using Map</h2>
  <ul>{
    fruits.map((item,index)=>(<li key={index}>{item}</li>))
    }</ul>
  {element}
  <Increament/> <br/>
  <FORM/>
  </div>
  
  );
}


  


export default App;

import Counter from "./counter-practice/counter";

function App() {
  return (
    <div>
      <Counter />
    </div>
  );
}
export default App;

// import {useState} from "react";
// import Child1 from "./child1";
// import Child2 from "./child2";
// function App(){
//   const[name, setName]= useState("sakshi");
//   return(
//     <div>
//     <h1>STate Lifting up</h1>
//     <Child1 name={name} setName={setName}></Child1>
//     <Child2 name={name}></Child2>
    
//   </div>
//   );

// }

// export default App;
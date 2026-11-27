import "./counter.css";
import{useState} from "react";

function Counter(){
    const[count, setCount] = useState(0);
    return(
        <div className="counter-container">
            <h1 className="heading">My Counter</h1>
            <p className="number">{count}</p>
            <button className="inc-btn" onClick={() =>setCount(count+1)}>
                Increase
                </button>
            <button className="res-btn" onClick={() =>setCount(0)}>
                Reset
                </button>
                <button className="dec-btn" onClick={() =>setCount(count-1)}>
                Decrease
                </button>

        </div>
    );
}
export default Counter;
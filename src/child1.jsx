function Child1({name, setName}){
    return(
        <div>
            <input type="text"
            value={name}
            onChange={(e) =>setName(e.target.value)}>

            </input>
        </div>
    );
}
export default Child1;
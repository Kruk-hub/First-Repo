import { useState } from "react";
function GuestBook(){
        const[waves, setWaves] = useState(0);
        const[name, setName] = useState("");
        let greeting = "Hello, Visitor";
        if (name != ""){
            greeting = "Hi, " + name  + " Thank You For Visiting my Portfolio :)";

        }
    return(
        <main>
            <h1>GuestBook</h1>
            <p>Hello, Thanks For Dropping By, Say hi before you go</p>
            <div className = "card">
                <button onClick={() => setWaves(waves + 1)}>👋 wave on me please!</button>
            </div>
                <p>Total Guest Wave: {waves}</p>

            <div className="card">
                <label>Your Name</label>
                <input 
                type="name"
                value = {name}
                onChange={(e) => setName(e.target.value)}
                 />
                 <p>{greeting}</p>    
            </div>    
        </main>
       

    );
}

export default GuestBook;
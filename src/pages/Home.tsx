import { Link } from "react-router-dom";

function Home(){

    return(
        <main>
            <p>hallo, Sonder</p>
            <h1> Sir batac</h1>
            <h2>BSIT Student</h2>

            <p>
                I dont know anything about Programming
            </p>
            <Link to = "/projects">Welcome to Secret Shop Project</Link>
        </main>

    );

}
    export default Home;
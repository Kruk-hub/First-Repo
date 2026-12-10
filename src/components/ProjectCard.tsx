import { useState } from "react";

type ProjectCardProps = {

    title : string;
    description : string;
    tech : string;

};

function ProjectCard({title, description, tech}: ProjectCardProps){
    const[like, setLikes] = useState(0);

    return (
        <div className ="card">
            <h3>{title}</h3>
            <p>{description}</p>
            <small>{tech}</small>
            <p>
                <button onClick={() => setLikes(like + 1)}>💙 {like}</button>
            </p>
        </div>
    );

}

export default ProjectCard;
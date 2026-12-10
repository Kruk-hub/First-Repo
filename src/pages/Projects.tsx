import ProjectCard from "../components/ProjectCard";

function Projects(){
    return(
        <main>
            <h1>Projects</h1>
            
            <ProjectCard 
            title = "Enroll Sys"
            description = "Student can sign up and enroll"
            tech = "React, Tailwind, Css"
            />
            <ProjectCard 
            title = "tracking Sys"
            description = "track the task"
            tech = "React, Tailwind, Css"
            />
            <ProjectCard 
            title = "Weather App"
            description = "Weather Weather Lang -kuya kim"
            tech = "React, Tailwind, Css"
            />
        </main>
    );

}
export default Projects;
import { Carousel } from "../modules/Carousel";
import  projectData from "../assets/projectData.json";

export function Projects() {
  return (
    <div>
      <h1>Projects</h1>
      <p>Here are some of my projects</p>
      <Carousel data={projectData}/>
    </div>
  );
}

export default Projects;
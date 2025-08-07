import React, { useEffect } from "react";
import ProjectCard from "../components/projectcard";

const Projects = () => {
    const [repos, setRepos] = React.useState([]);

    useEffect(() => {
        fetch('https://api.github.com/users/username/repos')
            .then(response => response.json())
            .then(data => setRepos(data))
            .catch(error => console.error('Error fetching repos:', error));
    }, []);

    return (
        <div style={{ padding: '2rem' }}>
            <h1>My Projects</h1>
            {repos.length > 0 ? (
                <p>Loading....</p>
            ) : (    
                repos.map(repo => (
                    <ProjectCard
                        key={repo.id}
                        name={repo.name}
                        description={repo.description}
                        url={repo.html_url}
                    />
                ))
            ) : (
                <p>No projects available.</p>
            )}
        </div>
    );
};

export default Projects;
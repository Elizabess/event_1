import React from 'react';

const ProjectList = ({ projects }) => {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap' }}>
      {projects.map((project) => (
        <div key={project.id} style={{ margin: '10px' }}>
          <img 
            src={project.img} 
            alt={project.title} 
            style={{ width: '200px', height: 'auto' }} 
          />
        </div>
      ))}
    </div>
  );
};

export default ProjectList;

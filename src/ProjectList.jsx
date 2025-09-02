import React from 'react';

const ProjectList = ({ projects }) => {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap' }}>
      {projects.map((project, index) => (
        <div key={index} style={{ margin: '10px' }}>
          <img src={project.img} alt={Project `${index}`} style={{ width: '200px', height: 'auto' }} />
        </div>
      ))}
    </div>
  );
};

export default ProjectList;

import React from 'react';
import './Card.css'; // for styling
import { NavLink } from 'react-router-dom';

const Card = ({ title, image, description, id}) => {
  return (
    <div className="card">
      {image && <img src={image} alt={title} className="card-image" />}
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        <NavLink to={`/home/${id}`}>
          <button className="details-button">See Details</button>
        </NavLink>
        
      </div>
    </div>
  );
};

export default Card;

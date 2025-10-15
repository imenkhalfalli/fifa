// src/Player.js
import React from 'react';

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
function Player({ nom, equipe, nationalite, numeroMaillot, age, imageUrl }) {
  return (
    <Card style={{ width: '18rem', margin: '10px' }}>
      <Card.Img variant="top" src={imageUrl} alt={nom} />
      <Card.Body>
        <Card.Title>{nom}</Card.Title>
        <Card.Text className='des'>
          <strong className='text'>Équipe:</strong> {equipe} <br />
          <strong>Nationalité:</strong> {nationalite} <br />
          <strong>Numéro de maillot:</strong> {numeroMaillot} <br />
          <strong>Âge:</strong> {age}
        </Card.Text>
        <Button className='btn' variant="primary">Voir Profil</Button>
      </Card.Body>
    </Card>


  );
}

// Props par défaut
Player.defaultProps = {
  nom: "Joueur Inconnu",
  equipe: "Équipe inconnue",
  nationalite: "Nationalité inconnue",
  numeroMaillot: "-",
  age: "-",
  imageUrl: "https://via.placeholder.com/286x180?text=No+Image"
};

export default Player;

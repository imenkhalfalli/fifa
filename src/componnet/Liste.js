// src/PlayersList.js
import React from 'react';
import Player from './Player';
import players from './Players';

function Liste() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
      {players.map((player, index) => (
        <Player key={index} {...player} />
      ))}
    </div>
  );
}

export default Liste;


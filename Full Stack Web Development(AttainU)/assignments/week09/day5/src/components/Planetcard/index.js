import React, { Component } from 'react';

function PlanetCard(props) {
    return (
        <div style={{
            width: '24%', margin: '0.5%', 
            padding: '2rem', display: 'inline-block', border:'solid 1px black'}}>
            <div>Name: <span>{props.planet.name}</span></div>
            <div>Climate: <span>{props.planet.climate}</span></div>
            <div>Terrain: <span>{props.planet.terrain}</span></div>
        </div>
    )
}

export default PlanetCard;
import React from "react";

const players = [
    { id: 1, name: "Lamine Yamal", position: "Forward", age: 16 },
    { id: 2, name: "Gavi", position: "Midfielder", age: 19 },
    { id: 3, name: "Pau Cubarsí", position: "Defender", age: 17 }
];

const BarcaTeam = () => {
    return players?.map(({ id, name, position, age }) => (
        <React.Fragment key={id}>
            <h3>Player name: {name}</h3>
            <p>Position: {position}</p>
            <p>Age: {age}</p>
        </React.Fragment>
    ))
}

export default BarcaTeam;
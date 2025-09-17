import React from "react"; 

function Show({ stockage, taille, couleur }) {
    return (
        <div className="show-specs">
            {stockage && <div>Stockage: {stockage}</div>}
            {taille && <div>Taille: {taille}</div>}
            {couleur && <div>Couleur: {couleur}</div>}
        </div>
    );
}
export default Show;
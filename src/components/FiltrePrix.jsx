import React from 'react';

const FiltrePrix = ({prixMin,prixMax,setPrixMin,setPrixMax,produitsFiltres}) => {
    const gererChangementPrixMin = (e) => {
        setPrixMin(parseInt(e.target.value));
    };

    const gererChangementPrixMax = (e) => {
        setPrixMax(parseInt(e.target.value));
    };

    return (
        <div className="section-filtre">
            <h2 className="titre-filtre">Produits filtrés par prix</h2>

            <div className="controles-prix">
                <label className="etiquette-prix">
                    Prix: $
                    <input type="number" value={prixMin} onChange={gererChangementPrixMin} className="champ-prix" min="0" max="999"
                    />
                </label>

                <span className="separateur-prix"> - </span>

                <label className="etiquette-prix">
                    $
                    <input type="number" value={prixMax} onChange={gererChangementPrixMax} className="champ-prix" min="0" max="999"/>
                </label>
            </div>

            <div className="resultats-filtre">
                {produitsFiltres.map((produit) => (
                    <div key={produit.id} className="ligne-resultat">
                        {produit.nom}— coût ${produit.prix}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FiltrePrix;

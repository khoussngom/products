    import React, { useState } from 'react';
    import 'boxicons/css/boxicons.min.css';
import Show from './Show';

const CarteProduit = ({ produit, setQuantiteDisponible }) => {
    const [estFavori, setEstFavori] = useState(false);
    const [disabled,setDisabled]=useState(false);

    const basculerFavori = () => {
        setEstFavori(!estFavori);
    };

    const basculerDisabled = () => {
        setDisabled(!disabled);
    }

    const gererAchat = () => {
        if (produit.disponible && produit.quantiteDisponible > 0) {
            setQuantiteDisponible(produit.id, produit.quantiteDisponible - 1);
        }
    };

    const gererAchatDouble = () => {
        if (produit.disponible && produit.quantiteDisponible >= 2) {
            setQuantiteDisponible(produit.id, produit.quantiteDisponible - 2);
        }
    };        return (
            <div className={`carte-produit ${!produit.disponible ? 'indisponible' : ''}`}>
                <div className="en-tete-carte">
                    <button className={`bouton-favori ${estFavori ? 'actif' : ''}`} onClick={basculerFavori}>
                        <i className={`bx ${estFavori ? 'bxs-heart' : 'bx-heart'}`}></i>
                    </button>
                </div>

                <div className="contenu-produit">
                    <h2 className="nom-produit">{produit.nom}</h2>

                    <div className="image-produit">
                        <img
                            src={produit.image}
                            alt={produit.nom}
                            className="image-produit-img"
                        />
                    </div>

                    <div className="details-produit">
                        <div className="specification">
                            Spécification:
                            <button className="bouton-specification" onClick={basculerDisabled}>{!disabled ? 'show' : 'hide'}</button>
                            {disabled && <Show
                                stockage={produit.stockage}
                                taille={produit.taille}
                                couleur={produit.couleur}
                            />}
                        </div>

                        <div className="statut-disponibilite">
                            {produit.disponible ? 
                            (<span className="disponible"> {produit.quantiteDisponible} articles disponibles</span>) 
                            :
                            (<span className="non-disponible">Non disponible</span>)}
                        </div>

                        <div className="prix">
                            Prix: ${produit.prix}
                        </div>

                        <div className="actions-produit">
                            <button 
                                className={`bouton-achat ${!produit.disponible || produit.quantiteDisponible === 0 ? 'desactive' : ''}`} 
                                onClick={gererAchat} 
                                disabled={!produit.disponible || produit.quantiteDisponible === 0}
                            >
                                Acheter
                            </button>
                            {produit.disponible && produit.quantiteDisponible >= 2 && (
                                <button className="bouton-achat-double" onClick={gererAchatDouble}>
                                    Acheter 2
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    export default CarteProduit;

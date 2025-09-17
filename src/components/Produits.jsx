import React, { useState } from 'react';
import CarteProduit from './CarteProduit.jsx';
import FiltrePrix from './FiltrePrix.jsx';
import './Produits.css';

const Produits = () => {
    const [prixMin, setPrixMin] = useState(0);
    const [prixMax, setPrixMax] = useState(999);

    const [listeProduits, setListeProduits] = useState([
        {
            id: 1,
            nom: "iPhone 15 Pro",
            prix: 999,
            disponible: true,
            quantiteDisponible: 10,
            specification: "show",
            image: "/phone.png",
            stockage: "256GB",
            couleur: "Silver"
        },
        {
            id: 2,
            nom: "AirPods Pro 2",
            prix: 249,
            disponible: false,
            quantiteDisponible: 0,
            specification: "show",
            image: "/airpod.png",
            stockage: "N/A",
            couleur: "White"
        },
        {
            id: 3,
            nom: "Apple Watch 9",
            prix: 399,
            disponible: true,
            quantiteDisponible: 6,
            specification: "show",
            image: "/watch.png",
            taille: "41mm",
            couleur: "Black",
            stockage: "128GB"
        }
    ]);

    const setQuantiteDisponible = (id, nouvelleQuantite) => {
        setListeProduits(prevProduits =>
            prevProduits.map(produit =>
                produit.id === id
                    ? {
                        ...produit,
                        quantiteDisponible: Math.max(0, nouvelleQuantite),
                        disponible: nouvelleQuantite > 0
                    }
                    : produit
            )
        );
    };

    const produitsFiltres = listeProduits.filter(
        produit => produit.prix >= prixMin && produit.prix <= prixMax
    );

    return (
        <div className="conteneur-produits">
            <h1 className="titre-principal">Produits</h1>

            <div className="grille-produits">
                {listeProduits.map(produit => (
                    <CarteProduit 
                        key={produit.id} 
                        produit={produit}
                        setQuantiteDisponible={setQuantiteDisponible}
                    />
                ))}
            </div>

            <FiltrePrix
                prixMin={prixMin}
                prixMax={prixMax}
                setPrixMin={setPrixMin}
                setPrixMax={setPrixMax}
                produitsFiltres={produitsFiltres}
            />
        </div>
    );
};

export default Produits;
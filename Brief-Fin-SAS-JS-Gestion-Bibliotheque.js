const prompt = require("prompt-sync")();

// TABLEAUX GLOBAUX 
let livres = [];
let abonnes = [];
let emprunts = [];

// 1. GESTION DES LIVRES:
function IntroduireUnLivre() {
    const Id_livre = parseInt(prompt("Entrez l'ID du livre : "));
    const Titre = prompt("Entrez le titre du livre : ");
    const Auteur = prompt("Entrez l'auteur du livre : ");
    const AnneeDePublication = parseInt(prompt("Entrez l'année de publication du livre : "));
    const Disponible = true;

    const livre = {
        Id_livre: Id_livre,
        Titre: Titre,
        Auteur: Auteur,
        AnneeDePublication: AnneeDePublication,
        Disponible: Disponible
    };
    return livre;
}

function AjouterLivres() {
    const nbrLivres = parseInt(prompt("Entrez le nombre de livres à ajouter : "));
    for (let i = 0; i < nbrLivres; i++) {
        console.log("\nLivre", i + 1, ":");
        const livre = IntroduireUnLivre();
        livres.push(livre);
    }
    console.log("Livres ajoutés avec succès !");
}

function AfficherLivres() {
    if (livres.length === 0) {
        console.log("Aucun livre disponible.");
        return;
    }
    for (let i = 0; i < livres.length; i++) {
        console.log("\nLivre", i + 1, ":");
        console.log("ID :", livres[i].Id_livre);
        console.log("Titre :", livres[i].Titre);
        console.log("Auteur :", livres[i].Auteur);
        console.log("Année :", livres[i].AnneeDePublication);
        console.log("Disponible :", livres[i].Disponible ? "Oui" : "Non");
    }
}

// TRI DES LIVRES :
function TrierLivresParTitreAscendant(){
        let t = [];
        for (let i = 0; i < livres.length -1 ; i++) {
            for (let j = i+1; j < livres.length; j++) {
                  if (livres[i].Titre > livres[j].Titre ) {
                    const temp = livres[i] ;
                    livres[i] = livres[j] ;
                    livres[j] =temp ;

                  }
                
            }
            
        }
        t = livres ;
        console.log(t);
    }

    function TrierLivresParTitreDescendant(){
        let b= [];
        for (let i = 0; i < livres.length -1 ; i++) {
           for (let j = i+1; j < livres.length; j++) {
            if (livres[i].Titre < livres[j].Titre) {
                let temp = livres[i];
                livres[i] = livres[j] ;
                livres[j] = temp;
            }
            
           }
            
        }
        b=livres ;
        console.log(b);
    }

    function TrierLivresParAnneeAscendant(){
        let t = [];

        for (let i = 0; i < livres.length -1; i++) {
             for (let j = i+1 ; j < livres.length; j++) {
                if(livres[i].AnneeDePublication > livres[j].AnneeDePublication ){
                        let temp = livres[i];
                        livres[i] = livres[j];
                        livres[j] = temp ;
                }
             }
            
        }
        t = livres ;
        console.log(t);
    }

function AfficherLivresDisponibles() {
    let trouve = false;
    for (let i = 0; i < livres.length; i++) {
        if (livres[i].Disponible === true) {
            console.log("\nLivre disponible :", livres[i].Titre, "-", livres[i].Auteur);
            trouve = true;
        }
    }
    if (!trouve) {
        console.log("Aucun livre disponible.");
    }
}

function RechercherLivreParID() {
    const id = parseInt(prompt("Entrez l'ID du livre à rechercher : "));
    let trouve = false;
    for (let i = 0; i < livres.length; i++) {
        if (livres[i].Id_livre === id) {
            console.log("\nLivre trouvé !");
            console.log("Titre :", livres[i].Titre);
            console.log("Auteur :", livres[i].Auteur);
            console.log("Année :", livres[i].AnneeDePublication);
            console.log("Disponible :", livres[i].Disponible);
            trouve = true;
        }
    }
    if (!trouve) {
        console.log("Aucun livre avec cet ID.");
    }
}

// 2. GESTION DES ABONNES :
function AjouterAbonne() {
    const ID = parseInt(prompt("Entrez l'ID de l'abonné : "));
    const Nom = prompt("Entrez le nom de l'abonné : ");
    const Prenom = prompt("Entrez le prénom de l'abonné : ");
    const Email = prompt("Entrez l'email de l'abonné : ");

    const abonne = {
        ID: ID,
        Nom: Nom,
        Prenom: Prenom,
        Email: Email
    };

    abonnes.push(abonne);
    console.log("Abonné ajouté avec succès !");
}

function AfficherAbonnes() {
    if (abonnes.length === 0) {
        console.log("Aucun abonné à afficher.");
        return;
    }

    for (let i = 0; i < abonnes.length; i++) {
        console.log("\nAbonné", i + 1);
        console.log("ID :", abonnes[i].ID);
        console.log("Nom :", abonnes[i].Nom);
        console.log("Prénom :", abonnes[i].Prenom);
        console.log("Email :", abonnes[i].Email);
    }
}

// 3. GESTION DES EMPRUNTS :
function EnregistrerEmprunt() {
    const Id_livre = parseInt(prompt("Entrez l'ID du livre à emprunter : "));
    const ID = parseInt(prompt("Entrez l'ID de l'abonné : "));

    let livreTrouve = null;
    for (let i = 0; i < livres.length; i++) {
        if (livres[i].Id_livre === Id_livre) {
            livreTrouve = livres[i];
            break;
        }
    }

    if (livreTrouve === null) {
        console.log("Livre non trouvé.");
        return;
    }

    if (livreTrouve.Disponible === false) {
        console.log("Le livre n'est pas disponible pour emprunt.");
        return;
    }

    let abonneTrouve = null;
    for (let i = 0; i < abonnes.length; i++) {
        if (abonnes[i].ID === ID) {
            abonneTrouve = abonnes[i];
            break;
        }
    }

    if (abonneTrouve === null) {
        console.log("Abonné non trouvé.");
        return;
    }

    const dateEmprunt = prompt("Entrez la date d'emprunt : ");

    const emprunt = {
        Id_livre: Id_livre,
        IDabonnee: ID,
        dateEmprunt: dateEmprunt
    };

    emprunts.push(emprunt);
    livreTrouve.Disponible = false;
    console.log("Emprunt enregistré avec succès !");
}

function EnregistrerRetour() {
    const Id_livre = parseInt(prompt("Entrez l'ID du livre retourné : "));
    const IDabonnee = parseInt(prompt("Entrez l'ID de l'abonné : "));

    let empruntIndex = -1;
    for (let i = 0; i < emprunts.length; i++) {
        if (emprunts[i].Id_livre === Id_livre && emprunts[i].IDabonnee === IDabonnee) {
            empruntIndex = i;
            break;
        }
    }

    if (empruntIndex === -1) {
        console.log("Aucun emprunt trouvé pour ces informations.");
        return;
    }

    emprunts.splice(empruntIndex, 1);

    for (let i = 0; i < livres.length; i++) {
        if (livres[i].Id_livre === Id_livre) {
            livres[i].Disponible = true;
            break;
        }
    }

    console.log("Retour enregistré avec succès !");
}

function AfficherEmpruntsParAbonne() {
    const IDabonnee = parseInt(prompt("Entrez l'ID de l'abonné : "));
    let trouve = false;

    for (let i = 0; i < emprunts.length; i++) {
        if (emprunts[i].IDabonnee === IDabonnee) {
            for (let j = 0; j < livres.length; j++) {
                if (livres[j].Id_livre === emprunts[i].Id_livre) {
                    console.log("\nLivre emprunté :");
                    console.log("Titre :", livres[j].Titre);
                    console.log("Auteur :", livres[j].Auteur);
                    console.log("Année :", livres[j].AnneeDePublication);
                    trouve = true;
                }
            }
        }
    }

    if (!trouve) {
        console.log("Cet abonné n’a emprunté aucun livre.");
    }
}

// 4. MENUS PRINCIPAUX :
function menuPrincipal() {
    console.log("\n=== MENU PRINCIPAL ===");
    console.log("1. Introduire un livre");
    console.log("2. Ajouter plusieurs livres");
    console.log("3. Opérations sur les livres");
    console.log("4. Gestion des abonnés");
    console.log("5. Gestion des emprunts");
    console.log("6. Quitter l'application");
}

function menuLivres() {
    console.log("\n=== MENU LIVRES ===");
    console.log("1. Afficher tous les livres");
    console.log("2. Trier les livres par titre (ascendant)");
    console.log("3. Trier les livres par titre (descendant)");
    console.log("4. Trier les livres par année de publication");
    console.log("5. Afficher uniquement les livres disponibles");
    console.log("6. Rechercher un livre par ID");
    console.log("7. Retour au menu principal");

    const choix = prompt("Choisissez une option : ");

    switch (choix) {
        case "1": AfficherLivres(); break;
        case "2": TrierLivresParTitreAscendant(); break;
        case "3": TrierLivresParTitreDescendant(); break;
        case "4": TrierLivresParAnneeAscendant(); break;
        case "5": AfficherLivresDisponibles(); break;
        case "6": RechercherLivreParID(); break;
        case "7": return;
        default: console.log("Choix invalide.");
    }
    menuLivres();
}

// 5. PROGRAMME PRINCIPAL :
function main() {
    let continuer = true;
    while (continuer) {
        menuPrincipal();
        const choix = prompt("Choisissez une option : ");
        switch (choix) {
            case "1":
                const livre = IntroduireUnLivre();
                livres.push(livre);
                console.log("Livre ajouté.");
                break;
            case "2": AjouterLivres(); break;
            case "3": menuLivres(); break;
            case "4":
                console.log("\n--- Gestion des abonnés ---");
                console.log("1. Ajouter un abonné");
                console.log("2. Afficher tous les abonnés");
                console.log("3. Retour au menu principal");
                const choixAb = prompt("Choisissez une option : ");
                if (choixAb === "1") AjouterAbonne();
                else if (choixAb === "2") AfficherAbonnes();
                break;
            case "5":
                console.log("\n--- Gestion des emprunts ---");
                console.log("1. Enregistrer un emprunt");
                console.log("2. Enregistrer un retour");
                console.log("3. Afficher les emprunts d’un abonné");
                console.log("4. Retour au menu principal");
                const choixEm = prompt("Choisissez une option : ");
                if (choixEm === "1") EnregistrerEmprunt();
                else if (choixEm === "2") EnregistrerRetour();
                else if (choixEm === "3") AfficherEmpruntsParAbonne();
                break;
            case "6":
                continuer = false;
                console.log("Au revoir !");
                break;
            default:
                console.log("Choix invalide.");
        }
    }
}


main();

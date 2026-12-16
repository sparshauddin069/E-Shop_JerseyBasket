// Panier local : aucune commande réelle
const clePanier = "jerseyvault_panier";
const euro = prix => prix.toLocaleString("fr-FR", {style: "currency", currency: "EUR"});
const element = id => document.getElementById(id);

function existe(id) {
    return typeof id === "string" && Object.hasOwn(produits, id);
}

function lirePanier() {
    try {
        const panier = JSON.parse(localStorage.getItem(clePanier) || "[]");
        if (!Array.isArray(panier)) return [];
        return panier.filter(a => a && existe(a.id) &&
            produits[a.id].tailles.includes(a.taille) &&
            Number.isInteger(a.quantite) && a.quantite >= 1 && a.quantite <= 10);
    } catch (erreur) {
        return [];
    }
}

function sauvegarder(panier) {
    try {
        localStorage.setItem(clePanier, JSON.stringify(panier));
        return true;
    } catch (erreur) {
        return false;
    }
}

function afficherProduit() {
    const form = element("form-produit");
    if (!form) return;
    const id = new URLSearchParams(location.search).get("id");
    if (!existe(id)) {
        element("fiche-produit").hidden = true;
        element("erreur-produit").textContent = "Produit introuvable.";
        return;
    }
    const p = produits[id];
    element("image-produit").src = p.image;
    element("image-produit").alt = p.nom;
    element("nom-produit").textContent = p.nom;
    element("description-produit").textContent = p.description;
    element("prix-produit").textContent = euro(p.prix);
    element("ancien-prix").textContent = euro(p.ancienPrix);
    for (const taille of p.tailles) {
        const option = document.createElement("option");
        option.value = taille;
        option.textContent = taille;
        element("taille").append(option);
    }
    form.addEventListener("submit", event => {
        event.preventDefault();
        const taille = element("taille").value;
        const quantite = Number(element("quantite").value);
        const message = element("message-produit");
        if (!p.tailles.includes(taille) || !Number.isInteger(quantite) || quantite < 1 || quantite > 10) {
            message.textContent = "Choisissez une taille et une quantité valides.";
            return;
        }
        const panier = lirePanier();
        const article = panier.find(a => a.id === id && a.taille === taille);
        if (article) {
            if (article.quantite + quantite > 10) {
                message.textContent = "Maximum 10 exemplaires par taille.";
                return;
            }
            article.quantite += quantite;
        } else {
            panier.push({id, taille, quantite});
        }
        message.textContent = sauvegarder(panier) ? "Maillot ajouté au panier !" : "Stockage indisponible.";
    });
}

// Création des éléments sans innerHTML
function creer(tag, texte, classe) {
    const bloc = document.createElement(tag);
    bloc.textContent = texte || "";
    bloc.className = classe || "";
    return bloc;
}

function afficherPanier() {
    const liste = element("liste-panier");
    if (!liste) return;
    const panier = lirePanier();
    liste.textContent = "";
    let total = 0;
    let nombre = 0;
    if (!panier.length) liste.textContent = "Votre panier est vide.";
    panier.forEach((a, index) => {
        const p = produits[a.id];
        total += p.prix * a.quantite;
        nombre += a.quantite;
        const bloc = creer("article", "", "ligne-panier d-flex flex-wrap gap-3 align-items-center");
        const image = creer("img", "", "photo-panier");
        image.src = p.image;
        image.alt = p.nom;
        image.width = 100;
        const infos = creer("div", "", "flex-grow-1");
        infos.append(creer("h2", p.nom, "h5"), creer("p", "Taille : " + a.taille), creer("p", euro(p.prix) + " / unité"));
        const label = creer("label", "Quantité : ");
        label.htmlFor = "q-" + index;
        const q = creer("input", "", "form-control quantite-panier mb-2");
        q.id = label.htmlFor;
        q.type = "number";
        q.min = 1;
        q.max = 10;
        q.value = a.quantite;
        q.addEventListener("change", () => {
            const n = Number(q.value);
            if (Number.isInteger(n) && n >= 1 && n <= 10) {
                a.quantite = n;
                if (!sauvegarder(panier)) alert("Stockage indisponible.");
            }
            afficherPanier();
        });
        const supprimer = creer("button", "Supprimer", "btn btn-outline-danger btn-sm");
        supprimer.type = "button";
        supprimer.addEventListener("click", () => {
            panier.splice(index, 1);
            if (!sauvegarder(panier)) alert("Stockage indisponible.");
            afficherPanier();
        });
        infos.append(label, q, creer("p", "Sous-total : " + euro(p.prix * a.quantite)), supprimer);
        bloc.append(image, infos);
        liste.append(bloc);
    });
    element("nombre-articles").textContent = nombre;
    element("total-panier").textContent = euro(total);
    element("paiement").disabled = !panier.length;
    element("vider-panier").disabled = !panier.length;
    element("message-panier").textContent = "";
}

if (element("vider-panier")) {
    element("vider-panier").addEventListener("click", () => {
        if (confirm("Vider le panier ?")) {
            if (!sauvegarder([])) alert("Stockage indisponible.");
            afficherPanier();
        }
    });
    element("paiement").addEventListener("click", () => {
        element("message-panier").textContent = "Simulation uniquement : aucun paiement réel.";
    });
}
afficherProduit();
afficherPanier();

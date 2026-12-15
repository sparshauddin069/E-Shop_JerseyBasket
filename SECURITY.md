
# Politique de sécurité - JerseyVault

## 1. Présentation du projet

JerseyVault est un site vitrine fictif spécialisé
dans la vente de maillots de basketball.

Ce projet est réalisé par quatre étudiants
en première année de BTS SIO option SLAM.

Le site est entièrement Front-End et utilise :

- HTML5
- CSS3
- Bootstrap
- JavaScript pour la sécurité du formulaire

Le site ne possède aucun Back-End,
aucune base de données et aucun paiement réel.

## 2. Objectifs de cybersécurité

Notre objectif est de respecter les bonnes pratiques
de cybersécurité adaptées à un site statique.

Nous prenons en compte trois critères de sécurité :

- Confidentialité : protéger les informations personnelles.
- Intégrité : préserver le contenu et le code du site.
- Disponibilité : permettre aux utilisateurs d'accéder au site.

## 3. Mesures de sécurité

### 3.1. Validation du formulaire

Le fichier js/securite.js permet de :

- Vérifier les champs obligatoires.
- Vérifier le format de l'adresse email.
- Limiter le nombre de caractères.
- Contrôler les informations saisies.
- Empêcher l'envoi réel du formulaire.

Le formulaire est uniquement une simulation.

### 3.2. Protection contre les injections XSS

Nous utilisons la propriété textContent en JavaScript
pour afficher les messages du formulaire.

Cette méthode permet d'afficher du texte
sans l'interpréter comme du code HTML.

Elle contribue à limiter les risques d'injection XSS
dans les messages affichés.

### 3.3. Content Security Policy (CSP)

La CSP est une politique de sécurité qui permet
de contrôler les ressources autorisées sur le site.

Elle permet notamment de :

- Limiter les scripts autorisés.
- Limiter les ressources externes.
- Réduire certains risques d'injection de code.
- Bloquer la soumission réelle du formulaire.

### 3.4. Protection des données personnelles

Notre site ne collecte pas volontairement
les données saisies dans le formulaire.

- Aucun stockage des informations saisies.
- Aucun compte utilisateur.
- Aucun mot de passe demandé.
- Aucune information bancaire demandée.
- Aucun envoi réel du formulaire.
- Aucun paiement réel.

### 3.5. Sécurité des ressources

Bootstrap est intégré directement dans le projet.

Cela permet de limiter les dépendances
aux ressources externes.

Les fichiers HTML, CSS et JavaScript sont séparés
pour faciliter la lecture et la maintenance du code.

Aucune information confidentielle ne doit être
présente dans le code source.

## 4. Risques et protections

| Risque | Protection |
| --- | --- |
| Injection XSS | textContent et CSP |
| Saisie incorrecte | Validation du formulaire |
| Saisie trop longue | Limitation des caractères |
| Fuite des données saisies | Aucun stockage ni envoi |
| Ressource externe malveillante | CSP et Bootstrap local |
| Modification non autorisée | Gestion des accès GitHub |

## 5. Sécurité du travail collaboratif

Nous utilisons GitHub pour organiser notre code.

Chaque étudiant travaille sur sa propre branche :

- accueil
- catalogue
- panier
- contact-securite

La branche main contient la version finale du site.

Les bonnes pratiques à respecter sont :

- Vérifier le code avant chaque merge.
- Utiliser des Pull Requests.
- Ne pas partager les mots de passe GitHub.
- Activer la double authentification.
- Ne pas publier d'informations confidentielles.
- Vérifier les modifications des autres membres.

## 6. Tests de sécurité

Avant la publication du site, nous devons :

- Tester les champs obligatoires du formulaire.
- Tester les adresses email incorrectes.
- Vérifier les limites de caractères.
- Vérifier que le formulaire ne transmet aucune donnée.
- Vérifier les erreurs dans la console du navigateur.
- Vérifier le fonctionnement de la CSP.
- Vérifier les liens et les ressources du site.
- Vérifier la version de Bootstrap utilisée.
- Utiliser un hébergement HTTPS lors du déploiement.

## 7. Limites du projet

JerseyVault est un site pédagogique 100 % Front-End.

Le panier est une simulation statique.
Aucune commande réelle ne peut être effectuée.

La validation JavaScript peut être contournée
et ne garantit pas une sécurité complète.

Les protections mises en place sont adaptées
aux fonctionnalités de notre projet.

Elles ne constituent pas une certification
de conformité aux normes de cybersécurité.

## 8. Signalement des vulnérabilités

Si une faille de sécurité est découverte,
elle doit être signalée aux membres du groupe.

La faille doit être analysée, corrigée et testée
avant la fusion du code dans la branche main.

## 9. Sources

- ANSSI : https://cyber.gouv.fr/
- CNIL : https://www.cnil.fr/
- OWASP : https://owasp.org/
- MDN : https://developer.mozilla.org/fr/

---

JerseyVault - Projet BTS SIO SLAM 2026.


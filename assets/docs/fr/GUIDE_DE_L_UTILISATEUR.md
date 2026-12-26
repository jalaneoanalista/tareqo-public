# Guide de l'utilisateur — TAREQO ERP

Un guide simple et complet pour utiliser votre système de gestion au quotidien : stock, ventes, clients, argent et rapports — tout au même endroit.

> **Besoin de résoudre un problème ?** Consultez le [Dépannage (résolution de problèmes)](DEPANNAGE.md).

---

## 1. Se connecter au système

1. Ouvrez l'app **TAREQO** sur votre téléphone.
2. Saisissez votre **e-mail** et votre **mot de passe**.
3. Touchez **Se connecter**.

> **Première fois ?** Touchez **S'inscrire**, remplissez vos informations (nom, e-mail, mot de passe), confirmez votre e-mail et enregistrez votre commerce. Vous entrez tout de suite avec **14 jours d'essai gratuit** — sans attendre d'approbation. Pour continuer après l'essai, souscrivez un forfait dans **Magasins → Souscrire un forfait** (l'équipe Tareqo confirme l'activation après le paiement).

> **Mot de passe oublié ?** Touchez **« Mot de passe oublié ? »** sur l'écran de connexion et suivez le lien envoyé par e-mail.

### Authentification à deux facteurs (2FA)

Si la vérification en deux étapes est activée pour votre compte, après le mot de passe l'app demande le **code de votre application authenticatrice** (ex. : Google Authenticator). Saisissez le code à 6 chiffres pour vous connecter.

- Pour activer ou gérer la 2FA : **Plus → Sécurité → Authentification à Deux Facteurs**. Conservez la clé de secours affichée lors de la configuration — elle permet de vous connecter si vous perdez votre téléphone.
- En mode SaaS, le propriétaire peut **exiger** la 2FA pour les opérations d'argent : **Magasins → Réglages**.

---

## 2. Écran d'accueil (Accueil)

L'écran d'accueil affiche le résumé de votre entreprise **dans le magasin actif**, avec une **pilule de période** en haut (**Aujourd'hui** par défaut — touchez pour Semaine, Mois ou Tout) et le sélecteur de **magasin actif** :

- **Ventes** de la période (avec comparaison % avec la période précédente)
- **Caisse** de la période
- **À recevoir (crédit)** — avec le nombre de clients débiteurs
- **Activité du jour** : ventes, entrées de stock, paiements de crédit, dépenses et alertes — touchez un événement pour voir les détails.

### Alertes de péremption

- **Jaune** = le produit **va bientôt expirer** (moins de 30 jours de validité).
- **Rouge** = le produit **a déjà expiré** et il reste du stock.
- Touchez l'alerte pour voir le produit et le lot concernés.

### Actions rapides

Le bouton **Vendre**, au centre de la barre, ouvre la vente depuis n'importe quel écran. L'**Accueil** a des boutons pour **Dépense**, **Produit**, **Client** et **Crédit**. Sur les autres écrans, le **+** crée un élément de cet écran.

Quand quelque chose attend, l'Accueil affiche **À faire aujourd'hui** : caisse restée ouverte, crédits en retard et produits à réapprovisionner. Touchez la ligne pour vous en occuper.

Pour aller plus vite, faites glisser un crédit vers la gauche pour l'encaisser, ou un produit presque épuisé pour le réapprovisionner.

### Navigation

La barre contient **Accueil**, **Ventes**, **Vendre**, **Produits** et **Plus**. Sur les grands écrans, elle passe sur le côté. **Plus** regroupe le reste (Argent, Magasin, Gestion et App), avec une recherche. Les **Finances** s'y trouvent, ainsi que sur la carte **Caisse** de l'Accueil. Achats, Stock et Rapports sont réservés au **propriétaire/gérant**.

### Rappels et raccourcis sur le téléphone

Dans **Plus > Rappels**, choisissez l'heure à laquelle le téléphone signale les crédits qui arrivent à échéance ce jour-là et la caisse restée ouverte. Cela marche avec l'app fermée, et les rappels n'affichent ni noms ni montants. Ils montrent ce que l'app savait à sa dernière ouverture.

Sur l'écran du téléphone, maintenez l'icône TAREQO pour aller directement à **Vendre**, **Scanner un code** ou **Dépense**.

Quand une nouvelle version existe, un bandeau apparaît en haut. Touchez **Mettre à jour** pour la télécharger.

### Sur ordinateur (Windows et Web)

- Le **menu est à gauche**. Magasins, Add-ons, Sécurité, Imprimante et l'apparence (claire ou sombre) sont dans **Réglages**, la roue dentée en bas du menu, ou `Ctrl+,`.
- Cliquez sur une ligne : la **fiche s'ouvre à côté de la liste**. Les flèches `↑` `↓` changent d'enregistrement, `Entrée` passe dans la fiche et `Échap` la ferme. Faites glisser la séparation pour changer la largeur.
- **Clic droit** sur une ligne, ou clic sur **⋯**, pour voir les actions.
- `Ctrl+K` recherche produits, clients, ventes et pages. `F2` ouvre une nouvelle vente. `?` affiche tous les raccourcis.
- Dans Accueil, cliquez sur un chiffre pour ouvrir la page d'où il vient.
- À la caisse, `F3` recherche, `F4` revient au code-barres et `Ctrl+Entrée` confirme la vente.

---

## 3. Magasins — quel magasin est-ce que je consulte ?

Le système peut avoir **plusieurs magasins** (ex. : Magasin central, Magasin du quartier). Chaque magasin a **son propre stock, ses ventes et sa caisse**.

- **Changement rapide :** touchez la **pilule avec le nom du magasin** en haut de l'Accueil (et sur les barres de Produits, Ventes, Portefeuille et Clients) et choisissez le magasin — tout affiche ses données immédiatement.
- Vous pouvez aussi changer dans **Plus → Magasins → onglet Réglages → section « Magasin actif »**.

> Avec un seul magasin, le sélecteur n'apparaît pas — il n'y a rien à choisir.

---

## 4. Produits

### Enregistrer un produit

1. Ouvrez **Produits** → touchez **Nouveau produit**.
2. Renseignez le **nom** et, si vous voulez, la **description**.
3. Indiquez le prix d'**achat** et le prix de **vente**.
4. **Quantité en stock** : indiquez combien d'unités vous avez (ex. : `50`).
5. **Photo (facultatif)** : touchez la zone photo pour **prendre une photo** ou **choisir dans la galerie**. La photo apparaît dans la liste des produits et aide au moment du PDV.
6. **Péremption (facultatif)** : touchez **Définir la péremption** et choisissez la date d'expiration. Le système vous avertit quand elle approche.
7. **Vente au poids ?** Activez **« Vente au poids (fraction) »** pour les produits vendus au kilo/litre (ex. : riz en vrac, huile) et choisissez l'unité (kg, g, l, ml). La caisse accepte alors des quantités comme `1,75 kg`.
8. **Code/PLU** : facultatif — utilisé par les balances étiqueteuses (jusqu'à 5 chiffres) et le lecteur de code-barres.
9. **Avertir en dessous de** (dans **Plus de détails**) : sous cette quantité, le produit entre dans la liste **À réapprovisionner**. Vide = 5.
10. **Exonéré de TVA** : visible si le propriétaire a défini un taux de TVA (section 10).
11. Touchez **Ajouter le produit**.

### Modifier / désactiver un produit

- Touchez un produit dans la liste → **Modifier le produit**.
- Vous pouvez modifier le nom, les prix, le stock (**ajustement manuel** — pour corriger beaucoup de produits, utilisez l'inventaire ci-dessous), la photo, la péremption et le statut **Produit actif**.
- **Désactiver** (`Produit actif` désactivé) : le produit disparaît du PDV et des achats, mais **reste dans l'historique** avec son stock conservé — vous pouvez le réactiver plus tard.
- Pour retirer la photo, touchez **Retirer la photo**.

> **Attention :** Si la photo ne s'envoie pas (ex. : sans internet), le produit est enregistré quand même — vous verrez un avertissement et pourrez ajouter la photo plus tard via l'édition.

> **Filtres :** en haut de la liste des produits, l'icône de filtre ouvre la recherche par nom, statut, type de stock, disponibilité et fourchette de prix.

### Suivre le stock — propriétaire/gérant

Dans **Plus → Stock** :

- **À réapprovisionner** : produits sous leur minimum. De là, vous ouvrez un achat déjà rempli.
- **Mouvements** : chaque entrée et sortie, avec son auteur et son motif.
- **Enregistrer une perte** : produit abîmé, périmé, volé ou pour usage propre. Il sort du stock sans compter comme vente.
- **Faire l’inventaire** : comptez tout le magasin ou une catégorie, à la main ou au lecteur de code-barres. Vous pouvez arrêter et reprendre plus tard. À la fin, vous voyez les écarts avant de les appliquer, et vous pouvez continuer à vendre pendant le comptage.

---

## 5. Ventes (PDV)

1. Touchez **Nouvelle vente** (ou **Vendre**, au centre de la barre).
2. Recherchez le produit ou **passez le code-barres** (caméra ou balance étiqueteuse).
3. Ajustez la **quantité** (les produits au poids acceptent les décimales : `1,75`).
4. Choisissez le **moyen de paiement** : Espèces, Carte de débit, Carte de crédit, M-Pesa, E-Mola ou Virement.
5. Touchez **Confirmer la vente**.

Sur le même écran, vous pouvez aussi :

- **Remise** : en montant ou en pourcentage. Le propriétaire fixe le maximum accordé par les employés (10 % au départ).
- **Plusieurs articles avec la caméra** : la caméra reste ouverte ; passez les codes l'un après l'autre, puis touchez le bouton du bas pour terminer.
- **Revoir la vente** : touchez le total, en bas, pour changer les quantités ou retirer des articles.
- **Diviser ou crédit** : une partie en espèces, une partie en M-Pesa, ou laisser le reste à crédit au nom d'un client.
- **Mettre en attente** : garde une vente inachevée pour servir quelqu'un d'autre. Elle reste sur cet appareil.

> ✓ Le stock est déduit automatiquement — **d'abord le lot le plus ancien** (FIFO), pour que rien n'expire en rayon.

Pour retrouver une vente, saisissez dans **Ventes** le numéro, le produit, le paiement ou le nom du client. Le nom figure sur les ventes à crédit et sur celles issues d'un devis.

### Reçu et partage

- Touchez une vente dans la liste pour voir le **détail** (articles, total, moyen de paiement).
- **Partager le reçu** : générez le reçu de la vente et partagez-le par **WhatsApp** ou une autre app (il est aussi possible de le partager en **image**).

### Imprimer les reçus

1. Ouvrez **Plus → Imprimante** et choisissez la connexion et la largeur du papier (58 ou 80 mm).
2. Touchez **Imprimer un test**. Si les accents sortent mal, activez **Imprimer sans accents**.
3. Si vous le souhaitez, activez **Imprimer après chaque vente** et **Ouvrir le tiroir-caisse**.

| Où vous utilisez TAREQO | Imprimante du système | Thermique en réseau | Thermique Bluetooth |
|---|---|---|---|
| Android | Oui | Oui | Oui |
| iPhone et iPad | Oui | Oui | Non |
| Windows | Oui (USB installée comprise) | Oui | Non |
| Navigateur (Web) | Oui | Non | Non |

Pour imprimer un ancien reçu, ouvrez la vente → **Partager le reçu** → **Imprimer**. Si l'imprimante échoue, la vente reste enregistrée.

Le reçu affiche le NUIT, le téléphone et le message de fin définis sur la fiche du magasin.

### Retourner des articles (propriétaire/gérant uniquement)

Ouvrez la vente → **Retourner des articles** et choisissez combien reviennent. Le stock retourne aux mêmes lots et l'argent sort de la caisse, ou réduit la dette si la vente était à crédit.

### Annuler une vente (propriétaire/gérant uniquement)

Si une vente a été faite par erreur :

1. Ouvrez le **détail** de la vente → **Annuler la vente** → confirmez.
2. Le stock **revient aux lots exacts** qui ont été vendus (péremption et coût préservés) et la caisse est **annulée**.
3. La vente **reste dans l'historique** avec la mention « Annulée » (pour l'audit), mais **sort des rapports, des KPI et du résumé du jour**.

> En mode SaaS avec 2FA exigée, confirmer une vente (et les autres opérations d'argent) peut demander le **code de l'authenticateur** — c'est le serveur qui protège votre caisse.

---

## 6. Achats (entrée de marchandise) — propriétaire/gérant

1. Ouvrez **Plus → Achats** → touchez **Nouvel achat**.
2. Indiquez le **fournisseur** — ceux déjà utilisés sont proposés ; les contacts sont dans **Plus → Fournisseurs**.
3. Ajoutez les produits achetés et les quantités.
4. **Péremption (facultatif)** : pour les produits périssables, choisissez la date du lot.
5. Choisissez comment vous avez payé. Si c'est **à crédit**, la dette envers le fournisseur est enregistrée.
6. Confirmez l'achat. Le stock augmente immédiatement et, si vous avez déjà payé, la dépense sort de la caisse.

---

## 7. Clients et Crédit (fiado)

- **Clients** : enregistrez vos clients avec nom, téléphone et e-mail (**Plus → Clients**).
- **Enregistrer un crédit** : quand un client emporte de la marchandise à payer plus tard, enregistrez le montant et l'échéance (**Accueil → Crédit**).
- Dans l'onglet **Portefeuille → Crédit** vous voyez :
  - **En attente** = qui doit encore (total à recevoir).
  - **Soldées** = l'historique de ceux qui ont déjà payé.
- Quand le client paie, touchez pour encaisser et indiquez le montant. Vous pouvez recevoir **une partie seulement** : le reste reste visible. L'argent **entre automatiquement en caisse**.
- **Fiche du client** : touchez le client pour voir ce qu'il doit, a acheté et a payé, et pour lui rappeler sa dette par WhatsApp.
- **Limite de crédit** (facultatif, sur la fiche) : au-delà, un employé ne peut pas vendre à crédit ; le propriétaire et les gérants le peuvent.

---

## 8. Finances (Portefeuille)

L'onglet **Portefeuille** affiche les mouvements d'argent : **entrées**, **sorties** et le **solde**.

- **Enregistrer une transaction** : depuis le **+** → **Enregistrer une dépense** (ou depuis l'onglet, pour les entrées).
- **En attente** : cochez si le montant n'a pas encore été reçu/payé — il ne compte dans la caisse **réalisée** que lorsqu'il est reçu/payé.
- Pour les montants en attente :
  - **Recevoir** (entrées en attente) : confirme que l'argent est entré → il compte dans la caisse.
  - **Payer** (sorties en attente — factures à payer) : confirme le paiement → il compte dans la caisse.

### Caisse : ouvrir, mouvementer et fermer

Chaque personne a **sa propre caisse** dans chaque magasin (**Plus → Caisse**, ou la carte de l'Accueil).

1. **Ouvrir la caisse** : comptez la monnaie de départ et saisissez-la dans **Fonds de caisse**.
2. Pendant la journée : **Apport** quand vous mettez de l'argent dans le tiroir, **Retrait** quand vous en prenez. Ils ne comptent ni comme vente ni comme dépense.
3. **Fermer la caisse** : comptez l'argent et saisissez le montant. La différence n'apparaît qu'ensuite : juste, en trop ou en moins.

- Si vous vendez avec la caisse fermée, TAREQO vous avertit. Le propriétaire peut **exiger** qu'elle soit ouverte dans **Magasins → Réglages**.
- Le propriétaire et le gérant voient les caisses ouvertes par d'autres et peuvent les fermer.
- Le rapport de chaque caisse se partage en PDF.
- S'il reste des opérations à envoyer sur cet appareil, attendez internet avant de fermer.

### Clôture du jour — propriétaire/gérant

Dans le **Portefeuille**, touchez **Clôture de caisse**. Elle réunit les caisses de tous : ventes du jour, montants par moyen de paiement et espèces attendues. Comptez, saisissez le montant et touchez **Confirmer la clôture**. En cas d'erreur, vous pouvez refaire la clôture du jour.

---

## 9. Rapports — propriétaire/gérant

Ouvrez **Plus → Rapports** et consultez les performances de l'entreprise :

- **Chiffre d'affaires** (combien vendu sur la période)
- **Bénéfice brut** et **marge**
- **Meilleures ventes** (les produits qui sortent le plus)
- **Ventes par jour**

Utilisez les filtres : **Aujourd'hui**, **7 jours**, **Ce mois-ci**, **Tout**.

### Exporter et partager

Touchez **Exporter** → choisissez **Exporter en CSV** ou **Exporter en PDF**. Le rapport est généré et vous pouvez le **partager** par WhatsApp, e-mail ou l'enregistrer sur le téléphone.

---

## 10. Magasins et Employés (propriétaire)

Ouvrez **Plus → Magasins** — 4 onglets :

- **Magasins** : enregistrez vos magasins. Chaque magasin a son propre stock et sa propre caisse. Sur la fiche du magasin, indiquez le NUIT, le téléphone et le message en bas du reçu.
- **Employés** : créez des comptes pour ceux qui travaillent avec vous et choisissez le poste :
  - **Gérant** : opère tout, sauf la gestion des magasins/employés.
  - **Employé** : ne fait que vendre (n'enregistre pas les produits, ne voit pas les rapports, ne fait ni achats, ni annulations, ni clôture du jour ; ouvre et ferme sa propre caisse).
  - Désactivez un employé à tout moment — il **perd l'accès immédiatement**.
- **Upgrades** : consultez et demandez le changement de forfait.
- **Réglages** : changez le **Magasin actif**, la **devise** (MZN, BRL, USD, EUR), la **langue** (Português/English/Français) et l'**Exigence de 2FA pour les opérations d'argent** (mode SaaS). Également ici : **Exiger une caisse ouverte pour vendre**, la **remise maximale des employés** et la **TVA**.

### TVA

Elle est désactivée au départ. Si votre entreprise facture la TVA, choisissez le taux dans **Réglages**. Les prix **ne changent pas** : ils incluent déjà la taxe, et le reçu indique désormais la part de TVA. Les **Rapports** montrent la TVA de chaque période, sans ventes annulées ni retours. Les ventes faites avant l'activation comptent comme sans TVA.

> Le reçu TAREQO **n'est pas une facture certifiée**. Confirmez le taux et vos obligations avec votre comptable.

---

## 11. Sécurité (tous les comptes)

Dans **Plus → Sécurité** vous trouverez :

- **Authentification à Deux Facteurs** : activer/gérer le second facteur (app authenticatrice). Avec la 2FA active, la connexion et la confirmation des opérations d'argent demandent le code à 6 chiffres.
- **Changer le mot de passe** : modifiez votre mot de passe (demande le mot de passe actuel pour confirmer).
- **Authentification Biométrique** : déverrouillez l'app avec empreinte/visage (si l'appareil le prend en charge).

---

## 12. Add-ons (propriétaire)

Le **Plus → Add-ons** affiche les extras actifs de votre forfait (gérés par l'administrateur) :

- **Facture Personnalisée** : créez des factures aux couleurs de votre marque (logo, couleurs), numérotation automatique par magasin et envoi par **WhatsApp**.
- **Devis** : créez des devis avec un modèle personnalisé et suivez l'état — **brouillon → envoyé → accepté/rejeté**. Export en PDF. **Faire la vente** ouvre le PDV déjà rempli avec le devis.
- **Rapports Avancés** : KPI financiers, produits par stock, flux de trésorerie et stock bas.
- **Gestion des Employés** : pointage (entrée/sortie), **commissions calculées sur les ventes réelles** de chaque vendeur et objectifs mensuels avec progression.
- **Transferts entre Magasins** : déplacez du stock entre les magasins de votre entreprise — sortie à l'origine, entrée à la destination en une seule étape, avec historique. Le coût et la péremption suivent le produit.

---

## 13. Synchronisation hors ligne (mode SaaS)

Si internet tombe au moment d'une vente, d'un achat, d'un crédit, d'un règlement ou d'une annulation :

1. L'opération est **stockée en sécurité sur l'appareil** (l'app signale « enregistré hors ligne »).
2. Dès que la connexion revient, l'app **renvoie tout automatiquement** — sans doublon.
3. La **bannière sur l'Accueil** indique combien d'opérations sont en attente ; touchez **Synchroniser** pour renvoyer tout de suite.

> Les opérations en attente peuvent aussi demander le **code 2FA** lors de la synchronisation, si la 2FA est exigée.

---

## 14. Conseils rapides

- Vérifiez toujours le **total** avant de confirmer une vente.
- Attention : Surveillez les **alertes de péremption** chaque semaine — un produit périmé, c'est de la perte.
- Les produits avec **photo** sont bien plus faciles à identifier au PDV.
- L'app garde votre session en sécurité — vous ne vous connectez qu'une fois (et pouvez utiliser la biométrie pour déverrouiller).
- Besoin de connexion pour vendre ? Seulement à la première connexion. Ensuite, l'app s'ouvre hors ligne avec les dernières données enregistrées (7 jours au plus) et les ventes attendent dans la file (section 13) jusqu'au retour de la connexion.

---

## 15. Questions fréquentes (FAQ)

**J'ai oublié mon mot de passe.**
Touchez **« Mot de passe oublié ? »** sur l'écran de connexion et suivez le lien envoyé par e-mail.

**Je me suis inscrit mais je ne peux pas me connecter.**
Confirmez d'abord votre e-mail : ouvrez le lien de confirmation envoyé (vérifiez aussi les **spams**). Vérifiez ensuite l'e-mail/mot de passe. Si le problème persiste, contactez le support.

**On me demande un code à 6 chiffres après le mot de passe.**
C'est l'**Authentification à Deux Facteurs**. Ouvrez votre app authenticatrice et saisissez le code actuel. Téléphone perdu ? Utilisez la clé de secours gardée à l'activation de la 2FA.

**Un employé désactivé peut-il encore se connecter ?**
Pas pour longtemps : l'accès est **coupé immédiatement** quand le propriétaire le désactive. Si l'ancienne session est encore ouverte, fermez et rouvrez l'app.

**J'ai vendu par erreur. Comment annuler ?**
Ouvrez la vente → **Annuler la vente** (propriétaire/gérant uniquement). Le stock revient aux bons lots et la caisse est annulée. La vente reste dans l'historique marquée comme **Annulée**.

**Mon stock ne correspond pas à ce que j'ai compté.**
Vérifiez qu'il n'y a pas eu de ventes non annulées, d'achats ou d'ajustements manuels de stock lors de l'édition du produit. Consultez l'historique dans **Plus → Stock → Mouvements** et corrigez avec **Faire l’inventaire** (propriétaire/gérant).

**La photo du produit n'apparaît pas.**
La photo a peut-être mal été envoyée par manque de connexion au moment de l'enregistrement (le produit est quand même enregistré). Ouvrez le produit → **Modifier le produit** → ajoutez à nouveau la photo. Si le problème persiste, consultez le [Dépannage](DEPANNAGE.md).

**La clôture de caisse affiche un « Manque » d'argent.**
Le montant attendu est le fonds de caisse, plus tout ce qui est entré en espèces (ventes, crédits encaissés, apports), moins ce qui est sorti en espèces (dépenses, achats, retours, retraits). Carte, M-Pesa, E-Mola et virement n'y figurent pas. Vérifiez que personne n'a pris d'argent sans enregistrer un retrait ou une dépense.

**Puis-je avoir plusieurs magasins ?**
Oui — le nombre de magasins dépend de votre **forfait** (voir **Plus → Magasins → Upgrades**). Chaque magasin a un stock, des ventes et une caisse séparés.

**Les ventes annulées comptent-elles dans les rapports ?**
Non. Les ventes annulées restent dans l'historique (audit), mais **sortent** du chiffre d'affaires, des KPI et du résumé du jour.

**Puis-je exporter les rapports ?**
Oui — **Exporter en CSV** ou **Exporter en PDF** sur l'écran Rapports, et partager par WhatsApp, e-mail, etc.

**Que sont les Add-ons et comment en activer un ?**
Les add-ons sont des extras de votre forfait (facture personnalisée, devis, rapports avancés, gestion des employés, transferts). Ils sont **activés par l'administrateur** — pour en demander, utilisez **Plus → Magasins → Upgrades**. Une fois actifs, ils apparaissent dans **Plus → Add-ons**.

**L'app a changé de langue/devise tout d'un coup ?**
La devise et la langue sont définies par le propriétaire dans **Plus → Magasins → Réglages** et valent pour toute l'entreprise, immédiatement. Si c'est changé, c'est qu'une modification a été faite dans les réglages — vous pouvez les re-modifier là.

**Comment la commission de l'employé est-elle calculée ?**
Sur ses **ventes réelles** (ventes enregistrées avec le compte de l'employé actif), au taux défini par le propriétaire dans **Plus → Add-ons → Gestion des Employés** (500 points = 5 %).

---

*Des questions absentes de cette page ? Consultez le [Dépannage](DEPANNAGE.md) ou parlez au propriétaire de l'établissement / au support.*

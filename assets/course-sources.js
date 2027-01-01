/*
 * assets/course-sources.js : cours complets fournis par le pilote, par parcours et chapitre.
 * Non chargé dans les pages : embarqué à la génération dans assets/chapter-content.js
 * (champ coursComplet) par scripts/build-chapter-content.mjs, comme le registre média.
 * Blocs supportés : h3, h4, p, ul, ol, vigilance, application, table, details.
 */

window.COURSE_SOURCES = window.COURSE_SOURCES || {};

window.COURSE_SOURCES["tstmg-droit"] = {
  ch01: {
    titre: "La formation du contrat (principes, validité et protection du cyberconsommateur)",
    theme: "Thème 5 : Quel est le rôle du contrat ?",
    blocs: [
      { type: "h3", text: "Repères du programme officiel (BO)" },
      { type: "p", text: "Thème 5 : Quel est le rôle du contrat ?" },
      { type: "ul", items: [
        "Notions obligatoires : contrat (art. 1101 C. civ.), liberté contractuelle, force obligatoire, effet relatif, bonne foi, offre et acceptation (silence), conditions de validité (art. 1128 : consentement libre et éclairé, capacité, contenu licite et certain), vices du consentement (erreur, dol, violence / dépendance économique), nullité relative et nullité absolue, professionnel / consommateur / non-professionnel, obligation de moyens et obligation de résultat, obligation précontractuelle d'information et devoir de conseil, cyberconsommateur (double clic art. 1127-2, droit de rétractation de 14 jours art. L. 221-18 et exceptions).",
        "Capacités attendues : qualifier un contrat et les obligations des parties ; vérifier les conditions de validité d'un contrat et identifier les vices du consentement ; déterminer le régime de nullité applicable ; appliquer les règles protectrices du consommateur et du cyberconsommateur selon la méthode du syllogisme juridique."
      ] },
      { type: "h3", text: "Diagnostic et situation d'accroche" },
      { type: "h4", text: "Évaluation diagnostique (vérification flash, 5 min)" },
      { type: "ol", items: [
        "Avez-vous conclu un contrat aujourd'hui en achetant votre repas à la boulangerie ?",
        "Faut-il obligatoirement signer un papier pour qu'un contrat soit valable ?",
        "Que se passe-t-il si vous achetez un vêtement en ligne et qu'il ne vous plaît pas à la réception ?"
      ] },
      { type: "h4", text: "Situation d'accroche : bug d'affichage e-commerce et abonnement en ligne d'un mineur" },
      { type: "p", text: "Sur un grand site marchand, un bug affiche un smartphone neuf à 19 € au lieu de 990 € ; le cybervendeur annule les commandes en invoquant un prix dérisoire privant le contrat de contrepartie réelle. Le même jour, un lycéen de 16 ans souscrit en ligne un abonnement sportif de deux ans (40 €/mois) en mentant sur son âge, puis demande l'annulation sans frais trois jours plus tard : la salle refuse en affirmant que la validation électronique est définitive." },
      { type: "p", text: "Protocole vidéo d'observation (à lire avant visionnage) : support « Les vices du consentement », Jurixio, 03:33. Repérez pendant le visionnage les conditions de validité du contrat (art. 1128 C. civ.), la distinction entre erreur, dol et violence, ainsi que la sanction encourue lorsqu'une condition fait défaut." },
      { type: "ol", items: [
        "Question 1 (validité et nullité) : quelles conditions de l'article 1128 du Code civil font défaut dans le bug de prix dérisoire, et dans l'abonnement souscrit par le mineur de 16 ans ?",
        "Question 2 (protection du cyberconsommateur) : quel droit spécifique aux contrats conclus à distance permet d'annuler sans motif l'abonnement souscrit en ligne dans les jours suivant la commande ?"
      ] },
      { type: "h3", text: "Cours magistral structuré (3 séquences balisées)" },
      { type: "h4", text: "Séquence 1 : principes fondateurs du contrat, rencontre des volontés et qualification des obligations" },
      { type: "p", text: "Selon l'article 1101 du Code civil, le contrat est un accord de volontés entre deux ou plusieurs personnes destiné à créer, modifier, transmettre ou éteindre des obligations. Il repose sur quatre principes directeurs d'ordre public :" },
      { type: "ol", items: [
        "Liberté contractuelle (art. 1102 C. civ.) : chacun est libre de contracter ou non, de choisir son cocontractant et de déterminer le contenu du contrat, dans le respect de l'ordre public (art. 1162 C. civ.).",
        "Force obligatoire (art. 1103 C. civ.) : « Les contrats légalement formés tiennent lieu de loi à ceux qui les ont faits. » Toute modification unilatérale est proscrite sauf accord mutuel ou prévision légale.",
        "Effet relatif des conventions (art. 1199 C. civ.) : le contrat ne crée d'obligations qu'entre les parties ; il ne peut ni nuire ni profiter directement aux tiers.",
        "Bonne foi (art. 1104 C. civ.) : les contrats doivent être négociés, formés et exécutés de bonne foi, imposant une obligation de loyauté et de coopération mutuelle."
      ] },
      { type: "p", text: "Rencontre de l'offre et de l'acceptation : le contrat se conclut par la rencontre d'une offre (ferme et précise, contenant les éléments essentiels) et d'une acceptation (pure et simple). Règle clé : le silence ne vaut pas acceptation (art. 1120 C. civ.), sauf exceptions expressément prévues par la loi, les usages ou des relations d'affaires antérieures régulières." },
      { type: "p", text: "Qualification des parties et des obligations : dans un contrat synallagmatique (art. 1106 C. civ.), chaque partie est à la fois créancière et débitrice. Le droit distingue le professionnel, le consommateur (personne physique agissant à des fins personnelles) et le non-professionnel." },
      { type: "ul", items: [
        "Obligation de moyens : le débiteur met en œuvre toute sa diligence et son expertise sans garantir le résultat (médecin, avocat). Le créancier doit prouver la faute.",
        "Obligation de résultat : le débiteur promet un résultat précis et certain (transporteur, réparateur). L'inexécution présume la responsabilité ; seule la force majeure l'exonère."
      ] },
      { type: "vigilance", text: "Ne pas confondre obligation de moyens (le créancier prouve la faute) et obligation de résultat (faute présumée dès l'absence de résultat, sans preuve de manquement)." },
      { type: "application", titre: "Application immédiate, séquence 1", items: [
        "Q1. Un restaurateur reçoit une livraison de denrées avariées. Quelle est la qualification de l'obligation du transporteur ? Qui supporte la charge de la preuve ?",
        "Q2. Une entreprise envoie un colis d'échantillons avec la mention « Sans refus sous 8 jours, vous serez réputé acquéreur pour 150 € ». Un contrat est-il valablement formé en l'absence de réponse ?"
      ] },
      { type: "h4", text: "Séquence 2 : les trois conditions de validité (art. 1128 C. civ.) et le régime des nullités" },
      { type: "ol", items: [
        "Consentement libre et éclairé (art. 1130 C. civ.) : erreur (art. 1132, fausse représentation des qualités substantielles ou de l'identité du cocontractant intuitu personae), dol (art. 1137, manœuvres frauduleuses ou réticence dolosive déterminante), violence (art. 1140 et 1143, contrainte physique, morale ou abus de dépendance économique).",
        "Capacité juridique : capacité de jouissance pour toute personne ; capacité d'exercice encadrée (art. 1145 et 1146 C. civ.) : mineurs non émancipés et majeurs protégés (tutelle, curatelle) sont incapables seuls, sauf actes de la vie courante.",
        "Contenu licite et certain (art. 1162, 1163 et 1169 C. civ.) : prestation existante ou future, déterminée ou déterminable, possible, conforme à l'ordre public ; dans les contrats à titre onéreux, contrepartie réelle ni illusoire ni dérisoire."
      ] },
      { type: "p", text: "Sanction de l'invalidité : l'anéantissement rétroactif du contrat (réputé n'avoir jamais existé) avec restitutions réciproques. Nullité relative (art. 1179 C. civ.) : protège un intérêt privé (vice du consentement, incapacité), invocable par la victime seule, prescription 5 ans. Nullité absolue (art. 1180 C. civ.) : protège l'intérêt général et l'ordre public, invocable par tout intéressé légitime et le ministère public, prescription 5 ans." },
      { type: "vigilance", text: "Ne pas confondre nullité relative (vice ou incapacité, victime seule) et nullité absolue (objet illicite ou contraire à l'ordre public, tout intéressé)." },
      { type: "application", titre: "Application immédiate, séquence 2", items: [
        "Q1. Un vendeur dissimule volontairement qu'un véhicule a subi un grave accident. Quel vice du consentement ? Quel régime de nullité ?",
        "Q2. Deux entreprises signent un contrat de vente d'équipements médicaux interdits en France. Quelle nullité est encourue et qui peut la soulever ?"
      ] },
      { type: "h4", text: "Séquence 3 : rééquilibrage contractuel, devoir d'information et protection du cyberconsommateur" },
      { type: "ol", items: [
        "Obligation précontractuelle d'information et de conseil (art. 1112-1 C. civ. et L. 111-1 C. conso.) : caractéristiques essentielles, prix global TTC, délais de livraison, garanties ; la charge de la preuve pèse sur le professionnel.",
        "Processus du double clic (art. 1127-2 C. civ.) : 1er clic = récapitulatif détaillé avec possibilité de corriger les erreurs ; 2e clic = validation définitive avec la mention non ambiguë « commande avec obligation de paiement » (art. L. 221-14 C. conso.), suivie d'un accusé de réception électronique sans délai.",
        "Droit de rétractation de 14 jours francs (art. L. 221-18 C. conso.) : ventes à distance ou hors établissement, renonciation sans motif ni pénalité, remboursement intégral dans les 14 jours. Exceptions (art. L. 221-28 C. conso.) : biens sur mesure ou personnalisés, denrées périssables, contenus numériques exécutés avec accord exprès, transport / restauration / hébergement à date fixée."
      ] },
      { type: "vigilance", text: "Le droit de rétractation de 14 jours est réservé aux contrats conclus à distance ou hors établissement : jamais en boutique physique ni dans les foires et salons (art. L. 224-59 C. conso.)." },
      { type: "application", titre: "Application immédiate, séquence 3", items: [
        "Q1. Un cyberacheteur commande un costume sur mesure et veut se rétracter deux jours après réception. Le vendeur peut-il refuser ?",
        "Q2. Le bouton de finalisation indique « Poursuivre la navigation ». L'obligation de paiement est-elle opposable au cyberacheteur ?"
      ] },
      { type: "h3", text: "Synthèse structurée : fiche réflexe « Validité & Vices du consentement » (grille de contrôle Bac)" },
      { type: "table", titre: "Grille de contrôle", header: ["Bloc de contrôle", "Règles et notions clés", "Régime juridique et sanctions"], rows: [
        ["Conditions de validité (art. 1128 C. civ.)", "Consentement sain (erreur art. 1132, dol art. 1137, violence art. 1140/1143) ; capacité juridique ; contenu licite et certain (art. 1162, 1163, 1169)", "Nullité relative : vice ou incapacité (victime seule, 5 ans). Nullité absolue : ordre public / illicite (tout intéressé, 5 ans). Effet rétroactif et restitutions."],
        ["Qualification des obligations", "Moyens : diligence et compétence (médecin, avocat). Résultat : résultat strict promis (transporteur, garagiste).", "Moyens : le créancier prouve la faute. Résultat : faute présumée, seule la force majeure exonère."],
        ["Protection consommateur / cyberconsommateur", "Devoir d'information et de conseil ; double clic (art. 1127-2) ; droit de rétractation 14 jours (art. L. 221-18) ; charge de la preuve sur le professionnel.", "Remboursement intégral sous 14 jours. Exclu en magasin physique et exceptions L. 221-28."]
      ] },
      { type: "h4", text: "Pièges fréquents à éviter à l'écrit du Bac" },
      { type: "ol", items: [
        "Croire que le silence vaut acceptation : en droit français, le silence ne vaut jamais consentement sans disposition expresse.",
        "Confondre dol et simple mensonge non prouvé : le dol exige l'intention frauduleuse et son caractère déterminant.",
        "Revendiger un délai de rétractation en boutique physique : aucun droit légal de rétractation n'y existe.",
        "Confondre résolution et nullité : la nullité sanctionne un défaut à la formation, la résolution une mauvaise exécution ultérieure."
      ] },
      { type: "h4", text: "Plan structuré du chapitre" },
      { type: "ol", items: [
        "I. Les principes directeurs et la qualification contractuelle (liberté contractuelle, force obligatoire, effet relatif, bonne foi, qualification des parties et des obligations).",
        "II. Les conditions de validité du contrat et leurs sanctions (consentement libre et éclairé, vices du consentement, capacité, contenu licite et certain, nullité relative vs absolue).",
        "III. La protection du consommateur et du cyberconsommateur (obligation d'information, devoir de conseil, double clic, droit de rétractation de 14 jours)."
      ] },
      { type: "h4", text: "Lexique juridique officiel à maîtriser" },
      { type: "ul", items: [
        "Contrat : accord de volontés bilatéral ou multilatéral destiné à produire des effets de droit.",
        "Dol : manœuvres frauduleuses, mensonges ou dissimulation volontaire d'une information substantielle (réticence dolosive).",
        "Violence : contrainte physique, psychologique ou abus caractérisé d'un état de dépendance économique.",
        "Capacité juridique : aptitude à détenir des droits (jouissance) et à les exercer (exercice).",
        "Nullité relative : sanction protégeant un intérêt particulier, invocable par la victime sous 5 ans.",
        "Nullité absolue : sanction protégeant l'intérêt général ou l'ordre public, invocable par tout intéressé sous 5 ans.",
        "Droit de rétractation : droit légal de revenir sur un engagement à distance dans les 14 jours sans motif ni pénalité."
      ] },
      { type: "h3", text: "Entraînement méthodologique et application" },
      { type: "h4", text: "Exercice de fixation flash (Vrai / Faux)" },
      { type: "ol", items: [
        "L'achat d'une baguette de pain chez un artisan boulanger est un contrat juridique valable.",
        "Omettre volontairement un défaut technique majeur lors de la vente d'un véhicule caractérise un dol.",
        "Un mineur âgé de 14 ans peut valablement souscrire seul un contrat d'achat de cyclomoteur.",
        "Le droit de rétractation de 14 jours s'applique systématiquement lors de tout achat effectué en magasin."
      ] },
      { type: "h4", text: "Étude de cas « Trot'Nancy » (méthode du syllogisme juridique en 4 étapes)" },
      { type: "p", text: "Léo, 19 ans, repère une trottinette électrique d'occasion sur un site de petites annonces. Le vendeur, une société commerciale sise à Nancy, certifie que la batterie a été changée à neuf et offre 40 km d'autonomie. À réception, la batterie n'offre que 10 km. Léo a commandé le mardi 2 mars, reçu le jeudi 4 mars, et notifie le vendeur le mercredi 17 mars de sa volonté de rétractation ; le vendeur refuse en prétendant le délai dépassé." },
      { type: "ol", items: [
        "Question 1 : qualifiez juridiquement le comportement du vendeur sur l'autonomie de la batterie. Quelle condition de validité est affectée et quelle action Léo peut-il engager ?",
        "Question 2 : le vendeur est-il fondé à rejeter la rétractation en prétendant le délai dépassé ? Justifiez en calculant le délai légal."
      ] },
      { type: "h4", text: "Évaluation formative : « Faites le point » (20 min, sur 10 points)" },
      { type: "p", text: "Mise en situation : Mme Morel, sollicitée avec insistance pendant plus de deux heures par un démarcheur lors d'une foire-exposition à Metz (magasin physique temporaire), a signé un bon de commande pour un canapé de 3 500 €. Elle affirme : « J'ai légalement 14 jours pour me rétracter, et de toute façon j'ai été obligée de signer sous la contrainte ! » Rédigez une note de conseil juridique (environ 15 lignes) analysant ses moyens d'action." },
      { type: "ol", items: [
        "Expliquez-lui si elle peut invoquer le droit légal de rétractation de 14 jours dans cette situation (4 points).",
        "Indiquez sur quel autre fondement, tiré des conditions de validité, elle peut agir en justice pour faire annuler la commande, et précisez la sanction encourue (6 points)."
      ] },
      { type: "details", titre: "Corrigés détaillés (espace professeur)", blocs: [
        { type: "h4", text: "Corrigé de la situation d'accroche" },
        { type: "p", text: "Question 1 : l'article 1128 exige trois conditions cumulatives. Pour le smartphone à 19 € au lieu de 990 €, le prix est dérisoire (absence de contrepartie réelle, art. 1169 C. civ., doublée d'une erreur matérielle manifeste) : nullité de la vente. Pour le lycéen de 16 ans, mineur non émancipé frappé d'incapacité d'exercice (art. 1146 C. civ.), un engagement de 960 € sur deux ans excède l'acte de la vie courante : nullité relative, même s'il a menti sur son âge." },
        { type: "p", text: "Question 2 : contrat conclu à distance par voie électronique, le consommateur bénéficie du droit légal de rétractation de 14 jours francs à compter de la souscription du service (art. L. 221-18 C. conso.), sans motif ni pénalité." },
        { type: "h4", text: "Corrigé des applications immédiates" },
        { type: "ul", items: [
          "Séquence 1, Q1 : obligation de résultat du transporteur ; responsabilité présumée sans preuve de faute. Q2 : aucun contrat, le silence ne vaut pas acceptation (art. 1120 C. civ.).",
          "Séquence 2, Q1 : réticence dolosive (dol, art. 1137 C. civ.), nullité relative (art. 1179, 5 ans). Q2 : contenu illicite contraire à l'ordre public, nullité absolue (art. 1180), invocable par tout intéressé ou le ministère public.",
          "Séquence 3, Q1 : le vendeur peut refuser, les biens sur mesure sont exclus du droit de rétractation (art. L. 221-28 C. conso.). Q2 : la mention « Poursuivre la navigation » est illégale (art. L. 221-14 C. conso.) ; l'obligation de paiement est inopposable."
        ] },
        { type: "h4", text: "Corrigé du Vrai / Faux" },
        { type: "ul", items: [
          "Vrai : contrat de vente consensuel oral parfaitement valable.",
          "Vrai : dissimulation intentionnelle d'une information déterminante (réticence dolosive).",
          "Faux : le mineur non émancipé est frappé d'incapacité d'exercice au-delà de la vie courante.",
          "Faux : la rétractation est réservée aux ventes à distance ou hors établissement, jamais en boutique physique."
        ] },
        { type: "h4", text: "Corrigé du syllogisme « Trot'Nancy »" },
        { type: "p", text: "Question 1 : le mensonge délibéré d'un vendeur professionnel sur une caractéristique essentielle vicie le consentement (dol, art. 1137 C. civ.) au sens de l'article 1128 ; Léo peut agir en nullité relative (art. 1179, 5 ans) avec anéantissement rétroactif et remboursement contre restitution." },
        { type: "p", text: "Question 2 : pour les biens, le délai de 14 jours court à compter du lendemain de la réception (art. L. 221-18 C. conso.) : reçu le jeudi 4 mars, le délai a couru du vendredi 5 mars 0h00 au jeudi 18 mars 24h00. Notifié le 17 mars, Léo était dans les temps ; le refus du vendeur est illicite." },
        { type: "h4", text: "Corrigé de la note Mme Morel (barème /10)" },
        { type: "p", text: "Rétractation (4 points) : aucun droit légal de rétractation en foire et salon, assimilés à un magasin physique (art. L. 224-59 C. conso.). Nullité relative pour violence (6 points) : pression psychologique continue et anormale de deux heures constituant une violence morale (art. 1140 C. civ.), vice du consentement sanctionné par la nullité relative (art. 1179, prescription 5 ans), avec anéantissement rétroactif du bon de commande." }
      ] }
    ]
  }
};

window.COURSE_SOURCES["tstmg-eco"] = window.COURSE_SOURCES["tstmg-eco"] || {};

window.COURSE_SOURCES["tstmg-droit"].ch02 = {
 "titre": "L'exécution du contrat (Effets, clauses particulières et sanctions de l'inexécution",
 "theme": "Thème 5 : Quel est le rôle du contrat ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Travaux de groupe (analyse collaborative par ateliers d'îlots des effets du contrat, des clauses particulières/abusives et des sanctions graduées de l'inexécution + restitution croisée)Livrable de synthèse finale : Tableau « Clauses & Sanctions de l'inexécution »"
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 5 : Quel est le rôle du contrat ? Notions obligatoires : Force obligatoire (art. 1103 C. civ.), mutuus dissensus (art. 1193), imprévision (art. 1195), bonne foi d'ordre public (art. 1104), effet relatif des conventions (art. 1199) et opposabilité aux tiers (art. 1200), clauses particulières (réserve de propriété art. 2367, clause pénale art. 1231-5, clause résolutoire art. 1225), clauses abusives (déséquilibre significatif, clauses noires et grises art. L. 212-1 / R. 212-1 et R. 212-2 C. conso., réputée non écrite), mise en demeure (art. 1344), sanctions de l'inexécution (art. 1217 : exception d'inexécution art. 1219, exécution forcée en nature art. 1221, réduction du prix art. 1223, résolution vs résiliation art. 1229, dommages et intérêts contractuels art. 1231-1). Capacités attendues : Analyser les effets du contrat entre les parties et à l'égard des tiers ; identifier et qualifier la validité des clauses particulières ou abusives ; sélectionner la sanction adaptée à l'inexécution contractuelle selon la méthode du syllogisme juridique."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "ul",
   "items": [
    "Un employeur et un syndicat signent un accord. Cet accord peut-il obliger une entreprise concurrente à augmenter ses salaires ?",
    "Si un client refuse de payer sa commande, peut-on l'y forcer physiquement en allant récupérer le bien chez lui ?",
    "Que se passe-t-il si vous louez un appartement mais que le propriétaire refuse de vous donner les clés ? Devez-vous payer le loyer ?"
   ]
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Retard de chantier, impayé et sanctions de l'inexécution »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Une menuiserie messine a livré et posé des fenêtres sur mesure chez un client qui refuse de régler le solde de la facture en invoquant des difficultés financières ; furieux, l'artisan envisage d'aller démonter lui-même les fenêtres sans passer par un juge. À l'inverse, sur un chantier voisin, un entrepreneur abandonne la rénovation d'un local commercial depuis deux mois alors que le contrat prévoyait une pénalité financière par jour de retard. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Les sanctions de l'inexécution du contrat — Cours de droit en vidéos (02:50)",
    "Consigne : Relevez pendant le visionnage les cinq sanctions prévues par l'article 1217 du Code civil ainsi que l'étape préalable obligatoire avant toute action contre un cocontractant défaillant."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Principe & Préalable légal) : Pourquoi le menuisier n'a-t-il pas le droit de récupérer lui-même les fenêtres posées chez son client, et quelle formalité juridique préalable doit-il accomplir avant d'engager une sanction de l'article 1217 du Code civil ?"
  },
  {
   "type": "h3",
   "text": "Question 2 (Clauses & Sanctions) : À partir de la vidéo et du cours, identifiez quelles clauses contractuelles (pour le menuisier impayé et pour le retard de chantier) et quelles sanctions légales permettent de contraindre ou sanctionner la partie défaillante."
  },
  {
   "type": "h3",
   "text": "Travaux de groupe : Ateliers d'îlots et restitution croisée"
  },
  {
   "type": "p",
   "text": "Consigne d'organisation des îlots (25 min en groupe + 15 min de restitution croisée) : La classe est répartie en trois pôles d'îlots chargés chacun d'analyser un dossier juridique précis, de résoudre ses questions d'atelier puis de renseigner la grille commune de restitution croisée."
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 1 — Les effets du contrat : force obligatoire, bonne foi et effet relatif"
  },
  {
   "type": "h3",
   "text": "La force obligatoire du contrat (art. 1103 C. civ.) : « Les contrats légalement formés tiennent lieu de loi à ceux qui les ont faits. » Ce principe impose aux signataires d'exécuter l'intégralité des prestations convenues avec la même autorité qu'une règle légale."
  },
  {
   "type": "h3",
   "text": "La révocation mutuelle et l'imprévision (art. 1193 et 1195 C. civ.) : En vertu de l'article 1193, les contrats ne peuvent être modifiés ou révoqués que par consentement mutuel (mutuus dissensus) ou pour les causes prévues par la loi ; toute modification unilatérale est proscrite. L'article 1195 autorise néanmoins la révision pour imprévision si un changement de circonstances imprévisible lors de la conclusion rend l'exécution excessivement onéreuse pour une partie qui n'en avait pas accepté le risque."
  },
  {
   "type": "h3",
   "text": "Le devoir de bonne foi (art. 1104 C. civ.) : « Les contrats doivent être négociés, formés et exécutés de bonne foi. » Cette disposition d'ordre public prohibe tout comportement déloyal ou abusif et exige transparence et coopération mutuelle."
  },
  {
   "type": "h3",
   "text": "L'effet relatif et l'opposabilité (art. 1199 et 1200 C. civ.) : L'article 1199 pose que le contrat ne crée d'obligations qu'entre les parties signataires ; les tiers ne peuvent en exiger l'exécution ni y être contraints. Cependant, selon l'article 1200, le contrat est opposable aux tiers qui doivent respecter son existence juridique."
  },
  {
   "type": "p",
   "text": "Mission de l'Îlot 1 :"
  },
  {
   "type": "h3",
   "text": "Expliquez la portée de la formule « tiennent lieu de loi » (art. 1103) et précisez si une partie peut modifier seule le prix convenu."
  },
  {
   "type": "h3",
   "text": "Distinguez le principe de l'effet relatif du contrat (art. 1199) de son opposabilité aux tiers (art. 1200) à travers un exemple concret."
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 2 — Encadrer l'exécution : clauses particulières et lutte contre les clauses abusives"
  },
  {
   "type": "h3",
   "text": "La clause de réserve de propriété (art. 2367 C. civ.) : Suspend le transfert de propriété d'un bien jusqu'au paiement intégral du prix convenu. Le vendeur conserve la propriété juridique même si la détention matérielle est transférée à l'acheteur, ce qui autorise sa revendication en cas de défaillance financière."
  },
  {
   "type": "h3",
   "text": "La clause pénale (art. 1231-5 C. civ.) : Fixe contractuellement et à l'avance un montant forfaitaire de dommages et intérêts en cas de retard ou d'inexécution. Elle possède un rôle à la fois indemnitaire et dissuasif. Le juge conserve un pouvoir modérateur pour réduire ou augmenter l'indemnité manifestement excessive ou dérisoire."
  },
  {
   "type": "h3",
   "text": "La clause résolutoire (art. 1225 C. civ.) : Prévoit la rupture automatique du contrat en cas de manquement expressément mentionné, sous réserve d'une mise en demeure préalable restée infructueuse visant explicitement cette clause."
  },
  {
   "type": "h3",
   "text": "La protection contre les clauses abusives (art. L. 212-1 C. conso. et 1110 C. civ.) : Dans les contrats d'adhésion conclus entre professionnels et consommateurs, toute clause créant un déséquilibre significatif entre les droits et obligations des parties est prohibée. On distingue les clauses noires (art. R. 212-1 C. conso., irréfragablement abusives) et les clauses grises (art. R. 212-2, présumées abusives avec preuve contraire possible). La sanction légale est absolue : la clause est réputée non écrite (effacée juridiquement) tandis que le contrat subsiste."
  },
  {
   "type": "p",
   "text": "Mission de l'Îlot 2 :"
  },
  {
   "type": "h3",
   "text": "Quelle clause permet à un vendeur de revendiquer ses marchandises livrées non payées, et quel est le pouvoir du juge sur une clause pénale ?"
  },
  {
   "type": "h3",
   "text": "Qu'est-ce qu'une clause abusive dans un contrat d'adhésion et quelle est la conséquence exacte de la mention « réputée non écrite » sur le reste du contrat ?"
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 3 — La mise en demeure et les sanctions graduées de l'inexécution"
  },
  {
   "type": "h3",
   "text": "La mise en demeure préalable (art. 1344 C. civ.) : Acte juridique formel (lettre recommandée avec AR ou acte de commissaire de justice) interpellant le débiteur pour lui accorder un délai raisonnable d'exécution. Elle constate officiellement le retard, fait courir les intérêts moratoires et transfère les risques de la chose au débiteur défaillant (art. 1344-2)."
  },
  {
   "type": "h3",
   "text": "Le panel gradué des remèdes à l'inexécution (art. 1217 C. civ.) :"
  },
  {
   "type": "h3",
   "text": "L'exception d'inexécution (art. 1219 C. civ.) : Refus provisoire d'exécuter sa propre prestation tant que le cocontractant n'exécute pas la sienne, sous réserve d'un manquement suffisamment grave."
  },
  {
   "type": "h3",
   "text": "L'exécution forcée en nature (art. 1221 C. civ.) : Contrainte judiciaire du débiteur à accomplir exactement la prestation promise (sous astreinte), sauf disproportion manifeste entre son coût pour le débiteur et son intérêt pour le créancier."
  },
  {
   "type": "h3",
   "text": "La réduction proportionnelle du prix (art. 1223 C. civ.) : Acceptation d'une prestation imparfaite en réduisant proportionnellement le prix exigé."
  },
  {
   "type": "h3",
   "text": "L'anéantissement du contrat (art. 1224 à 1229 C. civ.) : La résolution (contrats instantanés) efface rétroactivement le contrat avec restitutions réciproques ; la résiliation (contrats à exécution successive) met fin au contrat uniquement pour l'avenir sans rétroactivité."
  },
  {
   "type": "h3",
   "text": "La responsabilité contractuelle (art. 1231-1 C. civ.) : Attribution de dommages et intérêts pour compenser le préjudice direct subi du fait de l'inexécution, cumulable avec les remèdes précédents."
  },
  {
   "type": "p",
   "text": "Mission de l'Îlot 3 :"
  },
  {
   "type": "h3",
   "text": "Quels sont les effets juridiques immédiats produits par la mise en demeure ?"
  },
  {
   "type": "h3",
   "text": "Distinguez la résolution de la résiliation en précisant le type de contrat concerné et le sort des prestations passées."
  },
  {
   "type": "p",
   "text": "Grille de restitution croisée (Mise en commun en classe) Îlot Notions clés dégagées Mécanisme juridique pivot Piège évité Îlot 1 Force obligatoire (art. 1103), bonne foi (art. 1104), effet relatif (art. 1199). Impossibilité de modification unilatérale hors mutuus dissensus ou imprévision. Confondre effet relatif (pas d'obligation pour tiers) et opposabilité (le tiers doit respecter l'existence du contrat). Îlot 2 Réserve de propriété, clause pénale, clause résolutoire, clause abusive. Protection de la créance / dissuasion contractuelle / équilibre consommateur. Croire qu'une clause abusive annule tout le contrat (seule la clause est réputée non écrite). Îlot 3 Mise en demeure, exception d'inexécution, exécution forcée, résolution vs résiliation. Graduation des sanctions de l'art. 1217 C. civ. après sommation formelle. Appliquer la résolution rétroactive à un contrat à exécution successive (résiliation sans rétroactivité)."
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Tableau « Clauses & Sanctions de l'inexécution »"
  },
  {
   "type": "h4",
   "text": "Tableaux synthétiques opérationnels"
  },
  {
   "type": "p",
   "text": "Tableau A — Clauses particulières vs Clauses abusives Type de clause Fondement textuel Mécanisme & Utilité Contrôle ou sanction Réserve de propriété Art. 2367 C. civ. Suspend le transfert de propriété jusqu'au paiement complet. Revendication directe du bien entre les mains de l'acheteur défaillant. Clause pénale Art. 1231-5 C. civ. Fixation forfaitaire anticipée des dommages-intérêts en cas d'inexécution/retard. Pouvoir modérateur du juge si montant manifestement excessif ou dérisoire. Clause résolutoire Art. 1225 C. civ. Résolution automatique du contrat en cas de manquement déterminé. Exige une mise en demeure préalable infructueuse mentionnant la clause. Clause abusive (noire / grise) Art. L. 212-1 C. conso. & 1110 C. civ. Crée un déséquilibre significatif au détriment du consommateur. Réputée non écrite : effacement de la clause, maintien du contrat. Tableau B — Les 5 remèdes à l'inexécution et distinction Résolution / Résiliation Sanction (Art. 1217) Conditions d'exercice Effet sur le contrat Exemple d'application Exception d'inexécution Manquement suffisamment grave du débiteur (art. 1219). Suspension temporaire de sa propre obligation sans rupture. L'acheteur retient le paiement tant que la livraison n'est pas faite. Exécution forcée en nature Absence de disproportion manifeste de coût (art. 1221). Contrainte du débiteur à réaliser la prestation promise. Ordonnance de terminer des travaux sous astreinte journalière. Réduction du prix Prestation acceptée mais exécutée de façon imparfaite (art. 1223). Diminution proportionnelle du montant contractuel. Rabais consenti pour finitions non conformes sur un meuble. Résolution (Art. 1229) Contrats à exécution instantanée (vente, livraison unique). Anéantissement rétroactif avec restitutions réciproques. Restitution d'une voiture livrée non conforme contre remboursement. Résiliation (Art. 1229) Contrats à exécution successive (bail, travail, abonnement). Rupture pour l'avenir uniquement, sans effet rétroactif. Rupture d'un bail : le bailleur conserve les loyers passés échus. Dommages et intérêts Préjudice direct et prévisible résultant du manquement (art. 1231-1). Réparation par équivalent monétaire (cumulable avec tout remède). Indemnisation des pertes d'exploitation consécutives au retard. Pièges fréquents à éviter à l'écrit du Bac : 1° Ne confondez pas résolution (effet rétroactif pour contrats instantanés) et résiliation (effets pour l'avenir pour contrats successifs). 2° La sanction d'une clause abusive n'est jamais l'annulation globale du contrat, mais le fait d'être « réputée non écrite ». 3° L'exception d'inexécution suspend provisoirement l'obligation, elle ne rompt pas le contrat."
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "ul",
   "items": [
    "I. Les principes fondamentaux régissant l'exécution : Force obligatoire (art. 1103), intangibilité (art. 1193/1195), bonne foi (art. 1104), effet relatif et opposabilité (art. 1199/1200).",
    "II. L'aménagement conventionnel du contrat : Clauses particulières (réserve de propriété, pénale, résolutoire) et neutralisation des clauses abusives (noires et grises).",
    "III. Les sanctions de l'inexécution contractuelle : Mise en demeure préalable (art. 1344) et panel de l'art. 1217 (exception d'inexécution, exécution forcée, réduction du prix, résolution/résiliation, responsabilité contractuelle)."
   ]
  },
  {
   "type": "h4",
   "text": "Lexique juridique officiel à maîtriser"
  },
  {
   "type": "p",
   "text": "Force obligatoire : Principe selon lequel le contrat légalement conclu s'impose aux parties avec la même force contraignante qu'une règle de droit. Effet relatif : Principe limitant la création des obligations contractuelles aux seules parties signataires. Opposabilité : Obligation pour les tiers de reconnaître l'existence du contrat en tant que situation juridique. Clause abusive : Clause qui, dans un contrat d'adhésion entre professionnel et consommateur, crée un déséquilibre significatif entre leurs droits et obligations. Réputée non écrite : Sanction civile effaçant rétroactivement la clause litigieuse sans anéantir le contrat qui subsiste. Mise en demeure : Interpellation formelle enjoignant le débiteur d'exécuter son obligation contractuelle dans un délai déterminé."
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "h4",
   "text": "Exercice de fixation flash (Vrai / Faux)"
  },
  {
   "type": "h3",
   "text": "L'effet relatif signifie qu'un contrat engage et oblige l'ensemble des tiers.☐ Vrai   |   ☐ Faux"
  },
  {
   "type": "h3",
   "text": "Une clause abusive qualifiée de noire ou grise annule l'intégralité du contrat signé par le consommateur.☐ Vrai   |   ☐ Faux"
  },
  {
   "type": "h3",
   "text": "La mise en demeure est l'acte formel préalable par lequel le créancier somme le débiteur d'exécuter son obligation.☐ Vrai   |   ☐ Faux"
  },
  {
   "type": "h3",
   "text": "Rompre judiciairement un contrat de bail commercial pour loyers impayés constitue une résiliation.☐ Vrai   |   ☐ Faux"
  },
  {
   "type": "h3",
   "text": "L'exception d'inexécution met un terme définitif et irréversible aux obligations du contrat.☐ Vrai   |   ☐ Faux"
  },
  {
   "type": "h4",
   "text": "Cas pratique : Société « Bâti-Lorraine » (Metz / Nancy)"
  },
  {
   "type": "p",
   "text": "La SARL « Bâti-Lorraine », installée à Metz, a commandé auprès d'un fournisseur nancéien un engin de chantier d'une valeur de 15 000 €. Le bon de commande signé stipule une pénalité forfaitaire de 100 € par jour de retard de livraison. L'engin étant livré avec 10 jours de retard injustifié, Bâti-Lorraine déduit 1 000 € du montant réglé. Parallèlement, sur un chantier de rénovation, un client refuse de verser le second acompte contractuel exigible avant la pose de la charpente. Le gérant ordonne à ses équipes d'interrompre le chantier tant que les fonds ne sont pas virés. Questions à résoudre par la méthode du syllogisme juridique (Faits / Problème juridique / Règle de droit / Solution motivée) :"
  },
  {
   "type": "h3",
   "text": "Qualifiez la clause stipulée dans le contrat d'achat de l'engin et déterminez si la retenue de 1 000 € est juridiquement fondée."
  },
  {
   "type": "h3",
   "text": "Qualifiez le mécanisme juridique utilisé par le gérant face au refus de versement de l'acompte et appréciez sa licéité."
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Mise en situation : Mme Morel exploite une salle de sport à Nancy. Elle sollicite vos conseils juridiques face à deux litiges survenus ce mois-ci :"
  },
  {
   "type": "ul",
   "items": [
    "Situation 1 : Un fournisseur lui a livré cinq tapis de course professionnels pour 10 000 €. Mme Morel accusant trois mois de retard de paiement, le fournisseur lui a adressé une mise en demeure et menace de venir reprendre le matériel sans son accord.",
    "Situation 2 : Un adhérent refuse de régler ses mensualités depuis deux mois au motif que les douches de l'établissement sont hors service. Le contrat d'adhésion stipule : « La direction se réserve le droit de fermer l'accès aux douches sans réduction de prix ni indemnisation, l'abonné demeurant tenu au paiement intégral de ses mensualités »."
   ]
  },
  {
   "type": "p",
   "text": "Travail à réaliser (Note de consultation juridique — Barème sur 10 points) :"
  },
  {
   "type": "h3",
   "text": "Indiquez sous quelle condition stricte (quelle clause spécifique) le fournisseur peut revendiquer la propriété des tapis impayés (3 points)."
  },
  {
   "type": "h3",
   "text": "Analysez la validité de la clause relative aux douches et qualifiez le mécanisme juridique invoqué par l'adhérent (4 points)."
  },
  {
   "type": "h3",
   "text": "Déterminez la sanction que Mme Morel peut demander pour rompre le contrat d'abonnement en justifiant la qualification retenue (résolution ou résiliation) (3 points)."
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : Nul ne peut se faire justice à soi-même dans un État de droit, et le transfert de propriété s'opère en principe dès l'accord des volontés : pénétrer chez le client pour démonter les fenêtres exposerait l'artisan à des poursuites pénales. Avant toute sanction (hors exception d'inexécution), le créancier doit adresser au débiteur défaillant une mise en demeure formelle de s'exécuter dans un délai raisonnable (art. 1344 C. civ.)."
  },
  {
   "type": "h3",
   "text": "Question 2 : Pour se prémunir contre l'impayé, le menuisier pouvait insérer une clause de réserve de propriété (art. 2367 C. civ., retardant le transfert de propriété jusqu'au complet paiement) ou une clause résolutoire (art. 1225 C. civ.), tandis que la pénalité forfaitaire par jour de retard sur le chantier correspond à une clause pénale (art. 1231-5 C. civ.). En cas d'inexécution persistante, l'article 1217 du Code civil offre cinq sanctions cumulables si elles ne sont pas incompatibles : exception d'inexécution, exécution forcée en nature, réduction du prix, résolution du contrat et dommages-intérêts."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Ateliers Îlots 1, 2 et 3"
    },
    {
     "type": "p",
     "text": "Îlot 1 : La formule « tiennent lieu de loi » (art. 1103) confère au contrat une force contraignante absolue entre les signataires. Une modification unilatérale du prix est rigoureusement interdite hors mutuus dissensus (art. 1193) ou révision judiciaire pour imprévision (art. 1195). L'effet relatif (art. 1199) empêche qu'un tiers soit créancier ou débiteur du contrat, mais l'opposabilité (art. 1200) oblige le tiers à reconnaître l'existence de cette situation juridique. Îlot 2 : La clause de réserve de propriété (art. 2367 C. civ.) suspend le transfert de propriété jusqu'au règlement intégral. Sur la clause pénale (art. 1231-5), le juge dispose d'un pouvoir modérateur lui permettant de réviser le montant s'il est manifestement excessif ou dérisoire. Dans un contrat d'adhésion, une clause abusive crée un déséquilibre significatif au détriment du consommateur (noire ou grise) ; elle est réputée non écrite, ce qui entraîne sa disparition sans annuler le reste du contrat. Îlot 3 : La mise en demeure (art. 1344) constate le manquement, fait courir les intérêts moratoires de retard et transfère les risques au débiteur. La résolution (art. 1229) concerne les contrats instantanés et anéantit le contrat rétroactivement avec restitutions réciproques, alors que la résiliation s'applique aux contrats successifs et met fin au contrat uniquement pour l'avenir sans rétroactivité."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 — Vrai/Faux & Syllogisme Bâti-Lorraine"
    },
    {
     "type": "p",
     "text": "Vrai / Faux : 1. Faux (effet relatif : obligations limitées aux parties) | 2. Faux (seule la clause est réputée non écrite) | 3. Vrai | 4. Vrai (contrat à exécution successive) | 5. Faux (simple suspension temporaire). Syllogisme Bâti-Lorraine (Q1 - Retenue 1 000 €) : • Faits : Retard de 10 jours de livraison d'un engin avec clause de 100 €/jour. • Problème : La retenue forfaitaire est-elle légale ? • Règle : L'art. 1231-5 C. civ. autorise la clause pénale fixant forfaitairement les dommages et intérêts de retard sans avoir à prouver le préjudice. • Solution : La clause est valable et la déduction de 1 000 € est légale (sous réserve du pouvoir modérateur du juge s'il y a disproportion). Syllogisme Bâti-Lorraine (Q2 - Arrêt du chantier) : • Faits : Le client refuse de régler l'acompte contractuel avant pose de charpente. • Problème : L'entrepreneur peut-il stopper les travaux ? • Règle : L'art. 1219 C. civ. consacre l'exception d'inexécution permettant à une partie de suspendre sa prestation si le manquement de l'autre est suffisamment grave. • Solution : L'acompte conditionnant la suite des travaux, le manquement est grave : le gérant use légalement de l'exception d'inexécution."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 5 — Consultation Mme Morel (10 points)"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Reprise des tapis (3 pts) : Le fournisseur ne peut reprendre le matériel que si le contrat contient une clause de réserve de propriété expresse (art. 2367 C. civ.) suspendant le transfert de propriété jusqu'au parfait paiement, et après mise en demeure infructueuse. À défaut, le matériel appartient déjà à Mme Morel et le fournisseur ne peut que diligenter une exécution forcée par commissaire de justice."
  },
  {
   "type": "h3",
   "text": "Douches & défense de l'adhérent (4 pts) : L'adhérent use de l'exception d'inexécution (art. 1219 C. civ.). La clause exonérant la salle de toute indemnité tout en maintenant le paiement intégral crée un déséquilibre significatif dans un contrat d'adhésion professionnel/consommateur (art. L. 212-1 et R. 212-1 C. conso.) : c'est une clause abusive noire réputée non écrite. M. Durand est donc fondé à suspendre partiellement ou solliciter une réduction de prix (art. 1223 C. civ.)."
  },
  {
   "type": "h3",
   "text": "Rupture de l'abonnement (3 pts) : L'abonnement étant un contrat à exécution successive, la sanction applicable est la résiliation (art. 1229 al. 3 C. civ.). Elle met fin au contrat uniquement pour l'avenir sans rétroactivité : les mensualités échues correspondant aux périodes d'utilisation restent acquises."
  }
 ]
};

window.COURSE_SOURCES["tstmg-droit"].ch03 = {
 "titre": "Le dommage réparable (Typologie, caractères, réparation intégrale et assurance",
 "theme": "Thème 6 : Qu'est-ce qu'être responsable ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Cours magistral dialogué (questionnement progressif de la classe en 3 temps interactifs autour de la distinction responsabilité civile/pénale, de la qualification des dommages et de la réparation intégrale + relances orales). Livrable de synthèse finale : Carte mentale opérationnelle « Dommages & Réparation intégrale »."
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "ul",
   "items": [
    "Thème 6 : Qu'est-ce qu'être responsable ?",
    "Notions obligatoires : Responsabilité civile (fonction indemnitaire, art. 1240 C. civ.) vs responsabilité pénale (fonction répressive, infraction, peine) ; Typologie des dommages (dommage matériel : perte subie et gain manqué ; dommage corporel : répercussions patrimoniales et extrapatrimoniales / préjudice d'agrément ; dommage moral / préjudice d'affection des victimes par ricochet ; préjudice écologique art. 1246 C. civ.) ; Caractères du dommage réparable (personnel, direct, certain, perte d'une chance, légitime) ; Principe de réparation intégrale (« tout le dommage, rien que le dommage ») ; Mutualisation des risques par l'assurance (Sécurité sociale, assurance obligatoire de responsabilité civile, fonds de garantie : FGAO, FGTI, ONIAM).",
    "Capacités attendues : Distinguer responsabilité civile et responsabilité pénale ; qualifier la nature et les caractères d'un dommage réparable ; appliquer le principe de la réparation intégrale et expliquer le rôle de l'assurance dans la mutualisation des risques en mobilisant la méthode du syllogisme juridique."
   ]
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche (Mise en dialogue initiale)"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Tour de table oral — 5 min)"
  },
  {
   "type": "ul",
   "items": [
    "Si un chauffard raye votre voiture stationnée, que demandez-vous prioritairement à la justice : qu'il aille en prison ou qu'il prenne en charge la facture de réparation ?",
    "Si vous avez éprouvé une frayeur intense lors d'un accident de bus sans être blessé corporellement ni subir de casse, avez-vous subi un dommage indemnisable ?",
    "Peut-on demander réparation en justice pour la perte de rémunération issue d'un travail non déclaré (« travail au noir ») suite à un accident ?"
   ]
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Incendie des datacenters OVHcloud à Strasbourg et accident aux Arènes de Metz »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Lors de l'incendie des serveurs d'OVHcloud à Strasbourg, des centaines d'entreprises clientes ont perdu leurs bases de données, subi un arrêt d'exploitation et manqué la signature de marchés commerciaux en cours. À une autre échelle, aux Arènes de Metz, la chute d'un panneau publicitaire mal fixé blesse un spectateur à la clavicule, détruit son smartphone, l'empêche de se rendre le lendemain à un entretien d'embauche décisif et lui cause une phobie durable des salles bondées. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Le dommage en responsabilité civile : définition, types et caractères — Fiches-droit.com (visionner de 00:00 à 05:30)",
    "Consigne : Relevez pendant le visionnage les différentes catégories de dommages (matériel, corporel, moral) ainsi que les caractères cumulatifs exigés pour qu'un préjudice soit juridiquement réparable."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Qualification des préjudices) : À partir de la vidéo, classez selon leur nature juridique (matériel, corporel, moral) les préjudices subis par le spectateur messin et les entreprises clientes d'OVHcloud, puis qualifiez précisément le fait d'avoir manqué un entretien d'embauche ou un appel d'offres sérieux."
  },
  {
   "type": "h3",
   "text": "Question 2 (Civile vs Pénale & Réparation) : Distinguez l'objectif d'une action en responsabilité civile de celui de la responsabilité pénale, et précisez ce qu'implique le principe de réparation intégrale (« tout le dommage, rien que le dommage »)."
  },
  {
   "type": "h3",
   "text": "Déroulement du Cours magistral dialogué (3 temps interactifs)"
  },
  {
   "type": "h4",
   "text": "Temps 1 — Responsabilité civile vs pénale et typologie des dommages (matériel, corporel, moral, écologique)"
  },
  {
   "type": "p",
   "text": "A. Apport magistral structuré : Le droit français distingue rigoureusement deux ordres de responsabilité :"
  },
  {
   "type": "ul",
   "items": [
    "La responsabilité pénale (fonction répressive et dissuasive) : Elle sanctionne l'auteur d'une infraction (contravention, délit ou crime) troublant l'ordre public. Le procès oppose le ministère public (procureur de la République) au prévenu devant les juridictions répressives. Les sanctions prononcées sont des peines (amendes versées au Trésor public, travail d'intérêt général, emprisonnement).",
    "La responsabilité civile (fonction indemnitaire et réparatrice) : Fondée notamment sur l'article 1240 du Code civil, elle vise à effacer le préjudice privé subi par une victime. Elle oppose deux personnes privées devant les juridictions civiles pour l'allocation de dommages et intérêts compensatoires ou une remise en état en nature.",
    "Cumul possible : Un fait générateur unique peut engendrer les deux responsabilités. Par exemple, un conducteur ivre causant un accident commet une infraction pénale (délit routier sanctionné de prison/amende) tout en engageant sa responsabilité civile envers le piéton blessé pour l'indemnisation de ses préjudices."
   ]
  },
  {
   "type": "p",
   "text": "Pour calibrer l'indemnisation, la loi et la jurisprudence classent les atteintes en quatre natures distinctes :"
  },
  {
   "type": "ul",
   "items": [
    "Le dommage matériel (patrimonial) : Atteinte directe à l'actif financier ou aux biens matériels de la victime. Il comprend la perte subie (diminution concrète du patrimoine : véhicule détruit, matériel fracturé, frais engagés) et le gain manqué (bénéfices ou revenus professionnels dont la victime a été privée du fait du dommage).",
    "Le dommage corporel : Atteinte portée à l'intégrité physique ou physiologique de la personne humaine. Il présente une nature mixte selon la nomenclature Dinthillac : des répercussions patrimoniales (frais d'hospitalisation, aménagement du domicile, perte de salaires actuels et futurs) et des répercussions extrapatrimoniales (souffrances endurées, préjudice esthétique, déficit fonctionnel et préjudice d'agrément caractérisé par l'impossibilité de continuer à pratiquer un sport ou un loisir régulier).",
    "Le dommage moral (extrapatrimonial) : Souffrance psychique ou émotionnelle sans incidence marchande directe. Il recouvre l'atteinte à la vie privée, au droit à l'image ou à l'honneur, ainsi que le préjudice d'affection éprouvé par les proches (« victimes par ricochet ») en cas de décès ou d'invalidité grave d'un parent.",
    "Le préjudice écologique (art. 1246 C. civ.) : Atteinte non négligeable aux éléments ou fonctions des écosystèmes, réparée de façon autonome en priorité en nature (dépollution, réhabilitation) et indépendamment des répercussions économiques pour les humains."
   ]
  },
  {
   "type": "p",
   "text": "Relance dialoguée (Débat flash en classe) : « Si un automobiliste en état d'ivresse renverse un piéton, faut-il choisir entre le poursuivre au pénal (prison/amende) ou lui +demander des dommages-intérêts au civil ? Pourquoi ? » Questions de vérification de la trace écrite (Temps 1) :"
  },
  {
   "type": "h3",
   "text": "Quelle est la distinction fondamentale entre la finalité d'une peine pénale et celle de dommages et intérêts civils ?"
  },
  {
   "type": "h3",
   "text": "À quelle sous-catégorie précise de dommage se rattache l'impossibilité de pratiquer le piano suite à la fracture d'une main ?"
  },
  {
   "type": "h4",
   "text": "Temps 2 — Le filtrage juridique : les quatre caractères cumulatifs du dommage réparable"
  },
  {
   "type": "p",
   "text": "A. Apport magistral structuré : Tout désagrément ou préjudice subi n'ouvre pas automatiquement droit à indemnisation judiciaire. Le juge applique un filtre strict exigeant la réunion de quatre caractères cumulatifs :"
  },
  {
   "type": "h3",
   "text": "Personnel : Seule la personne qui subit le préjudice a qualité pour agir. Le droit distingue la victime directe (atteinte subie immédiatement) et la victime indirecte ou par ricochet (proches subissant un contre-coup moral ou la privation de ressources financières consécutive à l'accident)."
  },
  {
   "type": "h3",
   "text": "Direct : Il doit exister un lien de causalité immédiat et certain entre le fait générateur fautif et le préjudice allégué. Les dommages lointains, imprévisibles ou en cascade liés à des facteurs extérieurs sont exclus."
  },
  {
   "type": "h3",
   "text": "Certain : Le dommage doit être actuel (déjà avéré) ou futur mais scientifiquement certain dans son avènement (ex. : rééducation obligatoire programmée). Les dommages hypothétiques ou purement éventuels ne sont pas indemnisables. Toutefois, la jurisprudence consacre la perte d'une chance : la disparition actuelle et certaine d'une opportunité favorable sérieuse (ex. : ne pas pouvoir passer un concours en raison d'un accident). Le juge répare la valeur de la chance perdue au prorata de sa probabilité, et non le résultat final incertain."
  },
  {
   "type": "h3",
   "text": "Légitime : L'intérêt lésé doit être licite et conforme à l'ordre public et aux bonnes mœurs. La jurisprudence refuse toute indemnisation pour la perte de gains tirés du travail dissimulé ou la destruction d'objets prohibés (stupéfiants, contrefaçons)."
  },
  {
   "type": "p",
   "text": "Relance dialoguée (Paradoxe juridique en classe) : « Un candidat empêché de passer son concours d'entrée à cause d'un accident de bus peut-il obtenir 100 % du salaire futur du métier visé ? Pourquoi les juges utilisent-ils la notion de \"perte d'une chance\" ? » Questions de vérification de la trace écrite (Temps 2) :"
  },
  {
   "type": "h3",
   "text": "Pourquoi un chauffeur de taxi victime d'un accrochage ne peut-il pas demander réparation pour la perte de courses non déclarées au fisc ?"
  },
  {
   "type": "h3",
   "text": "Quelle nuance le juge civil opère-t-il entre un « préjudice hypothétique » et la « perte d'une chance » ?"
  },
  {
   "type": "h4",
   "text": "Temps 3 — Le principe de réparation intégrale et la mutualisation des risques par l'assurance"
  },
  {
   "type": "p",
   "text": "A. Apport magistral structuré : La réparation civile en droit français obéit à deux principes majeurs :"
  },
  {
   "type": "ul",
   "items": [
    "Le principe de réparation intégrale : La victime doit être replacée dans l'exacte situation où elle se serait trouvée en l'absence du fait générateur (adage fondamental : « réparer tout le dommage, mais rien que le dommage »). Ce principe implique deux corollaires :",
    "Pas d'appauvrissement : Tous les postes de préjudices directs et certains prouvés doivent être indemnisés à leur valeur réelle de remplacement.",
    "Pas d'enrichissement : L'indemnisation ne peut excéder le dommage réel. Le droit français rejette les dommages et intérêts dits punitifs : le montant versé dépend uniquement de l'ampleur du dommage subi, et non de la malveillance de l'auteur.",
    "La mutualisation des risques et l'assurance : Si l'auteur du dommage est insolvable ou inconnu, la victime risquerait de ne percevoir aucune indemnité. Le système juridique mutualise ce risque :",
    "Le contrat d'assurance : Les assurés cotisent à un fonds commun qui indemnise les rares victimes de sinistres (calcul des probabilités).",
    "La Sécurité sociale : Prend immédiatement en charge les dépenses de santé et indemnités journalières, avant d'exercer un recours contre le responsable.",
    "Les assurances de responsabilité civile obligatoires : Imposées par la loi pour les activités à risques (automobile, chasse, professions médicales, bâtiment).",
    "Les fonds de garantie légaux : Solidarité nationale prenant le relais si l'auteur est inconnu ou non assuré (FGAO pour les accidents routiers, FGTI pour le terrorisme et les infractions graves, ONIAM pour les accidents médicaux sans faute)."
   ]
  },
  {
   "type": "p",
   "text": "Relance dialoguée (Débat flash en classe) : « Si un responsable de dommage est insolvable ou prend la fuite après un accident de la route, la victime reste-t-elle sans indemnisation ? Quel mécanisme prend le relais ? » Questions de vérification de la trace écrite (Temps 3) :"
  },
  {
   "type": "h3",
   "text": "Pourquoi le juge civil refuse-t-il d'accorder 5 000 € à une victime dont la voiture accidentée n'en valait que 2 000 € ?"
  },
  {
   "type": "h3",
   "text": "Quel organisme public intervient pour indemniser un piéton fauché par un automobiliste ayant pris la fuite ?"
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Carte mentale « Dommages & Réparation intégrale »"
  },
  {
   "type": "h4",
   "text": "Carte mentale « Dommages & Réparation intégrale » (Synthèse visuelle mobile)"
  },
  {
   "type": "p",
   "text": "NŒUD CENTRAL : LE DOMMAGE RÉPARABLE EN DROIT CIVIL"
  },
  {
   "type": "ul",
   "items": [
    "BRANCHE 1 : QUALIFIER LA NATURE DU PRÉJUDICE",
    "Dommage matériel (patrimonial) : Perte subie (damnum emergens) + Gain manqué (lucrum cessans).",
    "Dommage corporel : Mixte (soins, pertes de salaires + souffrances, esthétique, préjudice d'agrément).",
    "Dommage moral (extrapatrimonial) : Atteinte aux droits personnels + Préjudice d'affection (victimes par ricochet).",
    "Préjudice écologique : Atteinte non négligeable aux écosystèmes (art. 1246 C. civ. / priorité en nature).",
    "BRANCHE 2 : VÉRIFIER LES 4 CARACTÈRES CUMULATIFS",
    "Personnel : Victime directe ou victime par ricochet.",
    "Direct : Lien de causalité logique et sans intermédiaire exclusif.",
    "Certain : Actuel ou futur inéluctable (dommage éventuel exclu / Perte d'une chance indemnisée au prorata).",
    "Légitime : Conforme à l'ordre public (exclusion du travail dissimulé et activités illicites).",
    "BRANCHE 3 : APPLIQUER LA RÉPARATION & LA MUTUALISATION",
    "Principe de réparation intégrale : « Tout le dommage, rien que le dommage » (zéro enrichissement sans cause, zéro pénalité).",
    "Mutualisation des risques : Sécurité sociale + Assurances RC obligatoires + Fonds de garantie publics (FGAO, FGTI, ONIAM)."
   ]
  },
  {
   "type": "p",
   "text": "Pièges fréquents à éviter à l'écrit du Bac :1. Confondre responsabilité civile (réparation par dommages et intérêts) et responsabilité pénale (peines pour trouble à l'ordre public).2. Assimiler la « perte d'une chance » à un gain futur automatique : seule la disparition de la chance est réparée, pas l'avantage escompté.3. Oublier que la faute de l'auteur n'augmente pas les dommages-intérêts : en droit français, il n'existe pas de dommages-intérêts punitifs."
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "h3",
   "text": "La distinction des responsabilités et la typologie des préjudices : Civile vs Pénale, dommages matériel, corporel, moral et écologique."
  },
  {
   "type": "h3",
   "text": "Les quatre caractères du dommage réparable : Personnel, direct, certain (théorie de la perte d'une chance) et légitime."
  },
  {
   "type": "h3",
   "text": "La réparation intégrale et la collectivisation des risques : Remise en état sans enrichissement, contrat d'assurance et fonds de solidarité nationale."
  },
  {
   "type": "h4",
   "text": "Lexique juridique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "Dommages et intérêts : Somme d'argent allouée par le juge civil pour indemniser la victime d'un préjudice.",
    "Préjudice d'agrément : Poste de dommage corporel extrapatrimonial réparant l'impossibilité de pratiquer une activité sportive ou un loisir.",
    "Victime par ricochet : Personne proche subissant un dommage personnel moral (affection) ou matériel consécutif au dommage d'une victime directe.",
    "Perte d'une chance : Disparition actuelle et certaine d'une éventualité favorable raisonnablement prévisible.",
    "Réparation intégrale : Principe prescrivant de rétablir la victime dans son état antérieur sans appauvrissement ni enrichissement."
   ]
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "h4",
   "text": "Exercice de fixation (Vrai / Faux justifié)"
  },
  {
   "type": "ul",
   "items": [
    "Une société industrielle polluant illégalement une nappe phréatique cause un préjudice écologique réparable indépendamment de tout dommage corporel ou patrimonial humain.[ ] Vrai    [ ] Faux",
    "Le préjudice esthétique (cicatrices corporelles) constitue un dommage matériel patrimonial.[ ] Vrai    [ ] Faux",
    "Un dommage futur incertain, purement éventuel ou hypothétique peut donner lieu à indemnisation civile intégrale.[ ] Vrai    [ ] Faux",
    "Le principe de réparation intégrale vise à sanctionner l'auteur en enrichissant la victime au-delà de son préjudice constaté.[ ] Vrai    [ ] Faux"
   ]
  },
  {
   "type": "h4",
   "text": "Cas pratique guidé : « Incident Place Stanislas »"
  },
  {
   "type": "p",
   "text": "M. Laurent, artisan menuisier à Nancy, consomme un café en terrasse sur la Place Stanislas. Un utilitaire de livraison de l'entreprise « Est-Express » effectue une manœuvre imprudente en marche arrière et renverse la terrasse. M. Laurent est projeté au sol. Bilan de l'accident :"
  },
  {
   "type": "ul",
   "items": [
    "Une entorse ligamentaire au poignet droit (frais médicaux, attelle et rééducation fonctionnelle).",
    "Son ordinateur portable professionnel d'une valeur vénale de 1 200 € est brisé.",
    "Une montre contrefaite qu'il venait d'acquérir illégalement pour la revendre à un tiers a été détruite dans le choc (il réclame 500 € pour cette perte).",
    "Très choqué par la violence du choc, il développe une anxiété sévère des terrasses ouvertes."
   ]
  },
  {
   "type": "p",
   "text": "Consigne de travail (Méthode du syllogisme juridique) :"
  },
  {
   "type": "h3",
   "text": "Qualifiez juridiquement la nature de chacun des préjudices subis par M. Laurent."
  },
  {
   "type": "h3",
   "text": "Rédigez le syllogisme juridique complet (Majeure, Mineure, Conclusion) examinant le bien-fondé de la demande d'indemnisation de 500 € relative à la montre de contrefaçon détruite."
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Mise en situation d'évaluation : Stagiaire au sein d'un cabinet d'expertise juridique et d'assurance, vous étudiez le dossier de Mme Garcia. Victime d'une violente intoxication alimentaire suite à un repas dans un restaurant messin, elle a dû être hospitalisée trois jours. Elle formule trois réclamations :"
  },
  {
   "type": "h3",
   "text": "Le remboursement du reste à charge de ses frais de séjour hospitalier et de soins médicaux (380 €)."
  },
  {
   "type": "h3",
   "text": "Une indemnisation pour le traumatisme psychologique persistant et son impossibilité temporaire de s'alimenter sereinement à l'extérieur."
  },
  {
   "type": "h3",
   "text": "50 000 € de dédommagement au motif qu'elle devait passer le lendemain un casting télévisé de chant qu'elle était, selon ses dires, certaine de remporter pour entamer une carrière internationale de vedette."
  },
  {
   "type": "p",
   "text": "Barème officiel de notation (10 points) :"
  },
  {
   "type": "ul",
   "items": [
    "Partie 1 (4 points) : Qualification juridique et appréciation de la réparabilité des demandes 1 et 2 (distinction matériel/corporel/moral, vérification des caractères personnel, direct, certain et légitime).",
    "Partie 2 (4 points) : Analyse de la demande 3 au regard du caractère certain du dommage et application de la théorie de la perte d'une chance (distinction rigoureuse entre gain espéré hypothétique et perte d'une chance réelle).",
    "Partie 3 (2 points) : Forme, rigueur du vocabulaire juridique et clarté de la note de synthèse rédigée pour la cliente."
   ]
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : La destruction des serveurs/données, la perte d'exploitation (gain manqué) et le smartphone brisé constituent des dommages matériels (patrimoniaux). La fracture de la clavicule et les frais médicaux relèvent du dommage corporel, tandis que la phobie et les insomnies constituent un dommage moral (extrapatrimonial). Enfin, l'impossibilité de passer un entretien final ou de remporter un contrat probable constitue une perte d'une chance réelle et sérieuse (préjudice certain évalué à une fraction du gain espéré, et non à 100 % du salaire ou du marché)."
  },
  {
   "type": "h3",
   "text": "Question 2 : La responsabilité pénale a une fonction répressive (punir une infraction troublant l'ordre public par une peine d'amende ou de prison), tandis que la responsabilité civile a une fonction indemnitaire (réparer le préjudice privé d'une victime par des dommages-intérêts, en mobilisant l'assurance). Le principe de réparation intégrale impose de replacer la victime dans l'état où elle se serait trouvée sans le sinistre, sans perte ni enrichissement."
  },
  {
   "type": "h4",
   "text": "Corrigé des relances dialoguées & questions de trace écrite (Temps 1, 2 et 3)"
  },
  {
   "type": "h3",
   "text": "Temps 1 : On ne choisit pas nécessairement entre pénal et civil : la victime peut se constituer partie civile devant le tribunal correctionnel pour solliciter la réparation civile tout en participant à l'action publique répressive. La peine sanctionne une infraction envers la société (amende versée à l'État), tandis que les dommages et intérêts compensent le préjudice personnel de la victime (art. 1240 C. civ.). L'impossibilité de pratiquer le piano constitue un préjudice d'agrément (dommage corporel extrapatrimonial selon la nomenclature Dinthillac)."
  },
  {
   "type": "h3",
   "text": "Temps 2 : Le candidat ne peut pas réclamer l'intégralité des salaires futurs du métier visé car la réussite au concours était par nature incertaine (dommage purement hypothétique). En revanche, la privation d'une chance sérieuse et réelle d'y concourir constitue une disparition actuelle indemnisable au prorata de sa probabilité statistique de succès. Le chauffeur de taxi ne peut être indemnisé pour des courses non déclarées en raison du défaut du caractère légitime du dommage (incompatibilité avec l'ordre public et la loi fiscale)."
  },
  {
   "type": "h3",
   "text": "Temps 3 : Allouer 5 000 € pour un véhicule valant 2 000 € violerait le principe de réparation intégrale en créant un enrichissement sans cause au détriment du responsable (« réparer tout le dommage, rien que le dommage »). Si un automobiliste prend la fuite ou n'est pas assuré, le FGAO (Fonds de garantie des assurances obligatoires) intervient au nom de la solidarité nationale pour indemniser la victime."
  },
  {
   "type": "h4",
   "text": "Corrigé Section 4 : Fixation et Syllogisme Place Stanislas"
  },
  {
   "type": "h3",
   "text": "Vrai / Faux : Item 1 : VRAI (art. 1246 C. civ. : préjudice autonome réparable par priorité en nature) ; Item 2 : FAUX (préjudice corporel extrapatrimonial selon la nomenclature Dinthillac) ; Item 3 : FAUX (le dommage réparable doit être certain, l'hypothétique est exclu) ; Item 4 : FAUX (la réparation intégrale proscrit tout enrichissement de la victime)."
  },
  {
   "type": "h3",
   "text": "Syllogisme juridique (Montre contrefaite - 500 €) :"
  },
  {
   "type": "h3",
   "text": "Majeure (Règle de droit) : Selon l'article 1240 du Code civil et la jurisprudence constante, pour ouvrir droit à réparation civile, le préjudice doit impérativement réunir quatre caractères cumulatifs, dont le caractère légitime : le droit ne protège que les intérêts conformes aux lois, à l'ordre public et aux bonnes mœurs."
  },
  {
   "type": "h3",
   "text": "Mineure (Application aux faits) : En l'espèce, M. Laurent réclame le remboursement d'une montre de contrefaçon dont l'acquisition et le commerce sont expressément pénalisés par la législation sur la propriété intellectuelle."
  },
  {
   "type": "h3",
   "text": "Conclusion : Le préjudice invoqué découle de la détention d'un bien illicite et ne présente aucun caractère légitime. Le juge déboutera intégralement M. Laurent de sa demande de 500 €."
  },
  {
   "type": "h4",
   "text": "Corrigé Section 5 : Note juridique Mme Garcia (Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Note juridique à l'attention de Mme Garcia : Madame, nous avons analysé le dossier indemnitaire relatif à votre intoxication alimentaire au restaurant messin. Vos deux premières demandes sont parfaitement fondées et ouvriront droit à indemnisation intégrale (art. 1240 C. civ.). D'une part, vos frais médicaux et d'hospitalisation non remboursés (380 €) constituent un dommage corporel à répercussion patrimoniale directe (perte subie), répondant aux caractères personnel, certain, direct et légitime. D'autre part, l'anxiété alimentaire consécutive à l'accident représente un dommage moral réparable au titre du déficit fonctionnel temporaire et des souffrances psychologiques endurées. Concernant votre troisième demande de 50 000 € au titre du casting télévisé manqué, elle sera rejetée dans sa formulation actuelle. La promesse de gains futurs d'une carrière de vedette internationale constitue un dommage hypothétique et incertain qui ne satisfait pas à l'exigence de certitude du dommage réparable. En application de la théorie prétorienne de la perte d'une chance, le tribunal n'indemnisera jamais les profits futurs escomptés, mais pourra vous allouer une fraction modérée et raisonnable calculée sur la disparition démontrée d'une opportunité sérieuse de participation au concours. L'assureur de responsabilité civile de l'établissement de restauration sera tenu d'exécuter les règlements correspondants."
  }
 ]
};

window.COURSE_SOURCES["tstmg-droit"].ch04 = {
 "titre": "Les différents régimes de responsabilité (Contractuelle, extracontractuelle, régimes spéciaux et exonération",
 "theme": "Thème 6 : Qu'est-ce qu'être responsable ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Cours magistral structuré (formalisation pas à pas en 3 séquences balisées : responsabilité contractuelle vs extracontractuelle & 5 faits générateurs ➔ 4 régimes spéciaux de plein droit ➔ 3 causes d'exonération, avec point de vigilance et application immédiate avant chaque passage de bloc). Livrable de synthèse finale : Arbre de décision « Responsabilité & Exonération »."
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 6 : Qu'est-ce qu'être responsable ? Notions obligatoires : Principe de non-cumul, responsabilité civile contractuelle (art. 1231-1 C. civ., obligation de moyens, de résultat, de sécurité, clauses limitatives/exonératoires art. 1170 C. civ. / jurisprudence Chronopost), responsabilité civile extracontractuelle (fait personnel art. 1240-1241, fait des choses et garde art. 1242 al. 1, fait d'autrui parents/commettants art. 1242 al. 4 et 5, fait des animaux art. 1243, ruine des bâtiments art. 1244), régimes spéciaux de plein droit (loi Badinter du 5 juillet 1985 et faute inexcusable exclusive, produits défectueux art. 1245 et s., accident du travail AT/MP, préjudice écologique art. 1246 et s.), causes d'exonération (force majeure art. 1218 : imprévisible, irrésistible, extérieur ; fait ou faute de la victime ; fait d'un tiers). Capacités attendues : Choisir le régime de responsabilité civile applicable en respectant le principe de non-cumul ; identifier le fait générateur ou le régime spécial d'indemnisation ; apprécier les causes d'exonération de responsabilité selon la méthode du syllogisme juridique."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "p",
   "text": "Question 1 : Si un artisan abîme votre parquet en installant une cuisine, est-ce la même règle de droit qui s'applique que si un inconnu raye votre voiture dans la rue ? Question 2 : Si vous êtes renversé par une voiture alors que vous traversiez en dehors des clous, le conducteur doit-il payer ? Question 3 : Une tempête exceptionnelle empêche la livraison de votre colis. Le transporteur est-il responsable du retard ?"
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Collision place Stanislas à Nancy et produits défectueux : quel régime de responsabilité choisir ? »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Sur la place Stanislas à Nancy, un livreur salarié circulant à vélo électrique percute et blesse un piéton ; dans la chute, le repas commandé par un client via l'application du restaurant est détruit. Parallèlement, l'actualité judiciaire (comme l'affaire des pizzas contaminées Buitoni ou les collisions impliquant des véhicules terrestres à moteur) rappelle que le droit français articule responsabilité contractuelle, responsabilité extracontractuelle et régimes spéciaux d'indemnisation de plein droit. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : La responsabilité civile — Jurixio (04:40)",
    "Consigne : Repérez dans la vidéo les trois conditions constantes de la responsabilité civile, la frontière stricte entre régime contractuel et régime extracontractuel (délictuel), ainsi que les différents faits générateurs."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question A (Principe de non-cumul) : À partir de la vidéo et du cas nancéien, expliquez pourquoi le client qui n'a pas reçu son repas et le piéton blessé ne peuvent pas agir sur le même régime de responsabilité civile, et qualifiez le régime applicable à chacun."
  },
  {
   "type": "h3",
   "text": "Question B (Fait d'autrui & Régimes spéciaux) : Sur quel fondement le piéton blessé peut-il demander réparation directement à l'entreprise employant le livreur salarié, et quel régime spécial s'appliquerait si la victime avait été intoxiquée par un produit alimentaire industriel défectueux ?"
  },
  {
   "type": "h3",
   "text": "Cours magistral structuré (3 séquences balisées)"
  },
  {
   "type": "h4",
   "text": "Séquence 1 — Responsabilité contractuelle vs extracontractuelle (Principe de non-cumul et 5 faits générateurs)"
  },
  {
   "type": "p",
   "text": "A. Les conditions communes et le principe de non-cumul Toute mise en jeu de la responsabilité civile requiert impérativement trois conditions cumulatives : un fait générateur, un dommage réparable (certain, direct et personnel) et un lien de causalité direct entre eux. En vertu du principe de non-cumul, les régimes contractuel et extracontractuel sont exclusifs l'un de l'autre : si un dommage survient dans l'exécution d'un contrat valable, la victime doit obligatoirement agir sur le terrain contractuel. B. La responsabilité civile contractuelle (art. 1231-1 du Code civil) Elle sanctionne l'inexécution, l'exécution défectueuse ou le retard dans l'exécution d'une obligation née d'un contrat valable. Selon la volonté des parties et la nature de la prestation, on distingue :"
  },
  {
   "type": "ul",
   "items": [
    "L'obligation de moyens : Le débiteur promet seulement d'employer ses meilleurs efforts et sa diligence (ex. médecin, avocat). La victime doit obligatoirement prouver une faute ou une négligence.",
    "L'obligation de résultat : Le débiteur garantit un résultat déterminé et précis (ex. livreur, transporteur ferroviaire). La non-obtention du résultat suffit à engager sa responsabilité de plein droit.",
    "L'obligation de sécurité : Obligation prétorienne imposant au professionnel de préserver l'intégrité physique du client (de résultat en cas de passivité de la victime, de moyens si elle conserve son autonomie).",
    "Les clauses limitatives ou exonératoires de responsabilité : Valables entre professionnels sauf faute lourde/dolosive ou privation de l'obligation essentielle (art. 1170 C. civ., arrêt Chronopost). En revanche, elles sont strictement réputées non écrites et abusives à l'égard des consommateurs."
   ]
  },
  {
   "type": "p",
   "text": "C. La responsabilité civile extracontractuelle (art. 1240 à 1244 du Code civil) Elle régit les préjudices survenus en l'absence de tout lien contractuel valide, structurée autour de 5 faits générateurs :"
  },
  {
   "type": "h3",
   "text": "Fait personnel (art. 1240 et 1241 C. civ.) : Responsabilité subjective exigeant la preuve d'une faute intentionnelle (délit) ou d'imprudence (quasi-délit)."
  },
  {
   "type": "h3",
   "text": "Fait des choses (art. 1242 al. 1 C. civ.) : Responsabilité objective de plein droit pesant sur le gardien de la chose ayant causé le dommage (pouvoirs d'usage, de direction et de contrôle)."
  },
  {
   "type": "h3",
   "text": "Fait d'autrui (art. 1242 al. 4 et 5 C. civ.) : Responsabilité des père et mère pour leur enfant mineur cohabitant ; responsabilité des commettants (employeurs) pour les préjudices causés par leurs préposés (salariés) agissant dans l'exercice de leurs fonctions."
  },
  {
   "type": "h3",
   "text": "Fait des animaux (art. 1243 C. civ.) : Responsabilité de plein droit du propriétaire ou gardien de l'animal (qu'il soit sous sa garde, égaré ou échappé)."
  },
  {
   "type": "h3",
   "text": "Ruine des bâtiments (art. 1244 C. civ.) : Responsabilité du propriétaire en cas de défaut d'entretien ou de vice de construction."
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : En vertu du principe de non-cumul, la victime liée par un contrat valide ne peut jamais choisir d'agir sur le terrain extracontractuel (art. 1240) pour contourner une clause limitative ou espérer obtenir des indemnités plus élevées."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 1 :",
   "items": []
  },
  {
   "type": "p",
   "text": "Q1. Un passager d'un train SNCF blessé lors d'un déraillement peut-il choisir d'attaquer la SNCF sur le fondement de l'article 1240 du Code civil ? Justifiez. Q2. Dans quel cas un employeur n'est-il pas responsable des agissements dommageables de son salarié ?"
  },
  {
   "type": "h4",
   "text": "Séquence 2 — Les régimes spéciaux d'indemnisation de plein droit (Objectifs)"
  },
  {
   "type": "p",
   "text": "Pour protéger les victimes en situation de vulnérabilité et accélérer leur indemnisation, le législateur a instauré des régimes autonomes dispensant la victime de prouver une faute :"
  },
  {
   "type": "ul",
   "items": [
    "La loi Badinter du 5 juillet 1985 (accidents de la circulation) : Dès lors qu'un véhicule terrestre à moteur (VTAM) est impliqué dans un accident sur voie publique ou privée, les non-conducteurs (piétons, cyclistes, passagers) sont quasi automatiquement indemnisés de leurs préjudices corporels. La force majeure et le fait d'un tiers sont inopposables. Seule une faute inexcusable (d'une exceptionnelle gravité) constituant la cause exclusive du dommage peut écarter l'indemnisation. Les victimes super-protégées (< 16 ans, > 70 ans ou invalidité > 80 %) sont indemnisées sans réserve, sauf recherche volontaire du dommage (suicide).",
    "La responsabilité du fait des produits défectueux (art. 1245 et s. C. civ.) : Le producteur (ou fabricant, importateur) est responsable de plein droit du dommage causé par un défaut de sécurité de son produit mis en circulation (défaut n'offrant pas la sécurité à laquelle on peut légitimement s'attendre). Ce régime protège toute victime (acheteur ou tiers usager). Délais stricts : action prescrite 3 ans après la découverte du dommage et du défaut, et forclusion 10 ans après la mise en circulation du produit.",
    "L'accident du travail et de trajet (Code de la sécurité sociale) : Prise en charge forfaitaire automatique par la branche AT/MP de la Sécurité sociale, sans recherche de faute de l'employeur. Majoration de rente en cas de faute inexcusable de l'employeur (conscience du danger et absence de mesures préventives requises).",
    "La réparation du préjudice écologique (art. 1246 et s. C. civ.) : Toute personne causant une atteinte non négligeable aux éléments et fonctions des écosystèmes doit réparer ce préjudice, avec priorité absolue à la réparation en nature."
   ]
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : La responsabilité du fait des produits défectueux s'applique de plein droit même en l'absence de tout contrat entre le fabricant et la victime (ex. un passant blessé par l'explosion d'une batterie d'hoverboard)."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 2 :",
   "items": []
  },
  {
   "type": "p",
   "text": "Q1. Un piéton de 72 ans traverse au feu rouge en courant et est percuté par une automobile. Sera-t-il indemnisé de ses blessures ? Pourquoi ? Q2. Une batterie de téléphone achetée il y a 12 ans explose chez un particulier. Peut-il encore agir sur le terrain de la responsabilité des produits défectueux ?"
  },
  {
   "type": "h4",
   "text": "Séquence 3 — Les causes d'exonération de responsabilité (Rupture du lien de causalité)"
  },
  {
   "type": "p",
   "text": "Le défendeur peut s'exonérer de sa responsabilité en démontrant une cause étrangère qui rompt le lien de causalité :"
  },
  {
   "type": "h3",
   "text": "La force majeure (art. 1218 C. civ.) : Événement réunissant 3 critères cumulatifs stricts : imprévisible (ne pouvant être anticipé lors de l'engagement), irrésistible (insurmontable, dont les effets ne peuvent être évités) et extérieur à l'auteur. Effet : exonération totale de responsabilité."
  },
  {
   "type": "h3",
   "text": "Le fait ou la faute de la victime : Comportement imprudent de la victime ayant concouru au dommage. Effet : exonération partielle par partage de responsabilité (sauf si la faute présente les caractères de la force majeure, auquel cas l'exonération est totale)."
  },
  {
   "type": "h3",
   "text": "Le fait d'un tiers : Intervention d'une personne étrangère aux parties. Effet : exonération totale uniquement si le fait du tiers présente les caractères de la force majeure. Dans le cas contraire, l'auteur et le tiers sont tenus solidairement envers la victime, l'auteur disposant ensuite d'un recours récursoire."
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : La force majeure exige la réunion cumulative de 3 critères stricts (imprévisible, irrésistible, extérieur) : des embouteillages habituels sur autoroute ou une pluie saisonnière normale ne sont jamais juridiquement imprévisibles."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 3 :",
   "items": []
  },
  {
   "type": "p",
   "text": "Q1. Une entreprise de transport est bloquée 24h sur l'autoroute A31 par une chute de neige en janvier. Peut-elle invoquer la force majeure face à ses clients ? Q2. Quelle est la conséquence pour le défendeur si la faute de la victime est reconnue mais ne constitue pas un cas de force majeure ?"
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Arbre de décision « Responsabilité & Exonération »"
  },
  {
   "type": "h4",
   "text": "Arbre de décision « Responsabilité & Exonération » (Synthèse opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Étape d'analyse Critère juridique de qualification Conséquence et régime applicable Étape 1 : Contrat Existe-t-il un contrat valable reliant l'auteur et la victime au moment du préjudice ? Oui ➔ Responsabilité contractuelle (art. 1231-1 C. civ.). Principe de non-cumul impératif. Non ➔ Passer à l'Étape 2. Étape 2 : Régime spécial S'agit-il d'un accident de la circulation (VTAM), d'un produit défectueux, d'un accident du travail ou d'un dommage à l'environnement ? Oui ➔ Appliquer le régime spécial de plein droit (Loi Badinter 1985, art. 1245 C. civ., AT/MP, art. 1246 C. civ.). Non ➔ Passer à l'Étape 3. Étape 3 : Fait générateur Quel est le fait générateur extracontractuel à qualifier parmi les 5 prévus par le Code civil ?"
  },
  {
   "type": "ul",
   "items": [
    "Fait personnel (art. 1240-1241)",
    "Fait des choses (art. 1242 al. 1)",
    "Fait d'autrui (art. 1242 al. 4/5)",
    "Fait des animaux (art. 1243)",
    "Ruine du bâtiment (art. 1244)"
   ]
  },
  {
   "type": "p",
   "text": "Étape 4 : Exonération L'auteur peut-il invoquer une rupture du lien de causalité ?"
  },
  {
   "type": "ul",
   "items": [
    "Force majeure (imprévisible, irrésistible, extérieur) ➔ Exonération totale.",
    "Faute de la victime ➔ Exonération partielle (partage de responsabilité).",
    "Fait d'un tiers ➔ Responsabilité solidaire (sauf si assimilable à la force majeure)."
   ]
  },
  {
   "type": "p",
   "text": "Pièges fréquents à éviter à l'écrit du Bac :"
  },
  {
   "type": "h3",
   "text": "Confondre responsabilité pénale (punir l'auteur d'une infraction au nom de la société) et responsabilité civile (réparer le préjudice de la victime)."
  },
  {
   "type": "h3",
   "text": "Oublier le principe de non-cumul en appliquant l'article 1240 alors qu'un contrat liait les parties."
  },
  {
   "type": "h3",
   "text": "Qualifier d'événement imprévisible un phénomène saisonnier classique (pluie, neige hivernale) pour prétendre à la force majeure."
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "p",
   "text": "I. L'articulation fondamentale : responsabilité contractuelle et extracontractuelle A. Les 3 conditions communes et le principe d'ordre public de non-cumul B. La responsabilité civile contractuelle (art. 1231-1 C. civ. : moyens, résultat, sécurité, clauses limitatives) C. La responsabilité civile extracontractuelle (les 5 faits générateurs des art. 1240 à 1244 C. civ.) II. La protection renforcée des victimes : les régimes spéciaux de plein droit A. La loi Badinter du 5 juillet 1985 sur les accidents de la circulation B. La responsabilité du fait des produits défectueux (art. 1245 et s. C. civ.) C. Les régimes spécifiques : accident du travail (AT/MP) et préjudice écologique (art. 1246 C. civ.) III. La rupture du lien de causalité : les causes d'exonération A. La force majeure (art. 1218 C. civ. : imprévisibilité, irrésistibilité, extériorité) B. Le fait de la victime et le fait d'un tiers"
  },
  {
   "type": "h4",
   "text": "Lexique juridique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "Principe de non-cumul : Règle imposant à la victime d'un dommage né d'un contrat d'agir exclusivement sur le fondement de la responsabilité contractuelle.",
    "Responsabilité objective (de plein droit) : Régime engageant la responsabilité de l'auteur sans exiger la démonstration d'une faute (ex. fait des choses, gardien, fabricant de produit défectueux).",
    "Garde de la chose : Exercice des pouvoirs effectifs d'usage, de direction et de contrôle sur la chose au moment de la réalisation du dommage.",
    "Faute inexcusable (loi Badinter) : Faute volontaire d'une exceptionnelle gravité exposant sans raison valable son auteur à un danger dont il aurait dû avoir conscience.",
    "Force majeure : Événement extérieur, imprévisible et irrésistible exonérant totalement l'auteur présumé en rompant le lien de causalité."
   ]
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "h4",
   "text": "Exercice de fixation flash (Vrai / Faux)"
  },
  {
   "type": "h3",
   "text": "On peut choisir d'attaquer son cocontractant sur le fondement extracontractuel si cela rapporte plus d'argent.   ☐ Vrai  |  ☐ Faux"
  },
  {
   "type": "h3",
   "text": "Un cycliste renversé par une voiture sera indemnisé par l'assurance du conducteur, même s'il n'avait pas son casque.   ☐ Vrai  |  ☐ Faux"
  },
  {
   "type": "h3",
   "text": "Une forte chute de neige en plein mois de janvier dans les Vosges constitue un cas de force majeure pour un transporteur.   ☐ Vrai  |  ☐ Faux"
  },
  {
   "type": "h3",
   "text": "La responsabilité du fait des produits défectueux s'applique même s'il n'y a aucun contrat de vente entre le fabricant et la victime.   ☐ Vrai  |  ☐ Faux"
  },
  {
   "type": "h4",
   "text": "Étude de cas : « Incident de chantier » (Application du syllogisme juridique)"
  },
  {
   "type": "p",
   "text": "L'entreprise « Toitures Lorraines » intervient pour refaire la charpente de la maison de M. Dupont à Peltre. Un contrat d'entreprise a été valablement signé. Situation A : Lors des travaux, un ouvrier laisse échapper un marteau qui tombe dans la rue et fracasse le pare-brise de la voiture de Mme Martin, une passante qui n'a aucun lien avec le chantier. Situation B : L'entreprise prend trois semaines de retard sur la livraison du chantier. Pour se justifier et refuser les pénalités prévues au contrat, le patron invoque « une période de forte pluie en plein mois d'octobre en Lorraine ayant ralenti le travail » et plaide la force majeure. Consigne méthodologique : Résolvez les situations A et B en rédigeant un syllogisme juridique rigoureux en 4 étapes (Faits qualifiés juridiquement, Problème de droit, Règle de droit applicable, Application aux faits & Conclusion). [ Zone de rédaction élève ]"
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Mise en situation : Vous conseillez juridiquement M. Leroux. Ce dernier a acheté un hoverboard électrique dans une boutique spécialisée de Nancy. Le soir même, alors qu'il circule sur le trottoir pour rentrer à son domicile, la batterie de l'appareil prend soudainement feu sans aucune mauvaise manipulation. M. Leroux, brûlé au deuxième degré à la jambe, lâche l'appareil qui s'embrase et termine sa course dans la vitrine du magasin d'antiquités situé en face, brisant intégralement la baie vitrée. Le commerçant exige formellement que M. Leroux prenne en charge l'intégralité des réparations de la vitrine. Mission : Rédigez une note juridique argumentée et structurée (environ 15 lignes) à l'attention de M. Leroux."
  },
  {
   "type": "h3",
   "text": "Indiquez-lui précisément sur quel régime spécial de responsabilité de plein droit il doit s'appuyer pour obtenir réparation de ses préjudices corporels directement auprès du fabricant de l'appareil (conditions et délais). (5 points)"
  },
  {
   "type": "h3",
   "text": "Concernant la vitrine brisée, expliquez-lui quel moyen d'exonération il doit invoquer face au commerçant pour démontrer la rupture du lien de causalité et écarter sa responsabilité de gardien de la chose. (5 points)"
  },
  {
   "type": "p",
   "text": "[ Zone de rédaction élève — Note juridique (~15 lignes) ]"
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question A : En vertu du principe de non-cumul des responsabilités civiles, la victime liée à l'auteur par un contrat valable doit obligatoirement agir sur le terrain de la responsabilité civile contractuelle (art. 1231-1 C. civ.) : c'est le cas du client pour l'inexécution de l'obligation de résultat de livraison du repas. À l'inverse, aucun contrat ne liant le piéton au livreur, le piéton agit exclusivement sur le terrain de la responsabilité civile extracontractuelle (art. 1240 et s. C. civ.)."
  },
  {
   "type": "h3",
   "text": "Question B : Le piéton peut engager la responsabilité extracontractuelle du fait d'autrui de l'employeur (responsabilité des commettants du fait de leurs préposés, art. 1242 al. 5 C. civ.), l'entreprise étant solvable et assurée pour les dommages causés par son salarié dans l'exercice de ses fonctions. Enfin, en cas d'intoxication alimentaire (type affaire Buitoni), s'applique le régime spécial de plein droit de la responsabilité du fait des produits défectueux (art. 1245 et s. C. civ.), sans avoir à prouver de faute du producteur."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé des applications immédiates (Séquences 1, 2 et 3)"
    },
    {
     "type": "h4",
     "text": "Séquence 1 - Q1 : Non. Le voyageur a conclu un contrat de transport valable avec la SNCF. En vertu du principe d'ordre public de non-cumul, il ne peut pas agir sur le terrain extracontractuel (art. 1240) et doit obligatoirement invoquer la responsabilité contractuelle (manquement à l'obligation de sécurité de résultat)."
    },
    {
     "type": "h4",
     "text": "Séquence 1 - Q2 : L'employeur échappe à sa responsabilité si le salarié a commis un abus de fonction caractérisé (trois conditions cumulatives : agissement hors des fonctions, sans autorisation, et à des fins étrangères à ses attributions professionnelles)."
    },
    {
     "type": "h4",
     "text": "Séquence 2 - Q1 : Oui. Âgé de plus de 70 ans, le piéton bénéficie du statut de victime super-protégée au titre de la loi Badinter de 1985. Ses dommages corporels sont automatiquement réparés sans qu'on puisse lui opposer une faute, sauf recherche volontaire du dommage (suicide), ce qui n'est pas le cas ici."
    },
    {
     "type": "h4",
     "text": "Séquence 2 - Q2 : Non. L'action est forclose en vertu de l'article 1245-15 du Code civil, qui éteint la responsabilité du producteur 10 ans après la date de mise en circulation du produit sur le marché."
    },
    {
     "type": "h4",
     "text": "Séquence 3 - Q1 : Non. En plein hiver en Lorraine, une chute de neige est un événement parfaitement prévisible et surmontable avec des équipements hivernaux adaptés. La condition d'imprévisibilité faisant défaut, la force majeure ne peut pas être retenue."
    },
    {
     "type": "h4",
     "text": "Séquence 3 - Q2 : Le juge ordonnera une exonération seulement partielle de responsabilité par un partage des dommages-intérêts entre l'auteur et la victime au prorata de leurs fautes respectives."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 : Fixation flash et Syllogisme « Incident de chantier »"
    },
    {
     "type": "p",
     "text": "Vrai / Faux : 1. Faux (principe de non-cumul impératif) | 2. Vrai (loi Badinter : l'absence de casque n'est pas une faute inexcusable cause exclusive) | 3. Faux (phénomène prévisible en hiver dans cette région) | 4. Vrai (responsabilité autonome de plein droit s'appliquant aux tiers). Syllogisme Situation A :"
    },
    {
     "type": "ul",
     "items": [
      "Faits : Un salarié d'une entreprise de couverture fait tomber un marteau sur le pare-brise d'une passante sans lien avec le chantier.",
      "Problème de droit : Une victime tierce à un contrat de chantier peut-elle engager la responsabilité civile de l'employeur de l'ouvrier à l'origine du dommage ?",
      "Règle de droit : En l'absence de contrat entre la victime et l'auteur du dommage, s'applique la responsabilité extracontractuelle. Selon l'art. 1242 al. 5 du Code civil, les commettants sont responsables des dommages causés par leurs préposés dans les fonctions auxquelles ils sont employés.",
      "Application et conclusion : Mme Martin n'étant pas liée par le contrat de toiture, elle agit sur le terrain extracontractuel. L'ouvrier ayant causé le dommage pendant ses heures de travail sur le chantier, l'entreprise « Toitures Lorraines » est civilement responsable de plein droit en qualité de commettant et devra indemniser le remplacement du pare-brise."
     ]
    },
    {
     "type": "p",
     "text": "Syllogisme Situation B :"
    },
    {
     "type": "ul",
     "items": [
      "Faits : Une entreprise prend 3 semaines de retard sur un chantier et invoque la pluie d'automne en Lorraine pour échapper aux pénalités contractuelles.",
      "Problème de droit : Des précipitations automnales constituent-elles un événement de force majeure de nature à exonérer un débiteur de sa responsabilité contractuelle ?",
      "Règle de droit : Selon l'art. 1218 du Code civil, la force majeure en matière contractuelle requiert un événement échappant au contrôle du débiteur, qui ne pouvait être raisonnablement prévu lors de la conclusion du contrat et dont les effets ne peuvent être évités par des mesures appropriées.",
      "Application et conclusion : La pluie en automne dans l'est de la France est un événement météorologique habituel et parfaitement prévisible pour un professionnel du bâtiment. La condition d'imprévisibilité n'étant pas satisfaite, l'entreprise ne peut invoquer la force majeure et devra payer les pénalités de retard à M. Dupont."
     ]
    },
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Note juridique M. Leroux (Barème détaillé /10)"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Recours contre le fabricant de l'appareil (5 points) :"
  },
  {
   "type": "ul",
   "items": [
    "Qualification du régime : Régime spécial de la responsabilité du fait des produits défectueux (art. 1245 et s. C. civ.) (1 pt).",
    "Caractère objectif : Responsabilité de plein droit, M. Leroux n'a pas à prouver une faute de fabrication (1 pt).",
    "Conditions de preuve : Il doit simplement prouver le défaut de sécurité (la batterie a pris feu spontanément), le dommage corporel subi (brûlure) et le lien de causalité direct (1,5 pt).",
    "Respect des délais légaux : Action engagée dans les 3 ans suivant la survenance du dommage et produit acheté le jour même (largement en deçà du délai de forclusion de 10 ans) (1,5 pt)."
   ]
  },
  {
   "type": "h3",
   "text": "Défense face au commerçant de la vitrine brisée (5 points) :"
  },
  {
   "type": "ul",
   "items": [
    "Prétention adverse : Le commerçant fonde son action sur la responsabilité du fait des choses (art. 1242 al. 1 C. civ.), dont M. Leroux avait l'usage et la direction (1 pt).",
    "Moyen d'exonération invoqué : La force majeure (art. 1218 C. civ.) résultant de l'explosion spontanée de l'appareil (1 pt).",
    "Démonstration des 3 critères cumulatifs : 1° Extériorité (vice interne de la batterie imputable au constructeur et non au comportement de M. Leroux) ; 2° Imprévisibilité (appareil neuf acheté le jour même) ; 3° Irrésistibilité (la douleur de la brûlure a rendu le lâcher de l'appareil réflexe et inévitable) (2 pts).",
    "Conclusion : M. Leroux est totalement exonéré de sa responsabilité civile envers le commerçant. C'est le producteur de l'hoverboard défectueux qui devra indemniser la réfection de la vitrine (1 pt)."
   ]
  }
 ]
};

window.COURSE_SOURCES["tstmg-droit"].ch05 = {
 "titre": "Le contrat de travail (Qualification, diversité des contrats et clauses spécifiques",
 "theme": "Thème 7 : Comment le droit encadre-t-il le travail salarié ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Classe inversée (Phase 1 à la maison : repérage autonome des critères du contrat de travail, des types de contrats et des clauses spécifiques | Phase 2 en classe : atelier d'analyse de requalification et rédaction du syllogisme juridique) Livrable de synthèse finale : Matrice « Subordination, Contrats & Clauses »"
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 7 : Comment le droit encadre-t-il le travail salarié ? Notions obligatoires : Contrat de travail (prestation de travail, rémunération, lien de subordination juridique — arrêt fondateur Société Générale 1996), pouvoirs de l'employeur (pouvoir de direction, pouvoir réglementaire et statut du règlement intérieur obligatoire dès 50 salariés, pouvoir disciplinaire et interdiction stricte des amendes et sanctions pécuniaires art. L. 1331-2 C. trav.), distinction contrat d'entreprise vs contrat de travail, principe d'indisponibilité de la qualification (requalification prud'homale en CDI), CDI de droit commun (art. L. 1221-2) vs contrats dérogatoires (CDD art. L. 1242-1 et prime de précarité 10 %, intérim / relation triangulaire et double contrat mise à disposition/mission, contrat saisonnier, CDI de chantier/opération), négociation collective (conventions collectives de branche, accords d'entreprise), modification du contrat de travail vs changement des conditions de travail, clauses spécifiques (période d'essai art. L. 1221-19, clause de mobilité géographique, clause de non-concurrence et ses quatre conditions cumulatives de validité, clause de télétravail art. L. 1222-9, joignabilité et droit à la déconnexion). Capacités attendues : Qualifier juridiquement un contrat de travail en caractérisant la subordination juridique face à l'indépendance ; choisir la forme contractuelle adéquate face à une situation concrète d'emploi ; distinguer une modification du contrat de travail d'un simple changement des conditions de travail ; contrôler la validité légale et jurisprudentielle d'une clause contractuelle spécifique par la méthode rigoureuse du syllogisme juridique."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "p",
   "text": "Questions orales préparatoires :"
  },
  {
   "type": "h3",
   "text": "Un jeune de 18 ans qui livre des repas à vélo avec le statut d'auto-entrepreneur est-il son propre patron ?"
  },
  {
   "type": "h3",
   "text": "Peut-on embaucher un salarié en CDD pour pourvoir un poste administratif permanent au sein d'une entreprise ?"
  },
  {
   "type": "h3",
   "text": "L'employeur a-t-il le droit d'insérer dans votre contrat une clause vous interdisant d'aller travailler chez un concurrent pour le restant de votre vie ?"
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Livreurs Deliveroo et chauffeurs Uber : indépendants ou salariés sous subordination algorithmique ? »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Inscrits sous le statut de micro-entrepreneurs (contrat commercial de prestation de services), de nombreux livreurs à vélo (Deliveroo, Uber Eats) et chauffeurs VTC ont saisi la justice prud'homale et pénale. Ils démontrent que l'application fixe unilatéralement les tarifs, géolocalise leurs trajets en temps réel, impose des procédures strictes de remise des commandes et inflige des pénalités ou déconnexions en cas de refus répétés : ils réclament la requalification de leur contrat en contrat de travail (CDI)."
  },
  {
   "type": "p",
   "text": "Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Uber / Deliveroo : la requalification des contrats par la justice — Vous Avez Le Droit (06:09)",
    "Consigne : Repérez dans la vidéo les trois critères cumulatifs du contrat de travail, les indices concrets du lien de subordination retenus par la Cour de cassation et la raison pour laquelle l'intitulé « indépendant » du contrat ne lie pas le juge."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Qualification juridique) : À partir de la vidéo, relevez les indices matériels et algorithmiques qui caractérisent les trois pouvoirs de l'employeur (direction, contrôle et sanction) constitutifs du lien de subordination juridique."
  },
  {
   "type": "h3",
   "text": "Question 2 (Indisponibilité de la qualification) : Expliquez pourquoi la signature initiale d'un contrat commercial de « prestataire indépendant » n'empêche aucunement le conseil de prud'hommes de requalifier la relation en contrat de travail (CDI)."
  },
  {
   "type": "h3",
   "text": "Scénario pédagogique en classe inversée (Maison vs Classe)"
  },
  {
   "type": "h4",
   "text": "Phase 1 — Travail préparatoire à la maison (Avant la séance — 25 min)"
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome A : Qualification du contrat de travail et pouvoirs de l'employeur"
  },
  {
   "type": "p",
   "text": "Le contrat de travail n'a pas fait l'objet d'une définition codifiée initiale dans le Code du travail : sa définition relève d'une jurisprudence constante consacrée par l'arrêt Société Générale du 13 novembre 1996 de la Chambre sociale de la Cour de cassation. La qualification juridique exige impérativement la présence cumulée de trois éléments constitutifs :"
  },
  {
   "type": "ul",
   "items": [
    "Une prestation de travail : l'engagement personnel d'exécuter une activité manuelle, intellectuelle ou de service au profit de l'employeur ;",
    "Une rémunération (salaire) : contrepartie pécuniaire obligatoire, soumise au respect impératif du SMIC et des minima de branche ;",
    "Un lien de subordination juridique : critère déterminant défini par l'exécution d'un travail sous l'autorité d'un employeur qui détient le pouvoir de donner des ordres et des directives, d'en contrôler l'exécution et de sanctionner les manquements du subordonné."
   ]
  },
  {
   "type": "p",
   "text": "Ce lien de subordination fonde les trois prérogatives de l'employeur :"
  },
  {
   "type": "h3",
   "text": "Le pouvoir de direction : organiser l'entreprise, déterminer les missions, fixer les plannings et les processus ;"
  },
  {
   "type": "h3",
   "text": "Le pouvoir réglementaire : fixer les règles internes collectives via le règlement intérieur (obligatoire dès 50 salariés, strictement circonscrit à l'hygiène, la sécurité et la discipline générale) ;"
  },
  {
   "type": "h3",
   "text": "Le pouvoir disciplinaire : sanctionner les fautes professionnelles selon une échelle proportionnée de sanctions. L'article L. 1331-2 du Code du travail pose une prohibition absolue : les amendes et sanctions pécuniaires sont strictement interdites en droit français."
  },
  {
   "type": "p",
   "text": "Distinction clé et principe d'indisponibilité : Le contrat d'entreprise (prestation de services) lie un professionnel indépendant qui exécute sa prestation en toute autonomie organisationnelle sans aucun lien hiérarchique. Selon le principe d'indisponibilité de la qualification, l'existence d'un contrat de travail dépend exclusivement des conditions concrètes et factuelles d'exercice de l'activité, sans que le juge ne soit lié par la volonté contractuelle affichée ou la dénomination formelle choisie par les parties."
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome B : La diversité des contrats de travail et les normes conventionnelles"
  },
  {
   "type": "h3",
   "text": "Le CDI, norme générale de droit commun : En vertu de l'article L. 1221-2 du Code du travail, le Contrat à Durée Indéterminée est la forme normale et générale de la relation salariale. Il confère une sécurité d'emploi et ne comporte aucun terme extinctif prédéfini."
  },
  {
   "type": "h3",
   "text": "Les contrats dérogatoires et précaires : Il est formellement interdit de recourir à un contrat temporaire pour pourvoir un emploi permanent lié à l'activité normale de l'entreprise. L'écrit est obligatoire avec mention expresse du motif, à défaut de quoi le contrat encourt une requalification judiciaire immédiate en CDI :"
  },
  {
   "type": "ul",
   "items": [
    "Le CDD (art. L. 1242-1 C. trav.) : autorisé limitativement pour remplacer un salarié temporairement absent, faire face à un surcroît temporaire d'activité ou pour des emplois d'usage. Durée maximale de principe fixée à 18 mois (renouvellement compris). Ouvre droit à une indemnité de fin de contrat (prime de précarité) de 10 % de la rémunération brute totale ;",
    "Le contrat de travail temporaire (intérim) : s'articule autour d'une relation triangulaire formalisée par deux actes écrits : un contrat de mise à disposition (commercial) liant l'entreprise de travail temporaire (ETT) à l'entreprise utilisatrice, et un contrat de mission (de travail) unissant l'ETT au salarié intérimaire. Ouvre droit à la prime de précarité de 10 % et à l'indemnité de congés payés ;",
    "Le contrat saisonnier : variété de CDD liée à des tâches appelées à se reproduire chaque année au rythme des saisons (tourisme, agriculture, stations alpines). N'ouvre pas droit légalement à l'indemnité de précarité de 10 % ;",
    "Le CDI de chantier ou d'opération : contrat conclu pour la durée indéterminée d'un projet spécifique. L'achèvement du chantier constitue une cause réelle et sérieuse de licenciement."
   ]
  },
  {
   "type": "h3",
   "text": "L'articulation conventionnelle : Les partenaires sociaux négocient des conventions collectives de branche (qui fixent les classifications et salaires minimaux d'un secteur professionnel) et des accords d'entreprise (qui adaptent les modalités pratiques telles que l'aménagement des horaires et le télétravail)."
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome C : Modification du contrat et clauses spécifiques"
  },
  {
   "type": "h3",
   "text": "Modification du contrat vs changement des conditions de travail :"
  },
  {
   "type": "ul",
   "items": [
    "Modification d'un élément essentiel du contrat : concerne le socle contractuel (rémunération, qualification professionnelle, temps de travail, changement de secteur géographique). Elle requiert l'accord exprès préalable du salarié. En cas de refus du salarié, l'employeur doit soit renoncer à la modification, soit engager une procédure de licenciement ;",
    "Simple changement des conditions de travail : relève du pouvoir de direction unilatéral de l'employeur (ex. aménagement mineur d'horaires, changement de bureau dans le même bassin). Le refus du salarié est constitutif d'une faute disciplinaire."
   ]
  },
  {
   "type": "h3",
   "text": "Les clauses contractuelles spécifiques :"
  },
  {
   "type": "ul",
   "items": [
    "Période d'essai (art. L. 1221-19 C. trav.) : permet de tester les compétences du salarié et l'adéquation du poste. Doit obligatoirement être écrite dès l'embauche. Durées légales maximales : 2 mois (ouvriers/employés), 3 mois (agents de maîtrise/techniciens), 4 mois (cadres). Rupture libre sans motif sous respect d'un délai de prévenance légal ;",
    "Clause de mobilité : prévoit par avance que le lieu de travail pourra être modifié par l'employeur. Validité subordonnée à la définition précise de sa zone géographique d'application et à la justification par l'intérêt légitime de l'entreprise, avec respect d'un préavis raisonnable ;",
    "Clause de non-concurrence : limite la liberté de travailler après la fin du contrat. Pour être juridiquement valide, elle doit satisfaire quatre conditions cumulatives : 1) être indispensable aux intérêts légitimes de l'entreprise, 2) être limitée dans le temps, 3) être circonscrite dans l'espace, 4) comporter obligatoirement une contrepartie financière non dérisoire versée après rupture. À défaut d'une seule condition, la clause est nulle ;",
    "Clause de télétravail (art. L. 1222-9 C. trav.) : fixe le nombre de jours à distance, les plages de joignabilité impératives assurant le droit à la déconnexion, la prise en charge des équipements et la réversibilité du mode de travail."
   ]
  },
  {
   "type": "p",
   "text": "Auto-contrôle à préparer avant le cours (Q1 à Q4) Q1. Quels éléments matériels et techniques prouvent l'existence d'un lien de subordination juridique chez les chauffeurs et livreurs d'applications numériques ? Q2. Distinguez le contrat de travail saisonnier du CDI de chantier en précisant leurs contextes économiques d'utilisation respectifs. Q3. Soit la clause contractuelle suivante : « M. X s'interdit de travailler pour toute entreprise concurrente sur l'ensemble du territoire français pendant une durée de 10 ans ». Pourquoi le juge prud'homal prononcera-t-il sa nullité absolue ? Q4. Quel est l'objectif de la clause de télétravail et quelles garanties obligatoires doit-elle prévoir pour le travailleur ?"
  },
  {
   "type": "h4",
   "text": "Phase 2 — Atelier d'appropriation en classe : Audit de contrats et requalification (En séance — 35 min)"
  },
  {
   "type": "p",
   "text": "Consignes de mise en situation en classe : En binôme sur iPad ou terminal mobile, procédez à un contrôle croisé des fiches de découverte autonome A, B et C. Exploitez les règles jurisprudentielles pour auditer les situations de requalification contractuelle et analyser la légalité des clauses litigieuses. Présentez la résolution guidée sous forme de syllogisme juridique avant d'aborder la synthèse finale."
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Matrice « Subordination, Contrats & Clauses »"
  },
  {
   "type": "h4",
   "text": "Matrice « Subordination, Contrats & Clauses » (Synthèse opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Tableau A : Typologie comparative des contrats de travail Type de contrat Finalité & Conditions légales Durée & Terme Indemnités & Risque juridique CDI Forme normale et générale (art. L. 1221-2 C. trav.). Activité permanente. Sans terme prédéfini. Rupture encadrée (démission, rupture conventionnelle, licenciement). Indemnité légale ou conventionnelle de licenciement si rupture à l'initiative de l'employeur. CDD Motifs limitatifs stricts (remplacement, surcroît temporaire, usage). Écrit obligatoire. Terme précis. Durée maximale en principe de 18 mois (renouvellements compris). Prime de précarité de 10 % de la rémunération brute totale. Requalification en CDI si motif manquant ou non valable. Intérim Relation triangulaire (ETT, entreprise utilisatrice, salarié). Deux contrats distincts écrits. Durée de mission déterminée selon les règles légales du surcroît ou remplacement. Indemnité de précarité de 10 % et indemnité compensatrice de congés payés versées par l'ETT. Contrat saisonnier Tâches appelées à se répéter au rythme des saisons (tourisme, récoltes, stations de ski). Durée limitée à la saison d'activité. Pas de prime de précarité légale de 10 %. CDI de chantier Affectation à un chantier ou projet spécifique (BTP, ingénierie, numérique). Durée indéterminée liée à l'exécution complète de l'opération. L'achèvement du chantier constitue une cause réelle et sérieuse de licenciement."
  },
  {
   "type": "p",
   "text": "Tableau B : Validité et régime juridique des clauses spécifiques Clause spécifique Objet & Fondement légal Conditions de validité & Sanctions Période d'essai Évaluer les aptitudes professionnelles (art. L. 1221-19 C. trav.). Écrite dès l'embauche. Plafonds : 2 mois (ouvriers/employés), 3 mois (maîtrise/techniciens), 4 mois (cadres). Rupture libre avec délai de prévenance légal. Clause de mobilité Prévoir la modification géographique du lieu de travail. Zone géographique définie avec précision, justifiée par l'intérêt légitime de l'entreprise, préavis raisonnable. Interdiction de clause floue ou unilatérale. Clause de non-concurrence Interdire l'exercice d'une activité concurrente après la rupture du contrat. 4 conditions cumulatives strictes : 1) intérêt légitime de l'entreprise, 2) limitée dans le temps, 3) limitée dans l'espace, 4) contrepartie financière obligatoire non dérisoire. Nullité absolue si un élément manque. Clause de télétravail Encadrer le travail à distance régulier (art. L. 1222-9 C. trav.). Plages horaires obligatoires de joignabilité, respect du droit à la déconnexion, prise en charge des coûts d'équipements et réversibilité garantie."
  },
  {
   "type": "p",
   "text": "Pièges fréquents à éviter à l'écrit du Bac :"
  },
  {
   "type": "ul",
   "items": [
    "Piège 1 : Confondre le contrat d'entreprise et le contrat de travail. Ce n'est pas le statut déclaré ou l'immatriculation fiscale qui tranche, mais l'exercice effectif du lien de subordination juridique (arrêt Société Générale 1996 et principe d'indisponibilité de la qualification).",
    "Piège 2 : Oublier la contrepartie financière dans la clause de non-concurrence. Une clause sans indemnité financière d'après-contrat ou avec une somme dérisoire est frappée de nullité absolue, même si le salarié l'a initialement signée sans réserve.",
    "Piège 3 : Confondre la modification du contrat de travail (rémunération, qualification, secteur géographique) qui impose l'accord exprès du salarié, et le simple changement des conditions de travail relevant du pouvoir de direction patronal."
   ]
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "p",
   "text": "I. La qualification juridique du contrat de travail et les pouvoirs de l'employeur A. Les trois éléments constitutifs cumulatifs (prestation, rémunération, lien de subordination) B. Les prérogatives patronales (direction, réglementaire et disciplinaire) et la prohibition des sanctions pécuniaires C. Le principe d'indisponibilité de la qualification et la requalification judiciaire en CDI II. La diversité des contrats et l'articulation des normes conventionnelles A. Le CDI, norme générale de stabilité de l'emploi B. Le régime strict des contrats dérogatoires précaires (CDD, intérim, contrat saisonnier, CDI de chantier) C. Le rôle des accords de branche et d'entreprise III. L'aménagement contractuel : clauses générales et clauses spécifiques A. Distinction entre modification du socle contractuel et changement des conditions de travail B. Encadrement de la période d'essai et de la mobilité C. Régime de validité de la non-concurrence et régulation du télétravail"
  },
  {
   "type": "h4",
   "text": "Lexique juridique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "Lien de subordination juridique : Situation dans laquelle un travailleur est placé sous l'autorité d'un employeur qui a le pouvoir de donner des ordres, d'en contrôler l'exécution et de sanctionner les manquements.",
    "Indisponibilité de la qualification : Principe d'ordre public selon lequel les parties ne peuvent pas choisir librement la qualification juridique d'un contrat ; seul compte le contexte factuel d'exercice de l'activité apprécié souverainement par le juge.",
    "Pouvoir réglementaire : Faculté patronale d'édicter des normes générales et collectives dans l'entreprise, matérialisée par le règlement intérieur obligatoire à partir de 50 salariés.",
    "Prohibition des sanctions pécuniaires : Règle d'ordre public (art. L. 1331-2 C. trav.) interdisant toute amende, retenue salariale ou sanction financière contre un salarié.",
    "Relation triangulaire d'intérim : Schéma juridique associant une entreprise de travail temporaire, une entreprise cliente et un travailleur temporaire au moyen de deux contrats distincts (mise à disposition et mission).",
    "Clause de non-concurrence : Disposition conventionnelle interdisant au salarié d'exercer une activité rivale après la rupture du contrat, conditionnée cumulativement à l'intérêt légitime de l'entreprise, une limitation temporelle et spatiale, et une contrepartie pécuniaire obligatoire."
   ]
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "h4",
   "text": "Exercice de fixation flash (Vrai / Faux)"
  },
  {
   "type": "p",
   "text": "Cochez la réponse exacte pour chaque proposition :"
  },
  {
   "type": "h3",
   "text": "Si deux parties signent un « contrat de freelance », le Conseil de prud'hommes ne peut en aucun cas le requalifier."
  },
  {
   "type": "p",
   "text": "☐ Vrai  |  ☐ Faux"
  },
  {
   "type": "h3",
   "text": "Le recours à un travailleur intérimaire est juridiquement valable pour remplacer une salariée absente en congé maternité."
  },
  {
   "type": "p",
   "text": "☐ Vrai  |  ☐ Faux"
  },
  {
   "type": "h3",
   "text": "Une clause de mobilité permet à l'employeur de muter son salarié sans zone géographique préalablement définie."
  },
  {
   "type": "p",
   "text": "☐ Vrai  |  ☐ Faux"
  },
  {
   "type": "h3",
   "text": "Pendant la période d'essai, l'employeur peut rompre librement le contrat sans invoquer de motif, sous réserve du respect du délai de prévenance."
  },
  {
   "type": "p",
   "text": "☐ Vrai  |  ☐ Faux"
  },
  {
   "type": "h3",
   "text": "Dans un CDI de chantier, la fin objective du projet constitue légalement une cause réelle et sérieuse de licenciement."
  },
  {
   "type": "p",
   "text": "☐ Vrai  |  ☐ Faux"
  },
  {
   "type": "h4",
   "text": "Étude de cas juridique : « Start-Up Lorraine » (Nancy)"
  },
  {
   "type": "p",
   "text": "Faits : La société informatique « Lorraine-Tech », implantée à Nancy, collabore depuis plus de douze mois avec Julien sous statut contractuel d'auto-entrepreneur (facturation mensuelle forfaitaire de 2 500 €). Cependant, la direction exige sa présence physique dans les locaux du lundi au vendredi de 9h à 17h, lui fournit un poste informatique avec accès verrouillé, lui impose quotidiennement des directives techniques strictes avec contrôle de son code à 17h, et vient de lui notifier un blâme assorti d'une menace de réfaction de sa facture pour avoir refusé d'effectuer une tâche imprévue. Julien saisit le Conseil de prud'hommes. Travail à réaliser : Rédigez l'argumentation juridique selon la méthode rigoureuse du syllogisme juridique en 4 étapes (Problème de droit, Règle juridique applicable, Application aux faits, Conclusion) pour déterminer si Julien est fondé à obtenir la requalification de son contrat et l'annulation de la sanction financière."
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Mise en situation professionnelle : Conseiller en ressources humaines, vous assistez la directrice générale d'une PME de logistique confrontée à deux opérations urgentes :"
  },
  {
   "type": "h3",
   "text": "Le recrutement immédiat de trois préparateurs de commandes pour faire face au pic d'activité des fêtes de fin d'année pendant six semaines ;"
  },
  {
   "type": "h3",
   "text": "L'embauche en CDI d'un Directeur Commercial régional disposant de l'accès exclusif au fichier stratégique des clients et des marges tarifaires, la directrice souhaitant empêcher formellement toute fuite vers les concurrents régionaux en cas de départ."
  },
  {
   "type": "p",
   "text": "Consigne : Rédigez une note juridique structurée et argumentée (environ 15 lignes) répondant aux deux questions suivantes :"
  },
  {
   "type": "ul",
   "items": [
    "Mission 1 (5 points) : Indiquez et justifiez précisément la forme contractuelle légale adéquate pour les trois préparateurs de commandes au regard des exigences du Code du travail (forme, motif légal, durée, indemnité de précarité).",
    "Mission 2 (5 points) : Formulez la clause spécifique indispensable à insérer dans le contrat de travail du Directeur Commercial et détaillez avec précision les quatre conditions cumulatives exigées par la jurisprudence pour garantir sa validité absolue devant le juge."
   ]
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : Selon la jurisprudence constante (Cass. soc., Société Générale, 13 nov. 1996 ; arrêts Take Eat Easy 2018 et Uber 2020), le lien de subordination juridique est caractérisé par l'exécution d'un travail sous l'autorité d'un employeur qui a le pouvoir de donner des ordres et directives (tarifs et process imposés, absence de clientèle propre), d'en contrôler l'exécution (géolocalisation GPS en temps réel) et de sanctionner les manquements (malus, suspension ou désactivation du compte)."
  },
  {
   "type": "h3",
   "text": "Question 2 : En vertu du principe d'indisponibilité de la qualification du contrat de travail (règle d'ordre public), l'existence d'une relation de travail ne dépend ni de la volonté exprimée par les parties ni de la dénomination donnée à leur convention, mais uniquement des conditions de fait dans lesquelles est exercée l'activité des travailleurs : le juge rétablit la véritable qualification de CDI."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Phase 1 — Auto-contrôle maison (Q1 à Q4)"
    },
    {
     "type": "ul",
     "items": [
      "Q1 : L'assignation algorithmique des livraisons, le suivi GPS en temps réel, l'interdiction de choisir ses tarifs et la sanction de déconnexion caractérisent les trois volets du lien de subordination juridique (ordres, contrôle, sanctions).",
      "Q2 : Le contrat saisonnier est un CDD particulier réservé aux activités tributaires du cycle annuel des saisons (hôtellerie d'été, stations de ski, vendanges) et n'ouvre pas droit à la prime de précarité légale. Le CDI de chantier est un contrat à durée indéterminée conclu pour la réalisation d'un ouvrage spécifique (chantiers BTP, projets informatiques) dont l'achèvement objectif justifie un licenciement individuel.",
      "Q3 : Cette clause est frappée de nullité absolue car : 1) une durée de 10 ans est disproportionnée et excessive, 2) l'ensemble du territoire national entrave excessivement la liberté du travail, et 3) elle omet totalement la contrepartie financière indispensable versée après rupture.",
      "Q4 : La clause de télétravail (art. L. 1222-9 C. trav.) encadre le travail régulier hors locaux. Elle doit garantir la fixation des plages de joignabilité, le respect du droit à la déconnexion, la prise en charge financière du matériel et le principe de réversibilité."
     ]
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 — Entraînement méthodologique"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Fixation flash (Vrai / Faux) :"
  },
  {
   "type": "h3",
   "text": "Faux (principe d'indisponibilité de la qualification) | 2. Vrai (remplacement autorisé) | 3. Faux (zone géographique impérativement précise) | 4. Vrai (rupture discrétionnaire avec préavis) | 5. Vrai (fin de chantier = motif de rupture légitime)."
  },
  {
   "type": "h3",
   "text": "Syllogisme juridique — Cas « Start-Up Lorraine » :"
  },
  {
   "type": "ul",
   "items": [
    "Étape 1 (Problème de droit) : Un travailleur sous statut d'auto-entrepreneur soumis à des horaires imposés, à du matériel fourni et à des sanctions disciplinaires peut-il obtenir la requalification judiciaire de sa relation d'affaires en contrat de travail de droit commun ?",
    "Étape 2 (Règle de droit) : Selon l'arrêt Société Générale (1996) et le principe d'indisponibilité de la qualification, le contrat de travail est caractérisé par un lien de subordination juridique (pouvoir de donner des ordres, de contrôler l'exécution et de sanctionner). De plus, l'article L. 1331-2 du Code du travail interdit expressément toute amende ou sanction pécuniaire.",
    "Étape 3 (Application aux faits) : Julien n'est pas autonome : la direction lui impose des horaires stricts (9h-17h sur place), fournit le matériel informatique, vérifie chaque jour son code à 17h (contrôle) et lui notifie un blâme avec menace de réfaction de rémunération (sanction et sanction pécuniaire illicite).",
    "Étape 4 (Conclusion) : Le Conseil de prud'hommes requalifiera la relation contractuelle de Julien en CDI depuis l'origine, condamnera l'entreprise au paiement des rappels de salaires et congés payés, et annulera la sanction financière prohibée."
   ]
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Section 5 — Évaluation formative (Note juridique PME logistique)"
    },
    {
     "type": "p",
     "text": "Note juridique rédigée : À l'attention de la Directrice Générale de la PME de logistique. Objet : Recommandations contractuelles relatives aux préparateurs de commandes et au Directeur Commercial."
    }
   ]
  },
  {
   "type": "h3",
   "text": "Recrutement des 3 préparateurs de commandes (5 points) : En application de l'article L. 1242-2 du Code du travail, le contrat adapté est le Contrat à Durée Déterminée (CDD) conclu pour « accroissement temporaire d'activité » lié au pic des fêtes de fin d'année (ou contrat de mission intérimaire). Le contrat doit obligatoirement être établi par écrit, comporter la mention précise du surcroît d'activité et fixer un terme de 6 semaines. À l'issue du contrat, les salariés auront droit à l'indemnité de fin de contrat (prime de précarité de 10 % de la rémunération brute totale) en plus de l'indemnité compensatrice de congés payés."
  },
  {
   "type": "h3",
   "text": "Protection des intérêts stratégiques de l'entreprise (5 points) : Il convient d'insérer dans le CDI du nouveau Directeur Commercial une clause de non-concurrence. Pour être juridiquement valide devant la juridiction prud'homale, cette clause doit obligatoirement respecter quatre conditions cumulatives strictes : 1) être indispensable à la protection des intérêts légitimes de la PME (protection du portefeuille clients stratégique et des marges), 2) être limitée dans le temps (ex. 12 à 24 mois), 3) être limitée dans l'espace (périmètre géographique d'intervention commerciale), et 4) prévoir expressément une contrepartie pécuniaire non dérisoire versée mensuellement après la rupture du contrat. L'absence d'une seule de ces conditions entraîne la nullité absolue de la clause."
  }
 ]
};

window.COURSE_SOURCES["tstmg-droit"].ch06 = {
 "titre": "La rupture du contrat de travail (Démission, rupture conventionnelle, licenciement et fin de contrat",
 "theme": "Thème 7 : Comment le droit encadre-t-il le travail salarié ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Travaux de groupe (analyse collaborative par ateliers d'îlots des dossiers de rupture de CDI : rupture à l'initiative du salarié/amiable, licenciement pour motif personnel et licenciement pour motif économique + restitution croisée). Livrable de synthèse finale : Tableau comparatif « Modes de rupture du CDI »."
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 7 : Comment le droit encadre-t-il le travail salarié ? Notions obligatoires : Démission (volonté claire, sérieuse et non équivoque, art. L. 1237-1 C. trav.), présomption de démission pour abandon de poste (mise en demeure 15 jours, art. L. 1237-1-1), départ volontaire vs mise à la retraite, rupture conventionnelle individuelle (indemnité spécifique, rétractation 15 jours, homologation DREETS, art. L. 1237-11), rupture conventionnelle collective (RCC, art. L. 1237-19), licenciement pour motif personnel (cause réelle et sérieuse art. L. 1232-1 ; disciplinaire : faute simple, grave, lourde ; non disciplinaire : insuffisance professionnelle, inaptitude physique ; procédure préalable et barème Macron art. L. 1235-3), licenciement pour motif économique (art. L. 1233-3 : difficultés économiques par seuils d'effectifs, mutations technologiques, sauvegarde de la compétitivité, cessation d'activité ; reclassement loyal art. L. 1233-4 ; PSE dès 50 salariés / 10 licenciements), documents obligatoires de fin de contrat (certificat de travail, attestation France Travail, reçu pour solde de tout compte). Capacités attendues : Qualifier un mode de rupture du contrat de travail et vérifier sa régularité ; apprécier la cause réelle et sérieuse d'un licenciement personnel ou économique ; identifier les droits indemnitaires et documents obligatoires de fin de contrat selon la méthode du syllogisme juridique."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "ul",
   "items": [
    "Un employeur peut-il licencier un salarié simplement parce qu'il ne l'apprécie pas ?",
    "Avez-vous droit aux allocations chômage si vous démissionnez de votre plein gré ?",
    "Qu'est-ce qu'une « rupture conventionnelle » ?"
   ]
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « PSE industriel (type Michelin / Moselle), rupture conventionnelle et abandon de poste »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Confrontée à la concurrence internationale et à la perte d'un client majeur (à l'image des restructurations industrielles assorties d'un Plan de Sauvegarde de l'Emploi chez Michelin ou en Moselle), une usine de plus de 50 salariés engage un licenciement économique collectif de 50 personnes avec plan de reclassement. Au même moment, un comptable du siège réclame une rupture conventionnelle ; face au refus de la direction, il cesse de venir travailler sans justificatif en pensant toucher automatiquement le chômage. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : La rupture du contrat de travail (Initiative salarié, employeur et commun accord) — Droit STMG (08:04)",
    "Consigne : Repérez pendant le visionnage les trois grandes familles de rupture du CDI, l'exigence de cause réelle et sérieuse en matière de licenciement (personnel vs économique) et les conditions de la rupture conventionnelle."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Liberté contractuelle & Abandon de poste) : À partir de la vidéo et du cours, expliquez pourquoi l'employeur est libre de refuser la rupture conventionnelle demandée par le comptable, et quel risque juridique majeur ce salarié encourt désormais en cas d'abandon de poste prolongé (loi du 21 décembre 2022)."
  },
  {
   "type": "h3",
   "text": "Question 2 (Licenciement économique vs personnel) : Pourquoi la suppression des 50 postes de l'usine obéit-elle au régime du licenciement pour motif économique (avec PSE) plutôt qu'au licenciement pour motif personnel ?"
  },
  {
   "type": "h3",
   "text": "Travaux de groupe : Ateliers d'îlots et restitution croisée"
  },
  {
   "type": "p",
   "text": "Consigne d'organisation des îlots (25 min en groupe + 15 min de restitution croisée) : La classe est répartie en trois pôles d'îlots d'experts. Chaque îlot traite son dossier documentaire, résout ses deux questions d'atelier, puis désigne un rapporteur pour compléter la grille de restitution croisée projetée en classe."
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 1 — Les modes de rupture à l'initiative du salarié ou négociés"
  },
  {
   "type": "ul",
   "items": [
    "1. La démission (art. L. 1237-1 C. trav.) : Acte unilatéral par lequel le salarié manifeste sa volonté de rompre définitivement son CDI. Exigence légale d'une volonté claire, sérieuse et non équivoque (jamais présumée, ni sous l'effet de la colère ou de pressions de l'employeur sous peine de requalification en licenciement injustifié). Préavis obligatoire fixé par la convention collective ou la loi, sauf dispense de l'employeur. Aucune indemnité de licenciement et aucune allocation chômage (France Travail), sauf cas limitatifs de démission légitime reconnue.",
    "2. La présomption de démission pour abandon de poste (art. L. 1237-1-1 C. trav.) : Instaurée par la loi Marché du travail du 21 décembre 2022. L'employeur adresse une mise en demeure formelle (LRAR ou remise en main propre contre décharge) demandant de justifier l'absence et de reprendre le travail sous un délai minimal de 15 jours calendaires. Si le salarié ne reprend pas son poste à l'issue du délai, il est légalement présumé démissionnaire, ce qui le prive définitivement des indemnités de rupture et des allocations chômage.",
    "3. Le départ volontaire à la retraite vs la mise à la retraite : Le départ volontaire est à l'initiative du salarié ayant atteint l'âge légal et ouvre droit à une indemnité légale de départ à la retraite. La mise à la retraite par l'employeur exige l'accord exprès du salarié avant 70 ans ; sans son accord, elle est nulle et constitutive d'une discrimination prohibée par l'art. L. 1132-1 C. trav.",
    "4. La rupture conventionnelle individuelle (art. L. 1237-11 et s. C. trav.) : Procédure amiable conjointe prévoyant au moins un entretien préparatoire, la signature d'une convention fixant une indemnité spécifique de rupture (qui ne peut être inférieure à l'indemnité légale de licenciement), un délai légal de rétractation de 15 jours calendaires, puis l'homologation administrative par la DREETS (délai d'instruction de 15 jours ouvrables, le silence valant acceptation). Elle donne droit aux allocations chômage ARE.",
    "5. La rupture conventionnelle collective (RCC, art. L. 1237-19 C. trav.) : Dispositif de départs volontaires négocié par accord collectif majoritaire avec les organisations syndicales représentatives et validé par la DREETS. Il exclut tout licenciement économique contraint et permet d'adapter les effectifs sans imposer la justification préalable de difficultés économiques."
   ]
  },
  {
   "type": "p",
   "text": "Mission Îlot 1 :"
  },
  {
   "type": "h3",
   "text": "Expliquez la conséquence directe de la loi du 21 décembre 2022 sur la stratégie de l'abandon de poste adoptée par le comptable dans l'accroche."
  },
  {
   "type": "h3",
   "text": "Présentez les 4 conditions de validité impératives d'une rupture conventionnelle individuelle assurant la protection du salarié."
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 2 — Le licenciement pour motif personnel (disciplinaire et non disciplinaire)"
  },
  {
   "type": "p",
   "text": "Selon l'article L. 1232-1 du Code du travail, le licenciement pour motif personnel est une rupture unilatérale à l'initiative de l'employeur qui doit reposer impérativement sur une cause réelle et sérieuse :"
  },
  {
   "type": "ul",
   "items": [
    "Réelle : Les faits reprochés doivent être matériellement vérifiables, objectifs et exacts.",
    "Sérieuse : Le grief doit présenter une gravité suffisante rendant impossible la poursuite de la relation de travail sans perturber le fonctionnement de l'entreprise.",
    "A. Le motif disciplinaire (fondé sur une faute du salarié) :",
    "Faute simple : Manquement contractuel ordinaire justifiant la rupture (retards répétés, erreurs d'exécution). Le salarié effectue son préavis (ou perçoit l'indemnité compensatrice) et reçoit son indemnité légale de licenciement.",
    "Faute grave : Violation caractérisée des obligations rendant impossible le maintien dans l'entreprise, y compris pendant le préavis (insubordination directe, violences, vol, abandon de poste). Départ immédiat : privation de l'indemnité de préavis et de licenciement (seuls les congés payés sont dus).",
    "Faute lourde : Faute d'une gravité exceptionnelle commise avec l'intention délibérée de nuire à l'entreprise (sabotage, divulgation préméditée de secrets). Mêmes privations que la faute grave + responsabilité civile du salarié pouvant être engagée par l'employeur.",
    "B. Le motif personnel non disciplinaire (sans faute) :",
    "Insuffisance professionnelle : Inaptitude involontaire à réaliser les missions ou objectifs contractuels réalistes, sans mauvaise volonté. Ne constitue jamais une faute disciplinaire. Le salarié conserve toutes ses indemnités.",
    "Inaptitude physique : Constatée exclusivement par le médecin du travail après impossibilité loyale de reclassement dans l'entreprise ou dispense expresse formulée par le médecin."
   ]
  },
  {
   "type": "p",
   "text": "Procédure légale obligatoire & barème Macron :"
  },
  {
   "type": "h3",
   "text": "Convocation à un entretien préalable : Par lettre recommandée (LRAR) ou remise en main propre, respectant un délai minimal de 5 jours ouvrables avant l'entretien."
  },
  {
   "type": "h3",
   "text": "Entretien préalable : Exposé des motifs par l'employeur et recueil des explications du salarié (avec assistance possible d'un membre du personnel ou d'un conseiller du salarié)."
  },
  {
   "type": "h3",
   "text": "Notification du licenciement : Par LRAR expédiée au plus tôt 2 jours ouvrables après l'entretien."
  },
  {
   "type": "p",
   "text": "En l'absence de cause réelle et sérieuse, le conseil de prud'hommes accorde une indemnité encadrée par des planchers et plafonds impératifs fixés par l'article L. 1235-3 du Code du travail (« barème Macron » selon l'ancienneté). Mission Îlot 2 :"
  },
  {
   "type": "h3",
   "text": "Distinguez la faute grave de la faute lourde à partir de l'élément d'intention et précisez les conséquences indemnitaires pour le salarié."
  },
  {
   "type": "h3",
   "text": "Un employeur peut-il licencier pour faute un salarié qui n'atteint pas ses objectifs commerciaux ? Justifiez précisément la qualification juridique requise."
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 3 — Le licenciement pour motif économique et les documents de fin de contrat"
  },
  {
   "type": "p",
   "text": "Selon l'article L. 1233-3 du Code du travail, le licenciement économique est motivé par des raisons non inhérentes à la personne du salarié, résultant d'une suppression ou d'une transformation d'emploi ou d'une modification du contrat refusée par le salarié."
  },
  {
   "type": "ul",
   "items": [
    "1. Les 4 causes économiques légales :",
    "Difficultés économiques : Caractérisées par une dégradation de trésorerie, un excédent brut d'exploitation négatif ou une baisse significative des commandes ou du chiffre d'affaires sur une durée légale variable selon la taille de l'entreprise : au moins 1 trimestre pour moins de 11 salariés, 2 trimestres consécutifs pour 11 à 49 salariés, 3 trimestres pour 50 à 299 salariés, 4 trimestres consécutifs pour 300 salariés et plus.",
    "Mutations technologiques : Automatisation, intelligence artificielle ou outils supprimant des postes.",
    "Sauvegarde de la compétitivité : Anticipation de menaces futures avérées (la recherche exclusive de profits accrus est exclue).",
    "Cessation totale et définitive de l'activité : Sans faute de l'employeur.",
    "2. Obligations légales de reclassement et PSE :",
    "Obligation préalable de reclassement (art. L. 1233-4) : L'employeur doit rechercher loyalement des solutions de reclassement interne sur tous les postes équivalents disponibles dans l'entreprise et son groupe en France.",
    "Plan de Sauvegarde de l'Emploi (PSE) : Obligatoire dès lors qu'une entreprise d'au moins 50 salariés projette de licencier pour motif économique au moins 10 salariés sur une période de 30 jours (soumis à validation ou homologation de la DREETS).",
    "3. Les trois documents légaux obligatoires de fin de contrat :"
   ]
  },
  {
   "type": "p",
   "text": "Quel que soit le mode de rupture (démission, rupture conventionnelle ou licenciement), l'employeur doit impérativement remettre :"
  },
  {
   "type": "ul",
   "items": [
    "Le certificat de travail : Indique les dates d'entrée/sortie et les postes occupés, sans appréciation négative.",
    "L'attestation France Travail : Permet le calcul de l'ouverture des droits à l'assurance chômage (ARE).",
    "Le reçu pour solde de tout compte : Fait l'inventaire détaillé des sommes versées lors de la rupture (salaires, congés payés, préavis et indemnités). Le salarié peut le dénoncer dans un délai légal de 6 mois par lettre recommandée."
   ]
  },
  {
   "type": "p",
   "text": "Mission Îlot 3 :"
  },
  {
   "type": "h3",
   "text": "Identifiez les deux conditions cumulatives qui déclenchent l'obligation légale d'établir un Plan de Sauvegarde de l'Emploi (PSE)."
  },
  {
   "type": "h3",
   "text": "Citez les 3 documents obligatoires de fin de contrat et indiquez le délai accordé au salarié pour dénoncer le reçu pour solde de tout compte."
  },
  {
   "type": "p",
   "text": "Grille de restitution croisée (Mise en commun en classe)"
  },
  {
   "type": "p",
   "text": "Îlot Notions clés dégagées Mécanisme juridique pivot Piège évité Îlot 1 Ruptures salarié & amiables Démission, abandon de poste, rupture conventionnelle individuelle et collective (RCC). Mise en demeure 15 jours (art. L. 1237-1-1) et homologation DREETS avec délai de rétractation de 15 jours. Confondre abandon de poste et faute grave ouvrant droit au chômage ; croire qu'une rupture conventionnelle peut être imposée. Îlot 2 Licenciement motif personnel Cause réelle et sérieuse, faute simple/grave/lourde, insuffisance professionnelle, barème Macron. Appréciation de l'intention de nuire et procédure légale en 3 étapes (convocation, entretien, notification sous délais stricts). Assimiler une insuffisance professionnelle non fautive à une faute disciplinaire ; ignorer le préavis de la faute simple. Îlot 3 Licenciement économique & fin contrat Motifs économiques (art. L. 1233-3), obligation de reclassement, PSE, 3 documents obligatoires de fin de contrat. Critères de durée des difficultés économiques par seuil d'effectif et encadrement administratif par la DREETS. Oublier le reclassement préalable loyal ; croire qu'une baisse temporaire sur un mois suffit à licencier économiquement."
  },
  {
   "type": "h3",
   "text": "Synthèse structurée"
  },
  {
   "type": "h4",
   "text": "Tableau comparatif « Modes de rupture du CDI » (Synthèse opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Mode de rupture Initiative Conditions & Procédure Indemnité de rupture Chômage (ARE) Démission Salarié Volonté claire, sérieuse et non équivoque. Exécution du préavis. Aucune indemnité (sauf congés payés). Non (sauf cas légitime). Présomption d'abandon de poste Salarié (constaté par employeur) Mise en demeure restée vaine sous 15 jours. Présomption légale de démission. Aucune indemnité. Non (assimilé à démission). Rupture conventionnelle Commune (salarié & employeur) Entretiens, rétractation 15 jours, homologation DREETS. Indemnité spécifique (≥ indemnité de licenciement). Oui (droit plein à l'ARE). Licenciement faute simple / insuffisance Employeur Cause réelle et sérieuse. Convocation, entretien, notification. Indemnité de licenciement + préavis. Oui. Licenciement faute grave / lourde Employeur Maintien impossible du salarié (avec intention de nuire si faute lourde). Perte indemnités préavis et licenciement. Oui (privation d'emploi involontaire). Licenciement économique Employeur Motifs art. L. 1233-3, obligation loyale de reclassement, PSE si ≥ 50 salariés. Indemnité de licenciement + préavis ou CSP. Oui (ARE ou CSP)."
  },
  {
   "type": "p",
   "text": "Pièges fréquents à éviter à l'écrit du Bac :"
  },
  {
   "type": "h3",
   "text": "Ne jamais qualifier un abandon de poste en motif de faute ouvrant droit au chômage : depuis la loi du 21 décembre 2022, après mise en demeure de 15 jours sans reprise, il est présumé être une démission."
  },
  {
   "type": "h3",
   "text": "Ne jamais assimiler une insuffisance professionnelle à une faute disciplinaire : l'incapacité involontaire n'est pas une faute et donne droit à toutes les indemnités."
  },
  {
   "type": "h3",
   "text": "Ne jamais considérer qu'une rupture conventionnelle est un acte unilatéral : elle nécessite obligatoirement le double consentement libre et éclairé du salarié et de l'employeur."
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "p",
   "text": "I. Les ruptures à l'initiative du salarié ou d'un commun accord A. La démission et la présomption d'abandon de poste B. La rupture conventionnelle individuelle et collective II. Les ruptures à l'initiative de l'employeur : le licenciement A. Le licenciement pour motif personnel (disciplinaire et non disciplinaire) B. Le licenciement pour motif économique et l'obligation de reclassement III. Les conséquences juridiques et les documents de fin de contrat A. Régime indemnitaire et assurance chômage B. Les trois documents légaux obligatoires"
  },
  {
   "type": "h4",
   "text": "Lexique juridique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "Cause réelle et sérieuse : Motif de licenciement qui repose sur des faits objectifs, vérifiables (réelle) et suffisamment graves pour rendre impossible le maintien du contrat de travail (sérieuse).",
    "Faute grave : Manquement contractuel d'une importance telle qu'il rend impossible le maintien du salarié dans l'entreprise, justifiant un départ sans préavis ni indemnité de licenciement.",
    "Homologation DREETS : Validation administrative obligatoire d'une rupture conventionnelle par la Direction régionale de l'économie, de l'emploi, du travail et des solidarités.",
    "Plan de Sauvegarde de l'Emploi (PSE) : Dispositif préventif imposé aux entreprises d'au moins 50 salariés envisageant au moins 10 licenciements économiques sur 30 jours pour limiter les suppressions de postes."
   ]
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "h4",
   "text": "Exercice de fixation rapide (Vrai / Faux)"
  },
  {
   "type": "ul",
   "items": [
    "L'homologation par la DREETS est obligatoire pour valider juridiquement une rupture conventionnelle.  [ ☐ Vrai  |  ☐ Faux ]",
    "Une baisse du chiffre d'affaires constatée sur un seul mois suffit à licencier économiquement un salarié.  [ ☐ Vrai  |  ☐ Faux ]",
    "La faute grave prive le salarié de l'indemnité compensatrice de préavis et de l'indemnité de licenciement.  [ ☐ Vrai  |  ☐ Faux ]",
    "L'employeur a l'obligation d'accepter la rupture conventionnelle sollicitée par son salarié.  [ ☐ Vrai  |  ☐ Faux ]",
    "La rupture conventionnelle collective permet d'organiser des départs volontaires sans justifier de difficultés économiques.  [ ☐ Vrai  |  ☐ Faux ]"
   ]
  },
  {
   "type": "h4",
   "text": "Étude de cas guidée : « Industries Métallurgiques de l'Est » (IME)"
  },
  {
   "type": "p",
   "text": "Contexte : L'entreprise « IME », basée près de Metz, fait face à deux dossiers de rupture que la direction soumet à votre analyse juridique :"
  },
  {
   "type": "ul",
   "items": [
    "Dossier A : M. Simon, cariste en CDI depuis 5 ans, a été surpris en train de dérober du matériel informatique dans les entrepôts pour le revendre sur une plateforme en ligne. Interrogé, il a avoué avoir sciemment planifié ce vol pour se venger d'une prime exceptionnelle non obtenue.",
    "Dossier B : Le service « Export », qui emploie 3 salariés sans aucun reproche disciplinaire, est supprimé car le chiffre d'affaires de ce pôle a diminué de 45 % sur l'exercice écoulé, menaçant l'équilibre financier général de la société."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'application (Résolution par la démarche du syllogisme juridique) :"
  },
  {
   "type": "h3",
   "text": "Pour le Dossier A, qualifiez le licenciement applicable, déterminez le degré exact de faute retenu et précisez ses conséquences financières pour le salarié."
  },
  {
   "type": "h3",
   "text": "Pour le Dossier B, qualifiez juridiquement le licenciement projeté et énoncez les obligations légales impératives qui s'imposent à l'employeur avant toute rupture définitive."
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Mise en situation d'évaluation : Vous conseillez M. Bernard, gérant d'un magasin d'optique employant Lucas en CDI depuis 2 ans. Lucas accumule des retards quotidiens injustifiés et passe la majeure partie de son temps sur son smartphone au lieu d'accueillir les clients, malgré deux avertissements écrits circonstanciés restés sans effet. M. Bernard souhaite rompre le contrat mais déclare : « Je vais contraindre Lucas à démissionner en lui mettant la pression, afin de ne lui verser aucune indemnité et d'éviter les prud'hommes. » Consigne de travail : Rédigez une note juridique structurée d'environ 15 lignes à l'attention de M. Bernard pour éclairer ses choix et prévenir tout contentieux prud'homal."
  },
  {
   "type": "ul",
   "items": [
    "Partie 1 (4 points) : Démontrez pourquoi il est juridiquement impossible et risqué d'imposer une démission à un salarié.",
    "Partie 2 (6 points) : Conseillez la procédure de rupture adaptée à cette situation (licenciement personnel pour faute), en qualifiant la cause réelle et sérieuse et en détaillant les 3 étapes procédurales requises."
   ]
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : La rupture conventionnelle (art. L. 1237-11 C. trav.) repose sur le commun accord librement consenti des deux parties : aucune partie ne peut l'imposer à l'autre. Par ailleurs, depuis l'article L. 1237-1-1 du Code du travail, un salarié en abandon de poste qui ne reprend pas son travail dans un délai minimal de 15 jours après mise en demeure de l'employeur s'expose à la présomption de démission, le privant d'indemnité de licenciement et des allocations d'assurance chômage."
  },
  {
   "type": "h3",
   "text": "Question 2 : Le motif est non inhérent à la personne des salariés (aucune faute ni insuffisance individuelle), mais résulte de difficultés économiques ou de la sauvegarde de la compétitivité conduisant à des suppressions d'emplois (art. L. 1233-3 C. trav.). Dès lors que l'entreprise compte au moins 50 salariés et licencie au moins 10 salariés sur 30 jours, elle doit obligatoirement élaborer un Plan de Sauvegarde de l'Emploi (PSE) et rechercher un reclassement loyal."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé des Ateliers d'îlots 1, 2 et 3"
    },
    {
     "type": "p",
     "text": "Îlot 1 :"
    },
    {
     "type": "ul",
     "items": [
      "Q1 : Depuis la loi du 21 décembre 2022 (art. L. 1237-1-1), l'employeur met en demeure le salarié de reprendre le travail. Passé le délai de 15 jours sans justification ni retour, le salarié est présumé démissionnaire : il ne bénéficie d'aucun licenciement et se trouve privé d'allocations chômage.",
      "Q2 : Les 4 conditions impératives sont : consentement libre (absence de vice du consentement), tenue d'au moins un entretien préalable d'information, respect du délai de rétractation de 15 jours calendaires, et homologation formelle par la DREETS."
     ]
    },
    {
     "type": "p",
     "text": "Îlot 2 :"
    },
    {
     "type": "ul",
     "items": [
      "Q1 : La faute grave rend immédiatement impossible le maintien du contrat dans l'entreprise, tandis que la faute lourde requiert en outre l'intention délibérée de nuire à l'employeur. Toutes deux privent des indemnités de préavis et de licenciement, mais la faute lourde permet à l'employeur de réclamer des dommages-intérêts au civil.",
      "Q2 : Non, la non-atteinte d'objectifs relève de l'insuffisance professionnelle si aucune mauvaise volonté délibérée n'est prouvée. Elle constitue un motif personnel non disciplinaire ouvrant droit au préavis et aux indemnités légales."
     ]
    },
    {
     "type": "p",
     "text": "Îlot 3 :"
    },
    {
     "type": "ul",
     "items": [
      "Q1 : Les deux critères cumulatifs sont la taille de l'entreprise (au moins 50 salariés) et le volume des licenciements économiques envisagés (au moins 10 salariés sur une période de 30 jours).",
      "Q2 : Les 3 documents obligatoires sont le certificat de travail, l'attestation France Travail et le reçu pour solde de tout compte. Le délai légal de dénonciation du solde de tout compte est de 6 mois par lettre recommandée."
     ]
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 : Vrai / Faux et Syllogisme IME"
    },
    {
     "type": "h4",
     "text": "Corrigé du Vrai / Faux :"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Vrai (sans homologation DREETS, la convention est dépourvue de portée juridique)."
  },
  {
   "type": "h3",
   "text": "Faux (la loi impose au moins un trimestre consécutif de baisse selon l'effectif, jamais un mois isolé)."
  },
  {
   "type": "h3",
   "text": "Vrai (départ immédiat sans préavis ni indemnité de licenciement)."
  },
  {
   "type": "h3",
   "text": "Faux (liberté contractuelle totale, l'employeur peut librement refuser)."
  },
  {
   "type": "h3",
   "text": "Vrai (la RCC est un accord collectif de départs volontaires exclusif de tout licenciement contraint)."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé de l'étude de cas IME (Méthode du syllogisme juridique) :"
    },
    {
     "type": "ul",
     "items": [
      "Dossier A (M. Simon) :"
     ]
    },
    {
     "type": "p",
     "text": "- Majeure (Règle) : Le vol commis au préjudice de l'entreprise constitue un manquement contractuel grave. Lorsqu'il est commis avec l'intention démontrée de nuire à l'employeur (vengeance avouée pour une prime refusée), il peut être qualifié de faute lourde, ou à défaut de faute grave. - Mineure (Faits) : M. Simon a dérobé du matériel informatique et avoué une préméditation pour porter préjudice à l'entreprise. - Conclusion : Licenciement pour motif personnel disciplinaire pour faute lourde (ou faute grave). Conséquences : rupture immédiate sans préavis ni indemnité de licenciement, avec maintien des seuls congés payés acquis."
    },
    {
     "type": "ul",
     "items": [
      "Dossier B (Service Export) :"
     ]
    },
    {
     "type": "p",
     "text": "- Majeure (Règle) : Selon l'art. L. 1233-3 C. trav., la suppression de postes consécutive à des difficultés économiques avérées caractérise un motif économique. L'art. L. 1233-4 impose à l'employeur une obligation préalable et loyale de reclassement interne de tous les salariés concernés. - Mineure (Faits) : La fermeture du service résulte d'une chute de 45 % du CA sans aucune faute imputable aux 3 salariés. - Conclusion : Licenciement pour motif économique individuel/collectif. L'employeur doit impérativement chercher à reclasser les 3 salariés sur d'autres postes au sein de l'entreprise avant de notifier les licenciements, et leur verser toutes les indemnités de rupture ou leur proposer le Contrat de Sécurisation Professionnelle (CSP)."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Note juridique M. Bernard (Barème sur 10 points)"
    },
    {
     "type": "p",
     "text": "Grille d'évaluation critériée :"
    },
    {
     "type": "ul",
     "items": [
      "Démontrer l'impossibilité légale d'imposer une démission (volonté claire et non équivoque / risque de requalification prud'homale en licenciement injustifié avec barème Macron) : 4 points.",
      "Qualification de la rupture adaptée (licenciement pour motif personnel disciplinaire fondé sur des manquements contractuels répétés) : 3 points.",
      "Respect des 3 étapes procédurales impératives (convocation écrite, entretien préalable avec assistance, lettre de notification motivée après 2 jours ouvrables) : 3 points."
     ]
    },
    {
     "type": "p",
     "text": "Proposition de rédaction intégrale de la note juridique : À l'attention de M. Bernard, gérant d'optique Objet : Conseils relatifs aux modalités de rupture du contrat de Lucas"
    },
    {
     "type": "p",
     "text": "Monsieur, En premier lieu, imposer une démission à Lucas est juridiquement impossible et fortement préjudiciable pour votre entreprise. Selon l'article L. 1237-1 du Code du travail, la démission est un acte strictement unilatéral du salarié résultant d'une volonté claire, sérieuse et non équivoque. Toute contrainte ou pression exercée par l'employeur sera qualifiée de vice du consentement par le conseil de prud'hommes et requalifiée en licenciement sans cause réelle et sérieuse, vous exposant au versement d'indemnités compensatrices de préavis, de congés payés, de licenciement ainsi qu'à des dommages-intérêts fixés par le barème Macron."
    },
    {
     "type": "p",
     "text": "En second lieu, la situation de Lucas caractérise une cause réelle et sérieuse de licenciement pour motif personnel disciplinaire. Ses retards répétés et son manque d'investissement avéré au détriment des clients, d'autant plus qu'ils persistent après deux avertissements écrits, constituent des fautes contractuelles vérifiables et objectives. Selon l'importance des perturbations, vous pourrez retenir une faute simple ou une faute grave."
    },
    {
     "type": "p",
     "text": "Pour sécuriser cette rupture, vous devez respecter rigoureusement la procédure légale : 1° Convoquer Lucas à un entretien préalable par LRAR ou remise en main propre contre décharge en observant un délai minimal de 5 jours ouvrables ; 2° Tenir l'entretien pour exposer les motifs et recueillir ses explications en lui rappelant son droit d'être assisté ; 3° Notifier le licenciement par lettre recommandée motivée au moins 2 jours ouvrables après l'entretien."
    },
    {
     "type": "p",
     "text": "Restant à votre disposition pour tout accompagnement complémentaire."
    }
   ]
  }
 ]
};

window.COURSE_SOURCES["tstmg-droit"].ch07 = {
 "titre": "Les libertés individuelles et collectives des salariés (Art. L. 1121-1, droit de grève et dialogue social",
 "theme": "Thème 7 : Comment le droit encadre-t-il le travail salarié ?",
 "blocs": [
  {
   "type": "h3",
   "text": "Identité Élève"
  },
  {
   "type": "p",
   "text": "Dispositif pédagogique : Classe inversée (Phase 1 à la maison : repérage autonome des restrictions aux libertés individuelles, des conditions du droit de grève et du rôle du CSE/DS | Phase 2 en classe : audit de clauses du règlement intérieur et rédaction du syllogisme juridique). Livrable de synthèse finale : Check-list « Art. L. 1121-1, Grève & CSE »."
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 7 : Comment le droit encadre-t-il le travail salarié ? Notions obligatoires : Libertés fondamentales du salarié au travail (expression, tenue vestimentaire, liberté religieuse et de conscience, vie privée et secret des correspondances), article L. 1121-1 du Code du travail (double critère cumulatif : justification par la nature de la tâche et proportionnalité au but recherché), devoir de loyauté et abus de la liberté d'expression (injure, diffamation, dénigrement ; espace public vs cercle privé fermé), pouvoir de surveillance de l'employeur (information préalable, consultation CSE, conformité RGPD), droit de grève (valeur constitutionnelle 1946 ; 3 conditions cumulatives : cessation franche et complète, action collective et concertée, revendications professionnelles ; effets : suspension du contrat, interdiction de sanction art. L. 2511-1, non-remplacement ; limites et abus constitutifs de faute lourde), représentation collective et dialogue social : Comité Social et Économique (CSE dès 11 salariés, personnalité juridique et budgets dès 50 salariés), liberté syndicale et délégués syndicaux (DS dès 50 salariés, monopole de la négociation collective), statut de salarié protégé (autorisation préalable de l'inspecteur du travail, délit d'entrave). Capacités attendues : Apprécier la validité d'une restriction patronale aux libertés individuelles (art. L. 1121-1 C. trav.) ; vérifier la licéité d'un mouvement de grève et identifier ses abus ; distinguer les attributions du CSE et des délégués syndicaux selon la méthode du syllogisme juridique."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "ul",
   "items": [
    "1. Un employeur peut-il interdire à un salarié de venir travailler en short ou en tongs ?",
    "2. Avez-vous le droit de critiquer publiquement votre entreprise sur vos réseaux sociaux personnels ?",
    "3. Qu'est-ce qu'une grève légale (par opposition à un abandon de poste ou à un blocage d'usine) ?"
   ]
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Cybersurveillance des salariés (CNIL), liberté d'expression et limites du droit de grève »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Une société installe sans prévenir ses équipes ni consulter le Comité Social et Économique (CSE) un logiciel enregistrant en continu les frappes clavier et la webcam de ses télétravailleurs, tandis qu'un salarié est licencié après avoir insulté publiquement sa direction sur Facebook. Parallèlement, lors d'un conflit salarial en Moselle (à l'image de grèves dans les transports ou l'industrie), des grévistes bloquent physiquement l'accès aux ateliers aux salariés non-grévistes. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Surveillance des salariés en télétravail : les préconisations de la CNIL — JT du Social (03:16)",
    "Consigne : Relevez dans la vidéo les conditions légales cumulatives imposées à l'employeur qui souhaite contrôler l'activité de ses salariés (proportionnalité, information préalable, rôle des représentants du personnel)."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question A (Libertés individuelles & Art. L. 1121-1 C. trav.) : À partir de la vidéo, expliquez pourquoi la surveillance permanente par webcam/clavier installée en secret est illicite, tout en précisant pourquoi les insultes publiques sur Facebook ne sont pas protégées par la liberté d'expression."
  },
  {
   "type": "h3",
   "text": "Question B (Droit de grève & Limites) : Le blocage total de l'entrée d'une usine empêchant les salariés non-grévistes de travailler relève-t-il de l'exercice licite du droit constitutionnel de grève ? Justifiez."
  },
  {
   "type": "h3",
   "text": "Scénario pédagogique en classe inversée (Maison vs Classe)"
  },
  {
   "type": "h4",
   "text": "Phase 1 — Travail préparatoire à la maison (Avant la séance — 25 min)"
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome A : Les libertés individuelles au travail (art. L. 1121-1 C. trav.) et la surveillance"
  },
  {
   "type": "p",
   "text": "Le salarié conserve sa qualité de citoyen dans l'entreprise : il bénéficie de toutes ses libertés fondamentales (liberté d'expression, liberté vestimentaire, liberté religieuse et de conscience, respect de la vie privée et secret des correspondances). Pour concilier ces droits avec le bon fonctionnement de l'entreprise, l'article L. 1121-1 du Code du travail pose un principe fondamental : toute restriction apportée par l'employeur doit obligatoirement être justifiée par la nature de la tâche à accomplir (impératif de sécurité, hygiène, contact direct clientèle) et proportionnée au but recherché (mesure la moins contraignante possible, interdiction des interdictions générales et absolues). En contrepartie, le salarié a un devoir de loyauté et de discrétion. La liberté d'expression ne protège pas les abus (injures, diffamations, dénigrement des produits ou de la direction). Sur un espace public en ligne (profil ouvert, LinkedIn, X), les propos dénigrants constituent une faute disciplinaire (faute grave possible), tandis que les échanges au sein d'un cercle privé fermé sont couverts par le secret des correspondances. Le pouvoir de surveillance de l'employeur (vidéosurveillance, cybersurveillance, géolocalisation) est strictement encadré par la loi : il exige une information préalable et individuelle des salariés, une consultation préalable du CSE, et le respect rigoureux des règles de protection des données (RGPD / CNIL)."
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome B : Le droit de grève et ses limites constitutionnelles"
  },
  {
   "type": "p",
   "text": "Reconnu par le Préambule de la Constitution de 1946, le droit de grève exige impérativement la réunion de trois conditions cumulatives pour être licite :"
  },
  {
   "type": "ul",
   "items": [
    "1. Une cessation franche et complète du travail : Tout arrêt total est recevable, même bref, mais la grève perlée (ralentissement du travail) ou l'exécution partielle des tâches sont illicites.",
    "2. Une action collective et concertée : Au moins deux salariés mobilisés (sauf mot d'ordre national ou salarié unique dans l'entreprise).",
    "3. Des revendications d'ordre professionnel : Portant sur les salaires, conditions de travail ou l'emploi, connues de l'employeur au moment de l'arrêt (les grèves purement politiques sont illicites)."
   ]
  },
  {
   "type": "p",
   "text": "Effets protecteurs : La grève licite suspend le contrat de travail (retenue sur salaire proportionnelle), interdit toute sanction disciplinaire (licenciement nul de plein droit selon l'art. L. 2511-1) et prohibe l'embauche de CDD ou intérimaires en remplacement. Limites et abus : Le blocage physique des accès (entrave à la liberté du travail des non-grévistes), la séquestration et les dégradations constituent une faute lourde, entraînant la perte de toute protection et un licenciement immédiat sans préavis ni indemnité."
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome C : La représentation collective et le dialogue social (CSE et DS)"
  },
  {
   "type": "p",
   "text": "Comité Social et Économique (CSE) : Instance représentative élue par le personnel, obligatoire dès 11 salariés pendant 12 mois consécutifs. De 11 à 49 salariés, il transmet les réclamations individuelles et collectives et veille à la santé/sécurité. Dès 50 salariés, il acquiert la personnalité juridique, gère deux budgets autonomes (fonctionnement et activités sociales et culturelles) et doit être informé et consulté sur la politique économique, financière et sociale. Délégués syndicaux (DS) : Désignés par les syndicats représentatifs dans les entreprises de 50 salariés et plus. Ils négocient et signent les accords collectifs d'entreprise (salaires, temps de travail, égalité professionnelle). Statut protecteur : Les membres du CSE et les délégués syndicaux sont des salariés protégés. Tout licenciement requiert obligatoirement l'autorisation préalable de l'inspection du travail, sous peine de nullité du licenciement et de sanctions pénales pour délit d'entrave. Auto-contrôle à préparer avant le cours (Q1 à Q3)"
  },
  {
   "type": "h3",
   "text": "Question 1 (Libertés individuelles) : Expliquez pourquoi l'interdiction de porter des bijoux est légale pour un ouvrier sur chaîne de montage, mais illégale pour un comptable en bureau."
  },
  {
   "type": "h3",
   "text": "Question 2 (Droit de grève) : L'action des ouvriers mosellans dans l'activité d'accroche (blocage total avec pneus enflammés) est-elle protégée par le droit de grève ? Justifiez."
  },
  {
   "type": "h3",
   "text": "Question 3 (Dialogue social) : Quel organe permet aux salariés de faire remonter légalement et collectivement leurs réclamations avant d'envisager une grève ?"
  },
  {
   "type": "h4",
   "text": "Phase 2 — Atelier d'appropriation en classe : Audit de règlement intérieur et de conflits collectifs (En séance — 35 min)"
  },
  {
   "type": "p",
   "text": "Consignes de mise en situation en classe : En binôme, procédez au contrôle croisé de vos fiches de découverte A, B et C (5 min). Auditez ensuite la validité juridique d'extraits de règlements intérieurs et qualifiez des mouvements de débrayage à l'aide de la méthode du syllogisme juridique avant d'aborder la synthèse finale et l'évaluation."
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Check-list « Art. L. 1121-1, Grève & CSE »"
  },
  {
   "type": "h4",
   "text": "Check-list « Art. L. 1121-1, Grève & CSE » (Grille opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Bloc de contrôle Règle juridique & Conditions d'application Conséquences & Sanctions"
  },
  {
   "type": "h3",
   "text": "Libertés individuelles & Surveillance"
  },
  {
   "type": "ul",
   "items": [
    "Art. L. 1121-1 : Restriction justifiée par la nature de la tâche et proportionnée au but recherché.",
    "Devoir de loyauté (pas d'injure/diffamation).",
    "Surveillance : Information préalable + consultation CSE + RGPD.",
    "Clause illicite = nulle de plein droit.",
    "Abus en public = sanction / faute grave possible.",
    "Surveillance clandestine = preuve irrecevable aux prud'hommes."
   ]
  },
  {
   "type": "h3",
   "text": "Licéité & Limites du droit de grève"
  },
  {
   "type": "ul",
   "items": [
    "3 conditions cumulatives : arrêt franc et complet + concertation collective (≥ 2) + revendications professionnelles.",
    "Pas d'entrave à la liberté du travail d'autrui ni violences.",
    "Grève licite : suspension de contrat, retenue proportionnelle, licenciement nul (art. L. 2511-1), CDD interdits.",
    "Blocage/violence = faute lourde (licenciement sans indemnité)."
   ]
  },
  {
   "type": "h3",
   "text": "Représentation CSE & Délégués syndicaux"
  },
  {
   "type": "ul",
   "items": [
    "CSE obligatoire dès 11 salariés (réclamations, sécurité) ; dès 50 salariés : personnalité juridique, 2 budgets, consultations.",
    "Délégué syndical (≥ 50 sal.) : négociation accords collectifs.",
    "Salariés protégés : accord préalable obligatoire de l'inspecteur du travail pour licencier.",
    "Licenciement non autorisé = nul + délit d'entrave (sanction pénale)."
   ]
  },
  {
   "type": "p",
   "text": "Pièges fréquents à éviter à l'écrit du Bac : 1. Confondre le CSE (instance élue de réclamation/consultation) et le délégué syndical (désigné par un syndicat, seul habilité à négocier et signer des accords d'entreprise). 2. Oublier qu'une interdiction générale et absolue dans le règlement intérieur est systématiquement disproportionnée et illicite au sens de l'art. L. 1121-1. 3. Affirmer que les grévistes commettent une faute : la grève licite ne rompt pas le contrat, elle le suspend simplement."
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "p",
   "text": "I. La protection des libertés individuelles au travail et le pouvoir patronal A. Le principe fondamental de l'article L. 1121-1 (justification et proportionnalité) B. Les limites de la liberté d'expression : devoir de loyauté et abus (public vs privé) C. L'encadrement strict des moyens de contrôle et de surveillance II. L'exercice encadré d'une liberté collective : le droit de grève A. Les trois conditions cumulatives de licéité de la grève B. Le régime juridique protecteur de la grève licite (suspension du contrat, art. L. 2511-1) C. Les abus du droit de grève : qualification de faute lourde (blocages, séquestration) III. La représentation collective et le dialogue social dans l'entreprise A. Le Comité Social et Économique (CSE) : seuils, attributions et compétences B. La liberté syndicale et le rôle négociateur des délégués syndicaux (DS) C. Le statut protecteur des représentants du personnel face au licenciement"
  },
  {
   "type": "h4",
   "text": "Lexique juridique officiel à maîtriser"
  },
  {
   "type": "p",
   "text": "Article L. 1121-1 C. trav. : Règle imposant que toute restriction aux libertés individuelles et collectives soit justifiée par la nature de la tâche et proportionnée au but recherché. Devoir de loyauté : Obligation contractuelle du salarié de ne pas nuire à son employeur (interdiction de l'injure, du dénigrement et des actes de concurrence déloyale). Droit de grève : Liberté constitutionnelle consistant en un arrêt complet, concerté et collectif du travail pour soutenir des revendications professionnelles. Faute lourde : Comportement d'une gravité exceptionnelle manifestant l'intention de nuire à l'employeur ou à l'entreprise (ex. blocage d'accès, violences, séquestration). Comité Social et Économique (CSE) : Instance unique de représentation du personnel élue dans les entreprises d'au moins 11 salariés. Délégué syndical (DS) : Représentant désigné par une organisation syndicale représentative ayant le monopole de la négociation des accords d'entreprise (dès 50 salariés). Salarié protégé : Salarié titulaire d'un mandat représentatif bénéficiant d'une protection spécifique contre le licenciement nécessitant l'accord de l'inspection du travail."
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "h4",
   "text": "Exercice de fixation (Vrai / Faux méthodologique)"
  },
  {
   "type": "ul",
   "items": [
    "1. L'employeur peut fouiller les casiers personnels des salariés à tout moment et sans motif particulier. [ ☐ Vrai  |  ☐ Faux ]",
    "2. Ralentir volontairement son rythme de travail de 50 % pour protester contre une décision patronale est une grève licite. [ ☐ Vrai  |  ☐ Faux ]",
    "3. Traiter publiquement son dirigeant « d'escroc incompétent » sur un réseau social public constitue un abus de la liberté d'expression pouvant justifier un licenciement pour faute. [ ☐ Vrai  |  ☐ Faux ]",
    "4. La mise en place du CSE est facultative si l'employeur entretient d'excellentes relations avec ses salariés dans une entreprise de 30 personnes. [ ☐ Vrai  |  ☐ Faux ]"
   ]
  },
  {
   "type": "h4",
   "text": "Cas pratique d'application : « Entreprise Agro-Metz » (Syllogisme juridique)"
  },
  {
   "type": "p",
   "text": "Faits : La société « Agro-Metz », spécialisée dans le conditionnement et l'emballage de denrées alimentaires, traverse une période de fortes tensions sociales :"
  },
  {
   "type": "ul",
   "items": [
    "• Situation A : M. Lambert, préparateur de commandes manipulait directement des aliments nus sur chaîne, refuse d'attacher ses cheveux longs et d'enlever ses bagues malgré le règlement intérieur, en invoquant l'atteinte illégitime à sa liberté individuelle d'apparence vestimentaire.",
    "• Situation B : Dans l'atelier voisin de conditionnement, 15 salariés mécontents ont décidé d'interrompre totalement le travail pendant 2 heures pour exiger la réparation urgente du système de chauffage défectueux. Ils restent devant leurs machines les bras croisés, sans commettre de violences et sans empêcher les autres salariés de travailler."
   ]
  },
  {
   "type": "p",
   "text": "Consigne : Résolvez les deux questions ci-dessous en respectant scrupuleusement les 4 étapes du syllogisme juridique (1. Qualification des faits | 2. Problème de droit | 3. Règles de droit applicables | 4. Solution motivée)."
  },
  {
   "type": "h3",
   "text": "Question 1 (Situation Lambert) : Analysez la clause imposée à M. Lambert au regard de l'art. L. 1121-1 du Code du travail. L'employeur est-il fondé en droit à sanctionner son refus ?"
  },
  {
   "type": "h3",
   "text": "Question 2 (Situation des 15 salariés de l'atelier) : Qualifiez juridiquement l'action collective des 15 salariés. S'agit-il d'une grève licite ou d'un abandon de poste fautif ?"
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Mise en situation professionnelle : Vous assistez la Directrice des Ressources Humaines (DRH) d'une chaîne d'hôtels de luxe située à Nancy. Suite à plusieurs avis négatifs de clients et à des publications en ligne, la direction générale envisage d'insérer dans le règlement intérieur l'article 4 suivant : « Article 4 : Afin de préserver l'image de marque prestigieuse de l'établissement, il est formellement interdit à l'ensemble du personnel (personnel d'étage, plongeurs, cuisiniers, ainsi qu'aux comptables et archivistes travaillant au sous-sol) de mentionner ou d'évoquer l'entreprise sur internet et les réseaux sociaux. De plus, la détention et l'utilisation d'un téléphone portable personnel sont totalement prohibées dans toute l'enceinte de l'établissement, y compris pendant les pauses dans les vestiaires, sous peine de licenciement immédiat pour faute grave. » Travail à réaliser : Rédigez une note juridique argumentée (environ 15 lignes) à l'attention de la DRH évaluant la légalité de cet article 4 au regard de l'article L. 1121-1 du Code du travail, de la liberté d'expression et du respect de la vie privée. Vous démontrerez pourquoi un juge prud'homal prononcerait la nullité de cette clause. Barème de notation (10 points) :"
  },
  {
   "type": "ul",
   "items": [
    "• Forme de la note juridique (en-tête DRH, objet, clarté rédactionnelle) : 2 points",
    "• Analyse de l'interdiction d'expression sur internet (art. L. 1121-1, abus vs vie privée) : 3 points",
    "• Analyse de l'interdiction totale du téléphone portable (absence de proportionnalité, pauses) : 3 points",
    "• Préconisations juridiques correctives pour la DRH : 2 points"
   ]
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question A : Selon l'article L. 1121-1 du Code du travail et le RGPD contrôlé par la CNIL, toute restriction aux libertés et à la vie privée du salarié doit être justifiée par la nature de la tâche et proportionnée au but recherché ; de plus, tout outil de contrôle exige la consultation préalable du CSE et l'information préalable des salariés (aucune preuve clandestine n'est licite, et la surveillance permanente est disproportionnée). En revanche, la liberté d'expression dégénère en abus fautif en cas d'injures, de diffamation ou de dénigrement diffusés sur un espace public ouvert."
  },
  {
   "type": "h3",
   "text": "Question B : Non. Si la grève (cessation collective et concertée du travail pour des revendications professionnelles) est un droit constitutionnel suspendant le contrat sans sanction, le blocage total de l'entreprise et l'entrave à la liberté du travail des non-grévistes constituent un abus illicite qualifiable de faute lourde (intention de nuire) et de délit pénal."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Phase 1 — Auto-contrôle préparatoire maison (Q1 à Q3)"
    },
    {
     "type": "p",
     "text": "Question 1 (Bijoux ouvrier vs comptable) : En application de l'art. L. 1121-1, l'interdiction des bijoux pour un ouvrier sur machine est justifiée par un impératif de sécurité physique (risque d'accrochage) et d'hygiène, et proportionnée au poste. Pour un comptable en bureau fermé, aucun impératif de sécurité ni d'hygiène n'existe : l'interdiction serait disproportionnée et donc illégale. Question 2 (Ouvriers mosellans) : Non, leur action n'est pas protégée. Si l'arrêt et les revendications salariales sont licites, les modalités d'action (blocage total des camions et pneus enflammés) attentent à la liberté du travail d'autrui et constituent une faute lourde. Question 3 (Organe de remontée des réclamations) : Il s'agit du Comité Social et Économique (CSE), qui a notamment pour mission légale de présenter à l'employeur les réclamations individuelles et collectives relatives aux salaires et aux conditions de travail."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 : Entraînement méthodologique"
    },
    {
     "type": "h4",
     "text": "Vrai / Faux :"
    },
    {
     "type": "ul",
     "items": [
      "1. Faux : La fouille des casiers personnels exige des raisons impérieuses de sécurité/hygiène, l'accord ou la présence du salarié prévenu, sauf risque exceptionnel.",
      "2. Faux : Le ralentissement volontaire constitue une « grève perlée », strictement illicite et assimilée à une inexécution fautive du travail.",
      "3. Vrai : L'injure publique envers la hiérarchie constitue un abus caractérisé de la liberté d'expression constitutif d'une faute grave.",
      "4. Faux : La mise en place du CSE est une obligation d'ordre public dès que le seuil de 11 salariés est atteint pendant 12 mois consécutifs (son omission constitue un délit d'entrave)."
     ]
    },
    {
     "type": "h4",
     "text": "Syllogisme Agro-Metz — Question 1 (Situation Lambert) :"
    },
    {
     "type": "ul",
     "items": [
      "Faits : M. Lambert, préparateur en contact direct avec des aliments, refuse de retirer ses bagues et d'attacher ses cheveux longs imposés par le règlement intérieur.",
      "Problème de droit : Un employeur peut-il restreindre la liberté individuelle d'apparence d'un salarié en lui imposant une tenue et le retrait d'accessoires ?",
      "Règle de droit : En vertu de l'art. L. 1121-1 du Code du travail, les restrictions aux libertés individuelles sont licites si elles sont justifiées par la tâche et proportionnées au but recherché (notamment impératifs d'hygiène et de sécurité sanitaire alimentaire).",
      "Solution : Le contact direct avec des denrées alimentaires impose d'éviter les contaminations physiques et bactériologiques. La restriction est justifiée et proportionnée. Le refus réitéré de M. Lambert est fautif et l'employeur est fondé à le sanctionner disciplinairement."
     ]
    },
    {
     "type": "h4",
     "text": "Syllogisme Agro-Metz — Question 2 (Situation des 15 salariés) :"
    },
    {
     "type": "ul",
     "items": [
      "Faits : 15 salariés d'un atelier cessent le travail ensemble pendant 2 heures pour réclamer la réparation du chauffage, restant pacifiquement devant leurs machines sans bloquer les autres.",
      "Problème de droit : Un débrayage court et pacifique d'un groupe de salariés motivé par des conditions de travail réunit-il les critères d'une grève licite ?",
      "Règle de droit : Selon la jurisprudence constante, la grève est licite si elle réunit 3 conditions : arrêt complet du travail (même de courte durée), concertation collective (au moins deux salariés), et revendications professionnelles portées à l'employeur. Aucun préavis n'est exigé dans le secteur privé et la grève suspend le contrat sans faute.",
      "Solution : Les 3 conditions cumulatives sont satisfaites (arrêt complet de 2h, collectif de 15 salariés, revendication sur les conditions de chauffage). Aucun acte de blocage ou violence n'est commis. Il s'agit d'une grève licite : l'employeur peut seulement opérer une retenue de 2 heures de salaire, mais ne peut prononcer aucune sanction disciplinaire (art. L. 2511-1)."
     ]
    },
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Note juridique Hôtels de luxe Nancy (10 points)"
    },
    {
     "type": "p",
     "text": "Destinataire : Madame la Directrice des Ressources Humaines | Objet : Audit de légalité du projet d'Article 4 du règlement intérieur. En l'état du droit positif et de l'article L. 1121-1 du Code du travail, le projet d'article 4 encourt une annulation judiciaire quasi certaine devant le conseil de prud'hommes ou le tribunal judiciaire pour double disproportion manifeste :"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Interdiction absolue de s'exprimer sur internet : En interdisant de façon générale et indiscriminée toute mention de l'entreprise à l'ensemble du personnel (y compris aux salariés du sous-sol sans contact avec la clientèle), la clause viole la liberté fondamentale d'expression du salarié. Seul l'abus (dénigrement, injure, divulgation de secrets professionnels) peut être sanctionné. L'interdiction préventive générale et absolue est systématiquement jugée illicite."
  },
  {
   "type": "h3",
   "text": "Interdiction générale du téléphone portable : Prohiber la possession du téléphone dans toute l'enceinte, y compris pendant les temps de pause dans les vestiaires, porte une atteinte disproportionnée au respect de la vie privée (droit de joindre ses proches ou ses enfants en cas d'urgence). Si l'interdiction d'utilisation en salle ou au contact des clients est licite pour préserver l'image du service, l'interdiction de simple possession et d'usage en pause ne l'est pas."
  },
  {
   "type": "p",
   "text": "Préconisations : Reformuler l'article en ciblant précisément l'interdiction du téléphone sur les postes d'accueil et de service en présence de la clientèle, et rappeler l'interdiction des propos dénigrants et diffamatoires sur les réseaux sociaux, tout en respectant la liberté d'expression et la vie privée hors service."
  }
 ]
};

window.COURSE_SOURCES["tstmg-droit"].ch08 = {
 "titre": "L'entreprise individuelle et la société commerciale (Statuts, patrimoine et choix de structure",
 "theme": "Thème 8 : Dans quel cadre et comment entreprendre ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Cours magistral structuré (formalisation pas à pas en 3 séquences balisées : liberté d'entreprendre & statut unique de l'EI loi 2022 ➔ contrat de société art. 1832 & personne morale ➔ choix comparé EURL/SARL, SASU/SAS, SA, SCOP, avec point de vigilance et application immédiate avant chaque passage de bloc). Livrable de synthèse finale : Tableaux comparatifs « EI (loi 2022) vs Société commerciale » et « Panorama des formes sociétaires »."
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 8 : Dans quel cadre et comment entreprendre ? Notions obligatoires : Liberté d'entreprendre (principe constitutionnel et limites d'ordre public/professions réglementées) ; Entreprise Individuelle (EI : absence de personne morale, loi du 14 février 2022, scission automatique des patrimoines professionnel et personnel, exceptions de fraude/caution, option IS) ; contrat de société (art. 1832 C. civ. : apports en numéraire, nature et industrie ; partage des bénéfices/contribution aux pertes et interdiction des clauses léonines ; affectio societatis) ; immatriculation (RNE/RCS) et personnalité morale (attributs propres, capacité juridique, patrimoine social autonome, responsabilité limitée aux apports, séparation des organes de gestion et délibératifs) ; formes sociétaires (EURL/SARL et procédure d'agrément ; SASU/SAS et liberté statutaire ; SA et capital minimal de 37 000 € ; SCOP et gouvernance démocratique ESS). Capacités attendues : Caractériser l'entreprise individuelle et expliciter la protection patrimoniale issue de la réforme de 2022 ; vérifier les conditions de validité d'un contrat de société et mesurer les conséquences juridiques de la personnalité morale ; conseiller et justifier la forme juridique adaptée à un projet entrepreneurial selon la rigueur du syllogisme juridique."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "p",
   "text": "Répondez oralement ou au brouillon aux interrogations suivantes pour vérifier vos prérequis :"
  },
  {
   "type": "ul",
   "items": [
    "Si je crée mon entreprise tout seul, suis-je obligé de créer une société ?",
    "Si l'entreprise fait faillite, la banque peut-elle saisir la maison personnelle du dirigeant ?",
    "Quelle est la différence entre un \"entrepreneur individuel\" et un \"associé\" ?"
   ]
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « De l'Entreprise Individuelle (réforme 2022) à la SAS ou la SCOP : quel statut pour entreprendre ? »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Deux diplômés messins souhaitent ouvrir ensemble un concept store combinant café et atelier de réparation de vélos à Metz, nécessitant 50 000 € de capitaux. Le premier pense qu'ils peuvent créer à deux une Entreprise Individuelle (EI), tandis que le second préconise une SAS pour s'associer et accueillir des investisseurs — voire une SCOP (à l'image de la coopérative 1336) s'ils intègrent leurs futurs salariés associés à parts égales dans la gouvernance. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Entreprise individuelle : tout savoir sur le nouveau statut unique (réforme 2022) — Legalstart (05:36)",
    "Consigne : Repérez dans la vidéo ce que la réforme de 2022 a changé pour la protection du patrimoine personnel de l'entrepreneur individuel, l'option fiscale à l'IS, ainsi que la limite structurelle de l'EI lorsqu'on souhaite s'associer."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (EI loi 2022 & Limite d'association) : À partir de la vidéo, expliquez comment le statut unique d'Entrepreneur Individuel protège désormais le patrimoine personnel du créateur seul, mais pourquoi les deux porteurs messins ne peuvent juridiquement pas exploiter ensemble une seule et même EI."
  },
  {
   "type": "h3",
   "text": "Question 2 (Choix sociétaire : SAS vs SCOP) : Quels avantages juridiques et financiers offre la création d'une société dotée de la personnalité morale (comme la SAS pour lever 50 000 € de capitaux, ou la SCOP dans une logique démocratique de l'ESS) ?"
  },
  {
   "type": "p",
   "text": "✎ [ Zone de réponse élève ]"
  },
  {
   "type": "h3",
   "text": "Cours magistral structuré (3 séquences balisées)"
  },
  {
   "type": "h4",
   "text": "Séquence 1 — La liberté d'entreprendre et le statut protecteur de l'Entreprise Individuelle (Loi de 2022)"
  },
  {
   "type": "p",
   "text": "A. Le principe fondamental de la liberté d'entreprendre et ses limites : En France, toute initiative économique découle du principe à valeur constitutionnelle de la liberté d'entreprendre (découlant de la liberté du commerce et de l'industrie issue du décret d'Allarde de 1791 et reconnue par le Conseil constitutionnel en 1982). Elle confère à tout citoyen le droit d'exercer l'activité économique de son choix. Néanmoins, cette liberté n'est pas absolue : elle est encadrée par le respect de l'ordre public, de la sécurité sanitaire et environnementale, des règles de concurrence loyale et des exigences légales de diplômes ou de qualifications professionnelles (professions libérales réglementées, débits de boissons, artisanat du bâtiment). B. L'Entreprise Individuelle (EI) et l'absence de personnalité morale : L'Entreprise Individuelle est la forme juridique la plus simple et la plus directe pour entreprendre seul. Elle se caractérise par l'absence totale de création d'une personne morale : la personne physique de l'entrepreneur et son entreprise se confondent juridiquement. C. La réforme historique du 14 février 2022 (scission automatique des patrimoines) : Historiquement, le principe d'unicité du patrimoine exposait l'entrepreneur individuel à une responsabilité indéfinie sur l'ensemble de ses biens personnels en cas de faillite. Pour lever ce frein majeur, la loi du 14 février 2022 a instauré un statut unique protecteur créant une séparation automatique et de plein droit des patrimoines dès l'immatriculation, sans déclaration d'insaisissabilité ni acte notarié :"
  },
  {
   "type": "h3",
   "text": "Le patrimoine professionnel : constitué de l'ensemble des biens, droits, obligations et sûretés utiles à l'activité (fonds de commerce ou artisanal, outillage, matériel, créances clients, compte bancaire dédié). Seuls les créanciers professionnels peuvent saisir ce patrimoine."
  },
  {
   "type": "h3",
   "text": "Le patrimoine personnel : comprenant la résidence principale, les résidences secondaires, meubles, véhicules personnels et comptes d'épargne privés. Il est hermétiquement protégé contre les créanciers professionnels."
  },
  {
   "type": "p",
   "text": "Exceptions et option fiscale : Cette étanchéité patrimoniale cède uniquement en cas de manœuvres frauduleuses, d'inobservations graves et répétées de la législation fiscale et sociale, ou si l'entrepreneur accorde un cautionnement personnel exprès auprès d'un établissement bancaire. Enfin, la loi de 2022 autorise l'entrepreneur individuel à opter pour l'impôt sur les sociétés (IS) et simplifie la cession globale du patrimoine professionnel."
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : L'Entreprise Individuelle (EI) ne possède jamais de personnalité morale : l'entrepreneur et l'entreprise forment un seul et même sujet de droit. Cependant, depuis la loi de 2022, son patrimoine personnel est protégé de plein droit sans aucune formalité notariale préalable."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 1 :",
   "items": []
  },
  {
   "type": "p",
   "text": "Q1. Un entrepreneur individuel immatriculé en 2024 accumule 30 000 € d'impayés auprès de ses fournisseurs. Ces derniers peuvent-ils faire saisir sa maison d'habitation personnelle ? Justifiez. ✎ [ Zone de réponse élève ] Q2. Dans quelle circonstance précise un créancier bancaire professionnel peut-il tout de même faire saisir un bien personnel de l'entrepreneur individuel ? ✎ [ Zone de réponse élève ]"
  },
  {
   "type": "h4",
   "text": "Séquence 2 — Le contrat de société (art. 1832 C. civ.) et la naissance de la personne morale"
  },
  {
   "type": "p",
   "text": "A. Le contrat de société et ses 3 éléments constitutifs fondamentaux (art. 1832 C. civ.) : Aux termes de l'article 1832 du Code civil, la société est instituée par deux ou plusieurs personnes qui conviennent d'affecter à une entreprise commune des biens ou leur industrie en vue de partager le bénéfice ou de profiter de l'économie qui pourra en résulter. Sa validité suppose la réunion cumulative de trois conditions :"
  },
  {
   "type": "h3",
   "text": "Les apports : apports en numéraire (sommes d'argent) et en nature (matériel, immeubles, brevets) qui composent le capital social (gage des créanciers) ; apports en industrie (compétences, savoir-faire, réputation) qui donnent des parts et droit aux bénéfices mais n'entrent jamais dans le capital social car ils sont insaisissables."
  },
  {
   "type": "h3",
   "text": "La recherche de bénéfices et la contribution aux pertes : volonté lucrative avec perception de dividendes et obligation de contribuer aux pertes selon les apports. Les clauses léonines (attribuant tout le profit ou exonérant totalement des pertes un associé) sont nulles de plein droit."
  },
  {
   "type": "h3",
   "text": "L'affectio societatis : volonté active et concertée des associés de collaborer ensemble sur un pied d'égalité au succès du projet commun."
  },
  {
   "type": "p",
   "text": "B. L'immatriculation et les attributs de la personne morale : L'immatriculation au RNE et au RCS donne naissance à un sujet de droit autonome distinct des fondateurs, doté d'un nom (dénomination sociale), d'un domicile (siège social), d'une nationalité, d'une capacité juridique (signer des contrats, ester en justice) et d'un patrimoine social autonome. C. Responsabilité limitée aux apports et séparation des pouvoirs : Dans les sociétés commerciales à risque limité (SARL, SAS, SA), la responsabilité des associés est strictement limitée au montant de leurs apports : les créanciers sociaux ne peuvent poursuivre que le patrimoine de la société (sauf faute de gestion du dirigeant ou caution personnelle). La gouvernance est scindée entre organes exécutifs de gestion (gérance, présidence) pour les actes quotidiens et organes délibératifs (assemblées générales ordinaires et extraordinaires) pour les choix stratégiques."
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : Les apports en industrie (travail, expertise, savoir-faire) octroient des parts sociales et ouvrent droit aux bénéfices, mais ils ne concourent jamais à la formation du capital social car ils sont insaisissables par les créanciers."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 2 :",
   "items": []
  },
  {
   "type": "p",
   "text": "Q1. Pourquoi les statuts d'une société ne peuvent-ils pas prévoir qu'un associé apporteur de 40 % du capital sera entièrement exonéré de toute participation aux pertes ? Quel est le nom de cette interdiction ? ✎ [ Zone de réponse élève ] Q2. En cas de liquidation d'une SARL laissant 80 000 € de passif impayé, un associé ayant apporté 5 000 € peut-il être contraint de verser 20 000 € sur ses deniers personnels ? Justifiez. ✎ [ Zone de réponse élève ]"
  },
  {
   "type": "h4",
   "text": "Séquence 3 — Choisir sa structure sociétaire (EURL/SARL, SASU/SAS, SA, SCOP)"
  },
  {
   "type": "p",
   "text": "A. La SARL et sa forme unipersonnelle l'EURL : Composée de 2 à 100 associés (ou 1 seul en EURL), la SARL offre un cadre légal strictement sécurisé par le Code de commerce. Les statuts sont encadrés par la loi pour protéger les minoritaires, et la cession des parts sociales à des tiers est obligatoirement soumise à l'agrément des autres associés (préservation de l'intuitu personae). Elle convient parfaitement aux projets artisanaux, commerciaux et familiaux stables. B. La SAS et la SASU : Accessible dès 1 euro de capital à partir d'un seul associé (SASU), la SAS repose sur le principe de la liberté contractuelle. Les associés fixent librement dans les statuts les règles de gouvernance, de vote et d'entrée/sortie d'actionnaires. Cette modularité en fait le statut privilégié des start-ups, projets innovants et entreprises ouvrant leur capital à des investisseurs externes. C. La Société Anonyme (SA) : Exigeant au moins 37 000 € de capital social et au moins 2 actionnaires (ou 7 si cotée), la SA est conçue pour les grandes entreprises réalisant d'importantes levées de fonds. Sa gouvernance est institutionnalisée (conseil d'administration avec PDG ou directoire/conseil de surveillance) et obligatoirement contrôlée par des commissaires aux comptes. D. La Société Coopérative et Participative (SCOP) : Société commerciale relevant de l'économie sociale et solidaire (ESS), la SCOP place les salariés au cœur du pouvoir : ils détiennent obligatoirement au moins 51 % du capital et 65 % des droits de vote selon la règle démocratique « un associé = une voix ». Les bénéfices sont partagés en réserves collectives impartageables et en participation salariale."
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : Il est parfaitement possible de créer une société seul (forme unipersonnelle : EURL ou SASU). À la différence de l'Entreprise Individuelle, l'EURL et la SASU créent une personne morale à part entière distincte de l'associé unique."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 3 :",
   "items": []
  },
  {
   "type": "p",
   "text": "Q1. Pour quelle raison majeure les fondateurs d'une entreprise à forte croissance technologique choisissent-ils généralement la SAS plutôt que la SARL ? ✎ [ Zone de réponse élève ] Q2. Quelle est la règle démocratique fondamentale qui caractérise les prises de décision en assemblée au sein d'une SCOP ? ✎ [ Zone de réponse élève ]"
  },
  {
   "type": "h3",
   "text": "Synthèse structurée et tableaux comparatifs"
  },
  {
   "type": "h4",
   "text": "Tableau comparatif « EI (loi 2022) vs Société commerciale » (Synthèse opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Tableau A : Comparatif fondamental « Entreprise Individuelle (Loi 2022) » vs « Société commerciale » Critères juridiques Entreprise Individuelle (EI - Loi 2022) Société commerciale (SARL, SAS, etc.) Personnalité morale Absence de personne morale (l'entrepreneur physique agit en son nom propre). Création d'une personne morale distincte des associés dès l'immatriculation au RCS. Nombre de fondateurs 1 personne physique uniquement (impossible de s'associer en EI). 1 associé (formes unipersonnelles EURL/SASU) ou plusieurs associés / actionnaires. Patrimoine & Protection Scission automatique de plein droit : patrimoine personnel protégé, créanciers pro limités au patrimoine pro. Patrimoine propre à la société. Biens personnels des associés totalement distincts. Étendue de la responsabilité Gage des dettes pro limité aux biens utiles à l'activité (sauf fraude fiscale/sociale ou caution perso). Responsabilité limitée aux apports (perte maximale = montant investi au capital social). Capital social minimum Aucun capital social requis. 1 € symbolique (SARL, SAS) ou 37 000 € (SA). Prise de décision Décision unilatérale souveraine de l'exploitant sans formalisme. Séparation des pouvoirs : exécutif (gérant/président) et délibératif (assemblées générales). Régime fiscal de base Impôt sur le revenu (IR) avec possibilité d'option pour l'IS. Impôt sur les sociétés (IS) de plein droit (option IR possible sous conditions strictes). Tableau B : Comparatif des principales formes sociétaires Critères SARL / EURL SAS / SASU SA SCOP Associés / Actionnaires 1 (EURL) ou 2 à 100 associés. 1 (SASU) ou 2 à l'infini. 2 minimum (7 si cotée en Bourse). 2 (SARL) ou 7 (SAS/SA). Salariés majoritaires. Capital minimal 1 € symbolique. 1 € symbolique. 37 000 € obligatoires. 30 € (forme SARL) ou 18 500 € (forme SA). Organisation statutaire Rigide, encadrée par la loi (Code de commerce). Très souple : grande liberté contractuelle. Très lourde et formaliste (CA ou Directoire). Coopérative participative (ESS). Cession des titres Agrément obligatoire des associés pour les tiers. Clauses d'agrément ou d'inaliénabilité sur mesure. Négociation libre sur les marchés financiers. Parts sociales à valeur nominale, incessibles librement. Profil type Artisans, commerçants, PME familiales. Start-ups, croissance, investisseurs externes. Grandes entreprises, groupes industriels. Projets à finalité sociale et collective. Pièges fréquents à éviter à l'écrit du Bac : 1° Ne jamais affirmer qu'une Entreprise Individuelle dispose de la personnalité morale suite à la loi de 2022 : elle n'a qu'un patrimoine professionnel séparé. 2° Ne jamais dire qu'on ne peut pas créer de société tout seul : l'EURL et la SASU sont créées par un associé unique. 3° Ne pas confondre apport en industrie et capital social : l'apport en industrie ne compose jamais le capital social. 4° Se rappeler que la responsabilité limitée cesse si le dirigeant commet des fautes de gestion ou s'il a signé une caution bancaire personnelle."
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "p",
   "text": "I. L'entreprise individuelle : simplicité d'exploitation et nouveau bouclier patrimonial A. La liberté d'entreprendre : principe constitutionnel et limites d'ordre public B. L'absence de personnalité morale et la scission des patrimoines issue de la loi du 14 février 2022 II. La société commerciale : la naissance d'une personne morale distincte A. Les trois piliers du contrat de société (apports, participation aux résultats, affectio societatis) B. L'immatriculation au RNE/RCS, la personnalité morale et la responsabilité limitée aux apports III. Les critères stratégiques du choix de la forme juridique A. Entreprendre seul : arbitrage entre EI (loi 2022) et sociétés unipersonnelles (EURL, SASU) B. Entreprendre à plusieurs : stabilité (SARL), flexibilité (SAS), envergure (SA) ou modèle coopératif (SCOP)"
  },
  {
   "type": "h4",
   "text": "Lexique juridique officiel à maîtriser"
  },
  {
   "type": "p",
   "text": "Liberté d'entreprendre : Principe constitutionnel garantissant à toute personne le droit d'exercer l'activité économique de son choix dans le respect des lois et de l'ordre public. Entreprise Individuelle (EI) : Forme d'activité exercée par une personne physique en son nom propre, sans création de personne morale, bénéficiant d'une scission automatique de ses patrimoines personnel et professionnel. Personne morale : Entité juridique dotée d'une existence propre, de droits, d'obligations et d'un patrimoine distinct de ceux des personnes physiques qui l'ont constituée. Apports : Biens qu'un associé transfère à la société en échange de droits sociaux (numéraire, nature, industrie). Capital social : Valeur nominale totale des apports en numéraire et en nature, constituant le gage commun des créanciers sociaux. Clause léonine : Clause statutaire prohibée attribuant la totalité des bénéfices à un seul associé ou l'exonérant totalement des pertes. Affectio societatis : Volonté commune et active des associés de collaborer sur un pied d'égalité au succès de l'entreprise commune. Responsabilité limitée aux apports : Règle selon laquelle les associés ne risquent de perdre au maximum que la mise de départ investie dans le capital de la société."
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "h4",
   "text": "Exercice de fixation flash (Vrai / Faux justifié)"
  },
  {
   "type": "h3",
   "text": "L'Entreprise Individuelle (EI) dispose de la personnalité morale depuis la loi du 14 février 2022.  [  ] Vrai   |   [  ] Faux"
  },
  {
   "type": "p",
   "text": "Justification : ................................................................................................................................................................."
  },
  {
   "type": "h3",
   "text": "Le patrimoine personnel d'un entrepreneur individuel est désormais insaisissable de plein droit par ses créanciers professionnels sans déclaration notariée préalable.  [  ] Vrai   |   [  ] Faux"
  },
  {
   "type": "p",
   "text": "Justification : ................................................................................................................................................................."
  },
  {
   "type": "h3",
   "text": "Il est juridiquement impossible de constituer une société commerciale si l'on est un fondateur solitaire.  [  ] Vrai   |   [  ] Faux"
  },
  {
   "type": "p",
   "text": "Justification : ................................................................................................................................................................."
  },
  {
   "type": "h3",
   "text": "La Société par Actions Simplifiée (SAS) offre aux associés une plus grande liberté de rédaction des statuts que la SARL.  [  ] Vrai   |   [  ] Faux"
  },
  {
   "type": "p",
   "text": "Justification : ................................................................................................................................................................."
  },
  {
   "type": "h4",
   "text": "Étude de cas guidée : « TechLorraine » (Méthode du syllogisme juridique)"
  },
  {
   "type": "p",
   "text": "Marc et Sophie sont deux jeunes ingénieurs résidant à Nancy. Ensemble, ils ont conçu un drone d'épandage ciblé pour l'agriculture de précision. Pour démarrer, ils doivent acquérir 50 000 € de composants électroniques et souhaitent embaucher rapidement un développeur informatique. Ils investissent chacun 10 000 € d'économies personnelles et prévoient de faire entrer la Banque Populaire d'Alsace Lorraine Champagne à leur capital d'ici un an. Marc propose que chacun crée son Entreprise Individuelle (EI) au motif que « cela évite la paperasse ». Sophie s'y oppose fermement. Questions d'analyse : Question 1 : La proposition de Marc (créer deux EI séparées) est-elle adaptée pour mettre des capitaux en commun et partager ensemble des bénéfices ? Répondez selon la méthode du syllogisme juridique (Faits / Problème juridique / Règle de droit / Solution argumentée). ✎ [ Zone de réponse élève : Syllogisme complet ] Question 2 : Déterminez la structure sociétaire la plus pertinente pour sécuriser le patrimoine personnel des deux ingénieurs et permettre l'entrée future d'investisseurs institutionnels. Justifiez. ✎ [ Zone de réponse élève : Justification détaillée ]"
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 min — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Mise en situation : Vous conseillez M. Durand, infographiste à Metz depuis 3 ans sous le statut d'Entrepreneur Individuel (EI). Son activité connaît une forte expansion. Pour répondre à de nouveaux marchés, il souhaite s'associer avec une experte en marketing digital et projette d'emprunter 80 000 € auprès d'un organisme bancaire afin d'aménager un studio de création. Lors de votre entretien, M. Durand vous affirme : « Je veux bien m'associer et créer une SARL, mais à condition que nous puissions rédiger nous-mêmes toutes les règles d'organisation et de gouvernance dans les statuts sans être bridés par les contraintes strictes de la loi. » Consigne de travail : Rédigez une note juridique structurée d'environ 15 lignes à l'attention de M. Durand comprenant les trois axes suivants :"
  },
  {
   "type": "h3",
   "text": "Nécessité de la société : Expliquez pourquoi son projet d'association et d'emprunt rend indispensable l'abandon de l'EI au profit d'une société dotée de la personnalité morale. (3 points)"
  },
  {
   "type": "h3",
   "text": "Rectification de l'erreur : Corrigez son erreur d'analyse concernant le fonctionnement statutaire rigide de la SARL. (3 points)"
  },
  {
   "type": "h3",
   "text": "Préconisation et sécurité : Conseillez-lui la forme juridique qui répond exactement à sa volonté de liberté contractuelle (la SAS) tout en lui rappelant la protection de sa responsabilité et les limites bancaires (caution). (4 points)"
  },
  {
   "type": "p",
   "text": "✎ [ Zone de rédaction élève de la note juridique ]"
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : Depuis la loi du 14 février 2022, l'Entreprise Individuelle (EI) opère de plein droit une séparation automatique entre le patrimoine professionnel (seul gage des créanciers professionnels, hors fraude ou renonciation expresse) et le patrimoine personnel de l'entrepreneur, avec possibilité d'opter pour l'IS. Toutefois, l'EI n'a pas de personnalité morale distincte et ne comporte aucun capital social partageable : elle est strictement réservée à une personne physique seule. Deux associés doivent obligatoirement conclure un contrat de société (art. 1832 C. civ.)."
  },
  {
   "type": "h3",
   "text": "Question 2 : L'immatriculation d'une société fait naître une personne morale autonome dotée d'un patrimoine social propre et limite la responsabilité financière des associés au montant de leurs apports. La SAS offre une grande souplesse statutaire pour organiser la gouvernance à plusieurs et faire entrer des investisseurs au capital (50 000 €), tandis que la SCOP (Société Coopérative et Participative, relevant de l'ESS) permet aux salariés-associés majoritaires de diriger démocratiquement selon le principe « 1 personne = 1 voix »."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé des Applications immédiates de cours"
    },
    {
     "type": "h4",
     "text": "Séquence 1 (EI et Loi 2022) :"
    },
    {
     "type": "p",
     "text": "Q1 : Non. Depuis la loi du 14 février 2022, le patrimoine personnel (dont la résidence principale) est scindé de plein droit du patrimoine professionnel et protégé des créanciers professionnels sans formalité notariale. Q2 : La saisie d'un bien personnel n'est possible que si l'entrepreneur a expressément souscrit une garantie personnelle (cautionnement) au profit de la banque, ou en cas de fraude fiscale/sociale grave."
    },
    {
     "type": "h4",
     "text": "Séquence 2 (Société et Personne morale) :"
    },
    {
     "type": "p",
     "text": "Q1 : Une telle stipulation constitue une clause léonine, formellement prohibée par l'article 1832 du Code civil. Tout associé a l'obligation d'ordre public de contribuer aux pertes. Q2 : Non. Dans une SARL, la responsabilité des associés est strictement limitée au montant de leurs apports. L'associé perd uniquement ses 5 000 € investis et ses biens personnels sont hors d'atteinte."
    },
    {
     "type": "h4",
     "text": "Séquence 3 (Choix sociétaire) :"
    },
    {
     "type": "p",
     "text": "Q1 : Pour sa très grande liberté statutaire qui permet de moduler les droits de vote, d'organiser la gouvernance sur mesure et de faciliter l'entrée de fonds d'investissement sans la rigidité du Code de commerce. Q2 : La règle démocratique fondamentale est « un associé = une voix », garantissant une égalité de pouvoir indépendamment du montant du capital souscrit."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 : Entraînement méthodologique"
    },
    {
     "type": "p",
     "text": "Exercice Vrai / Faux :"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Faux : L'EI n'acquiert pas la personnalité morale ; la loi sépare seulement les patrimoines professionnel et personnel de l'entrepreneur physique."
  },
  {
   "type": "h3",
   "text": "Vrai : La séparation s'opère de plein droit et automatiquement dès l'immatriculation, sans déclaration notariée."
  },
  {
   "type": "h3",
   "text": "Faux : L'EURL et la SASU permettent à un entrepreneur unique de créer une société avec personnalité morale."
  },
  {
   "type": "h3",
   "text": "Vrai : La SAS offre une liberté contractuelle quasi-totale, tandis que la SARL est soumise à un cadre légal rigide impératif."
  },
  {
   "type": "p",
   "text": "Étude de cas TechLorraine (Syllogisme juridique) : Faits qualifiés : Deux ingénieurs souhaitent collaborer, mettre en commun 20 000 €, financer 50 000 € d'investissements et accueillir une banque au capital. Problème juridique : Deux personnes physiques peuvent-elles s'associer et mettre des capitaux en commun sous le statut de l'entreprise individuelle ? Règle de droit : Selon l'art. 1832 du Code civil, l'affectation de biens communs en vue de partager des bénéfices exige un contrat de société doté de la personnalité morale. L'EI est réservée à un entrepreneur individuel agissant seul sans mise en commun d'apports. Solution appliquée : Marc a tort : deux EI distinctes ne permettent ni association ni capital partagé. La structure adaptée est la Société par Actions Simplifiée (SAS), qui permet de limiter les risques aux apports, d'émettre des actions et de faire entrer facilement la Banque Populaire d'ici un an."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Note juridique M. Durand (Barème sur 10 points)"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Nécessité de la création de société (3 pts) : En tant qu'entrepreneur individuel, M. Durand ne peut pas accueillir d'associée au sein de son entreprise. Pour mutualiser des compétences et des capitaux, le contrat de société est juridiquement imposé (art. 1832 C. civ.). De plus, la société donne naissance à une personne morale au patrimoine autonome, rassurant la banque prêteuse des 80 000 €."
  },
  {
   "type": "h3",
   "text": "Rectification de l'erreur sur la SARL (3 pts) : M. Durand commet une erreur manifeste : la SARL est une forme sociétaire extrêmement encadrée par des dispositions légales d'ordre public du Code de commerce. Les associés ne peuvent pas organiser librement la gérance, les majorités ou les cessions de parts."
  },
  {
   "type": "h3",
   "text": "Préconisation de la SAS et sécurisation (4 pts) : La structure idéale est la Société par Actions Simplifiée (SAS), régie par la liberté contractuelle. Elle permettra à M. Durand et à son associée de rédiger des statuts sur mesure tout en bénéficiant de la responsabilité limitée aux apports. Attention toutefois : pour l'emprunt de 80 000 €, la banque exigera très certainement son cautionnement personnel, levant ainsi temporairement la protection de son patrimoine privé."
  }
 ]
};

window.COURSE_SOURCES["tstmg-droit"].ch09 = {
 "titre": "Le respect de la concurrence (Concurrence déloyale et pratiques anticoncurrentielles",
 "theme": "Thème 8 : Dans quel cadre et comment entreprendre ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Travaux de groupe (analyse collaborative par ateliers d'îlots d'affaires de concurrence : concurrence déloyale, pratiques anticoncurrentielles et sanctions juridictionnelles vs Autorité de la concurrence + restitution croisée) Livrable de synthèse finale : Grille comparative opérationnelle « Concurrence déloyale vs Pratiques anticoncurrentielles » (Bac)"
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 8 : Dans quel cadre et comment entreprendre ? Notions obligatoires : Liberté du commerce et de l'industrie, concurrence déloyale (responsabilité civile extracontractuelle art. 1240 C. civ. : faute, préjudice, lien de causalité direct), typologie des 4 actes déloyaux (imitation / risque de confusion, dénigrement, désorganisation, parasitisme économique), pratiques anticoncurrentielles (art. L. 420-1 et L. 420-2 C. com., art. 101 et 102 TFUE : ententes illicites / cartels, abus de position dominante et prix prédateurs / ventes liées / refus de vente injustifiés), dualité des juridictions et sanctions (Tribunal de commerce : cessation sous astreinte et dommages-intérêts ; Autorité de la concurrence : injonctions et sanctions pécuniaires jusqu'à 10 % du CA mondial HT versées au Trésor public). Capacités attendues : Distinguer la concurrence loyale de la concurrence déloyale et des pratiques anticoncurrentielles ; qualifier juridiquement les comportements illicites constatés sur un marché ; déterminer l'organe compétent et la nature des sanctions encourues en mobilisant la rigueur du syllogisme juridique."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "ul",
   "items": [
    "1. Un commerçant a-t-il le droit d'ouvrir une boulangerie juste en face d'une autre boulangerie déjà existante ?",
    "2. Les trois opérateurs téléphoniques nationaux auraient-ils le droit de se réunir en secret pour fixer un tarif minimum commun pour les forfaits 5G ?",
    "3. Une entreprise a-t-elle le droit de publier sur les réseaux sociaux que les produits de son rival direct sont inefficaces ou dangereux ?"
   ]
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Imitation d'enseigne à Metz, cartels de grande consommation et entente tarifaire à Nancy »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : À Metz, un nouveau fast-food copie l'arche jaune sur fond rouge d'une grande chaîne mondiale pour capter sa clientèle par confusion. À Nancy, trois auto-écoles s'accordent en secret pour augmenter simultanément de 200 € leur forfait permis B — reproduisant à l'échelle locale les grands cartels nationaux (jambon, électroménager, produits d'hygiène) lourdement sanctionnés par l'Autorité de la concurrence. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Les cartels du quotidien sanctionnés par l'Autorité de la concurrence — Sous l'Étiquette (visionner de 00:00 à 03:25 puis de 09:28 à 10:45)",
    "Consigne : Repérez dans la vidéo comment les entreprises organisent une entente illicite sur les prix (cartel), quelle autorité prononce les sanctions financières et à qui est versé l'argent des amendes."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Concurrence déloyale vs Pratique anticoncurrentielle) : À partir du cas et de la vidéo, distinguez juridiquement la faute commise par le fast-food messin (et la juridiction saisie par le concurrent victime) de l'entente conclue par les auto-écoles nancéiennes ou les cartels du jambon et de l'électroménager."
  },
  {
   "type": "h3",
   "text": "Question 2 (Sanctions & Autorité de la concurrence) : D'après la vidéo, pourquoi l'entente secrète sur les prix fausse-t-elle le marché au détriment des consommateurs, quelle autorité la réprime et où va le montant des amendes prononcées ?"
  },
  {
   "type": "h3",
   "text": "Travaux de groupe : Ateliers d'îlots et restitution croisée"
  },
  {
   "type": "p",
   "text": "Consigne d'organisation des îlots (25 min en groupe d'experts + 15 min de restitution croisée) : La classe est répartie en 3 pôles d'îlots d'experts. Chaque îlot traite son corpus juridique, résout ses questions d'analyse puis désigne un porte-parole chargé de renseigner la grille de restitution collective en plénière :"
  },
  {
   "type": "ul",
   "items": [
    "Îlot 1 : La concurrence déloyale (art. 1240 C. civ. et les 4 fautes civiles)",
    "Îlot 2 : Les pratiques anticoncurrentielles (ententes illicites et abus de position dominante)",
    "Îlot 3 : La dualité des juridictions et sanctions (Tribunal de commerce vs Autorité de la concurrence)"
   ]
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 1 — La concurrence déloyale (Protection privée du concurrent — art. 1240 C. civ.)"
  },
  {
   "type": "p",
   "text": "Le principe de la liberté du commerce et de l'industrie (décret d'Allarde de 1791) garantit la liberté d'entreprendre et d'attirer la clientèle d'un concurrent par des moyens légitimes (qualité, prix, innovation). Toutefois, cette compétition trouve sa frontière dans l'obligation de loyauté. L'action en concurrence déloyale sanctionne l'abus de cette liberté sur le fondement de la responsabilité civile extracontractuelle (article 1240 du Code civil) qui impose la démonstration de trois conditions cumulatives : une faute, un préjudice certain (trouble commercial, perte de clientèle, atteinte à l'image) et un lien de causalité direct. La jurisprudence distingue quatre grandes figures d'actes déloyaux :"
  },
  {
   "type": "ul",
   "items": [
    "L'imitation (ou risque de confusion) : création d'une méprise dans l'esprit du consommateur par la copie ou la reproduction troublante de signes distinctifs d'un rival (enseigne, marque commerciale, logo, packaging, présentation du produit).",
    "Le dénigrement : diffusion publique de propos péjoratifs, critiques malveillantes ou allégations dépréciatives visant directement un concurrent ou ses produits pour ternir son image (même si les faits divulgués s'avèrent exacts).",
    "La désorganisation : atteinte portée au fonctionnement interne de l'entreprise rivale par des manœuvres déloyales (débauchage concerté de salariés indispensables, espionnage industriel, vol de fichiers prospects/clients).",
    "Le parasitisme économique : comportement d'un agent qui se place volontairement dans le sillage commercial d'un opérateur renommé pour tirer profit de sa réputation et de ses investissements sans dépenser le moindre coût, même hors risque de confusion et entre secteurs d'activités différents."
   ]
  },
  {
   "type": "p",
   "text": "Mission de l'Îlot 1 : Q1. Pourquoi la simple perte de chiffre d'affaires d'un commerçant face à un nouvel entrant ne suffit-elle pas, à elle seule, à caractériser une concurrence déloyale ? Q2. Remplissez un cas concret d'illustration pour chacune des 4 fautes de concurrence déloyale."
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 2 — Les pratiques anticoncurrentielles (Protection de l'ordre public économique)"
  },
  {
   "type": "p",
   "text": "À l'inverse de la concurrence déloyale qui arbitre un différend entre rivaux privés, les pratiques anticoncurrentielles portent atteinte au jeu global de la concurrence sur l'ensemble d'un marché et lèsent directement la collectivité et les consommateurs. Régulées par les articles L. 420-1 et L. 420-2 du Code de commerce et les articles 101 et 102 du TFUE au niveau européen, elles recouvrent deux infractions majeures :"
  },
  {
   "type": "ul",
   "items": [
    "Les ententes illicites (ou cartels) : accords formels, secrets ou pratiques concertées entre entreprises indépendantes dans le but de fixer les tarifs, d'attribuer des zones géographiques, de restreindre les volumes ou de truquer les marchés publics.",
    "L'abus de position dominante : détenir une part de marché écrasante est parfaitement légal ; ce qui est prohibé, c'est d'utiliser abusivement ce pouvoir de marché pour verrouiller l'accès au marché aux rivaux par des prix prédateurs (vente à perte délibérée), des ventes liées forcées ou des refus de vente injustifiés."
   ]
  },
  {
   "type": "p",
   "text": "Mission de l'Îlot 2 : Q1. Quelle nuance fondamentale existe-t-il entre la situation légale de détenir une position dominante et la commission de l'infraction d'abus de position dominante ? Q2. Pourquoi les ententes tarifaires horizontales sont-elles considérées comme les infractions les plus nocives pour les consommateurs finaux ?"
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 3 — La dualité des juridictions et des sanctions (Tribunal de commerce vs Autorité de la concurrence)"
  },
  {
   "type": "p",
   "text": "Le contentieux du respect de la concurrence est scindé en deux ordres juridiques distincts :"
  },
  {
   "type": "ul",
   "items": [
    "Le volet civil / indemnitaire (Tribunal de commerce) : action intentée par l'entreprise lésée contre son concurrent fautif. Le tribunal ordonne la cessation immédiate des actes fautifs sous astreinte financière par jour de retard et alloue des dommages-intérêts réparant l'intégralité du préjudice commercial subi par la victime.",
    "Le volet administratif / répressif (Autorité de la concurrence) : autorité administrative indépendante (AAI) protégeant le fonctionnement global du marché. Elle ordonne des injonctions correctives et inflige des sanctions pécuniaires pouvant atteindre 10 % du montant du chiffre d'affaires mondial annuel HT des contrevenants. Ces amendes sont directement versées au budget général de l'État (Trésor public) et non aux entreprises concurrentes."
   ]
  },
  {
   "type": "p",
   "text": "Mission de l'Îlot 3 : Q1. Pourquoi les amendes pécuniaires prononcées par l'Autorité de la concurrence sont-elles reversées au Trésor public et non à l'entreprise victime concurrente ? Q2. Une entreprise victime d'une entente peut-elle à la fois signaler l'accord à l'Autorité de la concurrence et assigner les membres de l'entente devant le Tribunal de commerce ? Justifiez."
  },
  {
   "type": "p",
   "text": "Grille de restitution croisée (Mise en commun en classe)"
  },
  {
   "type": "p",
   "text": "Îlot Notions clés dégagées Mécanisme juridique pivot Piège évité Îlot 1 Liberté du commerce, loyauté, 4 fautes (imitation, dénigrement, désorganisation, parasitisme) Responsabilité civile extracontractuelle (art. 1240 C. civ. : faute + préjudice + causalité) Confondre conquête légitime de clientèle avec concurrence déloyale fautive Îlot 2 Ordre public économique, ententes illicites (cartels), abus de position dominante Art. L. 420-1 et L. 420-2 C. com. (préservation du libre jeu de la concurrence) Considérer la position dominante comme illicite alors que seul son abus l'est Îlot 3 Tribunal de commerce vs Autorité de la concurrence, astreinte, amende administrative Dualité juridictionnelle : réparation civile privée vs sanction administrative publique (jusqu'à 10 % CA mondial) Croire que l'amende de l'Autorité de la concurrence indemnise financièrement la victime"
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Grille « Concurrence déloyale vs Anticoncurrentielle »"
  },
  {
   "type": "h4",
   "text": "Grille « Concurrence déloyale vs Anticoncurrentielle » (Synthèse opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Critère de distinction Concurrence déloyale Pratiques anticoncurrentielles Intérêt protégé L'intérêt privé d'une entreprise concurrente victime L'ordre public économique et le fonctionnement du marché global Fondement juridique Article 1240 du Code civil (responsabilité civile extracontractuelle) Articles L. 420-1 et L. 420-2 du Code de commerce (et art. 101/102 TFUE) Actes incriminés Imitation (confusion), Dénigrement, Désorganisation, Parasitisme Ententes illicites (cartels), Abus de position dominante (prix prédateurs, ventes liées) Organe compétent Tribunal de commerce (ou Tribunal judiciaire si non commerçant) Autorité de la concurrence (AAI) et juridictions répressives Nature des sanctions Cessation sous astreinte, Dommages-intérêts réparateurs, Publication Injonctions de faire, Amendes pécuniaires (jusqu'à 10 % du CA mondial HT) Bénéficiaire de la sanction financière L'entreprise victime (indemnisation du dommage réel subi) Le Trésor public (budget de l'État, sanction dissuasive de l'ordre public)"
  },
  {
   "type": "p",
   "text": "Pièges fréquents à éviter à l'écrit du Bac :"
  },
  {
   "type": "h3",
   "text": "Ne confondez pas position dominante (parfaitement légale et fruit de la réussite commerciale) et abus de position dominante (seul comportement sanctionné par le droit économique)."
  },
  {
   "type": "h3",
   "text": "Le dénigrement reste constitué même si l'affirmation divulguée est exacte, dès lors qu'elle est publiquement dirigée contre un concurrent identifié pour ternir sa réputation."
  },
  {
   "type": "h3",
   "text": "L'Autorité de la concurrence n'indemnise pas les entreprises privées : ses amendes pécuniaires sanctionnent l'atteinte au marché et vont intégralement au Trésor public."
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "p",
   "text": "I. La concurrence déloyale : la protection des intérêts privés des entreprises (art. 1240 C. civ.) A. Les conditions de la responsabilité extracontractuelle : faute prouvée, préjudice direct et lien de causalité. B. La typologie des fautes : imitation (risque de confusion), dénigrement public, désorganisation interne, parasitisme économique. II. Les pratiques anticoncurrentielles : la sauvegarde du marché et de l'ordre public économique A. Les ententes illicites (art. L. 420-1 C. com.) : coalitions sur les prix, découpage de marchés et cartels. B. L'abus de position dominante (art. L. 420-2 C. com.) : pratiques prédatrices, ventes liées et refus d'accès. III. Les voies de recours et sanctions : dualité de justice A. Tribunal de commerce : cessation sous astreinte, dommages-intérêts réparateurs et publication du jugement. B. Autorité de la concurrence : pouvoirs d'enquête, injonctions et sanctions pécuniaires jusqu'à 10 % du CA mondial HT."
  },
  {
   "type": "h4",
   "text": "Lexique juridique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "Liberté du commerce et de l'industrie : principe fondamental proclamant la liberté d'exercer toute activité économique et de concurrencer les autres opérateurs.",
    "Concurrence déloyale : abus de la liberté d'entreprendre caractérisé par des procédés contraires aux usages honnêtes causant un dommage direct à un rival.",
    "Parasitisme économique : manœuvre par laquelle un opérateur se place dans le sillage d'un tiers pour tirer profit sans frais de sa réputation et de ses investissements.",
    "Entente illicite (cartel) : concertation secrète ou formelle entre entreprises faussant le jeu normal du marché (fixation artificielle de prix, répartition de quotas).",
    "Abus de position dominante : exploitation fautive d'une puissance sur un marché destinée à éliminer ou asphyxier les concurrents.",
    "Autorité de la concurrence : autorité administrative indépendante veillant à la régulation concurrentielle des marchés au nom de l'intérêt général."
   ]
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "h4",
   "text": "Exercice de fixation (Vrai / Faux)"
  },
  {
   "type": "h3",
   "text": "Détenir une position dominante sur un marché est en soi illégal en droit français."
  },
  {
   "type": "p",
   "text": "☐ Vrai   |   ☐ Faux"
  },
  {
   "type": "h3",
   "text": "Publier un faux avis dégradant sur le restaurant concurrent d'en face caractérise un acte de dénigrement."
  },
  {
   "type": "p",
   "text": "☐ Vrai   |   ☐ Faux"
  },
  {
   "type": "h3",
   "text": "Voler les fichiers clients confidentiels d'un concurrent relève de la désorganisation."
  },
  {
   "type": "p",
   "text": "☐ Vrai   |   ☐ Faux"
  },
  {
   "type": "h3",
   "text": "L'Autorité de la concurrence règle les litiges individuels d'indemnisation entre deux artisans locaux."
  },
  {
   "type": "p",
   "text": "☐ Vrai   |   ☐ Faux"
  },
  {
   "type": "h4",
   "text": "Cas pratique : « Est-Cosmétiques » (Méthode du syllogisme juridique)"
  },
  {
   "type": "p",
   "text": "L'entreprise « Lorraine-Beauté », implantée à Thionville, commercialise avec succès un parfum réputé dénommé « L'Or de la Moselle », reconnaissable à son flacon pyramidal breveté. Son concurrent direct, « Est-Cosmétiques », lance sur le marché un parfum intitulé « Trésor de Moselle », utilisant un emballage pyramidal identique et un prix deux fois moindre. Par ailleurs, pour garantir son monopole dans les officines, « Est-Cosmétiques » (qui détient 75 % du marché régional des cosmétiques) menace les pharmaciens locaux d'interrompre immédiatement leurs approvisionnements s'ils continuent d'exposer les produits de « Lorraine-Beauté ». Consigne méthodologique : Traitez la situation par le syllogisme juridique en 4 étapes : 1. Faits qualifiés / 2. Problème de droit / 3. Règle de droit applicable / 4. Solution motivée. Q1. Qualifiez juridiquement les agissements de « Est-Cosmétiques » concernant le nom et le flacon. Sur quel fondement « Lorraine-Beauté » peut-elle agir ? Q2. Identifiez et qualifiez la manœuvre exercée sur les pharmacies partenaires. Quelle autorité doit intervenir et quelle sanction risque l'auteur ?"
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Mise en situation professionnelle : Vous êtes assistant juridique et conseillez M. Leroux, dirigeant d'une entreprise de nettoyage industriel établie à Nancy. Il subit les manœuvres agressives de son principal concurrent local, la société « Propre-Net » :"
  },
  {
   "type": "h3",
   "text": "« Propre-Net » a distribué une circulaire aux clients de M. Leroux certifiant que ses produits de nettoyage sont « toxiques, illégaux et dangereux pour la santé des salariés »."
  },
  {
   "type": "h3",
   "text": "« Propre-Net » a débauché simultanément les deux responsables commerciaux majeurs de M. Leroux avec doublement de salaire, à condition qu'ils dérobent et apportent le fichier client complet de l'entreprise."
  },
  {
   "type": "p",
   "text": "Consigne : Rédigez une note juridique de 15 à 20 lignes à l'attention de M. Leroux répondant aux deux impératifs suivants :"
  },
  {
   "type": "ul",
   "items": [
    "Partie 1 (5 points) : Qualification juridique rigoureuse des deux agissements commis par « Propre-Net ».",
    "Partie 2 (5 points) : Détermination de la juridiction compétente, des conditions à prouver et des réparations concrètes que M. Leroux peut réclamer."
   ]
  },
  {
   "type": "p",
   "text": "[ Zone de rédaction élève — Note de conseil juridique ]"
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : L'imitation des signes distinctifs du fast-food à Metz relève de la concurrence déloyale (acte d'imitation créant un risque de confusion, engagé sur le fondement de la responsabilité civile extracontractuelle, art. 1240 C. civ., devant le Tribunal de commerce pour obtenir cessation sous astreinte et dommages-intérêts au profit du concurrent lésé). En revanche, l'accord secret des auto-écoles à Nancy ou des industriels constitue une pratique anticoncurrentielle (entente illicite / cartel, art. L. 420-1 C. com. et 101 TFUE) qui porte atteinte au fonctionnement global du marché."
  },
  {
   "type": "h3",
   "text": "Question 2 : Un cartel supprime artificiellement la compétition tarifaire et contraint les acheteurs à payer un surprix illégitime. Il est sanctionné par l'Autorité de la concurrence (ou la Commission européenne), qui prononce des injonctions et des sanctions pécuniaires pouvant atteindre 10 % du chiffre d'affaires mondial HT, lesquelles sont versées au Trésor public (budget de l'État) — les victimes pouvant ensuite réclamer réparation de leur préjudice devant le juge civil."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Ateliers Îlots 1, 2 et 3"
    },
    {
     "type": "p",
     "text": "Îlot 1 : La liberté du commerce autorise à capter la clientèle par le jeu des prix et de la qualité. Seul l'emploi d'un moyen déloyal (faute) rend le dommage indemnisable sur le fondement de l'article 1240 du Code civil. Îlot 2 : La position dominante n'est pas interdite en soi car elle peut récompenser le mérite commercial ; seul l'abus (verrouillage de marché, prix d'éviction) est prohibé par l'article L. 420-2 C. com. Îlot 3 : L'Autorité de la concurrence défend l'ordre public économique par des amendes dissuasives reversées à l'État. La victime doit saisir en parallèle le Tribunal de commerce pour obtenir réparation financière personnelle de ses préjudices."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 : Vrai/Faux et Syllogisme Est-Cosmétiques"
    },
    {
     "type": "p",
     "text": "Vrai/Faux : 1. Faux (seul l'abus est prohibé) | 2. Vrai (dénigrement caractérisé) | 3. Vrai (désorganisation interne) | 4. Faux (compétence du juge judiciaire / Tribunal de commerce). Syllogisme Est-Cosmétiques (Q1) : Faits : « Est-Cosmétiques » copie le flacon et le nom « L'Or de la Moselle ». Problème : La copie d'un emballage et d'une appellation constitue-t-elle une faute civile ? Règle : Art. 1240 C. civ., l'imitation créant un risque de confusion engage la responsabilité civile extracontractuelle. Solution : « Lorraine-Beauté » obtiendra la cessation de la vente du flacon sous astreinte et des dommages-intérêts devant le Tribunal de commerce. Syllogisme Est-Cosmétiques (Q2) : Faits : Menace de refus d'approvisionnement par un acteur à 75 % du marché. Qualification : Abus de position dominante (art. L. 420-2 C. com.). Organe : Autorité de la concurrence qui peut prononcer des injonctions et une amende pécuniaire jusqu'à 10 % du CA mondial HT."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Note juridique M. Leroux (Barème sur 10 points)"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Qualification juridique des agissements (5 pts) : La circulaire calomnieuse constitue un dénigrement (affirmations dépréciatives publiques touchant les prestations d'un rival - 2,5 pts). Le débauchage massif avec vol du fichier client confidentiel caractérise une manœuvre de désorganisation interne de l'entreprise concurrente (2,5 pts)."
  },
  {
   "type": "h3",
   "text": "Voie de droit et réparations (5 pts) : M. Leroux doit assigner « Propre-Net » devant le Tribunal de commerce sur le fondement de la responsabilité civile extracontractuelle (art. 1240 C. civ. - 2 pts). Il doit prouver la faute, le préjudice (perte de clients et trouble à la notoriété) et le lien de causalité (1 pt). Le tribunal prononcera la cessation immédiate sous astreinte financière, la restitution du fichier client, l'allocation de dommages-intérêts et la publication du jugement aux frais du condamné (2 pts)."
  }
 ]
};

window.COURSE_SOURCES["tstmg-droit"].ch10 = {
 "titre": "Les partenariats contractuels (Franchise, concession commerciale et sous-traitance",
 "theme": "Thème 8 : Dans quel cadre et comment entreprendre ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Classe inversée (Phase 1 à la maison : repérage autonome des 3 contrats de partenariat inter-entreprises : franchise, concession et sous-traitance | Phase 2 en classe : atelier de qualification contractuelle et prévention du risque de requalification en salariat). Livrable de synthèse finale : Fiche comparée « Franchise, Concession & Sous-traitance »."
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 8 : Dans quel cadre et comment entreprendre ? Notions obligatoires : Partenariats contractuels inter-entreprises, indépendance juridique vs interdépendance économique, contrat de franchise (franchiseur / franchisé ; 3 éléments : signes distinctifs, savoir-faire secret, substantiel et identifié, assistance continue ; obligations : droit d'entrée, redevances / royalties, respect des normes réseau), contrat de concession commerciale (concédant / concessionnaire ; exclusivité territoriale vs approvisionnement exclusif ; liberté des prix de revente / interdiction des prix imposés), contrat de sous-traitance (contrat d'entreprise ; donneur d'ordre / sous-traitant ; sous-traitance de capacité vs de spécialité ; cahier des charges ; absence de lien de subordination et risque de requalification ou prêt illicite de main-d'œuvre). Capacités attendues : Identifier et distinguer la franchise, la concession commerciale et la sous-traitance ; analyser les obligations réciproques des parties ; apprécier l'articulation entre indépendance juridique et dépendance économique selon la méthode du syllogisme juridique."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "ul",
   "items": [
    "Le gérant de la concession automobile Renault à Nancy est-il un salarié du groupe Renault ?",
    "Pourquoi une marque comme Burger King ne construit-elle pas elle-même tous ses restaurants en France ?",
    "Lorsqu'une usine automobile confie la fabrication de ses sièges à une autre entreprise, comment s'appelle cette pratique ?"
   ]
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Franchise McDonald's et déploiement régional d'une enseigne messine »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : À l'image du réseau McDonald's en France (dont près de 80 % des 1 600 restaurants sont exploités par des entrepreneurs franchisés indépendants), le dirigeant d'une boulangerie-snacking messine à succès souhaite ouvrir 15 points de vente dans le Grand Est en deux ans. Faute de capitaux propres suffisants pour acheter les 15 fonds de commerce et gérer 15 équipes salariées, il propose à des commerçants indépendants d'exploiter sa marque, ses recettes secrètes et son assistance contre un droit d'entrée et des redevances. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Comment fonctionne une franchise McDonald's ? (Modèle, droit d'entrée et redevances) — Swapn (visionner de 00:00 à 06:25)",
    "Consigne : Relevez pendant le visionnage le statut juridique du franchisé, les éléments mis à disposition par le franchiseur ainsi que les contreparties financières versées par le franchisé (droit d'entrée, redevances/royalties)."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Qualification & Obligations du contrat de franchise) : À partir de la vidéo, identifiez les trois obligations fondamentales du franchiseur (marque, savoir-faire, assistance) et les contreparties financières et opérationnelles exigées du franchisé pour déployer rapidement les 15 points de vente du Grand Est."
  },
  {
   "type": "h3",
   "text": "Question 2 (Indépendance juridique vs dépendance économique) : Expliquez pourquoi le franchisé n'est pas un salarié du franchiseur (absence de lien de subordination), tout en montrant le risque juridique encouru si le franchiseur s'immisce excessivement dans la gestion quotidienne ou impose les prix de revente."
  },
  {
   "type": "h3",
   "text": "Scénario pédagogique en classe inversée (Maison vs Classe)"
  },
  {
   "type": "h4",
   "text": "Phase 1 — Travail préparatoire à la maison (Avant la séance — 25 min)"
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome A : Le contrat de franchise (Répliquer un concept éprouvé)"
  },
  {
   "type": "p",
   "text": "La franchise est un contrat synallagmatique par lequel une entreprise (le franchiseur) accorde à un commerçant indépendant (le franchisé) le droit et l'obligation d'exploiter un concept commercial éprouvé. Ce contrat repose sur trois piliers juridiques et opérationnels indissociables :"
  },
  {
   "type": "ul",
   "items": [
    "Signes distinctifs : mise à disposition de la marque notoire, enseigne, logo et charte graphique pour une identification immédiate par la clientèle.",
    "Savoir-faire : transmission d'un savoir-faire secret, substantiel et identifié dans un manuel opératoire (méthodes de vente, gestion, recettes).",
    "Assistance continue : formation initiale et accompagnement permanent (perfectionnement technique, audits conseils, communication nationale)."
   ]
  },
  {
   "type": "p",
   "text": "Obligations du franchisé et articulation économique :"
  },
  {
   "type": "ul",
   "items": [
    "Droit d'entrée : paiement forfaitaire initial pour l'accès au réseau et la formation d'intégration.",
    "Redevances périodiques (royalties) : pourcentage du chiffre d'affaires et quote-part aux frais publicitaires.",
    "Conformité : respect scrupuleux des normes de qualité, de l'architecture commerciale et de la politique de l'enseigne."
   ]
  },
  {
   "type": "p",
   "text": "Le franchisé est un commerçant juridiquement indépendant : il investit ses capitaux, assume les pertes d'exploitation et dirige son personnel. Toutefois, il existe une forte interdépendance économique entre le franchiseur et son réseau. Exemples : McDonald's, Paul, Yves Rocher, Century 21."
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome B : Le contrat de concession commerciale (Exclusivité territoriale)"
  },
  {
   "type": "p",
   "text": "La concession commerciale est un contrat par lequel une entreprise productrice ou fabricante, le concédant, réserve à un distributeur indépendant, le concessionnaire, le droit exclusif de vendre ses produits sur un territoire géographique strictement délimité. Double mécanisme d'exclusivité :"
  },
  {
   "type": "ul",
   "items": [
    "Exclusivité territoriale (engagement du concédant) : monopole local accordé au distributeur sur sa zone sans concurrence directe de points de vente de la marque.",
    "Approvisionnement exclusif (engagement du concessionnaire) : achat de tous les stocks auprès du seul concédant, interdiction d'écouler des marques rivales et respect des standards SAV de marque."
   ]
  },
  {
   "type": "p",
   "text": "Le concessionnaire est un commerçant indépendant inscrit au RCS qui achète et revend en son nom et pour son propre compte. Conformément au droit de la concurrence, les prix imposés sont strictement interdits : le concédant ne peut communiquer que des prix indicatifs ou conseillés. Exemples : Concessionnaires automobiles (Renault, Peugeot, BMW), réseaux moto, machinisme agricole."
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome C : Le contrat de sous-traitance (Déléguer la production ou un service)"
  },
  {
   "type": "p",
   "text": "La sous-traitance est une modalité du contrat d'entreprise par laquelle un donneur d'ordre confie à un sous-traitant la réalisation d'une production industrielle ou d'une prestation de service selon un cahier des charges précis. Typologie et modalités d'intervention :"
  },
  {
   "type": "ul",
   "items": [
    "Sous-traitance de capacité : absorber un pic ponctuel d'activité sans alourdir les coûts fixes.",
    "Sous-traitance de spécialité : bénéficier d'une expertise technique pointue ou de machines spécialisées non disponibles en interne.",
    "Cahier des charges : document technique fixant les spécifications des pièces, tolérances, matières premières et cadences de livraison."
   ]
  },
  {
   "type": "p",
   "text": "Le sous-traitant est indépendant et organise souverainement ses ateliers. Tout lien de subordination directe ou exercice d'un pouvoir disciplinaire par le donneur d'ordre expose à un risque de requalification en contrat de travail ou au délit pénal de prêt illicite de main-d'œuvre. Exemples : Équipementiers automobiles, sous-traitants aéronautiques, gardiennage d'entrepôts, maintenance informatique."
  },
  {
   "type": "p",
   "text": "Auto-contrôle à préparer avant le cours (Q1 à Q3)"
  },
  {
   "type": "h3",
   "text": "À l'aide de la fiche A, justifiez le choix de la franchise pour le boulanger messin. Quels sont les trois piliers qu'il devra impérativement fournir à ses partenaires ?"
  },
  {
   "type": "h3",
   "text": "D'après la fiche B, quelle clause fondamentale garantit au concessionnaire automobile un monopole territorial sur sa ville contre sa propre marque ?"
  },
  {
   "type": "h3",
   "text": "Expliquez la distinction capitale entre un contrat de sous-traitance (fiche C) et un contrat de travail classique à partir du critère d'indépendance juridique."
  },
  {
   "type": "h4",
   "text": "Phase 2 — Atelier d'appropriation en classe : Qualification de partenariats et prévention des risques (En séance — 35 min)"
  },
  {
   "type": "p",
   "text": "Consignes de l'atelier en binôme :"
  },
  {
   "type": "ul",
   "items": [
    "Étape 1 (10 min) : Contrôle croisé des réponses de la Phase 1 préparatoire avec votre binôme et vérification des 3 définitions clés.",
    "Étape 2 (15 min) : Résolution guidée des cas de qualification contractuelle pour identifier les indices exclusifs (redevance + savoir-faire = franchise ; territoire + approvisionnement = concession ; cahier des charges + exécution = sous-traitance).",
    "Étape 3 (10 min) : Débat flash sur la frontière entre directives techniques et lien de subordination (risques de requalification salariale)."
   ]
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Fiche comparée « Franchise, Concession & Sous-traitance »"
  },
  {
   "type": "h4",
   "text": "Fiche comparée « Franchise, Concession & Sous-traitance » (Synthèse opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Critères Franchise Concession commerciale Sous-traitance Parties au contrat Franchiseur & Franchisé Concédant & Concessionnaire Donneur d'ordre & Sous-traitant Objet principal Réplication et exploitation d'un concept commercial éprouvé Distribution exclusive de produits sur une zone géographique définie Délégation d'une production matérielle ou d'une prestation de service Éléments caractéristiques"
  },
  {
   "type": "h3",
   "text": "Signes distinctifs (marque, enseigne)"
  },
  {
   "type": "h3",
   "text": "Savoir-faire (secret, substantiel, identifié)"
  },
  {
   "type": "h3",
   "text": "Assistance technique et commerciale continue"
  },
  {
   "type": "h3",
   "text": "Exclusivité territoriale pour le distributeur"
  },
  {
   "type": "h3",
   "text": "Approvisionnement exclusif pour le concédant"
  },
  {
   "type": "h3",
   "text": "Standards de marque et SAV"
  },
  {
   "type": "h3",
   "text": "Cahier des charges technique strict"
  },
  {
   "type": "h3",
   "text": "Distinction capacité vs spécialité"
  },
  {
   "type": "h3",
   "text": "Conservation de la responsabilité finale par le donneur d'ordre"
  },
  {
   "type": "p",
   "text": "Contrepartie financière Droit d'entrée forfaitaire + redevances périodiques (% du CA / royalties) Marge commerciale sur achat/revente (prix de vente fixé librement par le concessionnaire) Prix forfaitaire ou unitaire fixé au contrat par pièce ou prestation réalisée Statut juridique & risques Commerçant indépendant. Risque de dépendance économique forte. Commerçant indépendant. Risque d'entente illicite si tentative de prix imposé. Sous-traitant autonome. Risque de requalification salariale ou de prêt illicite si subordination. Exemples concrets McDonald's, Subway, Yves Rocher, Paul, Century 21 Concessions Renault, Peugeot, Toyota, BMW, réseaux moto Équipementiers Valeo ou Bosch, sous-traitance BTP, maintenance informatique Pièges fréquents à éviter à l'écrit du Bac :"
  },
  {
   "type": "h3",
   "text": "Confusion salariat / partenariat : Le franchisé ou le concessionnaire n'est jamais le salarié de la marque. Il gère sa société en toute autonomie juridique et supporte ses propres pertes financières."
  },
  {
   "type": "h3",
   "text": "Prix imposé vs prix conseillé : Dans une concession ou une franchise, le concédant/franchiseur ne peut jamais obliger le distributeur à appliquer un prix de revente précis sous peine de nullité et de sanctions pour entente illicite."
  },
  {
   "type": "h3",
   "text": "Ingérence du donneur d'ordre : Si un donneur d'ordre sanctionne directement les salariés de son sous-traitant ou leur impose des horaires, les juges requalifient immédiatement l'opération en contrat de travail ou en prêt illicite de main-d'œuvre."
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "ul",
   "items": [
    "I. La franchise : la réplication d'un concept éprouvé (signes distinctifs, savoir-faire secret, assistance technique permanente, contreparties financières).",
    "II. La concession commerciale : l'exclusivité territoriale de distribution (monopole géographique, approvisionnement exclusif, respect des standards et liberté des prix de vente).",
    "III. La sous-traitance : l'externalisation industrielle ou servicielle (cahier des charges, distinction capacité/spécialité, indépendance d'exploitation et prévention du risque salarial)."
   ]
  },
  {
   "type": "h4",
   "text": "Lexique juridique officiel à maîtriser"
  },
  {
   "type": "p",
   "text": "Partenariat contractuel : Convention par laquelle des entreprises juridiquement indépendantes nouent des relations commerciales suivies pour optimiser leur développement ou leur production. Franchise : Contrat par lequel un franchiseur concède à un franchisé l'exploitation de ses signes distinctifs, lui transmet un savoir-faire éprouvé et lui apporte une assistance continue en échange de royalties. Concession commerciale : Contrat par lequel un concédant accorde à un concessionnaire l'exclusivité de la vente de ses produits sur un territoire contre un approvisionnement exclusif. Sous-traitance : Opération par laquelle un donneur d'ordre confie à un sous-traitant l'exécution d'un travail de production ou de service selon des directives précises (cahier des charges). Lien de subordination : Caractéristique du contrat de travail caractérisée par le pouvoir d'ordonner, de contrôler et de sanctionner, strictement exclu des partenariats inter-entreprises."
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "h4",
   "text": "Exercice de fixation (Vrai / Faux)"
  },
  {
   "type": "ul",
   "items": [
    "Le franchisé est un commerçant juridiquement indépendant.  [ ☐ Vrai  |  ☐ Faux ]",
    "Dans une concession commerciale, le donneur d'ordre transmet son savoir-faire secret.  [ ☐ Vrai  |  ☐ Faux ]",
    "Confier la surveillance de ses locaux à une entreprise de gardiennage constitue une sous-traitance.  [ ☐ Vrai  |  ☐ Faux ]",
    "Le franchisé ne verse aucun montant au franchiseur, ils partagent seulement le bénéfice net à parts égales.  [ ☐ Vrai  |  ☐ Faux ]"
   ]
  },
  {
   "type": "h4",
   "text": "Cas d'application : « Mobilité Grand Est (MGE) » (Syllogisme juridique en 4 étapes)"
  },
  {
   "type": "p",
   "text": "L'entreprise Mobilité Grand Est (MGE), implantée à Peltre (Moselle), conçoit et commercialise des trottinettes électriques premium. Pour faire face à une hausse très forte des commandes et accélérer sa pénétration de marché, la société réorganise ses relations partenariales :"
  },
  {
   "type": "ul",
   "items": [
    "Action A : MGE confie la production complète et exclusive des blocs moteurs de ses trottinettes à une usine spécialisée établie à Sarrebruck en Allemagne, en lui transmettant un cahier des charges technologique très strict.",
    "Action B : Pour distribuer ses trottinettes, MGE conclut un contrat avec un distributeur basé à Nancy. Celui-ci obtient l'exclusivité totale de revente de la marque MGE sur le département de Meurthe-et-Moselle. En échange, il s'interdit formellement de proposer des marques concurrentes dans son showroom."
   ]
  },
  {
   "type": "p",
   "text": "Consigne méthodologique : Résolvez les deux questions ci-dessous en mobilisant impérativement les 4 étapes du syllogisme juridique (1. Qualification juridique des faits | 2. Problème juridique | 3. Règles de droit applicables | 4. Solution motivée)."
  },
  {
   "type": "h3",
   "text": "Qualifiez juridiquement le contrat de l'Action A et déterminez le rôle juridique exact de chacune des deux entreprises."
  },
  {
   "type": "h3",
   "text": "Qualifiez juridiquement le contrat de l'Action B et précisez les deux obligations réciproques centrales convenues entre MGE et le distributeur nancéien."
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Mise en situation d'évaluation : Vous conseillez Mme Garcia. Elle désire implanter une agence immobilière au centre-ville de Metz. Toutefois, ne disposant d'aucun historique professionnel dans l'immobilier, elle craint de débuter isolée sous un nom inconnu du grand public. Elle envisage de s'affilier à l'enseigne nationale « Habitat-Pro ». Cette marque lui concède l'usage de son logo réputé, s'engage à la former à sa méthodologie de négociation exclusive et met à sa disposition un logiciel d'estimation immobilière propriétaire. En échange, Mme Garcia devra acquitter un droit d'entrée de 15 000 € ainsi qu'une redevance égale à 6 % de son chiffre d'affaires trimestriel. Inquiète pour son autonomie, Mme Garcia vous interroge formellement : « Si je m'engage dans ce partenariat, serai-je ma propre patronne ou deviendrai-je une simple employée d'Habitat-Pro ? Pourrai-je décider librement de mes horaires et de mes embauches ? » Mission de l'élève : Rédigez une note juridique argumentée et structurée (environ 15 lignes) à l'attention de Mme Garcia pour répondre précisément à ses interrogations. Barème officiel d'évaluation (10 points) :"
  },
  {
   "type": "ul",
   "items": [
    "Qualification juridique du contrat & identification des parties (3 pts) : Qualification rigoureuse en contrat de franchise (franchiseur et franchisé).",
    "Justification par les éléments constitutifs et contreparties (3 pts) : Démonstration des 3 piliers (enseigne/logo, savoir-faire secret/logiciel, formation) et des contreparties (droit d'entrée + redevance 6 %).",
    "Analyse du statut d'indépendance et des limites (3 pts) : Confirmation de l'indépendance juridique (absence de lien de subordination, gestion du personnel, risque financier) combinée à l'interdépendance économique et au respect des normes du réseau.",
    "Forme & rigueur d'expression (1 pt) : Structure claire de note de conseil, terminologie juridique exacte et style soigné."
   ]
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : Le contrat de franchise permet au franchiseur de démultiplier son réseau sans immobiliser seul tous les capitaux : il met à disposition ses signes distinctifs (marque, enseigne, charte visuelle), transmet un savoir-faire secret, substantiel et identifié (recettes, manuel opératoire) et fournit une assistance technique et commerciale continue. En contrepartie, chaque franchisé finance son point de vente, verse un droit d'entrée initial ainsi que des redevances périodiques (royalties) proportionnelles à son chiffre d'affaires, et respecte scrupuleusement les normes de qualité du concept."
  },
  {
   "type": "h3",
   "text": "Question 2 : Le franchisé est un commerçant juridiquement indépendant (immatriculé à son compte, propriétaire de sa société ou de son fonds, assumant seul le risque d'exploitation) malgré une forte interdépendance économique. Il n'existe donc aucun lien de subordination salarial : le franchiseur ne peut ni lui imposer ses prix de revente (seuls des prix maximaux ou conseillés sont licites en droit de la concurrence), ni diriger directement ses salariés, sous peine de requalification en contrat de travail ou de gestion de fait."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Phase 1 — Auto-contrôle préparatoire maison (Q1 à Q3)"
    },
    {
     "type": "p",
     "text": "Q1 (Franchise) : La franchise autorise un déploiement éclair sans immobiliser de lourds capitaux. Les trois piliers impératifs transmis par le franchiseur sont : 1. La mise à disposition des signes distinctifs (marque, logo, enseigne) ; 2. La transmission d'un savoir-faire secret, substantiel et identifié ; 3. Une assistance technique et commerciale permanente. Q2 (Concession) : Il s'agit de la clause d'exclusivité territoriale, par laquelle le concédant garantit au concessionnaire qu'aucun autre distributeur officiel de la marque ne sera implanté dans le périmètre géographique convenu. Q3 (Sous-traitance vs Salariat) : Dans la sous-traitance, le sous-traitant conserve une pleine indépendance juridique : il organise librement sa production et son personnel en supportant les risques de son entreprise. À l'inverse, le contrat de travail est caractérisé par un lien de subordination juridique plaçant le salarié sous l'autorité, le contrôle et le pouvoir de sanction de son employeur."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 : Entraînement et Syllogisme « Mobilité Grand Est »"
    },
    {
     "type": "h4",
     "text": "Fixation (Vrai / Faux) :"
    },
    {
     "type": "ul",
     "items": [
      "Item 1 : Vrai. Le franchisé est un entrepreneur juridiquement autonome immatriculé au RCS.",
      "Item 2 : Faux. La transmission d'un savoir-faire secret caractérise la franchise, non la concession commerciale (qui porte sur la distribution exclusive de marchandises).",
      "Item 3 : Vrai. Il s'agit d'une sous-traitance de services (modalité du contrat d'entreprise).",
      "Item 4 : Faux. Le franchisé verse un droit d'entrée et des redevances périodiques indexées sur son chiffre d'affaires (royalties)."
     ]
    },
    {
     "type": "h4",
     "text": "Syllogisme juridique — Cas « Mobilité Grand Est » :"
    },
    {
     "type": "p",
     "text": "Résolution Action A (Sous-traitance) :"
    },
    {
     "type": "ul",
     "items": [
      "1. Qualification des faits : MGE confie la réalisation technique des moteurs de ses trottinettes à une entreprise tierce selon un cahier des charges précis.",
      "2. Problème juridique : Comment qualifier le contrat par lequel un fabricant délègue l'usinage d'un composant à une société tierce selon ses directives techniques ?",
      "3. Règle de droit : La sous-traitance est une convention d'entreprise par laquelle un donneur d'ordre confie à un sous-traitant indépendant l'exécution d'une prestation de fabrication conformément à un cahier des charges.",
      "4. Conclusion : Il s'agit d'un contrat de sous-traitance industrielle (de spécialité). MGE a la qualité de donneur d'ordre et l'usine de Sarrebruck a la qualité de sous-traitant."
     ]
    },
    {
     "type": "p",
     "text": "Résolution Action B (Concession commerciale) :"
    },
    {
     "type": "ul",
     "items": [
      "1. Qualification des faits : MGE octroie à un commerçant de Nancy la vente exclusive de ses produits sur un département contre l'interdiction d'écouler des marques rivales.",
      "2. Problème juridique : Quelle est la nature du contrat unissant un fournisseur et un distributeur prévoyant un secteur géographique exclusif en échange d'un approvisionnement exclusif ?",
      "3. Règle de droit : La concession commerciale associe un concédant accordant une exclusivité territoriale à un concessionnaire indépendant tenu à un approvisionnement exclusif.",
      "4. Conclusion : Il s'agit d'une concession commerciale. MGE est le concédant et l'entrepreneur de Nancy est le concessionnaire. Les deux obligations réciproques centrales sont l'exclusivité territoriale (concédant) et l'approvisionnement exclusif (concessionnaire)."
     ]
    },
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Note juridique Mme Garcia (10 points)"
    },
    {
     "type": "p",
     "text": "Proposition de note juridique rédigée : « À l'attention de Madame Garcia. Objet : Qualification et portée juridique du contrat envisagé avec le réseau Habitat-Pro. Le contrat projeté entre votre structure et l'enseigne Habitat-Pro est un contrat de franchise. Habitat-Pro aura la qualité de franchiseur et vous-même celle de franchisée. Cette qualification découle de la réunion des éléments fondamentaux de la franchise : la mise à disposition de signes distinctifs (logo et enseigne connus), la transmission d'un savoir-faire secret, substantiel et identifié (méthodes de vente et logiciel propriétaire d'estimation), ainsi qu'une assistance continue (formation initiale). En contrepartie, vous vous engagez à régler un droit d'entrée forfaitaire de 15 000 € et des redevances d'exploitation (royalties) à hauteur de 6 % de votre chiffre d'affaires. Sur votre statut, vous serez pleinement la patronne indépendante de votre agence et en aucun cas une salariée d'Habitat-Pro. Vous exercerez en tant que commerçante indépendante, assumerez les risques financiers d'exploitation, organiserez souverainement vos horaires et embaucherez vos salariés sans aucun lien de subordination juridique. Toutefois, une étroite dépendance économique et des obligations strictes de conformité aux standards du réseau (respect de l'image de marque, méthodes validées et contrôle qualité) s'imposeront contractuellement à vous afin de garantir l'homogénéité du réseau Habitat-Pro. »"
    }
   ]
  }
 ]
};

window.COURSE_SOURCES["tstmg-eco"].ch01 = {
 "titre": "L'intervention de l'État (État-gendarme, État-providence, budget public et dérégulation",
 "theme": "Thème 6 : Comment l'État peut-il intervenir dans l'économie ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Cours magistral dialogué (questionnement progressif de la classe en 3 temps interactifs autour du passage de l'État-gendarme à l'État-providence, de la dynamique déficit/dette publique et de la dérégulation des monopoles + relances orales) Livrable de synthèse finale : Synthèse « Fonctions de Musgrave & Budget public »"
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "ul",
   "items": [
    "Thème 6 : Comment l'État peut-il intervenir dans l'économie ?",
    "Notions obligatoires : État-gendarme (fonctions régaliennes : police, justice, défense nationale) et État-providence (fonctions économiques et sociales selon Richard Musgrave : allocation des ressources, redistribution des richesses, régulation et stabilisation), libéralisme économique vs interventionnisme, prélèvements obligatoires (impôts, taxes, cotisations sociales ; taux de prélèvements obligatoires = Prélèvements obligatoires / PIB), dépenses publiques, déficit public (flux annuel) et dette publique (stock cumulé et charge de la dette), entreprises publiques, semi-publiques (sociétés d'économie mixte) et privées, monopoles publics, réglementation et dérégulation (ouverture à la concurrence).",
    "Capacités attendues : Expliquer le passage de l'État-gendarme à l'État-providence et caractériser les trois fonctions économiques de l'État ; distinguer déficit public (flux) et dette publique (stock) ; apprécier le degré de participation de l'État à la production et les enjeux de l'ouverture à la concurrence selon la méthode d'argumentation économique (Constater, Expliquer, Illustrer)."
   ]
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche (Mise en dialogue initiale)"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Tour de table oral — 5 min)"
  },
  {
   "type": "h3",
   "text": "Selon vous, quelles sont les missions fondamentales que l'État doit obligatoirement assurer pour le bon fonctionnement d'un pays ?"
  },
  {
   "type": "h3",
   "text": "Comment l'État finance-t-il la construction des infrastructures publiques (lycées, hôpitaux, autoroutes) ?"
  },
  {
   "type": "h3",
   "text": "Que signifie pour un pays le fait d'être \"endetté\" et quelles en sont les conséquences possibles à long terme ?"
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Budget de l'État, entreprises publiques et poids de la dette »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Face à la hausse des prix de l'énergie et aux besoins d'investissement dans les infrastructures (réseau ferré SNCF Réseau, hôpitaux, transition énergétique), l'État mobilise ses prélèvements obligatoires et les dividendes de ses participations publiques, tout en ouvrant certains monopoles historiques à la concurrence (Trenitalia face à la SNCF). Mais lorsque les dépenses publiques excèdent durablement les recettes annuelles, l'accumulation des déficits alourdit la dette publique et réduit les marges de manœuvre budgétaires. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Le financement de l'État — Les Clés de l'éco | Lumni (02:57)",
    "Consigne : Repérez pendant le visionnage les différentes sources de recettes de l'État ainsi que la distinction entre le solde budgétaire d'une année et l'endettement cumulé."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Repérage & Qualification) : À partir de la vidéo et du cas, distinguez les recettes fiscales (prélèvements obligatoires) des recettes non fiscales liées au rôle d'État actionnaire/producteur."
  },
  {
   "type": "h3",
   "text": "Question 2 (Mécanisme économique) : Expliquez comment la répétition d'un déficit public annuel (flux) alimente la dette publique (stock) et pourquoi cette dette contraint les choix futurs de l'État-providence."
  },
  {
   "type": "h3",
   "text": "Déroulement du Cours magistral dialogué (3 temps interactifs)"
  },
  {
   "type": "h4",
   "text": "Temps 1 — De l'État-gendarme à l'État-providence (Libéralisme vs Interventionnisme et fonctions de Musgrave)"
  },
  {
   "type": "p",
   "text": "A. Apport magistral structuré Le degré d'intervention de la puissance publique découle d'arbitrages idéologiques confrontant deux visions fondamentales :"
  },
  {
   "type": "ul",
   "items": [
    "1. L'État-gendarme (doctrine libérale classique) : Dans la pensée libérale (Adam Smith), le marché et le mécanisme des prix assurent l'allocation optimale des ressources par le jeu de la concurrence. L'État doit se cantonner strictement aux fonctions régaliennes indispensables au respect du cadre marchand : la police (ordre intérieur), la justice (respect des contrats et des droits de propriété) et la défense nationale (sécurité extérieure).",
    "2. L'État-providence (doctrine interventionniste) : Face aux défaillances de marché, aux crises majeures (1929) et aux inégalités sociales, l'économiste Richard Musgrave (1959) a théorisé trois grandes fonctions économiques et sociales assumées par la puissance publique :",
    "Fonction d'allocation des ressources : L'État finance ou produit directement des biens publics purs caractérisés par la non-rivalité (la consommation d'un individu ne réduit pas celle d'un autre) et la non-excluabilité (impossibilité d'exclure quiconque par les prix, ex. éclairage public, routes, phares maritimes). Le marché privé est incapable d'offrir ces biens en raison du comportement de passager clandestin.",
    "Fonction de redistribution des richesses : Pour corriger les inégalités issues de la répartition primaire des revenus et protéger contre les risques sociaux (maladie, vieillesse, chômage, famille), l'État opère des transferts monétaires (prestations sociales) et fournit des services collectifs non marchands (santé, éducation gratuite).",
    "Fonction de régulation et de stabilisation : L'État utilise la politique budgétaire et réglementaire pour réguler l'activité économique globale, amortir les chocs macroéconomiques, soutenir l'emploi et maîtriser l'inflation."
   ]
  },
  {
   "type": "p",
   "text": "B. Relance dialoguée (Débat flash en classe) : « Une entreprise privée pourrait-elle rentabiliser la construction d'un phare maritime ou le maintien de l'éclairage public d'une avenue ? Pourquoi l'État doit-il assurer la fonction d'allocation ? »"
  },
  {
   "type": "p",
   "text": "C. Questions de vérification de la trace écrite (Temps 1)"
  },
  {
   "type": "h3",
   "text": "Question 1.1 : Quelles sont les trois fonctions régaliennes exclusives de l'État-gendarme ?"
  },
  {
   "type": "h3",
   "text": "Question 1.2 : Nommez et définissez brièvement les trois fonctions économiques de Richard Musgrave."
  },
  {
   "type": "h4",
   "text": "Temps 2 — Le financement de l'intervention publique : dépenses, prélèvements obligatoires, déficit et dette"
  },
  {
   "type": "p",
   "text": "A. Apport magistral structuré La mise en œuvre des politiques publiques repose sur un ensemble d'instruments budgétaires et fiscaux :"
  },
  {
   "type": "ul",
   "items": [
    "Dépenses publiques : Ensemble des dépenses engagées par les administrations publiques (État central, collectivités territoriales, sécurité sociale). Elles regroupent les dépenses de fonctionnement (rémunération des agents publics, matériel), les dépenses d'investissement (écoles, hôpitaux, infrastructures de transport) et les dépenses de transfert (allocations familiales, retraites, aides sociales).",
    "Prélèvements obligatoires : Ensemble des versements effectifs effectués par les ménages et les entreprises aux administrations publiques sans contrepartie directe et immédiate. Ils se composent des impôts directs et indirects (IR, TVA, IS), des taxes et des cotisations sociales. Le taux de prélèvements obligatoires se calcule par la formule : (Montant des prélèvements obligatoires / PIB) × 100.",
    "Distinction rigoureuse : Déficit public (flux) vs Dette publique (stock) :",
    "Le déficit public (flux annuel) : C'est le solde négatif du budget public constaté sur une année lorsque les dépenses publiques dépassent le total des recettes fiscales et non fiscales. Pour combler ce besoin annuel de financement, l'État émet des titres de créance (obligations assimilables du Trésor) sur les marchés financiers.",
    "La dette publique (stock cumulé) : C'est le montant total cumulé de l'ensemble des emprunts contractés au fil des années par les administrations publiques et non encore remboursés. L'accumulation des déficits annuels successifs alimente directement la dette publique. Cette dette engendre le paiement d'intérêts annuels appelé charge de la dette, qui réduit les marges de manœuvre budgétaires futures."
   ]
  },
  {
   "type": "p",
   "text": "B. Relance dialoguée (Paradoxe économique en classe) : « Si un État parvient à réduire son déficit public annuel de 5 % à 3 % du PIB, sa dette publique diminue-t-elle pour autant ? Pourquoi ? »"
  },
  {
   "type": "p",
   "text": "C. Questions de vérification de la trace écrite (Temps 2)"
  },
  {
   "type": "h3",
   "text": "Question 2.1 : Qu'est-ce qui différencie un impôt d'une cotisation sociale au sein des prélèvements obligatoires ?"
  },
  {
   "type": "h3",
   "text": "Question 2.2 : Pourquoi qualifie-t-on le déficit public de variable de flux et la dette publique de variable de stock ?"
  },
  {
   "type": "h4",
   "text": "Temps 3 — L'État producteur et régulateur : entreprises publiques, monopoles et dérégulation"
  },
  {
   "type": "p",
   "text": "A. Apport magistral structuré En complément de ses missions régaliennes et sociales, la puissance publique agit directement au cœur de l'économie productive :"
  },
  {
   "type": "ul",
   "items": [
    "Typologie selon la détention du capital :",
    "Entreprises publiques : Entreprises dont le capital est détenu intégralement ou majoritairement (plus de 50 %) par l'État ou des personnes publiques, assurant le contrôle stratégique des décisions (ex. RATP, Groupe La Poste, SNCF Réseau).",
    "Entreprises semi-publiques (sociétés d'économie mixte - SEM) : Sociétés dont le capital est partagé entre acteurs publics et investisseurs privés, conciliant poursuite de l'intérêt général et critères de gestion de marché (ex. sociétés d'aménagement urbain, concessions autoroutières mixtes).",
    "Entreprises privées : Sociétés dont la totalité du capital appartient à des personnes physiques ou morales privées, à but lucratif et soumises aux seules règles concurrentielles de marché.",
    "Monopoles publics et dérégulation : Historiquement, la présence de coûts fixes colossaux dans les réseaux d'infrastructure (chemins de fer, électricité, télécoms) justifiait l'existence de monopoles publics naturels. Toutefois, sous l'effet de l'intégration européenne et des principes de libre concurrence, l'État a engagé des politiques de dérégulation (abaissement ou suppression des barrières réglementaires protégeant le monopole). L'État sépare désormais la gestion de l'infrastructure (réseau ferroviaire ou électrique restant public) de l'exploitation commerciale ouverte à de multiples opérateurs privés, se transformant ainsi en régulateur de marché (via des autorités indépendantes telles que l'ARCEP ou l'ART)."
   ]
  },
  {
   "type": "p",
   "text": "B. Relance dialoguée (Débat flash en classe) : « L'ouverture à la concurrence d'un monopole public historique (comme le transport ferroviaire ou les télécommunications) fait-elle disparaître tout rôle de l'État dans ce secteur ? »"
  },
  {
   "type": "p",
   "text": "C. Questions de vérification de la trace écrite (Temps 3)"
  },
  {
   "type": "h3",
   "text": "Question 3.1 : Quel critère juridique et économique permet de distinguer une entreprise publique d'une entreprise privée ?"
  },
  {
   "type": "h3",
   "text": "Question 3.2 : En quoi consiste le processus de dérégulation et quelle autorité internationale l'a principalement impulsé en France ?"
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Synthèse « Fonctions de Musgrave & Budget public »"
  },
  {
   "type": "h4",
   "text": "Synthèse « Fonctions de Musgrave & Budget public » (Grille opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Tableau A : Modèles doctrinaux et fonctions économiques de l'État Modèle étatique Objectifs et doctrine Modalités d'action / Exemples État-gendarme (Libéralisme) Garantir l'ordre et laisser agir le marché libre sans entrave réglementaire. 3 fonctions régaliennes : police, justice, armée nationale. Allocation (Musgrave) Remédier aux défaillances de marché et fournir les biens publics purs. Biens non rivaux et non exclusifs : éclairage public, routes, réseau de digues maritimes. Redistribution (Musgrave) Réduire les inégalités économiques et mutualiser les risques sociaux de l'existence. Prestations sociales (RSA, chômage, retraites), impôt progressif et santé publique gratuite. Régulation (Musgrave) Stabiliser l'activité économique et corriger les déséquilibres conjoncturels. Plan de relance, amortisseurs budgétaires, contrôle prudentiel et encadrement des prix."
  },
  {
   "type": "p",
   "text": "Tableau B : Grandeurs budgétaires et statuts d'entreprises Grandeur / Statut Nature économique Définition et impact opérationnel Prélèvements obligatoires Flux de recettes Impôts, taxes et cotisations sociales perçus sans contrepartie immédiate (taux = PO / PIB). Déficit public Flux annuel négatif Excédent annuel des dépenses sur les recettes publiques comblé par de nouveaux emprunts. Dette publique Stock cumulé Cumul historique des emprunts publics restant dus ; génère la « charge de la dette ». Entreprise publique Statut de production Plus de 50 % du capital public ; missions stratégiques de service public (ex. RATP). Dérégulation Politique structurelle Suppression des barrières légales de monopole et ouverture à la concurrence privée."
  },
  {
   "type": "p",
   "text": "Pièges fréquents à éviter à l'écrit du Bac :"
  },
  {
   "type": "h3",
   "text": "Ne pas confondre déficit et dette : Le déficit est un flux mesuré sur 12 mois (dépenses > recettes de l'année). La dette est le stock cumulé de tous les emprunts non encore remboursés. Baisser le déficit ne baisse pas la dette : tant que le déficit est positif, la dette continue d'augmenter !"
  },
  {
   "type": "h3",
   "text": "Ne pas confondre prélèvements obligatoires et impôts : Les prélèvements obligatoires regroupent les impôts ET les cotisations sociales. Les cotisations ouvrent un droit direct à protection sociale, contrairement à l'impôt."
  },
  {
   "type": "h3",
   "text": "Ne pas confondre libéralisme et absence de règles : Même dans l'État-gendarme libéral, l'État est indispensable pour garantir la justice, l'ordre public et le droit contractuel qui rendent les échanges possibles."
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "h3",
   "text": "Les fondements de l'intervention de l'État : de l'État-gendarme à l'État-providence : opposition doctrinale libéralisme vs interventionnisme et les trois fonctions de Richard Musgrave (allocation, redistribution, régulation)."
  },
  {
   "type": "h3",
   "text": "Le financement de l'action publique et les équilibres budgétaires : dépenses publiques, prélèvements obligatoires, dynamique du déficit public (flux) et de la dette publique (stock)."
  },
  {
   "type": "h3",
   "text": "L'État producteur et régulateur de marché : statuts des entreprises (publiques, semi-publiques, privées), logique des monopoles naturels et dérégulation sous impulsion européenne."
  },
  {
   "type": "h4",
   "text": "Lexique économique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "État-gendarme : Modèle libéral classique limitant le rôle de l'État à ses trois fonctions régaliennes (police, justice, défense nationale).",
    "État-providence : Conception élargie confiant à l'État la protection sociale contre les risques de la vie et la régulation macroéconomique.",
    "Biens publics purs : Biens caractérisés par la non-rivalité de consommation et la non-excluabilité par les prix, justifiant l'allocation publique.",
    "Prélèvements obligatoires : Ensemble des impôts, taxes et cotisations sociales perçus sans contrepartie directe par les administrations publiques.",
    "Déficit public : Solde négatif annuel entre les dépenses publiques et les recettes publiques (grandeur de flux).",
    "Dette publique : Montant cumulé total de l'ensemble des emprunts contractés par l'État et non encore remboursés (grandeur de stock).",
    "Dérégulation : Suppression progressive des réglementations juridiques protégeant un marché afin de l'ouvrir à la libre concurrence."
   ]
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "p",
   "text": "Exercice 1 : Maîtrise du vocabulaire économique Reliez chaque concept économique à sa définition ou implication exacte :"
  },
  {
   "type": "ul",
   "items": [
    "A. Prélèvements obligatoires : ....................................................................................",
    "B. Dérégulation : ....................................................................................",
    "C. Entreprise publique : ....................................................................................",
    "D. Déficit public : ...................................................................................."
   ]
  },
  {
   "type": "h3",
   "text": "Situation financière où les prélèvements obligatoires et recettes sont insuffisants pour couvrir les dépenses publiques d'une année."
  },
  {
   "type": "h3",
   "text": "Ensemble des impôts, taxes et cotisations sociales perçus par les administrations publiques."
  },
  {
   "type": "h3",
   "text": "Organisation dont la majorité ou la totalité du capital est détenue par l'État, lui permettant d'intervenir sur le marché."
  },
  {
   "type": "h3",
   "text": "Processus par lequel l'État réduit les règles encadrant un secteur d'activité pour l'ouvrir à la concurrence."
  },
  {
   "type": "p",
   "text": "Étude de cas globale : La transformation de la SNCF Historiquement, la SNCF (Société Nationale des Chemins de fer Français) a été constituée comme un monopole public géré par l'État pour assurer le transport ferroviaire sur l'ensemble du territoire national. Pendant des décennies, elle n'avait aucun concurrent en France. Cependant, face aux directives européennes visant à unifier le marché intérieur, l'État a été soumis à des choix de réglementation ou de dérégulation. Ce monopole public a donc connu une ouverture progressive à la concurrence. Aujourd'hui, des compagnies privées ou étrangères (comme Trenitalia ou Renfe) peuvent proposer des offres de transport sur le réseau français. Parallèlement, l'État continue de subventionner massivement les infrastructures ferroviaires, ce qui pèse lourdement sur les dépenses publiques. Questions sur l'étude de cas (Méthode argumentaire CEI : Constater, Expliquer, Illustrer) :"
  },
  {
   "type": "h3",
   "text": "Question 1 : Qualifiez le statut historique de la SNCF tel qu'il est présenté dans l'énoncé et précisez l'objectif initial de ce type d'organisation étatique."
  },
  {
   "type": "h3",
   "text": "Question 2 : Repérez et expliquez le phénomène économique (cité dans le cours) qui a contraint la SNCF à faire évoluer son modèle de fonctionnement face à des concurrents comme Trenitalia."
  },
  {
   "type": "h3",
   "text": "Question 3 : Montrez en quoi le maintien des subventions aux infrastructures ferroviaires illustre une des fonctions de l'État-providence, tout en posant un risque pour l'équilibre budgétaire (déficit et dette)."
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Sujet d'évaluation court (Noté sur 10 points) : Dans le cadre d'un débat télévisé, un économiste libéral affirme : \"L'État français intervient trop. Ses fonctions doivent se limiter à l'État-gendarme. Son interventionnisme excessif étouffe l'économie sous le poids des prélèvements obligatoires et met en péril notre avenir à cause d'une dette publique incontrôlable.\" À partir de vos connaissances du cours et de la méthode argumentaire (Constater, Expliquer, Illustrer), rédigez une réponse structurée (environ 15-20 lignes) pour nuancer cette affirmation. Barème officiel d'évaluation (10 points) :"
  },
  {
   "type": "h3",
   "text": "Partie 1 (3 points) : Définition et comparaison rigoureuse des notions d'État-gendarme et d'État-providence."
  },
  {
   "type": "h3",
   "text": "Partie 2 (3 points) : Explication précise du mécanisme de formation du déficit public (flux) menant à la dette publique (stock cumulé) et à sa charge."
  },
  {
   "type": "h3",
   "text": "Partie 3 (4 points) : Démonstration argumentée et illustrée de l'utilité économique et sociale du maintien d'un État-providence (fonctions de Musgrave, correction des défaillances de marché, cohésion sociale)."
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : Les recettes fiscales correspondent aux prélèvements obligatoires versés sans contrepartie directe immédiate (impôts sur le revenu et les sociétés, taxes comme la TVA ou les taxes sur les carburants, cotisations sociales). Les recettes non fiscales proviennent notamment du patrimoine et du portefeuille industriel de l'État : dividendes versés par les entreprises publiques ou semi-publiques (secteurs des transports ou de l'énergie) et produits éventuels de cessions de participations."
  },
  {
   "type": "h3",
   "text": "Question 2 : Le déficit public est un flux annuel négatif (dépenses publiques supérieures aux recettes sur 12 mois) que l'État comble en empruntant sur les marchés financiers. La dette publique est le stock cumulé de tous ces emprunts passés non remboursés : son gonflement accroît la charge annuelle des intérêts (charge de la dette), ce qui ampute le budget disponible pour financer les fonctions d'allocation, de redistribution et de régulation de l'État-providence."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé — Relances dialoguées & Questions de cours (Temps 1, 2 et 3)"
    },
    {
     "type": "ul",
     "items": [
      "Relance Temps 1 (Phare maritime / Éclairage public) : Une entreprise privée ne peut pas rentabiliser un phare ou l'éclairage public en raison du principe de non-excluabilité (on ne peut empêcher un navire ou un passant d'utiliser la lumière) et de non-rivalité. Les individus refuseraient de payer en adoptant un comportement de passager clandestin. Seul l'État, par sa fonction d'allocation et le prélèvement obligatoire, peut financer ce service d'intérêt général.",
      "Trace écrite Temps 1 : 1.1 Fonctions régaliennes : police (sécurité intérieure), justice (application des lois et protection des droits), armée (défense extérieure). 1.2 Musgrave : Allocation (production et financement des biens publics purs), Redistribution (réduction des inégalités via transferts et prélèvements), Régulation/Stabilisation (politiques budgétaires pour amortir les chocs économiques).",
      "Relance Temps 2 (Paradoxe déficit à 3 % et dette) : Non, la dette ne diminue pas ! Un déficit public à 3 % signifie que l'État dépense toujours plus qu'il ne gagne au cours de l'année. Il continue donc à s'endetter de 3 % du PIB pour financer l'écart. La dette publique continue d'augmenter en montant absolu, mais à un rythme ralenti. Pour que la dette diminue, il faudrait un excédent budgétaire.",
      "Trace écrite Temps 2 : 2.1 Les cotisations sociales ouvrent des droits immédiats à des prestations contre les risques sociaux (chômage, retraite, maladie), alors que l'impôt finance le budget général sans contrepartie directe. 2.2 Le déficit est un flux mesuré sur une période budgétaire de 12 mois, tandis que la dette est un stock cumulé qui récapitule l'ensemble des créances passées non soldées.",
      "Relance Temps 3 (Fin du monopole et rôle de l'État) : Non, l'État ne disparaît absolument pas. Il change simplement de rôle : il passe d'opérateur économique direct à régulateur de marché. Il s'assure via des autorités administratives (ART, ARCEP) du respect des règles de concurrence équitables, conserve la propriété et le contrôle du réseau d'infrastructure, et garantit les obligations de service public universel.",
      "Trace écrite Temps 3 : 3.1 Une entreprise publique a une majorité ou totalité de capital détenu par la puissance publique (au moins 50 %), tandis que l'entreprise privée est détenue à 100 % par des investisseurs privés. 3.2 La dérégulation est la levée des barrières juridiques qui interdisaient l'accès des concurrents privés à un marché, impulsée au niveau communautaire par les directives de l'Union européenne."
     ]
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 — Vocabulaire et Étude de cas SNCF"
    },
    {
     "type": "p",
     "text": "Exercice 1 : A -> 2 (Ensemble des impôts, taxes et cotisations sociales) ; B -> 4 (Processus par lequel l'État réduit les règles pour ouvrir à la concurrence) ; C -> 3 (Organisation dont le capital est détenu par l'État pour intervenir sur le marché) ; D -> 1 (Situation financière où les recettes sont insuffisantes pour couvrir les dépenses d'une année). Étude de cas SNCF :"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : La SNCF était un monopole public d'État. L'objectif initial était de garantir l'aménagement équilibré du territoire, la sécurité des liaisons et un service public accessible à tous sans recherche exclusive de rentabilité immédiate."
  },
  {
   "type": "h3",
   "text": "Question 2 : Il s'agit de la dérégulation et de l'ouverture à la concurrence imposées par les directives de l'Union européenne. Cette politique supprime le monopole d'exploitation commercial pour permettre à de nouveaux entrants (comme Trenitalia) d'offrir leurs services sur le réseau."
  },
  {
   "type": "h3",
   "text": "Question 3 : Le financement des voies ferrées relève de la fonction d'allocation (bien d'infrastructure nécessaire à la collectivité et à la transition écologique). Cependant, ces subventions représentent d'importantes dépenses publiques qui, si elles ne sont pas compensées par des recettes suffisantes, aggravent le déficit public annuel et alourdissent la dette publique."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Section 5 — Réponse argumentée sur 10 points"
    },
    {
     "type": "p",
     "text": "Éléments de réponse rédigée type Bac : L'affirmation selon laquelle l'État devrait se limiter à ses fonctions régaliennes d'État-gendarme doit être fortement nuancée. Si l'État-gendarme garantit le cadre indispensable aux échanges économiques (police, justice, défense), limiter son action à ce strict minimum ignorerait les nombreuses défaillances du marché concurrentiel. Certes, un interventionnisme public excessif peut générer des déficits publics chroniques (lorsque les dépenses annuelles excèdent les prélèvements obligatoires), qui s'accumulent pour former une dette publique substantielle grevant les marges de manœuvre budgétaires par le paiement de la charge de la dette. Néanmoins, l'État-providence remplit des missions économiques et sociales irremplaçables formalisées par Richard Musgrave. D'abord, la fonction d'allocation permet de financer des biens publics purs essentiels (infrastructures, éclairage, formation) que des investisseurs privés délaisseraient faute de rentabilité commerciale directe. Ensuite, la fonction de redistribution corrige les inégalités excessives générées par le marché à travers les prélèvements et les prestations sociales, assurant ainsi la cohésion sociale et soutenant le pouvoir d'achat populaire. Enfin, la régulation macroéconomique amortit les chocs et les récessions (comme lors des crises sanitaires ou financières). Ainsi, le véritable enjeu n'est pas de supprimer l'État-providence, mais de rationaliser l'efficacité de la dépense publique et de moderniser ses modes d'action (notamment en devenant un régulateur efficace sur les marchés dérégulés) tout en préservant la justice sociale."
    }
   ]
  }
 ]
};

window.COURSE_SOURCES["tstmg-eco"].ch02 = {
 "titre": "Défaillances des marchés et défaillances de l'État (Asymétries d'information, externalités, biens publics/communs et limites de l'action publique",
 "theme": "Thème 6 : Comment l'État peut-il intervenir dans l'économie ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Cours magistral structuré (formalisation pas à pas en 3 séquences balisées : asymétries d'information & concurrence imparfaite ➔ externalités, biens publics & biens communs ➔ défaillances de l'État, avec point de vigilance et application immédiate avant chaque passage de bloc). Livrable de synthèse finale : Matrice « Défaillances du marché & Corrections publiques »."
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 6 : Comment l'État peut-il intervenir dans l'économie ? Notions obligatoires : Allocation optimale des ressources, défaillances de marché (market failures), asymétries d'information (sélection adverse / anti-sélection avant contrat, aléa moral / risque moral après contrat), concurrence imparfaite (monopole, oligopole, cartel / entente illicite), externalités négatives et positives (principe pollueur-payeur, internalisation, écotaxes, quotas, subventions, brevets), biens publics purs (non-rivalité et non-excluabilité, phénomène du passager clandestin / free rider), biens communs (non-excluabilité et rivalité, tragédie des biens communs), défaillances de l'État (government failures : déficit d'information, lourdeur bureaucratique, désincitations fiscales, capture du régulateur / choix publics, endettement excessif). Capacités attendues : Expliquer pourquoi le marché échoue à allouer efficacement les ressources face aux défaillances de marché ; associer à chaque défaillance les instruments publics de correction adaptés ; identifier et analyser les limites et défaillances propres à l'intervention de l'État selon la démarche d'argumentation économique (Constater, Expliquer, Illustrer)."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "h3",
   "text": "Que se passe-t-il sur un marché si le vendeur cache volontairement un défaut majeur sur le produit qu'il vend ?"
  },
  {
   "type": "h3",
   "text": "Pourquoi une entreprise privée ne financerait-elle pas la construction d'un phare en pleine mer ou de l'éclairage public dans une rue ?"
  },
  {
   "type": "h3",
   "text": "Le rejet de produits toxiques dans une rivière par une usine a-t-il un coût pour l'entreprise ? A-t-il un coût pour la société ?"
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Cartels, oligopoles et biens communs : quand le marché échoue »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : La théorie libérale suppose qu'un marché concurrentiel alloue spontanément les ressources de façon optimale. En pratique, l'Autorité de la concurrence sanctionne régulièrement des ententes secrètes sur les prix (cartels dans l'agroalimentaire, le transport ou l'électroménager), tandis que la surpêche épuise les réserves marines et que les rejets de gaz à effet de serre génèrent des coûts collectifs non intégrés aux prix de vente. Face à ces défaillances, la puissance publique intervient par la réglementation, les taxes ou les sanctions. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Monopoles et oligopoles — Dessine-moi l'éco (03:36)",
    "Consigne : Identifiez au fil de la vidéo pourquoi l'absence de concurrence pénalise les consommateurs et quels outils les autorités publiques mobilisent pour rétablir le fonctionnement du marché."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Repérage & Qualification) : À partir de la vidéo, expliquez en quoi les situations de monopole, d'oligopole ou de cartel constituent une défaillance du marché au détriment des consommateurs."
  },
  {
   "type": "h3",
   "text": "Question 2 (Mécanisme & Régulation) : Montrez pourquoi la recherche de l'intérêt individuel conduit aussi à dégrader des biens communs ou l'environnement (externalités négatives), rendant indispensable l'intervention correctrice de l'État."
  },
  {
   "type": "h3",
   "text": "Cours magistral structuré"
  },
  {
   "type": "h4",
   "text": "Séquence 1 — Les défaillances liées à l'information et à la structure du marché (Asymétries d'information & concurrence imparfaite)"
  },
  {
   "type": "p",
   "text": "A. Exposé structuré : Dans le modèle théorique de concurrence pure et parfaite (CPP), la transparence et l'atomicité garantissent une allocation optimale des ressources. En réalité, deux défaillances majeures bloquent ce mécanisme :"
  },
  {
   "type": "h3",
   "text": "Les asymétries d'information : Une partie dispose d'informations déterminantes que l'autre ignore. Elle prend deux formes :"
  },
  {
   "type": "ul",
   "items": [
    "La sélection adverse (anti-sélection) : Asymétrie ex ante (avant signature). Incapable d'évaluer la qualité du bien (ex. : marché des voitures d'occasion théorisé par Akerlof), l'acheteur offre un prix moyen, poussant les vendeurs de biens de qualité à quitter le marché. Cela peut entraîner l'effondrement du marché.",
    "L'aléa moral (risque moral) : Asymétrie ex post (après signature). La partie non surveillée modifie son comportement à son avantage et au détriment de l'autre (ex. : conducteur assuré tous risques devenant imprudent, banques prenant des risques démesurés)."
   ]
  },
  {
   "type": "p",
   "text": "Réponses publiques : Obligations légales d'information (contrôle technique obligatoire, devis précontractuel, affichage Nutri-Score), labels officiels de qualité (AOP, Label Rouge) et régulation indépendante par l'Autorité des Marchés Financiers (AMF)."
  },
  {
   "type": "h3",
   "text": "La concurrence imparfaite : Rupture de l'atomicité par la formation de structures concentrées : monopoles (offreur unique) et oligopoles (quelques offreurs). Ces entreprises acquièrent un fort pouvoir de marché (price makers), conduisant à des prix excessifs ou à des cartels (ententes illicites sur les prix ou les quotas)."
  },
  {
   "type": "p",
   "text": "Réponses publiques : Politique de concurrence menée par l'Autorité de la concurrence et la Commission européenne (contrôle préventif des fusions-acquisitions, lourdes sanctions financières contre les ententes et abus de position dominante)."
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : Ne confondez jamais sélection adverse et aléa moral ! La sélection adverse se produit AVANT la conclusion du contrat (caractéristique cachée du produit ou de la personne). L'aléa moral se produit APRÈS la signature du contrat (comportement caché ou non contrôlable de l'agent)."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 1 :",
   "items": []
  },
  {
   "type": "h3",
   "text": "Une compagnie d'assurance santé constate que ses assurés consultent deux fois plus de médecins depuis qu'ils bénéficient d'une prise en charge intégrale à 100 %. Qualifiez précisément cette situation et justifiez votre réponse."
  },
  {
   "type": "h3",
   "text": "Pourquoi l'obligation légale du contrôle technique automobile protège-t-elle le fonctionnement efficace du marché ?"
  },
  {
   "type": "h4",
   "text": "Séquence 2 — Externalités, biens publics et biens communs (Défaillances d'internalisation et d'exclusion)"
  },
  {
   "type": "p",
   "text": "A. Exposé structuré :"
  },
  {
   "type": "h3",
   "text": "Les externalités : Effets de l'activité d'un agent sur le bien-être d'un tiers sans contrepartie monétaire marchande."
  },
  {
   "type": "ul",
   "items": [
    "Externalités négatives : Le coût social excède le coût privé (ex. : pollution industrielle, rejets de CO2). Le marché surproduit le bien néfaste. L'État intervient selon le principe pollueur-payeur par des écotaxes (taxe carbone), des normes d'émission ou des marchés de quotas pour internaliser ces coûts.",
    "Externalités positives : Le bénéfice social dépasse le rendement privé (ex. : recherche médicale, formation professionnelle). Le marché sous-produit ce bien utile. L'État soutient ces activités par des subventions, le crédit d'impôt recherche et des brevets."
   ]
  },
  {
   "type": "h3",
   "text": "Les biens publics purs : Biens caractérisés par la non-rivalité (la consommation d'un agent ne diminue pas celle des autres) et la non-excluabilité (impossible d'empêcher quelqu'un d'en bénéficier). Cette situation génère le comportement de passager clandestin (free rider) : personne n'est prêt à payer spontanément, rendant l'offre privée déficitaire. L'État en assure le financement direct via l'impôt (défense nationale, éclairage public, phares maritimes)."
  },
  {
   "type": "h3",
   "text": "Les biens communs : Biens caractérisés par la non-excluabilité (accès ouvert à tous) mais une forte rivalité (chaque unité consommée prive autrui). Livrés au libre marché, ils sont menacés d'épuisement rapide (« tragédie des biens communs » de Garrett Hardin). L'État met en place des quotas d'exploitation (quotas de pêche), des permis et des réserves protégées."
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : Attention à la rivalité ! Un bien public et un bien commun sont tous deux NON-EXCLUABLES. La différence essentielle réside dans la rivalité : un bien public est NON-RIVAL (l'éclairage public ne s'épuise pas quand vous l'utilisez), tandis qu'un bien commun est RIVAL (chaque poisson pêché en mer diminue le stock disponible pour les autres)."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 2 :",
   "items": []
  },
  {
   "type": "h3",
   "text": "Pourquoi une entreprise privée ne peut-elle pas exploiter commercialement un phare maritime le long d'une côte dangereuse ?"
  },
  {
   "type": "h3",
   "text": "Distinguez la nature économique d'une nappe phréatique d'eau douce de celle de la défense nationale."
  },
  {
   "type": "h4",
   "text": "Séquence 3 — Les limites de l'action publique : les défaillances de l'État (Government failures)"
  },
  {
   "type": "p",
   "text": "A. Exposé structuré : L'intervention publique n'est pas exempte d'imperfections. On parle de défaillance de l'État lorsque l'action publique engendre des inefficacités ou des coûts supérieurs à ceux qu'elle cherchait à corriger :"
  },
  {
   "type": "ul",
   "items": [
    "Déficit d'information et complexité bureaucratique : L'État ne dispose pas de toutes les informations pour fixer le niveau parfait d'une taxe ou d'une subvention. La lourdeur administrative génère d'importants coûts de gestion.",
    "Désincitations économiques et fiscales : Une fiscalité trop lourde ou des aides mal ciblées peuvent décourager le travail et l'investissement (trappes à inactivité, courbe de Laffer).",
    "Capture du régulateur et théorie des choix publics (Public Choice) : Les décideurs publics peuvent privilégier leurs propres intérêts électoraux ou être influencés par des groupes d'intérêt (lobbys) au détriment du bien commun.",
    "Endettement public excessif : Le recours systématique aux déficits budgétaires reporte la charge de la dette sur les générations futures et réduit les marges de manœuvre futures."
   ]
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : L'existence de défaillances de l'État ne remet pas en cause la légitimité fondamentale de l'action publique. Elle exige simplement que chaque politique publique fasse l'objet d'une évaluation rigoureuse de ses coûts administratifs et de ses effets secondaires indésirables."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 3 :",
   "items": []
  },
  {
   "type": "h3",
   "text": "Citez un exemple où la réglementation publique engendre des coûts de gestion disproportionnés pour les usagers ou les entreprises."
  },
  {
   "type": "h3",
   "text": "Comment la théorie des choix publics explique-t-elle que certaines décisions gouvernementales favorisent des intérêts particuliers plutôt que l'intérêt général ?"
  },
  {
   "type": "h3",
   "text": "Synthèse structurée"
  },
  {
   "type": "h4",
   "text": "Matrice « Défaillances du marché & Corrections publiques » (Synthèse opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Défaillance identifiée Mécanisme de blocage Instruments de correction publique Sélection adverse (ex ante) Information asymétrique sur la qualité cachée ➔ retraits des bons produits ➔ risque d'effondrement du marché. Obligations légales d'information (contrôles techniques, étiquetage Nutri-Score, devis), labels officiels (AOP, AB). Aléa moral (ex post) Comportement opportuniste non observable après contrat (prise de risque excessive). Réglementation prudentielle (AMF, ratios bancaires), franchises d'assurance, contrôles d'activité. Concurrence imparfaite Pouvoir de marché des monopoles et oligopoles ➔ prix élevés, rationnement, cartels illicites. Politique de la concurrence (Autorité de la concurrence) : contrôle des fusions, sanctions des ententes et abus. Externalités négatives Coût social > Coût privé ➔ surproduction de biens polluants sans indemnisation des tiers. Principe pollueur-payeur : taxes environnementales (taxe carbone), quotas d'émission échangeables, normes. Externalités positives Bénéfice social > Bénéfice privé ➔ sous-production par le marché privé des activités utiles. Subventions publiques, crédits d'impôt (CIR), financements directs, brevets et propriété intellectuelle. Biens publics purs Non-rivalité et non-excluabilité ➔ comportement de passager clandestin ➔ rentabilité privée impossible. Prise en charge et production directe par la puissance publique, financement solidaire par l'impôt. Biens communs Non-excluabilité et forte rivalité ➔ surexploitation et risque de disparition (« tragédie des biens communs »). Quotas stricts d'exploitation (pêche), permis d'usage, création de parcs et réserves naturelles. Pièges fréquents à éviter à l'écrit du Bac : Ne confondez pas bien public et service public (l'éclairage public est un bien public en raison de ses propriétés techniques de non-rivalité et non-excluabilité, tandis qu'une entreprise ferroviaire délivre un service public mais un bien privatif excluable par le billet). Ne confondez pas non plus la taxe pigouvienne (qui corrige une externalité) avec une taxe de rendement budgétaire destinée à financer l'État."
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "ul",
   "items": [
    "I. L'incapacité du marché à informer et réguler : Asymétries d'information et concurrence imparfaite",
    "II. La gestion des externalités, des biens publics et des biens communs : Déficits d'internalisation et de tarification",
    "III. Les solutions de l'État et ses propres limites : Outils d'intervention et défaillances publiques"
   ]
  },
  {
   "type": "h4",
   "text": "Lexique économique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "Asymétrie d'information : Situation d'échange où l'un des agents dispose de plus d'informations déterminantes que l'autre.",
    "Sélection adverse : Asymétrie préalable au contrat menant à l'éviction des biens de bonne qualité.",
    "Aléa moral : Modification opportuniste du comportement après la conclusion du contrat.",
    "Externalité : Conséquence involontaire de l'action d'un agent sur autrui sans transaction financière.",
    "Passager clandestin : Agent profitant d'un avantage collectif sans en payer le coût.",
    "Défaillance de l'État : Situation où l'action publique produit des inefficacités ou des effets pervers pires que la défaillance initiale de marché."
   ]
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "p",
   "text": "Exercice 1 : Qualification économique Reliez chaque situation à la défaillance de marché correspondante."
  },
  {
   "type": "ul",
   "items": [
    "A. Asymétrie d'information",
    "B. Bien public",
    "C. Externalité négative",
    "D. Bien commun"
   ]
  },
  {
   "type": "h3",
   "text": "Les bancs de thons rouges en Méditerranée, menacés de disparition par les navires de pêche. (....)"
  },
  {
   "type": "h3",
   "text": "La pollution sonore générée par un aéroport riverain de zones résidentielles. (....)"
  },
  {
   "type": "h3",
   "text": "Le vendeur d'un véhicule d'occasion qui masque un défaut du moteur à l'acheteur. (....)"
  },
  {
   "type": "h3",
   "text": "Un parc municipal ouvert et gratuit, entretenu pour la promenade des citoyens. (....)"
  },
  {
   "type": "p",
   "text": "Étude de cas globale : La vignette Crit'Air et la qualité de l'air La pollution atmosphérique urbaine est causée en grande partie par le trafic routier. Chaque conducteur, en utilisant son véhicule thermique, rejette des particules fines qui détériorent la santé respiratoire des citoyens. Face à cette situation où les agents économiques ne prennent pas en charge spontanément le coût de cette pollution, l'État français a mis en place la vignette \"Crit'Air\". Ce système permet de classer les véhicules selon leur niveau d'émission. Lors des pics de pollution, seuls les véhicules les moins polluants (vignettes 0 à 2) sont autorisés à circuler dans les grandes agglomérations."
  },
  {
   "type": "h3",
   "text": "Identifiez et qualifiez précisément la défaillance de marché illustrée par la pollution automobile."
  },
  {
   "type": "h3",
   "text": "Montrez que le système de la vignette Crit'Air est une solution étatique visant à corriger cette défaillance. Sur quoi l'État agit-il pour limiter cette situation ?"
  },
  {
   "type": "h3",
   "text": "Si la procédure d'obtention de la vignette était si complexe et coûteuse qu'elle décourageait les conducteurs, de quelle notion économique parlerait-on concernant l'intervention de l'État ?"
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Sujet d'évaluation argumentée : Un maire décide de ne plus financer l'éclairage public de sa commune, affirmant que des entreprises privées s'en chargeront et feront payer les passants. En mobilisant impérativement les notions de bien public, d'allocation efficace des ressources, de défaillances des marchés et de défaillances de l'État, rédigez une réponse structurée (environ 15 lignes) démontrant pourquoi le marché privé ne prendra pas en charge cet éclairage et justifiant la légitimité de l'action publique tout en précisant ses conditions d'efficacité. Barème officiel d'évaluation (Sur 10 points) :"
  },
  {
   "type": "h3",
   "text": "Définition et qualification technique du bien public (non-rivalité, non-excluabilité) : 3 points."
  },
  {
   "type": "h3",
   "text": "Explication du blocage marchand (passager clandestin, rentabilité impossible) : 3 points."
  },
  {
   "type": "h3",
   "text": "Justification du financement public et prise en compte des défaillances de l'État : 3 points."
  },
  {
   "type": "h3",
   "text": "Qualité de la rédaction économique et rigueur argumentative (Constater, Expliquer, Illustrer) : 1 point."
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : En situation de monopole ou d'oligopole avec entente (cartel), les offreurs détiennent un pouvoir de marché : affranchis de la pression concurrentielle, ils peuvent fixer des prix artificiellement élevés, restreindre les quantités offertes ou freiner l'innovation, ce qui réduit le pouvoir d'achat et le bien-être des consommateurs."
  },
  {
   "type": "h3",
   "text": "Question 2 : Face à un bien commun (rival mais non excluable, comme les stocks de poissons) ou à la pollution (externalité négative), chaque acteur privé maximise son gain immédiat sans payer le coût écologique imposé à la collectivité. Le mécanisme des prix étant aveugle à ces dommages sociaux, l'État et les autorités de régulation doivent intervenir (sanctions antitrust, quotas, écotaxes suivant le principe pollueur-payeur)."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Applications immédiates des Séquences 1, 2 et 3"
    },
    {
     "type": "h4",
     "text": "Séquence 1 (Q1) : Il s'agit d'un aléa moral. Le contrat d'assurance étant conclu, l'assuré modifie son comportement car il ne supporte plus le coût financier direct de ses actes médicaux."
    },
    {
     "type": "h4",
     "text": "Séquence 1 (Q2) : Il réduit l'asymétrie d'information (sélection adverse) en certifiant l'état mécanique réel du véhicule, ce qui restaure la confiance entre acheteur et vendeur et empêche l'éviction des bons véhicules."
    },
    {
     "type": "h4",
     "text": "Séquence 2 (Q1) : Le phare est un bien public pur : la lumière est non-rivale et non-excluable. Comme il est impossible d'exclure un navire qui refuserait de payer, chacun adopte la posture du passager clandestin. Aucun modèle marchand privé ne peut donc être rentable."
    },
    {
     "type": "h4",
     "text": "Séquence 2 (Q2) : La nappe phréatique est un bien commun (non-excluable mais rivale : l'eau pompée n'est plus disponible pour autrui). La défense nationale est un bien public pur (non-rivale et non-excluable)."
    },
    {
     "type": "h4",
     "text": "Séquence 3 (Q1) : La complexité des démarches administratives pour obtenir une aide ou un permis environnemental peut engendrer des coûts bureaucratiques supérieurs au montant de l'aide."
    },
    {
     "type": "h4",
     "text": "Séquence 3 (Q2) : La théorie des choix publics montre que des groupes d'intérêt bien organisés (lobbys) exercent des pressions efficaces sur les décideurs politiques, obtenant des réglementations protectrices de rentes privées contraires à l'intérêt général."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 — Exercice 1 & Étude de cas Crit'Air"
    },
    {
     "type": "p",
     "text": "Exercice 1 : Thons rouges = Bien commun (D) ; Pollution sonore aéroport = Externalité négative (C) ; Véhicule d'occasion = Asymétrie d'information (A) ; Parc municipal = Bien public (B). Étude de cas (Q1) : Externalité négative. Les automobilistes polluent l'air sans payer le coût sanitaire infligé à la collectivité. Étude de cas (Q2) : L'État utilise la réglementation et l'interdiction ciblée pour réduire les émissions des véhicules les plus polluants et forcer l'internalisation des coûts écologiques. Étude de cas (Q3) : On parlerait d'une défaillance de l'État (lourdeur bureaucratique et inefficacité de la mise en œuvre administrative)."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 5 — Sujet d'évaluation argumentée Éclairage public (10 points)"
    },
    {
     "type": "p",
     "text": "L'éclairage public présente les caractéristiques d'un bien public pur au sens économique. D'une part, il est non-rival : le fait qu'un piéton profite de la lumière dans une rue ne diminue en rien la quantité de lumière disponible pour un autre passant. D'autre part, il est rigoureusement non-excluable : il est matériellement et techniquement impossible d'interdire l'accès à la lumière d'un lampadaire à un passant qui refuserait de payer son utilisation. En conséquence, chaque usager est incité rationnellement à se comporter en « passager clandestin » (free rider), attendant que les autres paient tout en profitant gratuitement de l'éclairage. Aucune entreprise privée à but lucratif ne peut mettre en place un modèle économique rentable pour faire payer ce service : le marché est donc totalement défaillant et incapable d'allouer les ressources nécessaires. L'intervention de la puissance publique municipale est dès lors indispensable pour financer et assurer la production de ce bien via les prélèvements obligatoires locaux. Néanmoins, pour prévenir les défaillances de l'État (dépenses d'éclairage superflues au milieu de la nuit, gaspillage d'énergie et endettement excessif), la commune doit optimiser sa gestion en installant des capteurs intelligents ou des lampes LED afin de garantir une gestion rigoureuse des deniers publics."
    }
   ]
  }
 ]
};

window.COURSE_SOURCES["tstmg-eco"].ch03 = {
 "titre": "Les politiques économiques de l'État et de l'Europe (Politiques conjoncturelles, offre/demande, structurelles et cadre européen",
 "theme": "Thème 6 : Comment l'État peut-il intervenir dans l'économie ?",
 "blocs": [
  {
   "type": "p",
   "text": "Accès direct fiche cours : Ouvrir la fiche sur iPhone / iPad"
  },
  {
   "type": "p",
   "text": "Dispositif pédagogique : Cours magistral structuré (formalisation pas à pas en 3 séquences balisées : cycles économiques, carré magique de Kaldor & politiques conjoncturelles ➔ politiques d'offre, politiques de demande & politiques structurelles ➔ architecture européenne BCE & Pacte de stabilité, avec point de vigilance et application immédiate avant chaque passage de bloc). Livrable de synthèse finale : Schéma « Politiques conjoncturelles/structurelles & Pacte UE »."
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 6 : Comment l'État peut-il intervenir dans l'économie ? Notions obligatoires : Fluctuations économiques et cycle économique (expansion, crise, récession, dépression), carré magique de Nicholas Kaldor (croissance, plein emploi, stabilité des prix, équilibre extérieur), politiques conjoncturelles contracycliques, politique budgétaire (relance / expansionniste vs rigueur / restrictive, effet multiplicateur), politique monétaire (taux d'intérêt directeurs, politique accommodante vs restrictive), politique de la demande (keynésienne) vs politique de l'offre (libérale/néoclassique), politiques structurelles (innovation/R&D, éducation/formation, transition écologique, politique de la concurrence), Union économique et monétaire : Banque Centrale Européenne (BCE indépendante, mandat prioritaire de stabilité des prix autour de 2 %), Pacte de stabilité et de croissance (déficit public < 3 % du PIB et dette publique < 60 % du PIB). Capacités attendues : Identifier les phases d'un cycle économique et les objectifs du carré magique de Kaldor ; distinguer politique budgétaire et politique monétaire, ainsi que politique d'offre, de demande et structurelle ; expliquer l'articulation entre souveraineté budgétaire nationale encadrée et politique monétaire unique européenne selon la démarche d'argumentation économique."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "h3",
   "text": "Avez-vous déjà entendu parler de l'inflation récemment ? Comment l'État a-t-il essayé de protéger le pouvoir d'achat ?"
  },
  {
   "type": "h3",
   "text": "À votre avis, qui décide de baisser ou d'augmenter les taux d'intérêt des crédits immobiliers en Europe ?"
  },
  {
   "type": "h3",
   "text": "Que signifie pour un pays européen le fait de dépasser la \"règle des 3 % de déficit\" ?"
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Bouclier budgétaire national face à la BCE et aux règles européennes »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Lors des chocs inflationnistes et énergétiques, l'État français a financé des mesures de soutien massif (bouclier tarifaire sur l'électricité avec EDF, aides au pouvoir d'achat), creusant son déficit budgétaire au-delà du plafond européen de 3 % du PIB. Simultanément, la Banque Centrale Européenne (BCE), institution indépendante chargée de contenir l'inflation autour de 2 %, a modulé ses taux d'intérêt directeurs dans l'ensemble de la zone euro, renchérissant le coût du crédit et de l'endettement public. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "• Support vidéo : Le rôle de la Banque Centrale Européenne face à la crise de la dette — Dessine-moi l'éco (03:46)",
    "• Consigne : Repérez dans la vidéo l'objectif prioritaire confié à la BCE, la raison de son indépendance politique et les règles encadrant le financement des États de la zone euro."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question A (Repérage & Qualification) : À partir de la vidéo, expliquez pourquoi un État de la zone euro ne peut pas ordonner à la BCE de créer de la monnaie pour financer directement son déficit budgétaire."
  },
  {
   "type": "h3",
   "text": "Question B (Mécanisme & Enjeux) : Quels risques économiques et quelles contraintes européennes (Pacte de stabilité et de croissance) apparaissent lorsqu'un État multiplie les déficits de relance en période de tension sur les taux d'intérêt ?"
  },
  {
   "type": "h3",
   "text": "Cours magistral structuré (3 séquences balisées)"
  },
  {
   "type": "h4",
   "text": "Séquence 1 — Les fluctuations économiques, le carré magique de Kaldor et les politiques conjoncturelles"
  },
  {
   "type": "p",
   "text": "L'activité économique n'évolue pas de manière linéaire : elle connaît des fluctuations économiques régulières s'organisant en cycle économique composé de 4 phases successives :"
  },
  {
   "type": "h3",
   "text": "L'expansion : accélération de la production et progression du PIB, hausse de l'emploi et recul du chômage, avec de possibles tensions inflationnistes sur les prix."
  },
  {
   "type": "h3",
   "text": "La crise économique : point de retournement brutal marquant l'inversion de la conjoncture où la dynamique d'expansion s'interrompt."
  },
  {
   "type": "h3",
   "text": "La récession : ralentissement prononcé du rythme de croissance ou baisse effective du PIB constatée sur au moins deux trimestres consécutifs."
  },
  {
   "type": "h3",
   "text": "La dépression : chute cumulative, profonde et durable de la production, de l'investissement et des prix (déflation), entraînant un sous-emploi massif."
  },
  {
   "type": "p",
   "text": "Face à ces déséquilibres, les pouvoirs publics cherchent à stabiliser l'économie en visant les quatre objectifs du carré magique de Nicholas Kaldor : une croissance économique soutenue, le plein emploi, la stabilité des prix et l'équilibre du solde commercial extérieur. Pour atteindre ces cibles à court terme (1 à 2 ans), l'État met en œuvre des politiques conjoncturelles contracycliques (visant à aller à contre-courant de la tendance spontanée du marché) grâce à deux instruments :"
  },
  {
   "type": "ul",
   "items": [
    "La politique budgétaire : manipulation des dépenses publiques et des prélèvements fiscaux. En phase de récession, une politique de relance (expansionniste) accroît la dépense ou baisse les impôts afin de dynamiser l'activité par l'effet multiplicateur. En phase de surchauffe ou d'inflation, une politique de rigueur (restrictive) freine la dépense pour assainir les finances.",
    "La politique monétaire : pilotage de la masse monétaire et du loyer de l'argent par les taux d'intérêt directeurs. Une politique accommodante (baisse des taux directeurs) rend le crédit bancaire bon marché pour stimuler l'investissement et la consommation. Une politique restrictive (hausse des taux directeurs) renchérit le crédit afin de juguler les tensions sur les prix."
   ]
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : Une politique est dite contracyclique car elle agit à l'inverse du cycle économique : elle relance (dépenses en hausse, taux en baisse) lorsque l'économie ralentit, et freine (rigueur budgétaire, taux en hausse) lorsque l'économie est en surchauffe ou en inflation."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 1 :",
   "items": []
  },
  {
   "type": "p",
   "text": "Q1 : À quel moment précis une économie entre-t-elle formellement en état de récession ? Q2 : Quelle mesure budgétaire contracyclique un gouvernement applique-t-il lors d'une flambée de l'inflation ?"
  },
  {
   "type": "h4",
   "text": "Séquence 2 — Politique de la demande, politique de l'offre et politiques structurelles"
  },
  {
   "type": "p",
   "text": "Pour agir sur le système productif, deux courants de pensée s'opposent sur les canaux de transmission prioritaires, complétés par des interventions de structure à long terme :"
  },
  {
   "type": "h3",
   "text": "La politique de la demande (d'inspiration keynésienne) : elle affirme que le niveau de l'emploi et de la production dépend de la demande globale effective. Pour la stimuler, l'État distribue du pouvoir d'achat aux ménages modestes (revalorisation des prestations sociales, des salaires minimaux, allègement de la TVA) et amplifie les commandes publiques. Les carnets de commandes des entreprises se remplissent, déclenchant embauches et investissements productifs."
  },
  {
   "type": "h3",
   "text": "La politique de l'offre (d'inspiration libérale et néoclassique) : elle pose que la croissance est tirée par les capacités de production et la compétitivité des entreprises. L'État cherche à réduire le coût du travail et le coût du capital en diminuant les cotisations patronales, en baissant l'impôt sur les sociétés (IS) ou en accordant des avantages fiscaux (crédit d'impôt recherche - CIR). L'amélioration des marges restaure l'autofinancement et favorise l'offre de biens et services compétitifs."
  },
  {
   "type": "h3",
   "text": "Les politiques structurelles : à la différence des actions conjoncturelles immédiates, elles transforment en profondeur l'économie sur le moyen et le long terme. Leurs domaines clés comprennent l'innovation et la recherche-développement (R&D), l'élévation du niveau de formation initiale et continue, la transition écologique et énergétique, ainsi que la politique de la concurrence (surveillance des fusions, sanctions contre les ententes illicites et les abus de position dominante)."
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : Ne pas confondre la temporalité des mesures : les politiques d'offre et de demande peuvent être mobilisées à court ou moyen terme pour réguler l'activité, alors que les politiques structurelles modifient durablement les fondamentaux institutionnels et productifs sur le long terme."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 2 :",
   "items": []
  },
  {
   "type": "p",
   "text": "Q1 : Citez un exemple de mesure relevant typiquement de la politique de l'offre et précisez son objectif premier pour les firmes. Q2 : Pourquoi une politique de transition écologique relève-t-elle du domaine structurel et non d'une politique conjoncturelle ?"
  },
  {
   "type": "h4",
   "text": "Séquence 3 — L'architecture économique européenne : BCE et discipline budgétaire (3 % / 60 %)"
  },
  {
   "type": "p",
   "text": "L'intégration dans la zone euro et l'Union économique et monétaire (UEM) redéfinit fondamentalement l'action publique en séparant nettement compétence monétaire et compétence budgétaire :"
  },
  {
   "type": "ul",
   "items": [
    "Une politique monétaire unique et indépendante : la gestion de la monnaie est déléguée à l'Eurosystème et à la Banque Centrale Européenne (BCE). Totalement indépendante des États, la BCE a pour mission première de garantir la stabilité des prix, définie par un taux d'inflation proche de 2 % à moyen terme. Un pays membre comme la France ne dispose plus de sa propre banque centrale pour fixer unilatéralement ses taux d'intérêt, dévaluer sa devise ou faire financer sa dette par émission monétaire directe.",
    "Des politiques budgétaires nationales sous discipline commune : le vote des lois de finances relève de chaque parlement national, mais les trajectoires budgétaires sont encadrées par le Pacte de stabilité et de croissance (PSC). Deux critères majeurs doivent être respectés : déficit public annuel inférieur à 3 % du PIB et dette publique brute inférieure à 60 % du PIB. En cas de dépassement non justifié, la Commission européenne peut ouvrir une procédure pour déficit excessif pouvant déboucher sur des sanctions financières."
   ]
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : La BCE est indépendante du pouvoir politique et possède un mandat axé en priorité sur la stabilité des prix (inflation à 2 %), contrairement à d'autres banques centrales (comme la Réserve fédérale américaine) qui disposent d'un mandat équilibré entre stabilité des prix et niveau de l'emploi."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 3 :",
   "items": []
  },
  {
   "type": "p",
   "text": "Q1 : Quels sont les deux critères quantitatifs de référence prévus par le Pacte de stabilité et de croissance ? Q2 : Le gouvernement français peut-il exiger de la BCE une baisse immédiate de ses taux directeurs ? Justifiez."
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Schéma « Politiques conjoncturelles/structurelles & Pacte UE »"
  },
  {
   "type": "h4",
   "text": "Schéma opérationnel Bac : Grilles synthétiques"
  },
  {
   "type": "p",
   "text": "Tableau A : Panorama synthétique des politiques économiques Type d'action Horizon / Nature Instruments principaux Objectifs visés Politique budgétaire Court terme (conjoncturel) Dépenses publiques, fiscalité (impôts, taxes, transferts) Relance de l'activité (effet multiplicateur) ou rigueur budgétaire Politique monétaire Court terme (conjoncturel) Taux d'intérêt directeurs, apports de liquidités aux banques Stabilité des prix (inflation ~ 2 %), régulation du crédit Politique de l'offre Moyen terme Allègements de charges, baisse de l'impôt sur les sociétés, CIR Restaurer les marges et la compétitivité des entreprises Politique de la demande Court / Moyen terme Revalorisation des aides, hausses de salaires, allègements TVA Soutien de la consommation des ménages et de l'investissement Politiques structurelles Long terme R&D, formation, transition énergétique, droit de la concurrence Transformation de fond du potentiel productif et des marchés"
  },
  {
   "type": "p",
   "text": "Tableau B : Répartition des compétences France / Union européenne Niveau d'autorité Compétences exclusives Contraintes institutionnelles Niveau européen (BCE / Commission) Politique monétaire unique de la zone euro ; politique de la concurrence européenne Mandat de stabilité des prix (inflation ~ 2 %) ; contrôle du marché unique Niveau national (France / Parlement) Vote des lois de finances, choix de fiscalité, allocations budgétaires et protection sociale Pacte de stabilité et de croissance : déficit public < 3 % du PIB et dette publique < 60 % du PIB Pièges fréquents à éviter à l'écrit du Bac :"
  },
  {
   "type": "h3",
   "text": "Confondre déficit public (solde négatif annuel entre recettes et dépenses) et dette publique (montant total cumulé des emprunts passés non remboursés)."
  },
  {
   "type": "h3",
   "text": "Affirmer que l'État français fixe le taux du livret A ou le loyer de l'argent de manière isolée : les taux bancaires dépendent étroitement des taux directeurs de la BCE."
  },
  {
   "type": "h3",
   "text": "Qualifier une politique d'offre de politique budgétaire de relance par la demande : baisser les charges des entreprises vise leur rentabilité et non directement la consommation des ménages."
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "p",
   "text": "I. La stabilisation macroéconomique face aux cycles économiques : fluctuations, carré magique de Nicholas Kaldor et instruments conjoncturels contracycliques (budget et monnaie). II. Les leviers d'action de l'État : politique de la demande (keynésienne), politique de l'offre (libérale) et politiques structurelles de long terme. III. L'architecture et les contraintes européennes : politique monétaire exclusive de la BCE et discipline budgétaire des 3 % et 60 % du PIB (Pacte de stabilité)."
  },
  {
   "type": "h4",
   "text": "Lexique économique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "Carré magique de Kaldor : représentation graphique des quatre grands objectifs macroéconomiques (croissance du PIB, plein emploi, stabilité des prix, équilibre du commerce extérieur).",
    "Politique contracyclique : politique économique cherchant à atténuer l'amplitude des cycles économiques en soutenant l'activité lors des ralentissements et en la freinant en cas de surchauffe.",
    "Taux d'intérêt directeurs : taux fixés par la banque centrale pour prêter des liquidités aux banques de second rang, déterminant le loyer global de l'argent dans l'économie.",
    "Effet multiplicateur : mécanisme keynésien selon lequel une dépense publique initiale génère une augmentation plus que proportionnelle du revenu national et de l'activité.",
    "Pacte de stabilité et de croissance (PSC) : ensemble de règles budgétaires imposant aux pays de l'UE un déficit public inférieur à 3 % du PIB et une dette publique inférieure à 60 % du PIB."
   ]
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "p",
   "text": "Exercice 1 : Qualification des politiques économiques Pour chacune des mesures suivantes, déterminez sa nature économique exacte :"
  },
  {
   "type": "h3",
   "text": "Baisse des cotisations sociales patronales pour les entreprises industrielles"
  },
  {
   "type": "p",
   "text": "☐ Politique de Demande    ☐ Politique d'Offre    ☐ Politique Structurelle"
  },
  {
   "type": "h3",
   "text": "Loi visant à démanteler un cartel illégal dans le secteur des télécommunications"
  },
  {
   "type": "p",
   "text": "☐ Politique de Demande    ☐ Politique d'Offre    ☐ Politique Structurelle"
  },
  {
   "type": "h3",
   "text": "Versement d'une prime exceptionnelle de 200 € aux ménages à revenus modestes"
  },
  {
   "type": "p",
   "text": "☐ Politique de Demande    ☐ Politique d'Offre    ☐ Politique Structurelle"
  },
  {
   "type": "h3",
   "text": "Investissement massif de l'État dans la recherche fondamentale sur l'intelligence artificielle"
  },
  {
   "type": "p",
   "text": "☐ Politique de Demande    ☐ Politique d'Offre    ☐ Politique Structurelle"
  },
  {
   "type": "p",
   "text": "Étude de cas globale : Relance et contraintes dans le Grand Est Face à un contexte de récession économique, l'État décide de soutenir le tissu industriel régional. Une entreprise spécialisée dans la domotique et la gestion de l'énergie, implantée dans la région de Metz et Nancy, bénéficie directement de subventions destinées à réduire ses coûts de production et à accompagner son effort d'innovation technologique. Parallèlement, le gouvernement distribue des chèques énergie aux ménages du Grand Est pour relancer leur pouvoir d'achat et soutenir la consommation locale. Toutefois, ces mesures pèsent lourdement sur les finances de l'État : le déficit public prévisionnel grimpe à 4,5 % du PIB cette année. Dans le même temps, pour juguler les tensions inflationnistes en zone euro, la Banque Centrale Européenne (BCE) relève brutalement ses taux d'intérêt directeurs, ce qui renchérit le coût des nouveaux emprunts pour la firme nancéienne. Questions d'application : Q1 : Qualifiez la mesure de subvention aux entreprises : s'agit-il d'une politique d'offre ou de demande ? Justifiez à l'aide des notions du cours. Q2 : Quel risque institutionnel l'État encourt-il au niveau européen en laissant son déficit budgétaire s'élever à 4,5 % du PIB ? Q3 : Expliquez pourquoi la décision de la BCE de remonter ses taux d'intérêt s'impose à l'économie française sans que le gouvernement ne puisse s'y opposer."
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Sujet d'évaluation : Lors d'une campagne électorale, un candidat aux élections législatives proclame : « Si je suis élu, j'ordonnerai immédiatement à la banque centrale de baisser ses taux d'intérêt à zéro pour distribuer du crédit gratuit, et je multiplierai les dépenses publiques par deux pour effacer la crise, sans me soucier des règles imposées par nos voisins européens ! » Consigne de travail : En mobilisant impérativement les notions de politique monétaire européenne, politique budgétaire de relance, critères de déficit public du Pacte de stabilité et politique contracyclique, rédigez une réponse économique argumentée d'environ 15 lignes démontrant à ce candidat en quoi ses propositions se heurtent au cadre institutionnel actuel et aux règles régissant la zone euro. Grille d'évaluation officielle (10 points) :"
  },
  {
   "type": "ul",
   "items": [
    "Statut juridique et indépendance de la BCE / Impossibilité d'ordonner la baisse des taux directeurs (3 pts)",
    "Encadrement budgétaire du Pacte de stabilité (règle des 3 % et 60 %) / Risque de déficit excessif (3 pts)",
    "Limites économiques d'une relance budgétaire incontrôlée (inflation, soutenabilité de la dette) (2 pts)",
    "Qualité de l'argumentation économique, clarté rédactionnelle et vocabulaire notionnel précis (2 pts)"
   ]
  },
  {
   "type": "p",
   "text": "[ Zone de rédaction élève — Réponse argumentée ]"
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question A : La BCE est juridiquement indépendante des gouvernements nationaux et son mandat prioritaire est la stabilité des prix (inflation proche de 2 %). Les traités européens lui interdisent de financer directement les déficits des États par création monétaire (« planche à billets »), car cela injecterait un excès de monnaie sans contrepartie productive et provoquerait une spirale inflationniste dégradant la valeur de l'euro et le pouvoir d'achat."
  },
  {
   "type": "h3",
   "text": "Question B : L'accumulation des déficits creuse la dette publique au-delà des critères du Pacte de stabilité et de croissance (déficit limité à 3 % du PIB et dette à 60 % du PIB), exposant l'État à une procédure européenne de déficit excessif. De plus, lorsque les taux d'intérêt remontent, emprunter sur les marchés financiers coûte plus cher : la charge de la dette s'alourdit et réduit la capacité d'action budgétaire future."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Applications immédiates — Séquences 1, 2 et 3"
    },
    {
     "type": "h4",
     "text": "Séquence 1 : Q1 : L'état formel de récession intervient en cas de baisse du PIB sur au moins deux trimestres consécutifs. | Q2 : Face à une forte inflation, l'État applique une politique de rigueur (freinage des dépenses publiques, hausse ou maintien de certains prélèvements pour contenir la surchauffe de la demande)."
    },
    {
     "type": "h4",
     "text": "Séquence 2 : Q1 : Exemple : allègement des cotisations sociales patronales ou baisse de l'impôt sur les sociétés (IS). Son objectif est de réduire les coûts de revient, restaurer les marges et encourager l'investissement productif. | Q2 : La transition écologique modifie structurellement l'appareil de production et les infrastructures sur le long terme, dépassant la gestion des cycles de court terme."
    },
    {
     "type": "h4",
     "text": "Séquence 3 : Q1 : Déficit public inférieur à 3 % du PIB annuel et dette publique inférieure à 60 % du PIB. | Q2 : Non, car la BCE est strictement indépendante du pouvoir politique et son mandat légal prioritaire est la stabilité des prix (inflation à 2 %), interdisant toute instruction gouvernementale."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 : Entraînement et Étude de cas Grand Est"
    },
    {
     "type": "p",
     "text": "Exercice 1 : 1. Baisse de cotisations patronales = Politique d'Offre | 2. Démantèlement d'un cartel = Politique Structurelle (droit de la concurrence) | 3. Prime de 200 € = Politique de Demande (soutien au pouvoir d'achat) | 4. Recherche fondamentale sur l'IA = Politique Structurelle (R&D à long terme). Étude de cas : Q1 : Les subventions versées aux firmes constituent une politique de l'offre : elles abaissent les coûts de production, soutiennent l'effort d'innovation et préservent la marge de l'entreprise pour développer son offre commerciale. Q2 : En atteignant 4,5 % de déficit, l'État viole le critère des 3 % du PIB du Pacte de stabilité, s'exposant à une procédure pour déficit excessif diligentée par la Commission européenne et à d'éventuelles sanctions financières. Q3 : La politique monétaire est de compétence exclusive européenne. La BCE décide souverainement de relever ses taux directeurs pour combattre l'inflation en zone euro, et cette hausse s'applique uniformément aux banques commerciales finançant l'économie française."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Réponse argumentée (Candidat aux législatives — Barème 10 pts)"
    },
    {
     "type": "p",
     "text": "Le discours du candidat ignore les réalités juridiques et macroéconomiques régissant la France au sein de l'Union européenne. En premier lieu, aucun gouvernement national ne peut ordonner à la banque centrale de baisser ses taux d'intérêt directeurs. Depuis le traité de Maastricht, la compétence monétaire est dévolue à la Banque Centrale Européenne (BCE), dont l'indépendance totale est garantie par les traités et dont l'objectif prioritaire est la stabilité des prix (environ 2 % d'inflation). L'État français ne peut pas davantage exiger la création monétaire directe (« planche à billets »). En second lieu, doubler les dépenses publiques provoquerait un déficit public massif, largement supérieur au plafond des 3 % du PIB fixé par le Pacte de stabilité et de croissance, et ferait exploser une dette publique déjà contrainte par la limite de 60 % du PIB. Une telle dérive entraînerait le déclenchement d'une procédure pour déficit excessif et des sanctions financières européennes. Enfin, si une politique budgétaire de relance peut présenter une efficacité contracyclique en période de récession via l'effet multiplicateur, une explosion incontrôlée des dépenses risquerait d'alimenter l'inflation et de remettre en cause la soutenabilité de la dette souveraine sur les marchés financiers. Le projet formulé apparaît donc doublement illégal sur le plan institutionnel et dangereux sur le plan économique."
    }
   ]
  }
 ]
};

window.COURSE_SOURCES["tstmg-eco"].ch04 = {
 "titre": "Les politiques sociales (Protection sociale, redistribution horizontale/verticale et financement",
 "theme": "Thème 6 : Comment l'État peut-il intervenir dans l'économie ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Classe inversée (Phase 1 à la maison : repérage autonome des logiques d'assurance et d'assistance, des risques sociaux et des mécanismes de redistribution + vidéo | Phase 2 en classe : atelier d'analyse et de débat sur le financement du modèle social). Livrable de synthèse finale : Double grille « Assurance/Assistance & Redistribution »."
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 6 : Comment l'État peut-il intervenir dans l'économie ? Notions obligatoires : Politiques sociales et protection sociale (fonction redistributive de Musgrave), risques sociaux (maladie, maternité, invalidité, accidents du travail/maladies professionnelles AT-MP, vieillesse/retraite, chômage, charges de famille, dépendance), logique d'assurance (bismarckienne, cotisations préalables, prestations proportionnelles aux revenus) vs logique d'assistance (beveridgienne, solidarité nationale, minima sociaux sous conditions de ressources : RSA, AAH, ASPA, CSS), prestations sociales en espèces vs services sociaux en nature, redistribution horizontale (mutualisation des risques entre catégories : actifs/retraités, bien-portants/malades, sans enfant/avec enfants) vs redistribution verticale (réduction des inégalités de revenus), progressivité, proportionnalité et dégressivité/régressivité des prélèvements obligatoires (impôt sur le revenu, CSG/CRDS, TVA), enjeux contemporains (vieillissement démographique, coût du travail et compétitivité, ciblage et non-recours/trappes à inactivité). Capacités attendues : Identifier les objectifs des politiques sociales et les principaux risques sociaux couverts ; distinguer logique d'assurance et logique d'assistance, ainsi que redistribution horizontale et redistribution verticale ; analyser la progressivité des prélèvements obligatoires et les enjeux de financement selon la démarche d'argumentation économique (Constater, Expliquer, Illustrer)."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "h3",
   "text": "Lorsque vous allez chez le médecin, une partie de la consultation est remboursée. Savez-vous par quel organisme ?"
  },
  {
   "type": "h3",
   "text": "À votre avis, comment l'État finance-t-il les aides versées aux familles, aux chômeurs ou aux retraités ?"
  },
  {
   "type": "h3",
   "text": "Pensez-vous qu'il soit normal que ceux qui gagnent le plus paient proportionnellement plus d'impôts que ceux qui gagnent le moins ?"
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Sécurité sociale, Assurance Maladie et défi du financement »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Qu'il s'agisse d'une téléconsultation réservée sur Doctolib et remboursée par l'Assurance Maladie, du versement d'une pension de retraite ou du Revenu de Solidarité Active (RSA), le modèle social français combine assurance des travailleurs et solidarité nationale pour amortir les risques de la vie et réduire les inégalités. Toutefois, l'allongement de l'espérance de vie et la hausse des dépenses de santé mettent sous tension l'équilibre financier de la Sécurité sociale. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : La protection sociale — Dessine-moi l'éco (03:36)",
    "Consigne : Relevez pendant le visionnage les principaux risques sociaux couverts, les organismes gestionnaires et les ressources financières qui alimentent le système français."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Repérage & Qualification) : À partir de la vidéo, identifiez les grands risques sociaux pris en charge par la protection sociale ainsi que les deux principaux types de prélèvements obligatoires qui la financent."
  },
  {
   "type": "h3",
   "text": "Question 2 (Mécanisme économique) : Expliquez pourquoi le vieillissement démographique et le ralentissement de l'emploi fragilisent directement l'équilibre financier des branches retraite et maladie."
  },
  {
   "type": "h3",
   "text": "Scénario pédagogique en classe inversée (Maison vs Classe)"
  },
  {
   "type": "h4",
   "text": "Phase 1 — Travail préparatoire à la maison (Avant la séance — 25 min)"
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome A : Les logiques de la protection sociale et les formes de prestations"
  },
  {
   "type": "p",
   "text": "La politique sociale constitue l'un des instruments majeurs permettant à l'État d'exercer sa fonction redistributive (selon la typologie de Musgrave). Son objectif central est de corriger les disparités issues de la répartition primaire des revenus et de sécuriser la trajectoire économique des ménages. En France, le système de protection sociale articule deux fondements historiques complémentaires :"
  },
  {
   "type": "ul",
   "items": [
    "La logique d'assurance (inspiration bismarckienne) :"
   ]
  },
  {
   "type": "p",
   "text": "- Cible : Historiquement réservée aux salariés pour pallier la perte de revenus professionnels. - Risques couverts : Maladie, maternité, invalidité, accidents du travail / maladies professionnelles (AT-MP), vieillesse (retraite) et chômage. - Condition & Prestations : Conditionné aux cotisations sociales préalables. Les montants versés (pensions, indemnités) sont proportionnels aux revenus antérieurs."
  },
  {
   "type": "ul",
   "items": [
    "La logique d'assistance (inspiration beveridgienne) :"
   ]
  },
  {
   "type": "p",
   "text": "- Principe : Solidarité nationale face à l'extrême pauvreté et à l'exclusion sociale, sans cotisation requise. - Dispositifs clés : Filet de sécurité sous conditions de ressources (RSA, AAH, ASPA, Complémentaire santé solidaire CSS). Cette protection s'opérationnalise à travers deux grands modes d'action :"
  },
  {
   "type": "h3",
   "text": "Les prestations sociales en espèces (monétaires) : transferts financiers directs versés sur le compte des bénéficiaires (allocations familiales, pensions de retraite, indemnités chômage, aides au logement)."
  },
  {
   "type": "h3",
   "text": "Les services sociaux en nature (prestations non-pécuniaires) : mise à disposition d'infrastructures publiques et de services collectifs gratuits ou à tarif très réduit (hôpitaux publics, crèches municipales, hébergement d'urgence, centres d'action sociale municipaux) qui permettent de réduire les charges contraintes des ménages modestes."
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome B : Redistribution horizontale et redistribution verticale"
  },
  {
   "type": "p",
   "text": "Pour mener à bien ses politiques sociales, l'État met en œuvre deux mécanismes redistributifs distincts qui poursuivent des finalités économiques et sociales complémentaires :"
  },
  {
   "type": "ul",
   "items": [
    "La redistribution horizontale (gestion collective des risques) : Elle opère des transferts de ressources entre différents groupes de la population exposés à des situations ou des charges divergentes, indépendamment de leur niveau initial de revenu ou de patrimoine. Son objectif premier n'est pas de corriger les écarts de richesse, mais de mutualiser les risques au sein de la collectivité nationale. Elle fonctionne selon une logique de solidarité catégorielle :"
   ]
  },
  {
   "type": "p",
   "text": "- Des personnes bien-portantes vers les personnes malades ou accidentées (branche maladie de la Sécurité sociale) ; - Des actifs occupés vers les retraités (principe de la retraite par répartition) ; - Des ménages sans enfant vers les familles avec enfants (prestations familiales)."
  },
  {
   "type": "ul",
   "items": [
    "La redistribution verticale (réduction des inégalités) :"
   ]
  },
  {
   "type": "p",
   "text": "- Objectif : Réduire directement les inégalités socio-économiques en modifiant la répartition primaire des revenus. - Mécanisme : Prélèvement accru sur les ménages aisés via une fiscalité progressive. - Attribution : Versement aux ménages modestes (minima sociaux, prime d'activité, bourses) et services publics ciblés, afin de resserrer l'éventail des revenus disponibles."
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome C : Financement, progressivité des prélèvements et débats contemporains"
  },
  {
   "type": "p",
   "text": "Le modèle social français nécessite des ressources financières très importantes, représentant plus de 30 % du PIB. Son financement repose sur une pluralité d'instruments obligatoires dont la nature économique diffère :"
  },
  {
   "type": "ul",
   "items": [
    "La structure du financement :"
   ]
  },
  {
   "type": "p",
   "text": "- Cotisations sociales : Prélevées sur les salaires bruts (patronales et salariales) pour financer les régimes d'assurance. - Impôts et taxes affectés : Élargissement aux revenus du capital et de remplacement via la CSG et la CRDS pour réduire le coût pesant sur le travail."
  },
  {
   "type": "ul",
   "items": [
    "La progressivité des prélèvements obligatoires : Pour apprécier l'impact redistributif d'un prélèvement, les économistes distinguent :"
   ]
  },
  {
   "type": "h3",
   "text": "Les prélèvements progressifs : le taux moyen d'imposition s'élève lorsque le niveau de revenu augmente. C'est le cas de l'impôt sur le revenu par tranches progressives, instrument majeur de redistribution verticale."
  },
  {
   "type": "h3",
   "text": "Les prélèvements proportionnels : le taux d'imposition est constant quel que soit le revenu (ex. : la CSG prélevée à taux unique sur les salaires)."
  },
  {
   "type": "h3",
   "text": "Les prélèvements dégressifs (ou régressifs) en proportion du revenu : bien que son taux soit juridiquement fixe, un impôt indirect comme la TVA pèse proportionnellement plus lourd sur le revenu disponible des ménages modestes, car ceux-ci consacrent la quasi-totalité de leurs ressources à la consommation courante sans pouvoir épargner."
  },
  {
   "type": "ul",
   "items": [
    "Les débats économiques contemporains : Trois enjeux majeurs traversent aujourd'hui le débat public :"
   ]
  },
  {
   "type": "p",
   "text": "- La pérennité financière face au vieillissement démographique : La dégradation du ratio cotisants / retraités et l'allongement de l'espérance de vie menacent l'équilibre financier des régimes de retraite et de l'assurance maladie. - Le coût du travail et la compétitivité : Un niveau élevé de cotisations patronales renchérit le coût de la main-d'œuvre et peut inciter à la substitution du capital au travail ou pénaliser la compétitivité-prix des entreprises sur les marchés internationaux. - L'efficacité sociale et le ciblage des aides : Malgré un niveau de dépenses record, la persistance de la pauvreté et les phénomènes de non-recours aux droits interrogent la capacité du modèle à éradiquer durablement les trappes à inactivité et les précarités. Auto-contrôle à préparer avant le cours (Q1 à Q3)"
  },
  {
   "type": "h3",
   "text": "À l'aide du Document 1, citez trois exemples de risques sociaux couverts par la protection sociale et opposez la logique d'assurance à la logique d'assistance."
  },
  {
   "type": "h3",
   "text": "En vous appuyant sur le Document 2, expliquez la différence entre la redistribution horizontale et la redistribution verticale."
  },
  {
   "type": "h3",
   "text": "D'après le Document 3, définissez ce qu'est un \"prélèvement obligatoire progressif\" et expliquez pourquoi le financement du système social fait aujourd'hui débat."
  },
  {
   "type": "h4",
   "text": "Phase 2 — Atelier d'appropriation en classe : Débat et audit du financement social (En séance — 35 min)"
  },
  {
   "type": "p",
   "text": "Consignes de mise en situation opérationnelle :"
  },
  {
   "type": "h3",
   "text": "Contrôle croisé en binômes (10 min) : Vérification des réponses de l'auto-contrôle (Fiches A, B et C) et clarification des notions clés (assurance vs assistance, redistribution horizontale vs verticale)."
  },
  {
   "type": "h3",
   "text": "Résolution guidée de cas pratiques (15 min) : Application sur la qualification des prestations et l'impact des prélèvements progressifs vs proportionnels sur le pouvoir d'achat."
  },
  {
   "type": "h3",
   "text": "Débat structuré d'actualité (10 min) : « Comment pérenniser le financement de notre système de santé et de retraite face au vieillissement sans pénaliser la compétitivité des entreprises ? »"
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Double grille « Assurance/Assistance & Redistribution »"
  },
  {
   "type": "h4",
   "text": "Double grille « Assurance/Assistance & Redistribution » (Synthèse opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Tableau A : Logique d'assurance vs Logique d'assistance et nature des prestations Critères Logique d'assurance (Bismarck) Logique d'assistance (Beveridge) Principe central Protection des travailleurs contre la perte de revenus liée à un risque social. Solidarité nationale et lutte contre la pauvreté et l'exclusion sociale. Condition d'accès Avoir cotisé préalablement lors de l'activité professionnelle. Aucune cotisation requise ; octroyé sous conditions de ressources. Financement Cotisations sociales patronales et salariales assises sur les rémunérations. Impôts et taxes de l'État (budget général, CSG, CRDS). Exemples clés Pensions de retraite contributives, indemnités chômage, indemnités journalières maladie. Revenu de Solidarité Active (RSA), Allocation aux Adultes Handicapés (AAH), ASPA, CSS. Nature des prestations Prestations en espèces : Revenus de remplacement ou compléments de ressources versés en monnaie (allocations, indemnités). Services en nature : Accès gratuit ou subventionné à des services publics (hôpitaux publics, crèches, hébergement). Tableau B : Redistribution horizontale vs Redistribution verticale et typologie fiscale Dimension Redistribution horizontale Redistribution verticale Finalité économique Mutualiser les risques sociaux au sein de la société sans viser la réduction des écarts de richesse. Réduire expressément les inégalités socio-économiques de revenus entre riches et pauvres. Flux de transfert Entre catégories de population : des biens-portants vers malades, des actifs vers retraités, des sans enfant vers familles. Des hauts revenus vers les bas revenus (resserrement de l'éventail des revenus disponibles). Levier fiscal associé Prélèvements proportionnels (ex. CSG à taux unique) ou cotisations sociales d'assurance. Prélèvements progressifs (impôt sur le revenu à barème progressif) et prestations ciblées. Pièges fréquents à éviter à l'écrit du Bac :"
  },
  {
   "type": "ul",
   "items": [
    "Piège 1 : Confondre redistribution horizontale et redistribution verticale. La redistribution horizontale protège contre un risque indépendamment du niveau de revenu ; la redistribution verticale modifie la hiérarchie des revenus entre riches et pauvres.",
    "Piège 2 : Croire que la TVA est un impôt progressif parce que les riches consomment plus. Juridiquement proportionnelle, elle est économiquement dégressive/régressive car elle absorbe une fraction bien plus lourde du revenu des ménages modestes qui consomment toute leur épargne.",
    "Piège 3 : Associer l'assurance à la charité. L'assurance repose sur une contrepartie stricte de travail et de cotisations préalables, alors que l'assistance relève de la solidarité nationale sans cotisation."
   ]
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "p",
   "text": "I. Les objectifs de la politique sociale : protection contre les risques sociaux (assurance et assistance). II. La réduction des inégalités par les mécanismes de redistribution horizontale et verticale. III. Le financement (impôts, cotisations, progressivité) et le débat sur l'efficacité des politiques sociales."
  },
  {
   "type": "h4",
   "text": "Lexique économique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "Protection sociale : Ensemble des mécanismes de prévoyance collective et de solidarité permettant aux ménages de faire face financièrement aux conséquences des risques sociaux.",
    "Risques sociaux : Événements imprévus ou situations de la vie qui entraînent une baisse des revenus d'activité ou une hausse importante des dépenses des ménages (santé, vieillesse, chômage, famille, précarité).",
    "Redistribution horizontale : Transferts de ressources organisés entre groupes d'individus soumis à des risques différents, indépendamment de leurs niveaux respectifs de revenu.",
    "Redistribution verticale : Transferts de revenus des ménages les plus aisés vers les ménages les plus modestes dans le but explicite de resserrer l'éventail des revenus disponibles.",
    "Prélèvement progressif : Impôt ou taxe dont le taux effectif d'imposition s'accroît au fur et à mesure que le niveau du revenu imposable augmente."
   ]
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "p",
   "text": "Exercice 1 : Qualifications économiques des politiques sociales Cochez la seule réponse exacte pour chaque situation économique."
  },
  {
   "type": "h3",
   "text": "Le versement des allocations familiales à tous les foyers ayant au moins deux enfants relève principalement de la :"
  },
  {
   "type": "ul",
   "items": [
    "☐ Redistribution verticale",
    "☐ Redistribution horizontale",
    "☐ Logique marchande"
   ]
  },
  {
   "type": "h3",
   "text": "Le Revenu de Solidarité Active (RSA) versé aux personnes sans ressources relève d'une :"
  },
  {
   "type": "ul",
   "items": [
    "☐ Logique d'assurance",
    "☐ Logique d'assistance",
    "☐ Politique d'offre"
   ]
  },
  {
   "type": "h3",
   "text": "Un impôt dont le taux de prélèvement augmente à mesure que les revenus s'élèvent est appelé :"
  },
  {
   "type": "ul",
   "items": [
    "☐ Impôt forfaitaire",
    "☐ Prélèvement obligatoire progressif",
    "☐ Cotisation sociale"
   ]
  },
  {
   "type": "p",
   "text": "Étude de cas : Le financement de la santé face au vieillissement Dans un contexte où la population vieillit, les dépenses de l'assurance maladie (soins hospitaliers, médicaments, prise en charge de la dépendance) augmentent bien plus vite que les revenus de l'État. Historiquement financé majoritairement par des cotisations sociales prélevées sur les salaires des travailleurs, ce système pèse lourdement sur le coût du travail. Pour trouver de nouvelles ressources sans pénaliser la compétitivité des entreprises, l'État envisage d'augmenter des impôts progressifs pesant sur l'ensemble des revenus (y compris les revenus du capital ou les pensions des retraités les plus aisés) pour maintenir la protection contre le risque maladie. Questions sur l'étude de cas :"
  },
  {
   "type": "h3",
   "text": "Identifiez dans le texte le risque social dont il est principalement question et précisez si sa couverture relève d'une logique d'assurance ou d'assistance."
  },
  {
   "type": "h3",
   "text": "Quel est le mode de financement historique mentionné dans le texte, et quelle est l'alternative proposée par l'État ?"
  },
  {
   "type": "h3",
   "text": "En quoi le choix d'utiliser des impôts progressifs sur les plus aisés pour financer la santé participe-t-il à la réduction des inégalités socio-économiques (redistribution verticale) ?"
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Sujet d'évaluation court (Noté sur 10 points) : Un chef d'entreprise s'exprime dans les médias : \"Notre système de protection sociale coûte beaucoup trop cher. Il faudrait supprimer les cotisations sociales, privatiser totalement la santé, et laisser chacun s'assurer selon ses moyens individuels. L'État ne devrait plus intervenir.\" En utilisant impérativement les notions de risques sociaux, redistribution horizontale, redistribution verticale, logique d'assurance/d'assistance et inégalités socio-économiques, rédigez une réponse argumentée (environ 15 lignes) pour expliquer pourquoi le maintien d'une politique sociale forte gérée par l'État reste fondamental pour la cohésion de notre société. Barème indicatif d'évaluation (10 points) :"
  },
  {
   "type": "ul",
   "items": [
    "Maîtrise et définition exacte des 5 notions imposées (risques sociaux, redistribution horizontale/verticale, assurance/assistance, inégalités) : 4 points",
    "Qualité de l'argumentation économique contre la privatisation exclusive (risques d'exclusion des plus modestes, sélection adverse) : 3 points",
    "Cohérence de la structure argumentative (démarche CEI : Constater, Expliquer, Illustrer) et rigueur de l'expression : 3 points"
   ]
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : La protection sociale couvre les risques sociaux susceptibles de réduire les revenus ou d'augmenter les dépenses des ménages : maladie/maternité/invalidité, accidents du travail, vieillesse (retraite), charges de famille, chômage et pauvreté/exclusion. Elle est principalement financée par les cotisations sociales prélevées sur le travail (part patronale et salariale) et par des impôts et taxes affectés, au premier rang desquels la Contribution Sociale Généralisée (CSG)."
  },
  {
   "type": "h3",
   "text": "Question 2 : Dans un système par répartition, les cotisations et impôts payés par les actifs d'aujourd'hui financent immédiatement les prestations versées. Le vieillissement démographique augmente simultanément le nombre de retraités et les dépenses de soins médicaux, tandis qu'une progression plus lente du nombre d'actifs cotisants dégrade le ratio cotisants/bénéficiaires et creuse le déficit social."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Phase 1 — Auto-contrôle maison (Q1 à Q3)"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Risques sociaux et opposition assurance/assistance : Exemples de risques sociaux : la maladie, la vieillesse (retraite) et le chômage (ou accidents du travail). L'assurance bismarckienne protège les cotisants par des prestations contributives proportionnelles aux salaires antérieurs, tandis que l'assistance beveridgienne assure une couverture universelle et solidaire des personnes démunies sans condition de cotisation préalable (minima sociaux)."
  },
  {
   "type": "h3",
   "text": "Différence entre redistribution horizontale et verticale : La redistribution horizontale mutualise les risques entre catégories de personnes indépendamment de leur niveau de vie (actifs vers retraités, bien-portants vers malades), sans chercher à réduire les écarts de revenus. La redistribution verticale vise expressément à réduire les inégalités de revenus en prélevant davantage sur les ménages aisés pour redistribuer aux plus modestes."
  },
  {
   "type": "h3",
   "text": "Prélèvement progressif et débat sur le financement : Un prélèvement progressif voit son taux moyen s'élever à mesure que le revenu imposable progresse (ex. barème de l'IR). Le financement fait débat car le poids des cotisations sociales renchérit le coût du travail et pénalise la compétitivité-prix des entreprises françaises, tandis que les besoins de financement augmentent continuellement avec le vieillissement."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Section 4 : QCM et Étude de cas Santé/Vieillissement"
    },
    {
     "type": "p",
     "text": "Exercice 1 (QCM) :"
    },
    {
     "type": "ul",
     "items": [
      "Allocations familiales versées à tous : Redistribution horizontale (solidarité des ménages sans enfant vers les familles avec enfants).",
      "Revenu de Solidarité Active (RSA) : Logique d'assistance (solidarité nationale sans condition de cotisation préalable sous condition de ressources).",
      "Impôt dont le taux s'élève avec le revenu : Prélèvement obligatoire progressif."
     ]
    },
    {
     "type": "p",
     "text": "Étude de cas Santé/Vieillissement :"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Risque social et logique : Il s'agit du risque santé / maladie (et dépendance). Sa couverture historique relève de la logique d'assurance (Sécurité sociale avec cotisations sur le travail), complétée par l'assistance (CSS / aide médicale pour les personnes sans ressources)."
  },
  {
   "type": "h3",
   "text": "Financement historique vs alternative : Le mode historique repose sur les cotisations sociales prélevées sur les salaires. L'alternative consiste à recourir à des impôts progressifs et à élargir l'assiette fiscale à l'ensemble des revenus (revenus du capital et pensions élevées)."
  },
  {
   "type": "h3",
   "text": "Contribution à la redistribution verticale : En taxant proportionnellement davantage les ménages à hauts revenus et à fort patrimoine pour financer l'accès universel aux soins de tous, on opère un transfert net réduisant l'écart des niveaux de vie disponibles entre ménages aisés et ménages modestes."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Évaluation formative (Faites le point — 10 points)"
    },
    {
     "type": "p",
     "text": "Proposition de rédaction type (15 lignes) : La proposition de privatiser entièrement la couverture santé et de supprimer les cotisations méconnaît les fonctions essentielles des politiques sociales. Tout d'abord, la santé constitue un risque social majeur dont la survenance est imprévisible et le coût potentiellement exorbitant pour un individu isolé. Confier ce risque uniquement à des assurances privées exclurait les personnes déjà malades ou les plus modestes en raison de primes inabordables (sélection des risques). Ensuite, l'intervention publique combine efficacement une logique d'assurance (qui garantit des revenus de remplacement et rembourse les soins aux cotisants) et une logique d'assistance (qui assure un filet de sécurité universel sans condition de cotisation). De plus, l'État organise une indispensable redistribution horizontale, où les biens-portants financent les soins des malades, et une redistribution verticale, par laquelle les prélèvements sur les ménages aisés permettent de réduire les inégalités socio-économiques face à la santé. Enfin, un système public garantit la cohésion sociale, maintient la productivité globale de la main-d'œuvre et évite l'aggravation de la pauvreté, ce qu'un marché privé dérégulé est structurellement incapable d'assurer."
    }
   ]
  }
 ]
};

window.COURSE_SOURCES["tstmg-eco"].ch05 = {
 "titre": "Activité et chômage (Population active/inactive, indicateurs du marché du travail et formes de chômage",
 "theme": "Thème 7 : Quelle est l'influence de l'État sur l'évolution de l'emploi et du chômage ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Cours magistral structuré (formalisation pas à pas en 3 séquences balisées : population active/inactive & critères BIT vs France Travail ➔ formules et interprétation des 3 taux ➔ formes de chômage et analyses théoriques, avec point de vigilance et application immédiate avant chaque passage de bloc) Livrable de synthèse finale : Fiche formules « Taux d'activité, d'emploi et de chômage »"
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 7 : Quelle est l'influence de l'État sur l'évolution de l'emploi et du chômage ? Notions obligatoires : Population en âge de travailler (15-64 ans), population active (actifs occupés et chômeurs) vs population inactive, définition du chômeur au sens du BIT / INSEE (3 critères cumulatifs : sans emploi sur la semaine de référence, disponible sous 15 jours, démarches actives dans les 4 dernières semaines ou emploi débutant sous 3 mois) vs inscrits à France Travail (catégories A, B, C), taux d'activité = (Population active / Pop. 15-64 ans) × 100, taux d'emploi = (Actifs occupés / Pop. 15-64 ans) × 100, taux de chômage = (Chômeurs BIT / Population active) × 100, effet de flexion, chômage conjoncturel (keynésien), chômage structurel (inadéquation des qualifications/spatiale, rigidités institutionnelles), chômage frictionnel, chômage volontaire (néoclassique) vs involontaire (keynésien). Capacités attendues : Distinguer population active, actifs occupés, chômeurs BIT et population inactive ; calculer et interpréter rigoureusement le taux d'activité, le taux d'emploi et le taux de chômage en respectant les unités et dénominateurs ; qualifier les différentes formes de chômage et leurs causes selon la démarche d'argumentation économique (Constater, Expliquer, Illustrer)."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "h3",
   "text": "Selon vous, suffit-il de ne pas avoir de travail pour être officiellement considéré comme « chômeur » ?"
  },
  {
   "type": "h3",
   "text": "Un lycéen de 17 ans, un retraité de 70 ans et un père au foyer font-ils partie de la « population active » ou « inactive » ?"
  },
  {
   "type": "h3",
   "text": "Quand on entend aux informations que « le taux de chômage a baissé », qu'est-ce que cela signifie concrètement par rapport à la population totale ?"
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « INSEE / BIT vs France Travail : pourquoi deux chiffres du chômage ? »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : À chaque publication trimestrielle sur l'emploi, deux données différentes alimentent le débat public : le taux de chômage calculé par l'INSEE selon les normes internationales du Bureau International du Travail (BIT), et le nombre de demandeurs d'emploi inscrits en catégories A, B ou C auprès de France Travail (ex-Pôle emploi). Or, un étudiant cherchant un job d'été ou un chômeur découragé non inscrit ne sont pas comptabilisés de la même façon par ces deux thermomètres statistiques. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Comment mesure-t-on le chômage ? — Dessine-moi l'éco (04:04)",
    "Consigne : Notez pendant le visionnage les critères exacts retenus par l'INSEE (normes du BIT) ainsi que la différence avec les listes administratives de France Travail (Pôle emploi dans la vidéo)."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Repérage & Qualification) : À partir de la vidéo, relevez les trois critères cumulatifs qui définissent un chômeur au sens du BIT et expliquez pourquoi cet indicateur est privilégié pour comparer les pays entre eux."
  },
  {
   "type": "h3",
   "text": "Question 2 (Analyse statistique) : Expliquez pourquoi le nombre d'inscrits à France Travail ne coïncide pas avec le nombre de chômeurs BIT mesuré par l'INSEE, et en quoi ce diagnostic est décisif pour orienter l'action publique."
  },
  {
   "type": "h3",
   "text": "Cours magistral structuré"
  },
  {
   "type": "h4",
   "text": "Séquence 1 — Population active, population inactive et définition du chômage (BIT vs France Travail)"
  },
  {
   "type": "p",
   "text": "A. Le découpage fondamental de la population en âge de travailler L'analyse statistique et économique partitionne la population en âge de travailler (15-64 ans) en deux grands blocs distincts :"
  },
  {
   "type": "ul",
   "items": [
    "La population active : elle regroupe l'ensemble de la main-d'œuvre participant directement ou souhaitant participer à la production de richesses marchandes ou non marchandes. Elle comprend les actifs occupés (personnes exerçant un travail rémunéré : salariés, indépendants, fonctionnaires, apprentis) et les chômeurs (actifs sans emploi à la recherche active d'un poste).",
    "La population inactive : personnes qui ne travaillent pas contre rémunération et ne recherchent pas activement d'emploi (élèves, étudiants, retraités, personnes au foyer, personnes en incapacité de travailler)."
   ]
  },
  {
   "type": "p",
   "text": "B. La définition normalisée du chômage au sens du BIT Au niveau international, la référence officielle est établie par le Bureau International du Travail (BIT) et appliquée en France par l'INSEE. Un chômeur au sens du BIT est une personne âgée de 15 ans ou plus qui remplit trois critères cumulatifs :"
  },
  {
   "type": "h3",
   "text": "Être sans emploi : ne pas avoir travaillé au moins une heure rémunérée durant la semaine de référence de l'enquête."
  },
  {
   "type": "h3",
   "text": "Être disponible immédiatement : être en capacité de prendre un emploi dans un délai maximal de 15 jours."
  },
  {
   "type": "h3",
   "text": "Rechercher activement un emploi : avoir effectué des démarches concrètes au cours des quatre dernières semaines (envoi de CV, entretiens, contacts réseaux) ou avoir trouvé un emploi débutant dans les trois mois."
  },
  {
   "type": "p",
   "text": "C. Distinction avec les demandeurs d'emploi inscrits à France Travail La définition statistique du BIT ne se confond pas avec l'enregistrement administratif auprès de France Travail : un chômeur BIT peut ne pas être inscrit administrativement (par exemple s'il n'a pas droit aux allocations), tandis qu'un demandeur inscrit en catégorie B ou C a exercé une activité réduite dans le mois et n'est donc pas chômeur au sens strict du BIT."
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : Un étudiant, un retraité ou une personne au foyer qui ne cherche pas d'emploi est inactif, pas chômeur. Par ailleurs, le taux de chômage se calcule sur la population active et non sur la population totale ni sur la population des 15-64 ans."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 1 :",
   "items": []
  },
  {
   "type": "h3",
   "text": "Q1 : Une personne de 45 ans au chômage depuis un an, qui s'occupe de ses enfants et n'a envoyé aucun CV depuis six mois, est-elle comptabilisée comme chômeuse au sens du BIT ? Justifiez à partir des critères officiels."
  },
  {
   "type": "h3",
   "text": "Q2 : Pourquoi un étudiant qui effectue un stage rémunéré de 20 heures par semaine fait-il partie de la population active occupée ?"
  },
  {
   "type": "h4",
   "text": "Séquence 2 — Les trois indicateurs clés du marché du travail : taux d'activité, taux d'emploi et taux de chômage"
  },
  {
   "type": "p",
   "text": "A. Formules et finalités des trois indicateurs"
  },
  {
   "type": "ul",
   "items": [
    "Taux d'activité = (Population active / Population des 15-64 ans) × 100 : il mesure la propension globale d'une population en âge de travailler à se présenter sur le marché du travail. Il dépend de facteurs démographiques, de l'allongement de la scolarité, de la progression de l'activité féminine et de l'âge légal de départ à la retraite.",
    "Taux d'emploi = (Actifs occupés / Population des 15-64 ans) × 100 : il mesure la capacité réelle du système productif à fournir un emploi effectif à sa population en âge de travailler. C'est le baromètre central privilégié par les instances européennes pour évaluer la création effective de richesses.",
    "Taux de chômage = (Chômeurs au sens du BIT / Population active) × 100 : il exprime la proportion de la main-d'œuvre active disponible qui ne parvient pas à trouver d'emploi."
   ]
  },
  {
   "type": "p",
   "text": "B. Le phénomène de l'effet de flexion En phase de reprise économique, l'amélioration apparente des perspectives d'embauche incite des personnes auparavant découragées (inactives) à revenir activement sur le marché de l'emploi. Ce mécanisme, qualifié d'effet de flexion, gonfle temporairement la population active et le volume de demandeurs, ce qui peut freiner la baisse du taux de chômage, voire le faire temporairement remonter, alors même que des emplois nets sont créés."
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : Ne pas confondre le numérateur et le dénominateur des trois taux : le taux d'activité et le taux d'emploi rapportent à la population des 15-64 ans, tandis que le taux de chômage rapporte exclusivement à la population active."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 2 :",
   "items": []
  },
  {
   "type": "h3",
   "text": "Q1 : Pourquoi le taux d'emploi est-il toujours inférieur ou égal au taux d'activité ? Justifiez par les formules."
  },
  {
   "type": "h3",
   "text": "Q2 : Dans une économie, le taux de chômage passe de 8 % à 8,2 % alors que 100 000 emplois nets ont été créés. Quel mécanisme explique ce paradoxe ?"
  },
  {
   "type": "h4",
   "text": "Séquence 3 — Les formes de chômage : conjoncturel, structurel, frictionnel, volontaire et involontaire"
  },
  {
   "type": "p",
   "text": "A. Typologie selon la nature économique"
  },
  {
   "type": "ul",
   "items": [
    "Chômage conjoncturel (keynésien) : lié aux fluctuations de l'activité économique et à un ralentissement passager de la demande globale (consommation, investissement, exportations). Les entreprises réduisent leur production et gèlent les recrutements. Il se résorbe avec la relance ou la reprise spontanée du cycle.",
    "Chômage structurel : indépendant de la conjoncture, lié aux transformations profondes de l'appareil productif (mondialisation, transition écologique, robotisation, intelligence artificielle). Il découle principalement de l'inadéquation spatiale et de qualifications entre compétences des demandeurs et profils recherchés, ainsi que de rigidités institutionnelles sur le marché du travail.",
    "Chômage frictionnel : délai naturel d'ajustement et de prospection entre le moment où une personne quitte un emploi ou termine ses études et celui où elle en retrouve un. Incompressible, il subsiste même en situation de plein emploi (taux frictionnel d'équilibre estimé entre 3 % et 5 %)."
   ]
  },
  {
   "type": "p",
   "text": "B. Les lectures théoriques : chômage volontaire vs involontaire"
  },
  {
   "type": "ul",
   "items": [
    "Approche néoclassique (chômage volontaire) : sur un marché concurrentiel, le chômage résulte du refus des travailleurs d'offrir leur force de travail au salaire d'équilibre déterminé par la confrontation de l'offre et de la demande. Les individus arbitrent en faveur du loisir ou sont découragés par des niveaux d'allocations trop élevés.",
    "Approche keynésienne (chômage involontaire) : des individus souhaitent travailler au taux de salaire en vigueur mais ne trouvent pas d'emploi car le niveau global de production des entreprises est bridé par l'insuffisance de la demande effective anticipée."
   ]
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : Un chômage durable dû à l'inadéquation entre les qualifications des demandeurs et les postes vacants (ou à des rigidités) est structurel, alors qu'un chômage lié au ralentissement de la demande globale est conjoncturel."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 3 :",
   "items": []
  },
  {
   "type": "h3",
   "text": "Q1 : Un ingénieur en télécoms perd son poste suite à une récession mondiale qui paralyse les investissements des entreprises. De quelle forme de chômage s'agit-il ?"
  },
  {
   "type": "h3",
   "text": "Q2 : Une région compte 5 000 postes d'infirmiers non pourvus et 6 000 ouvriers du bâtiment au chômage. Pourquoi la relance de la demande globale ne résoudra-t-elle pas cette situation ?"
  },
  {
   "type": "h3",
   "text": "Synthèse structurée"
  },
  {
   "type": "h4",
   "text": "Fiche formules « Taux d'activité, d'emploi et de chômage » (Synthèse opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Tableau A : Les trois indicateurs clés et leurs formules"
  },
  {
   "type": "p",
   "text": "Indicateur Formule mathématique Signification économique & Vigilance Taux d'activité (Population active / Population 15-64 ans) × 100 Mesure l'offre de travail potentielle. Dénominateur = 15-64 ans. Taux d'emploi (Actifs occupés / Population 15-64 ans) × 100 Mesure la part créant de la richesse marchande/non marchande. Dénominateur = 15-64 ans. Taux de chômage (Chômeurs BIT / Population active) × 100 Mesure la sous-utilisation de la main-d'œuvre active. Dénominateur = population active uniquement !"
  },
  {
   "type": "p",
   "text": "Tableau B : Typologie des formes de chômage"
  },
  {
   "type": "p",
   "text": "Forme de chômage Cause économique principale Politique publique adaptée Conjoncturel Insuffisance de la demande globale et ralentissement de l'activité. Politique de relance keynésienne (budgétaire et/ou monétaire). Structurel Inadéquation qualifications/spatialité, rigidités et coût du travail. Formation professionnelle continue, flexibilité, incitations. Frictionnel Délai d'information et de transition entre deux postes. Amélioration de l'intermédiation (plateformes, conseillers emploi)."
  },
  {
   "type": "p",
   "text": "Pièges fréquents à éviter à l'écrit du Bac : Ne jamais diviser par la population totale pour calculer le taux de chômage. Ne pas affirmer qu'une personne sans emploi est forcément chômeuse : sans démarche active de recherche, elle est classée dans la population inactive. Ne pas préconiser une relance budgétaire de la demande face à un chômage structurel d'inadéquation de qualification."
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "h3",
   "text": "I. La frontière active / inactive et les critères BIT du chômage"
  },
  {
   "type": "h3",
   "text": "II. Les trois ratios fondamentaux et le mécanisme de l'effet de flexion"
  },
  {
   "type": "h3",
   "text": "III. Les formes de chômage et leurs fondements théoriques (Keynes vs Néoclassiques)"
  },
  {
   "type": "h4",
   "text": "Lexique économique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "Population active : ensemble des personnes occupant un emploi ou en recherchant activement un.",
    "Chômeur BIT : personne sans emploi durant la semaine de référence, disponible sous 15 jours et ayant effectué des démarches actives dans les 4 semaines.",
    "Effet de flexion : retour sur le marché du travail d'inactifs en période de reprise économique, gonflant la population active et limitant la décrue du taux de chômage.",
    "Demande effective : demande globale anticipée par les entreprises qui détermine le volume de production et le niveau d'emploi chez Keynes."
   ]
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "p",
   "text": "Exercice 1 : Calculs et maîtrise des indicateurs Données d'une économie fictive (Année N) :"
  },
  {
   "type": "ul",
   "items": [
    "Population totale en âge de travailler (15-64 ans) : 20 millions",
    "Personnes occupant un emploi : 13 millions",
    "Personnes au chômage (au sens du BIT) : 2 millions"
   ]
  },
  {
   "type": "h3",
   "text": "Calculez le volume de la population active."
  },
  {
   "type": "h3",
   "text": "Calculez le taux de chômage de cette économie."
  },
  {
   "type": "h3",
   "text": "Calculez le taux d'emploi."
  },
  {
   "type": "p",
   "text": "Étude de cas globale : Le marché de l'emploi dans le bassin de Nancy L'entreprise Stanislas Tech, basée en périphérie de Nancy, cherche à recruter 5 développeurs informatiques expérimentés depuis six mois. Malgré des rémunérations attractives, les offres restent non pourvues. Parallèlement dans le même bassin d'emploi, l'INSEE enregistre une augmentation du nombre de demandeurs d'emploi, constitués très majoritairement d'anciens ouvriers de la filière textile et de la métallurgie, touchés de plein fouet par la baisse des carnets de commandes mondiaux."
  },
  {
   "type": "h3",
   "text": "Question 1 : Qualifiez la forme de chômage touchant les anciens ouvriers du textile suite à la baisse des commandes mondiales. Justifiez."
  },
  {
   "type": "h3",
   "text": "Question 2 : La difficulté à recruter des développeurs informatiques face à la présence de nombreux demandeurs d'emploi locaux illustre une inadéquation. À quelle forme de chômage correspond-elle ?"
  },
  {
   "type": "h3",
   "text": "Question 3 : Les difficultés d'embauche de Stanislas Tech auront-elles un impact sur le taux d'emploi du bassin s'ils abandonnent définitivement ces postes ? Expliquez en mobilisant la formule du taux d'emploi."
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Un élu local affirme en conseil municipal : « Il suffit d'observer nos quartiers : de plus en plus de jeunes poursuivent de longues études supérieures et nos aînés partent plus tôt à la retraite. C'est purement mathématique : avec l'accroissement de tous ces citoyens qui ne travaillent pas, notre taux de chômage est en train d'exploser ! » Consigne d'évaluation : En mobilisant impérativement les définitions de population active, population inactive, formule du taux de chômage et formule du taux d'activité, rédigez une réponse argumentée d'environ 15 lignes démontrant rigoureusement à cet élu l'erreur de son raisonnement statistique. Barème officiel d'évaluation (10 points) : Définition exacte et distinction nette entre population active et population inactive (2,5 pts) ; Rappel rigoureux de la formule mathématique du taux de chômage avec mise en évidence du dénominateur (2,5 pts) ; Démonstration de l'impact de la hausse des étudiants et retraités sur le taux d'activité et non directement sur le taux de chômage (3 pts) ; Clarté de la syntaxe et rigueur de l'argumentation économique (2 pts)."
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : Est chômeur au sens du BIT toute personne en âge de travailler (15 ans ou plus) réunissant trois critères : être sans emploi durant la semaine de référence (ne pas avoir travaillé, même une heure), être disponible pour travailler sous 15 jours, et avoir effectué des démarches actives de recherche d'emploi au cours du dernier mois (ou avoir trouvé un emploi débutant sous 3 mois). Cette norme harmonisée internationalement est indépendante des règles d'indemnisation propres à chaque État, ce qui rend les comparaisons internationales fiables."
  },
  {
   "type": "h3",
   "text": "Question 2 : France Travail recense administrativement les personnes inscrites, y compris celles exerçant une activité réduite (catégories B et C, qui sont des actifs occupés pour le BIT) ou indisponibles immédiatement ; inversement, certains chômeurs au sens du BIT (jeunes non indemnisables) ne s'inscrivent pas à France Travail. Croiser ces mesures évite aux pouvoirs publics de sous-estimer le sous-emploi ou le halo autour du chômage."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé des applications immédiates des séquences 1, 2 et 3"
    },
    {
     "type": "h4",
     "text": "Séquence 1 (Q1) : Non, car le 3e critère cumulatif du BIT (démarches actives de recherche au cours des 4 dernières semaines) n'est pas respecté. Elle est classée comme inactive."
    },
    {
     "type": "h4",
     "text": "Séquence 1 (Q2) : Parce qu'il a exercé plus d'une heure rémunérée durant la semaine de référence ; il est donc actif occupé."
    },
    {
     "type": "h4",
     "text": "Séquence 2 (Q1) : Taux d'emploi = (Actifs occupés / 15-64 ans) et Taux d'activité = (Population active / 15-64 ans). Comme la population active comprend les actifs occupés PLUS les chômeurs, les actifs occupés sont mathématiquement inférieurs ou égaux à la population active."
    },
    {
     "type": "h4",
     "text": "Séquence 2 (Q2) : L'effet de flexion : l'embellie a poussé des inactifs à redevenir activement demandeurs d'emploi, faisant grimper la population active et le nombre de chômeurs plus vite que la création d'emplois."
    },
    {
     "type": "h4",
     "text": "Séquence 3 (Q1) : Chômage conjoncturel (keynésien), provoqué par le recul ponctuel de l'activité et de la demande globale."
    },
    {
     "type": "h4",
     "text": "Séquence 3 (Q2) : Car il s'agit d'un chômage structurel lié à une inadéquation qualitative des compétences (un ouvrier du bâtiment ne peut pas occuper immédiatement un poste d'infirmier sans formation approfondie préalable)."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 : Calculs vérifiés et Étude de cas du bassin de Nancy"
    },
    {
     "type": "p",
     "text": "Exercice 1 :"
    },
    {
     "type": "ul",
     "items": [
      "Population active = Actifs occupés + Chômeurs = 13 + 2 = 15 millions d'actifs.",
      "Taux de chômage = (2 / 15) × 100 = 13,33 %.",
      "Taux d'emploi = (13 / 20) × 100 = 65,0 %."
     ]
    },
    {
     "type": "p",
     "text": "Étude de cas du bassin de Nancy :"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Chômage conjoncturel : provoqué par le recul de la demande mondiale adressée aux branches textile et métallurgique."
  },
  {
   "type": "h3",
   "text": "Chômage structurel par inadéquation de qualifications : les ouvriers disponibles n'ont pas les qualifications requises pour le codage informatique."
  },
  {
   "type": "h3",
   "text": "Oui, le taux d'emploi reste inférieur à son potentiel car les 5 postes ne se transforment pas en actifs occupés (numérateur inchangé au lieu de progresser de 5 unités par rapport aux 15-64 ans)."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Évaluation formative (10 points)"
    },
    {
     "type": "p",
     "text": "L'affirmation de l'élu repose sur une grave confusion méthodologique. Les jeunes en études supérieures et les retraités ne font pas partie de la population active mais de la population inactive, car ils ne sont ni en emploi rémunéré, ni à la recherche active d'un poste disponible sous quinzaine. Or, le taux de chômage se calcule exclusivement en rapportant le nombre de chômeurs au sens du BIT à la population active : Taux de chômage = (Chômeurs / Population active) × 100. L'augmentation du nombre d'étudiants et de retraités réduit le taux d'activité (qui compare la population active à la population totale des 15-64 ans), mais n'augmente en aucun cas mathématiquement le taux de chômage, qui ne compte ces individus ni au numérateur ni au dénominateur."
    }
   ]
  }
 ]
};

window.COURSE_SOURCES["tstmg-eco"].ch06 = {
 "titre": "L'offre et la demande de travail (Déterminants, rigidités institutionnelles, plein emploi et sous-emploi",
 "theme": "Thème 7 : Quelle est l'influence de l'État sur l'évolution de l'emploi et du chômage ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Cours magistral dialogué (questionnement progressif de la classe en 3 temps interactifs autour de l'inversion offre/demande de travail, des rigidités institutionnelles et de la distinction plein emploi/sous-emploi + relances orales). Livrable de synthèse finale : Schéma conceptuel « Marché du travail & Rigidités institutionnelles »."
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 7 : Quelle est l'influence de l'État sur l'évolution de l'emploi et du chômage ? Notions obligatoires du chapitre : Demande de travail (offres d'emploi émanant des entreprises et administrations) et ses déterminants (demande anticipée, coût du travail associant salaire brut et cotisations patronales, productivité du travail, substituabilité travail/capital) ; Offre de travail (demandes d'emploi émanant des ménages actifs) et ses déterminants (démographie, taux d'activité, arbitrage individuel travail/loisir) ; Salaire réel d'équilibre (modèle néoclassique de concurrence pure et parfaite) ; Imperfections et rigidités institutionnelles (salaire minimum / SMIC, Code du travail, négociations collectives de branche et accords d'entreprise) ; Plein emploi (chômage frictionnel incompressible) ; Sous-emploi (temps partiel subi et activité partielle) ; Chômage conjoncturel vs Chômage structurel. Capacités attendues :"
  },
  {
   "type": "ul",
   "items": [
    "Distinguer avec rigueur conceptuelle l'offre de travail de la demande de travail, et expliciter leur correspondance inversée avec les offres et demandes d'emploi.",
    "Identifier et expliquer les déterminants économiques de la demande de travail et évaluer les effets des rigidités institutionnelles sur le fonctionnement du marché.",
    "Caractériser et différencier le plein emploi, le sous-emploi, le chômage conjoncturel et le chômage structurel en appliquant la démarche d'argumentation économique (Constater, Expliquer, Illustrer)."
   ]
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche (Mise en dialogue initiale)"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Tour de table oral — 5 min)"
  },
  {
   "type": "h3",
   "text": "Sur le marché des biens (ex. l'automobile), ce sont les entreprises qui offrent les voitures. À votre avis, sur le marché du travail, qui \"offre\" son travail et qui le \"demande\" ?"
  },
  {
   "type": "h3",
   "text": "Un employeur en France est-il totalement libre de fixer le salaire de son nouvel employé à 500 euros par mois si ce dernier travaille à temps plein ? Pourquoi ?"
  },
  {
   "type": "h3",
   "text": "Que se passe-t-il pour les embauches si les entreprises prévoient que les commandes vont s'effondrer dans les six prochains mois ?"
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Hôtellerie-restauration et métiers en tension : le paradoxe de l'offre et de la demande de travail »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Alors que la France compte plus de deux millions de chômeurs au sens du BIT, des groupes hôteliers comme Accor, les artisans du bâtiment et l'industrie peinent à pourvoir plus de 350 000 postes vacants. Horaires décalés, pénibilité, niveau des salaires encadré par le SMIC et les grilles de branche, ou décalage de qualifications : sur le marché du travail, la rencontre entre l'offre de travail des ménages et la demande de travail des entreprises ne s'ajuste pas comme celle d'une simple marchandise. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Pénurie de main-d'œuvre : ils ont changé de métier — TF1 INFO (03:14)",
    "Consigne : Repérez dans le reportage qui formule les offres d'emploi (demande de travail), quels freins expliquent les difficultés de recrutement et quels leviers permettent aux actifs de s'ajuster aux besoins des entreprises."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Qualification économique) : À partir de la vidéo et du cas, traduisez avec le vocabulaire économique exact qui représente « l'offre de travail » et « la demande de travail », puis expliquez pourquoi les deux ne s'équilibrent pas spontanément dans les secteurs en tension."
  },
  {
   "type": "h3",
   "text": "Question 2 (Mécanisme & Institutions) : En quoi la force de travail se distingue-t-elle d'un bien marchand ordinaire, justifiant l'existence de règles protectrices (SMIC, Code du travail, conventions collectives) malgré le débat sur les rigidités du marché ?"
  },
  {
   "type": "h3",
   "text": "Déroulement du Cours magistral dialogué (3 temps interactifs)"
  },
  {
   "type": "h4",
   "text": "Temps 1 — L'inversion du vocabulaire : offre de travail (ménages) et demande de travail (entreprises)"
  },
  {
   "type": "p",
   "text": "A. Apport magistral structuré : L'analyse économique du marché du travail exige une stricte distinction sémantique pour éviter toute confusion fondamentale :"
  },
  {
   "type": "h3",
   "text": "La demande de travail (qui correspond aux offres d'emploi) : elle émane des unités de production (entreprises privées, administrations publiques, associations). Pour produire des biens et services, ces organisations achètent des volumes de travail. Cette demande dépend de 4 déterminants économiques :"
  },
  {
   "type": "ul",
   "items": [
    "La demande anticipée : prévisions de ventes et de commandes futures. C'est le déterminant premier : si les débouchés sont incertains ou orientés à la baisse, l'entreprise n'embauche pas.",
    "Le coût global du travail : montant total acquitté par l'employeur, incluant le salaire brut et les cotisations sociales patronales obligatoires.",
    "La productivité du travail : efficacité productive mesurée par unité de temps ou par salarié. Une productivité élevée justifie des salaires plus importants.",
    "La substituabilité travail/capital : arbitrage technologique et financier opéré entre l'emploi de main-d'œuvre et l'installation d'équipements robotisés ou de logiciels automatisés."
   ]
  },
  {
   "type": "h3",
   "text": "L'offre de travail (qui correspond aux demandes d'emploi) : elle provient des ménages composant la population active (actifs occupés et chômeurs). Elle découle de variables démographiques, du taux d'activité (notamment féminin et des seniors) et d'un arbitrage personnel entre valorisation pécuniaire du travail et valeur accordée au temps libre (loisir)."
  },
  {
   "type": "p",
   "text": "Dans le modèle théorique néoclassique de concurrence pure et parfaite (CPP), le marché s'ajuste automatiquement : le salaire réel constitue le prix d'équilibre flexible qui égalise offre et demande, assurant l'absence de chômage durable. Relance dialoguée (Débat flash en classe) : « Quand une entreprise publie une offre d'emploi de serveur dans un restaurant, s'agit-il d'une offre de travail ou d'une demande de travail en sciences économiques ? Pourquoi ? » Questions de vérification de la trace écrite (Temps 1) :"
  },
  {
   "type": "h3",
   "text": "Pourquoi l'employeur est-il un demandeur de travail alors que le langage courant le qualifie d'offreur d'emploi ?"
  },
  {
   "type": "h3",
   "text": "Si une entreprise constate une chute durable de ses prévisions de commandes, quel impact direct cela a-t-il sur sa demande de travail ?"
  },
  {
   "type": "h4",
   "text": "Temps 2 — Les rigidités institutionnelles : SMIC, droit du travail et négociations collectives"
  },
  {
   "type": "p",
   "text": "A. Apport magistral structuré : Dans les économies modernes, le marché du travail s'éloigne structurellement de la concurrence pure et parfaite sous l'effet de règles institutionnelles et conventionnelles protectrices :"
  },
  {
   "type": "ul",
   "items": [
    "Le salaire minimum légal (SMIC en France) : salaire plancher impératif interdisant à un employeur de rémunérer un travailleur en deçà d'un seuil horaire garanti, revalorisé selon l'inflation pour préserver le pouvoir d'achat.",
    "Le Code du travail : règles protectrices régissant la durée légale du travail (35h), les congés payés, la santé au travail et le formalisme impératif des procédures de licenciement.",
    "Les négociations collectives : accords conclus entre syndicats de salariés et organisations d'employeurs (au niveau des branches professionnelles et des entreprises) qui imposent des grilles salariales minimales hiérarchisées."
   ]
  },
  {
   "type": "p",
   "text": "Ces institutions créent des rigidités à la baisse des salaires. Selon l'analyse libérale, si le coût du travail imposé est supérieur à la productivité marginale des profils les moins qualifiés, les recruteurs renoncent à l'embauche, provoquant un chômage structurel. À l'inverse, pour l'analyse keynésienne, ces rigidités soutiennent les revenus, la consommation globale et la rentabilité des entreprises. Relance dialoguée (Débat flash en classe) : « Augmenter le SMIC ou les cotisations sociales patronales protège-t-il toujours l'emploi des travailleurs peu qualifiés, ou peut-il freiner certaines embauches ? » Questions de vérification de la trace écrite (Temps 2) :"
  },
  {
   "type": "h3",
   "text": "Citez deux mécanismes légaux ou conventionnels qui empêchent le salaire de baisser librement lors d'un excès d'offre de travail."
  },
  {
   "type": "h3",
   "text": "Expliquez la thèse selon laquelle un salaire minimum trop élevé pourrait accroître le chômage structurel."
  },
  {
   "type": "h4",
   "text": "Temps 3 — Plein emploi, sous-emploi et dynamiques du chômage conjoncturel / structurel"
  },
  {
   "type": "p",
   "text": "A. Apport magistral structuré : Les ajustements imparfaits du marché du travail se traduisent par des situations différenciées :"
  },
  {
   "type": "ul",
   "items": [
    "Le plein emploi : situation macroéconomique où toute personne disponible et désireuse de travailler trouve un emploi dans un délai court. Le taux de chômage y est résiduel (autour de 4 à 5 %), correspondant uniquement au chômage frictionnel de transition (temps d'orientation entre deux postes).",
    "Le sous-emploi (critères BIT / INSEE) : situation des personnes en emploi qui travaillent involontairement moins que la durée souhaitée (temps partiel subi à la recherche d'heures complémentaires) ou placées en chômage partiel (activité partielle temporaire).",
    "Chômage conjoncturel vs Chômage structurel : Le chômage conjoncturel résulte d'une baisse momentanée de l'activité économique liée au cycle (demande anticipée insuffisante). Le chômage structurel résulte de désajustements profonds et persistants : inadéquation spatiale ou de qualifications (mismatch), coût du travail et rigidités institutionnelles."
   ]
  },
  {
   "type": "p",
   "text": "Relance dialoguée (Paradoxe économique en classe) : « Un salarié travaillant 20 heures par semaine alors qu'il souhaite un temps plein de 35 heures est-il comptabilisé comme chômeur au sens du BIT ? Quelle est sa qualification économique exacte ? » Questions de vérification de la trace écrite (Temps 3) :"
  },
  {
   "type": "h3",
   "text": "Quelle est la distinction fondamentale entre une situation de chômage au sens du BIT et une situation de sous-emploi ?"
  },
  {
   "type": "h3",
   "text": "Une politique de relance budgétaire stimulant la consommation peut-elle résorber un chômage structurel d'inadéquation des compétences ? Justifiez."
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Schéma « Marché du travail & Rigidités institutionnelles »"
  },
  {
   "type": "h4",
   "text": "Schéma synthétique (Grilles opérationnelles Bac)"
  },
  {
   "type": "p",
   "text": "Tableau A : Offre vs Demande de travail et déterminants Notion économique Agents émetteurs & Sens courant Déterminants majeurs Demande de travail Entreprises & Administrations (Correspond aux offres d'emploi)"
  },
  {
   "type": "ul",
   "items": [
    "Demande anticipée (commandes prévues)",
    "Coût global du travail (salaires + cotisations)",
    "Productivité du facteur travail",
    "Degré de substituabilité travail/capital"
   ]
  },
  {
   "type": "p",
   "text": "Offre de travail Ménages actifs (Correspond aux demandes d'emploi)"
  },
  {
   "type": "ul",
   "items": [
    "Démographie et pyramide des âges",
    "Taux d'activité (femmes, seniors)",
    "Arbitrage travail / loisir"
   ]
  },
  {
   "type": "p",
   "text": "Tableau B : Plein emploi, Sous-emploi, Chômage conjoncturel vs structurel Situation Définition & Critères Causes & Exemples Plein emploi Taux de chômage résiduel bas (< 5 %). Toute personne disponible trouve un poste rapidement. Chômage frictionnel incompressible (transition d'orientation entre deux postes). Sous-emploi Personnes en emploi mais travaillant involontairement moins d'heures que souhaité. Temps partiel subi (cherche des heures sup.), activité/chômage partiel lors de ralentissements. Chômage conjoncturel Déficit temporaire d'emplois lié au cycle macroéconomique. Chute de la demande anticipée en période de récession économique. Chômage structurel Déséquilibre durable et persistant indépendant des fluctuations de court terme. Inadéquation des qualifications (mismatch), rigidités institutionnelles, coût du travail peu qualifié."
  },
  {
   "type": "p",
   "text": "Pièges fréquents à éviter à l'écrit du Bac :"
  },
  {
   "type": "ul",
   "items": [
    "Ne confondez jamais offre de travail et offre d'emploi : l'entreprise n'offre pas de travail, elle le demande en publiant une offre d'emploi.",
    "Un travailleur à temps partiel subi n'est pas un chômeur au sens du BIT car il a travaillé au moins 1 heure dans la semaine de référence : il est en situation de sous-emploi.",
    "Le coût du travail pour l'employeur ne se réduit pas au salaire net : il intègre les cotisations sociales salariales et patronales."
   ]
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "ul",
   "items": [
    "I. Les mécanismes fondamentaux du marché du travail : Offre de travail (ménages actifs), demande de travail (employeurs) et leurs déterminants respectifs.",
    "II. Un marché encadré par des règles institutionnelles : SMIC, Code du travail et conventions collectives comme sources de protection et de rigidités.",
    "III. Les déséquilibres du marché du travail : Plein emploi, sous-emploi, chômage conjoncturel et chômage structurel."
   ]
  },
  {
   "type": "h4",
   "text": "Lexique économique officiel à maîtriser"
  },
  {
   "type": "p",
   "text": "Demande de travail : Volume d'heures de travail ou nombre d'emplois demandés par les unités productives (entreprises, administrations). Offre de travail : Quantité de force de travail proposée par les ménages de la population active en contrepartie d'une rémunération. Demande anticipée : Niveau de production et de ventes prévu par les chefs d'entreprise pour les périodes à venir. Coût du travail : Ensemble des charges salariales supportées par l'employeur (salaire brut + cotisations patronales obligatoires). Rigidités institutionnelles : Règles légales et conventionnelles (SMIC, règles de licenciement, grilles de branche) limitant l'ajustement immédiat du salaire par le seul jeu du marché. Sous-emploi : Situation des actifs occupés exerçant un emploi involontairement inférieur à la durée légale ou normale."
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "p",
   "text": "Exercice 1 : Maîtrise du vocabulaire économique Reliez chacune des situations suivantes à la notion économique correspondante :"
  },
  {
   "type": "ul",
   "items": [
    "A. Offre de travail",
    "B. Demande anticipée",
    "C. Sous-emploi",
    "D. Demande de travail"
   ]
  },
  {
   "type": "h3",
   "text": "Une entreprise de transport publie une annonce pour recruter cinq chauffeurs-livreurs supplémentaires. (....)"
  },
  {
   "type": "h3",
   "text": "Un jeune diplômé envoie son CV à plusieurs entreprises de la région pour trouver un premier poste. (....)"
  },
  {
   "type": "h3",
   "text": "Un caissier de supermarché dispose d'un contrat de 15 heures par semaine mais souhaiterait travailler à temps plein. (....)"
  },
  {
   "type": "h3",
   "text": "L'estimation faite par un constructeur automobile du nombre de véhicules qu'il réussira à vendre l'année prochaine. (....)"
  },
  {
   "type": "p",
   "text": "Étude de cas globale : Les choix stratégiques de l'entreprise Logi-Est à Nancy La société Logi-Est, implantée dans la banlieue industrielle de Nancy, est spécialisée dans la logistique de tri et la préparation de colis pour les plateformes de commerce en ligne. Son dirigeant fait face à un double défi :"
  },
  {
   "type": "ul",
   "items": [
    "Les prévisions de ventes de ses principaux clients pour la fin d'année s'effondrent sous l'effet d'une crise macroéconomique générale réduisant la consommation des ménages.",
    "Parallèlement, la revalorisation légale du salaire minimum augmente mécaniquement le coût global du travail des nombreux préparateurs de commandes non qualifiés qu'emploie le site."
   ]
  },
  {
   "type": "p",
   "text": "Pour réagir, la direction décide de geler immédiatement ses recrutements prévus et fait chiffrer l'acquisition de robots automatisés de tri. Questions sur l'étude de cas :"
  },
  {
   "type": "h3",
   "text": "Identifiez dans le texte l'élément correspondant à la notion de « demande anticipée ». Quel impact sa diminution a-t-elle sur la demande de travail de l'entreprise Logi-Est ?"
  },
  {
   "type": "h3",
   "text": "Comment qualifie-t-on économiquement l'arbitrage consistant à remplacer des opérateurs de préparation par des bras robotisés ? Sur quels facteurs de comparaison repose ce choix ?"
  },
  {
   "type": "h3",
   "text": "Si de nombreuses entreprises adoptent la même réaction face à la chute d'activité, quel type de chômage va s'accroître à court terme ? Justifiez."
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Sujet d'évaluation : Lors d'une émission de débat économique, un intervenant déclare : « Pour en finir avec le chômage, la solution est simple : supprimons le SMIC et interdisons les négociations collectives ! Sans ces rigidités imposées, le coût du travail baissera immédiatement, les entreprises embaucheront massivement et le plein emploi sera garanti. » En mobilisant impérativement les notions de contraintes légales et conventionnelles, de salaire minimum, de chômage structurel et de demande anticipée, rédigez une réponse structurée et argumentée (environ 15 lignes) pour discuter cette affirmation. Vous montrerez que si un coût du travail trop élevé peut favoriser le chômage structurel de certains profils, sa baisse ne suffit pas à créer des emplois lorsque la demande anticipée est insuffisante. Barème officiel d'évaluation (10 points) :"
  },
  {
   "type": "ul",
   "items": [
    "Mobilisation et définition des notions économiques (3 pts) : SMIC, contraintes légales/conventionnelles, chômage structurel, demande anticipée.",
    "Argumentation économique nuancée (4 pts) : Explication des effets d'une baisse du coût du travail sur le chômage structurel d'une part, et démonstration du rôle central de la demande anticipée et du pouvoir d'achat d'autre part.",
    "Structure logique et rigueur d'expression (3 pts) : Démarche Constater-Expliquer-Illustrer, connecteurs logiques, conclusion nuancée."
   ]
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : En économie, le vocabulaire est inversé par rapport au langage courant : l'offre de travail émane des ménages actifs qui proposent leur force de travail (demandeurs d'emploi), tandis que la demande de travail émane des entreprises (ex. hôtellerie, BTP, industrie) qui proposent des offres d'emploi. L'ajustement n'est pas immédiat en raison de l'inadéquation des qualifications (nécessitant formation et reconversion), des conditions de travail (horaires coupés, mobilité géographique) et de l'arbitrage travail/rémunération."
  },
  {
   "type": "h3",
   "text": "Question 2 : Le travail est indissociable de la personne humaine, de sa santé et de sa dignité : laisser le salaire chuter sans plancher en cas d'excès d'offre de travail paupériserait les travailleurs sans garantir une demande globale suffisante. L'État et les partenaires sociaux encadrent donc le marché (SMIC, durée légale, conventions collectives) pour protéger le salarié en situation d'asymétrie face à l'employeur."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé des Relances dialoguées & Vérifications de trace écrite (Section 2)"
    },
    {
     "type": "h4",
     "text": "Temps 1 — Relance dialoguée : Une entreprise publiant une offre d'emploi de serveur exprime une demande de travail. Elle recherche des heures de travail à acquérir. C'est le candidat au poste qui apporte et propose son offre de force de travail."
    },
    {
     "type": "h4",
     "text": "Temps 1 — Trace écrite : Q1 : L'employeur formule une demande de travail car le facteur travail est un intrant qu'il achète sur le marché pour produire. Q2 : Si les commandes anticipées diminuent, l'entreprise réduit ou gèle sa demande de travail, car produire des invendus occasionnerait des pertes nettes."
    },
    {
     "type": "h4",
     "text": "Temps 2 — Relance dialoguée : Une revalorisation du SMIC soutient le pouvoir d'achat et la demande globale des ménages modestes (effet bénéfique). Cependant, pour des tâches à faible valeur ajoutée, si le coût total du travail dépasse la valeur marchande produite par l'employé, l'entreprise peut choisir de ne pas embaucher ou de substituer du capital au travail."
    },
    {
     "type": "h4",
     "text": "Temps 2 — Trace écrite : Q1 : Le SMIC (salaire plancher légal) et les conventions collectives de branche interdisent la baisse unilatérale des rémunérations. Q2 : Un salaire minimum supérieur à la productivité marginale des travailleurs non qualifiés désincite les employeurs à les recruter, alimentant un chômage structurel par rigidité des coûts."
    },
    {
     "type": "h4",
     "text": "Temps 3 — Paradoxe économique : Ce travailleur n'est pas chômeur au sens du BIT car il a effectué au moins une heure rémunérée durant la semaine de référence. Il est classé dans le sous-emploi (temps partiel subi), à l'intersection de l'emploi et de la privation d'activité désirée."
    },
    {
     "type": "h4",
     "text": "Temps 3 — Trace écrite : Q1 : Le chômeur BIT n'a aucun travail durant la semaine de référence, recherche activement et est disponible sous 15 jours. Le sous-employé a un emploi effectif mais travaille moins d'heures qu'il ne le souhaite. Q2 : Une relance par la demande stimule les carnets de commandes pour réduire le chômage conjoncturel, mais reste impuissante face à un chômage structurel issu de compétences inadaptées aux besoins techniques des recruteurs."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 : Entraînement et Étude de cas"
    },
    {
     "type": "p",
     "text": "Exercice 1 (Liaisons) : 1 = D (Demande de travail) ; 2 = A (Offre de travail) ; 3 = C (Sous-emploi) ; 4 = B (Demande anticipée). Étude de cas Logi-Est : Question 1 : La phrase « les prévisions de ventes de ses principaux clients pour la fin d'année s'effondrent » illustre la baisse de la demande anticipée. Face à ce repli des débouchés, l'entreprise gèle ses recrutements et comprime sa demande de travail. Question 2 : Il s'agit de la substituabilité travail/capital. La décision dépend de la comparaison entre le coût relatif du travail (salaire brut + cotisations patronales) et le coût du capital (achat et maintenance des robots amortis par rapport aux gains de productivité). Question 3 : Il s'agit d'une hausse du chômage conjoncturel, car le repli des embauches est directement causé par un choc négatif sur l'activité économique globale et la contraction temporaire des débouchés marchands."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Réponse argumentée sur 10 points"
    },
    {
     "type": "p",
     "text": "L'affirmation selon laquelle la suppression du SMIC et des négociations collectives garantirait le plein emploi s'appuie sur la thèse néoclassique : les contraintes légales et conventionnelles (salaire minimum légal, grilles conventionnelles) représentent des rigidités empêchant le salaire de s'ajuster librement à la baisse. Pour les travailleurs peu qualifiés dont la productivité est limitée, un coût du travail élevé dissuade les employeurs d'embaucher ou favorise l'automatisation, alimentant ainsi un chômage structurel. La baisse du salaire plancher pourrait donc inciter les entreprises à recruter davantage de main-d'œuvre non qualifiée. Cependant, cette analyse néglige un déterminant majeur de l'embauche : la demande anticipée. Une entreprise n'embauche que si elle prévoit des débouchés rentables pour ses produits. Réduire massivement les salaires comprime le pouvoir d'achat des ménages populaires et contracte la consommation globale, diminuant ainsi les carnets de commandes et provoquant une augmentation du chômage conjoncturel. De plus, les règles conventionnelles préservent la paix sociale, la motivation et la productivité des salariés. Dès lors, la flexibilisation du coût du travail ne suffit pas à éliminer le chômage en l'absence de perspectives économiques favorables."
    }
   ]
  }
 ]
};

window.COURSE_SOURCES["tstmg-eco"].ch07 = {
 "titre": "Politiques de l'emploi (Relance conjoncturelle, politiques actives, politiques passives et contraintes de la zone euro",
 "theme": "Thème 7 : Quelle est l'influence de l'État sur l'évolution de l'emploi et du chômage ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Travaux de groupe (analyse collaborative par ateliers d'îlots des leviers de lutte contre le chômage : relance budgétaire/monétaire et contraintes UE ➔ politiques actives ➔ politiques passives + restitution croisée) Livrable de synthèse finale : Matrice « Politiques actives vs passives & Contraintes Euro »"
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "ul",
   "items": [
    "Thème 7 : Quelle est l'influence de l'État sur l'évolution de l'emploi et du chômage ?",
    "Notions obligatoires : Chômage conjoncturel et politiques de relance de la demande (levier budgétaire, multiplicateur keynésien, levier monétaire / taux directeurs), contraintes institutionnelles de la zone euro (BCE indépendante et mandat de stabilité des prix autour de 2 %, Pacte de stabilité et de croissance : déficit < 3 % du PIB et dette < 60 % du PIB), politiques actives de l'emploi (lutte contre le chômage structurel : formation continue et reconversion, apprentissage/alternance, allègements de cotisations patronales sur les bas salaires, contrats aidés, accompagnement France Travail et Prime d'activité), politiques passives de l'emploi (amortissement social : allocations chômage, minima sociaux / stabilisateurs automatiques ; réduction de la population active : préretraites, âge de départ).",
    "Capacités attendues : Distinguer politiques actives et politiques passives de l'emploi ; expliquer les mécanismes de relance budgétaire et monétaire face au chômage conjoncturel et leurs contraintes dans la zone euro ; analyser l'adéquation d'une politique de l'emploi selon la nature du chômage selon la démarche d'argumentation économique (Constater, Expliquer, Illustrer)."
   ]
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "h3",
   "text": "Selon vous, est-il plus efficace pour un État de verser des allocations aux chômeurs ou de financer des formations professionnelles ? Pourquoi ?"
  },
  {
   "type": "h3",
   "text": "Quel lien faites-vous entre le taux d'intérêt d'un crédit bancaire et la création d'emplois par les entreprises ?"
  },
  {
   "type": "h3",
   "text": "Que signifie pour vous l'expression \"marché du travail rigide\" et quelles en sont les conséquences possibles sur l'embauche ?"
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Chômage conjoncturel ou structurel : adapter les politiques de l'emploi »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Lorsqu'un restaurant perd temporairement ses clients en période de récession, le motif du chômage diffère radicalement de celui d'un ouvrier industriel dont l'usine a fermé et dont les qualifications ne correspondent plus aux emplois vacants du BTP ou du numérique (ex. besoins d'alternants et de techniciens qualifiés chez Vinci). Entre indemnisation chômage (politique passive), soutien à la formation et à l'apprentissage (politique active) ou modèle danois de flexisécurité, l'État doit adapter ses instruments au diagnostic posé, sous la contrainte budgétaire européenne. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Quels sont les différents types de chômage ? — Les Clés de l'éco | Lumni (02:46)",
    "Consigne : Repérez dans la vidéo les deux parcours professionnels opposés (industrie vs restauration) ainsi que les réponses publiques adaptées à chaque forme de chômage."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Qualification économique) : À partir des deux exemples de la vidéo, distinguez rigoureusement le chômage conjoncturel (lié au ralentissement de l'activité) du chômage structurel (inadéquation spatiale ou de qualifications)."
  },
  {
   "type": "h3",
   "text": "Question 2 (Adéquation des politiques) : Expliquez pourquoi une simple indemnisation financière (politique passive) ne suffit pas à résorber le chômage structurel et précisez quels leviers de politique active l'État doit mobiliser."
  },
  {
   "type": "h3",
   "text": "Travaux de groupe : Ateliers d'îlots et restitution croisée"
  },
  {
   "type": "p",
   "text": "Consigne d'organisation des îlots (25 min en groupe + 15 min de restitution croisée) : La classe est répartie en trois pôles d'îlots d'experts. Chaque îlot traite un dossier thématique précis, répond à ses questions de mission, puis renseigne la grille de restitution croisée commune."
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 1 — La lutte contre le chômage conjoncturel et le double verrou européen"
  },
  {
   "type": "p",
   "text": "Lorsque l'économie traverse une récession ou un ralentissement soudain, la demande globale adressée aux entreprises fléchit fortement. Face au manque de débouchés, les entreprises réduisent leur production et ajustent leurs effectifs : il s'agit du chômage conjoncturel (d'inspiration keynésienne). Pour rétablir l'activité, la théorie préconise des politiques macroéconomiques de relance de la demande fondées sur deux leviers majeurs :"
  },
  {
   "type": "h3",
   "text": "Le levier budgétaire : L'État accroît ses dépenses publiques (commandes publiques, infrastructures) et revalorise les prestations sociales destinées aux ménages modestes à forte propension à consommer. Cette dépense autonome active le multiplicateur keynésien, induisant une expansion de la production et de l'emploi."
  },
  {
   "type": "h3",
   "text": "Le levier monétaire : La banque centrale abaisse ses taux d'intérêt directeurs. Le refinancement bancaire devenant moins onéreux, le coût du crédit diminue pour les ménages (consommation, immobilier) et pour les entreprises (investissements productifs), soutenant les embauches."
  },
  {
   "type": "p",
   "text": "Le double verrou institutionnel en zone euro :"
  },
  {
   "type": "ul",
   "items": [
    "Verrou monétaire : La politique monétaire est déléguée exclusivement à la Banque centrale européenne (BCE), indépendante des gouvernements. Son mandat prioritaire statutaire est la stabilité des prix (taux d'inflation proche de 2 % à moyen terme), et non la régulation directe de l'emploi national.",
    "Verrou budgétaire : La surveillance budgétaire européenne (Pacte de stabilité et de croissance) encadre strictement les finances publiques nationales. Le déficit public ne doit pas excéder 3 % du PIB et la dette publique 60 % du PIB, limitant l'ampleur des plans de relance par l'emprunt."
   ]
  },
  {
   "type": "p",
   "text": "Mission de l'Îlot 1 :"
  },
  {
   "type": "h3",
   "text": "Expliquez la chaîne causale reliant une baisse des taux directeurs et une hausse de l'investissement des entreprises."
  },
  {
   "type": "h3",
   "text": "Démontrez pourquoi un État membre de l'UE ne peut pas décider seul de dévaluer sa monnaie ou de creuser librement son déficit pour relancer l'emploi."
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 2 — Les politiques actives de l'emploi face au chômage structurel"
  },
  {
   "type": "p",
   "text": "Le chômage contemporain découle fréquemment de rigidités durables et d'inadéquations entre compétences disponibles et besoins du système productif. Pour traiter ce chômage structurel, l'État met en place des politiques actives de l'emploi, qui agissent directement sur le fonctionnement du marché du travail :"
  },
  {
   "type": "h3",
   "text": "Valorisation du capital humain et employabilité : Financement de la formation professionnelle continue, dispositifs de requalification vers les métiers porteurs (numérique, transition écologique) et renforcement de l'alternance/apprentissage pour faciliter l'accès à l'emploi des jeunes actifs."
  },
  {
   "type": "h3",
   "text": "Allègement du coût du travail : Exonérations de cotisations sociales patronales sur les salaires proches du SMIC (dispositifs d'allègements généraux) pour inciter les employeurs à embaucher des salariés peu qualifiés, sans réduire le salaire net perçu."
  },
  {
   "type": "h3",
   "text": "Intermédiation et incitations au travail : Accompagnement individualisé via le service public de l'emploi (France Travail) pour fluidifier la rencontre entre offre et demande de travail ; versement de compléments de revenus (Prime d'activité) pour encourager l'exercice d'une activité professionnelle et éviter les trappes à inactivité."
  },
  {
   "type": "p",
   "text": "Mission de l'Îlot 2 :"
  },
  {
   "type": "h3",
   "text": "En quoi les allègements de cotisations sociales patronales modifient-ils l'arbitrage de l'employeur entre capital et travail non qualifié ?"
  },
  {
   "type": "h3",
   "text": "Pourquoi dit-on que les politiques actives « créent ou facilitent l'accès à l'emploi » plutôt que de simplement compenser une perte de revenu ?"
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 3 — Les politiques passives de l'emploi et l'amortissement social"
  },
  {
   "type": "p",
   "text": "À l'inverse des politiques actives, les politiques passives de l'emploi ne cherchent ni à modifier la qualification des travailleurs ni à agir directement sur le volume global des créations d'emplois. Leur vocation première est d'ordre redistributif et social : elles rendent la privation d'emploi socialement tolérable en compensant la perte de revenu."
  },
  {
   "type": "h3",
   "text": "Indemnisation et solidarité (Stabilisateurs automatiques) : Versement des allocations d'assurance chômage calculées sur le salaire antérieur et octroi de minima sociaux (RSA, ASS). Au-delà de la protection sociale des personnes vulnérables, ces revenus de remplacement soutiennent la consommation globale en période de récession."
  },
  {
   "type": "h3",
   "text": "Retrait de la population active disponible : Mise en place de régimes de préretraite, abaissement temporaire de l'âge légal de départ ou allongement de la durée de scolarité obligatoire. L'objectif historique consistait à réduire l'offre de travail globale sur le marché pour libérer des postes au profit des plus jeunes."
  },
  {
   "type": "p",
   "text": "Mission de l'Îlot 3 :"
  },
  {
   "type": "h3",
   "text": "Comment les indemnités chômage agissent-elles comme un « stabilisateur automatique » lors d'une dégradation conjoncturelle ?"
  },
  {
   "type": "h3",
   "text": "Quelles limites financières et démographiques ont conduit les pouvoirs publics à abandonner progressivement les dispositifs de préretraite massive ?"
  },
  {
   "type": "p",
   "text": "Grille de restitution croisée (Mise en commun en classe) Renseignez ce tableau de synthèse lors des prises de parole de chaque groupe d'experts : Îlot Notions clés dégagées Mécanisme économique pivot Piège évité Îlot 1 Chômage conjoncturel, multiplicateurs, BCE, PSC. Baisse des taux et dépenses publiques ➔ reprise de la demande et de l'investissement. Ne pas croire qu'un pays de l'UE gère sa monnaie ou s'endette sans limite. Îlot 2 Chômage structurel, formation, exonérations, France Travail. Amélioration des qualifications et baisse du coût du travail ➔ hausse de l'employabilité. Ne pas assimiler la politique active à une simple allocation de subsistance. Îlot 3 Politiques passives, allocations, préretraite, stabilisateurs. Maintien du revenu des inactifs ➔ préservation de la cohésion et de la consommation. Ne pas penser que la politique passive crée directement de nouveaux postes de travail."
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Matrice « Politiques actives vs passives & Contraintes Euro »"
  },
  {
   "type": "h4",
   "text": "Matrice « Politiques actives vs passives & Contraintes Euro » (Synthèse opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Critère d'analyse Relance conjoncturelle Politiques actives Politiques passives Objectif principal Stimuler la demande globale pour redresser les carnets de commandes. Accroître le niveau de l'emploi et adapter l'offre de travail. Amortir la perte financière du chômage et soutenir la subsistance. Type de chômage ciblé Chômage conjoncturel (keynésien). Chômage structurel et chômage de longue durée. Tous types de chômage (gestion sociale des chômeurs). Leviers et dispositifs Dépenses publiques, aides d'urgence, baisse des taux directeurs. Formation continue, contrats d'alternance, allègements de cotisations Fillon, Prime d'activité. Allocations Unédic, RSA, ASS, dispenses de recherche, départs anticipés. Effets économiques Effet multiplicateur keynésien, relance de l'investissement et de la consommation. Hausse de l'employabilité, baisse du coût du travail sans rogner le salaire net. Soutien du revenu disponible (stabilisateur automatique) et lutte contre la grande pauvreté. Limites et contraintes Encadrement PSC (déficit < 3 %, dette < 60 %) et politique BCE centrée sur l'inflation. Coût budgétaire élevé, effets d'aubaine, délais d'efficacité de la formation. Aucune création directe d'emplois, risque de trappe à inactivité, coût insoutenable des préretraites. Pièges fréquents à éviter à l'écrit du Bac :"
  },
  {
   "type": "ul",
   "items": [
    "Ne confondez pas allègements de cotisations et baisse de salaire : Les exonérations patronales réduisent le coût du travail pour l'entreprise sans amputer la rémunération nette perçue par le travailleur.",
    "Ne considérez pas les politiques passives comme inutiles : Même si elles ne créent pas d'emplois, elles évitent l'effondrement de la consommation des ménages et préservent la cohésion sociale.",
    "Attention à la souveraineté monétaire : La France ne dispose plus du pouvoir de modifier unilatéralement les taux directeurs depuis le transfert de cette compétence à la BCE."
   ]
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "p",
   "text": "I. Les politiques macroéconomiques face au chômage conjoncturel et leurs contraintes A. Les mécanismes traditionnels de relance de la demande (budgétaire et monétaire) B. Le cadre contraignant de la zone euro : souveraineté monétaire déléguée à la BCE et pacte de stabilité II. Les politiques actives de l'emploi : fluidifier et adapter l'offre de travail A. L'élévation du capital humain par la formation continue et l'apprentissage B. L'abaissement du coût du travail non qualifié et l'accompagnement vers l'emploi III. Les politiques passives : indemniser et réguler le volume des actifs A. Le rôle d'amortisseur social et de stabilisateur automatique des allocations B. Les politiques de retrait du marché du travail face à l'enjeu du vieillissement démographique"
  },
  {
   "type": "h4",
   "text": "Lexique économique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "Chômage conjoncturel : Chômage causé par un ralentissement temporaire de l'activité économique entraînant une insuffisance des débouchés pour les entreprises.",
    "Chômage structurel : Chômage lié à des déséquilibres pérennes du marché du travail (inadéquation des qualifications, coût du travail, rigidités institutionnelles).",
    "Politiques actives : Ensemble des interventions publiques cherchant directement à créer des emplois, à fluidifier les recrutements ou à développer l'employabilité des actifs.",
    "Politiques passives : Mesures compensant financièrement la privation d'emploi sans modifier directement le marché du travail (indemnisations, préretraites).",
    "Multiplicateur keynésien : Mécanisme par lequel une dépense publique initiale génère un accroissement de la production nationale d'un montant supérieur à la dépense engagée.",
    "Stabilisateur automatique : Mécanisme budgétaire par lequel les dépenses sociales augmentent automatiquement en phase de ralentissement économique, amortissant la chute de la consommation globale."
   ]
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "p",
   "text": "Exercice 1 : Qualifications économiques des politiques de l'emploi Cochez la bonne option pour chaque mesure et formulez une justification rigoureuse :"
  },
  {
   "type": "h3",
   "text": "Financement d'un dispositif de reconversion professionnelle pour les ouvriers du textile vers les métiers du numérique."
  },
  {
   "type": "p",
   "text": "☐ Politique Active      ☐ Politique Passive"
  },
  {
   "type": "h3",
   "text": "Versement d'une allocation chômage mensuelle aux demandeurs d'emploi en fin de droit."
  },
  {
   "type": "p",
   "text": "☐ Politique Active      ☐ Politique Passive"
  },
  {
   "type": "h3",
   "text": "Baisse massive des cotisations patronales pour toute entreprise embauchant un jeune de moins de 25 ans en CDI."
  },
  {
   "type": "p",
   "text": "☐ Politique Active      ☐ Politique Passive"
  },
  {
   "type": "h3",
   "text": "Incitation financière permettant l'avancement de l'âge de la retraite pour les métiers pénibles."
  },
  {
   "type": "p",
   "text": "☐ Politique Active      ☐ Politique Passive Étude de cas globale : Crise et mutations dans la filière automobile (Grand Est) La région fait face à une situation économique particulièrement contrastée et complexe :"
  },
  {
   "type": "ul",
   "items": [
    "D'un côté, suite au ralentissement mondial, les constructeurs automobiles traditionnels réduisent leur production et annoncent des milliers de licenciements économiques.",
    "De l'autre, une nouvelle usine de batteries électriques ne parvient pas à recruter les 500 techniciens spécialisés (chimie, maintenance) dont elle a urgemment besoin.",
    "L'État annonce un plan de soutien : hausse des dépenses publiques (achats de véhicules administratifs, soutien à la recherche).",
    "La région finance une vaste campagne de requalification des ouvriers thermiques vers l'électrique.",
    "L'État garantit enfin un revenu minimum de transition pour les plus âgés ne pouvant retrouver d'emploi."
   ]
  },
  {
   "type": "p",
   "text": "Questions sur l'étude de cas :"
  },
  {
   "type": "h3",
   "text": "À partir du texte, identifiez et qualifiez précisément les deux formes de chômage (structurel et conjoncturel) présentes simultanément dans la région Grand Est. Justifiez votre réponse."
  },
  {
   "type": "h3",
   "text": "Identifiez dans l'étude de cas la mesure qui relève d'une \"politique de relance de la demande\". Quel type de chômage cette mesure vise-t-elle spécifiquement à combattre ?"
  },
  {
   "type": "h3",
   "text": "Analysez le financement de la campagne de requalification professionnelle. S'agit-il d'une politique active ou passive de l'emploi ? Expliquez en quoi elle vise à \"améliorer le fonctionnement du marché du travail\"."
  },
  {
   "type": "h3",
   "text": "Qualifiez l'action de l'État concernant la garantie d'un revenu minimum de transition pour les employés les plus âgés. Quel est le but précis de ce type d'intervention publique selon le cours ?"
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Sujet d'évaluation court (Noté sur 10 points) : Un représentant syndical déclare lors d'une interview télévisée : \"La seule vraie solution face au chômage est sociale ! Le gouvernement doit se concentrer uniquement sur le versement massif d'allocations pour que les exclus ne sombrent pas dans la pauvreté, et forcer l'avancement de l'âge de la retraite pour tout le monde à 55 ans afin de libérer des places.\" En mobilisant impérativement vos connaissances économiques, les notions de politiques passives de l'emploi, de politiques actives de l'emploi, de chômage structurel, et en intégrant la notion de surveillance de la politique budgétaire européenne, rédigez une argumentation critique (15 à 20 lignes) pour démontrer les profondes limites économiques et financières d'une stratégie qui reposerait exclusivement sur l'approche défendue par ce représentant syndical. Barème d'évaluation officiel :"
  },
  {
   "type": "ul",
   "items": [
    "Compréhension des notions & rigueur terminologique (3 pts) : Distinction nette entre mesures actives et passives ; caractérisation du chômage structurel.",
    "Qualité de l'argumentation économique (4 pts) : Démonstration des risques (trappe à inactivité, persistance de l'inadéquation des qualifications, coût économique des retraites à 55 ans).",
    "Intégration du cadre européen & forme (3 pts) : Règles budgétaires du PSC (3 % et 60 %), structure logique (introduction, développement articulé, conclusion)."
   ]
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : Le chômage conjoncturel découle d'un ralentissement temporaire de la croissance et d'une insuffisance de la demande globale (ex. fermeture d'un restaurant lors d'une crise : dès que l'activité repart, le salarié qualifié retrouve un poste). Le chômage structurel résulte de mutations profondes et durables du système productif : inadéquation entre les qualifications détenues et celles recherchées par les entreprises, freins à la mobilité géographique ou rigidités institutionnelles."
  },
  {
   "type": "h3",
   "text": "Question 2 : Les politiques passives (allocations chômage, minima sociaux) jouent un rôle indispensable d'amortisseur social et de soutien à la consommation, mais elles ne modifient pas les compétences des demandeurs d'emploi. Face au chômage structurel, l'État doit déployer des politiques actives (formation professionnelle continue, apprentissage, accompagnement France Travail, baisse du coût du travail peu qualifié) pour restaurer l'employabilité."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Ateliers Îlots 1, 2 et 3"
    },
    {
     "type": "p",
     "text": "Îlot 1 : La baisse des taux directeurs réduit les coûts d'emprunt des banques, qui consentent des crédits moins chers aux entreprises. Les projets d'investissement deviennent rentables, favorisant l'achat d'équipements et l'embauche. Au sein de la zone euro, la souveraineté monétaire appartient à la BCE (mandat d'inflation à 2 %) et les déficits sont encadrés par le PSC (< 3 % du PIB et < 60 % de dette), empêchant toute relance unilatérale inconsidérée. Îlot 2 : L'exonération de cotisations patronales réduit le coût global du travail peu qualifié, limitant l'incitation à substituer du capital au travail. Les politiques actives ciblent l'insertion professionnelle et l'adaptation durable des compétences, permettant de résorber le chômage structurel à sa racine. Îlot 3 : Les allocations chômage maintiennent le pouvoir d'achat lors d'un choc conjoncturel, évitant l'effondrement de la consommation (stabilisateurs automatiques). Toutefois, les préretraites massives sont devenues intenables en raison du ratio actifs/retraités et de l'explosion du coût pour les régimes de retraite."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 : Qualification et Étude de cas Grand Est"
    },
    {
     "type": "p",
     "text": "Exercice 1 : 1. Active (hausse des compétences et employabilité). 2. Passive (indemnisation sans action sur l'offre de travail). 3. Active (abaissement du coût du travail pour inciter au recrutement). 4. Passive (retrait d'actifs pour réduire l'offre de travail globale). Étude de cas : 1. Conjoncturel (ralentissement mondial et repli de la production automobile) ; Structurel (inadéquation : 500 postes vacants dans les batteries face à des compétences thermiques inadaptées). 2. Achat de véhicules administratifs et soutien recherche = relance par la demande (combat le chômage conjoncturel). 3. Requalification = politique active, car elle transforme le capital humain et adapte l'offre aux besoins des entreprises. 4. Revenu minimum = politique passive, garantissant la dignité financière sans créer d'emploi."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Réponse argumentée sur 10 points"
    },
    {
     "type": "p",
     "text": "Éléments de réponse attendus : L'approche syndicale repose exclusivement sur des politiques passives (allocations et retrait d'actifs via la retraite à 55 ans). Une telle démarche présente trois impasses économiques majeures :"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Inadaptation face au chômage structurel : Les allocations ne créent pas d'emplois et ne corrigent pas le déficit de compétences. Dans les secteurs en mutation (technologie, transition verte), sans politiques actives de formation, les postes demeurent vacants."
  },
  {
   "type": "h3",
   "text": "Insoutenabilité financière et règles européennes : Des allocations sans contrepartie et des retraites à 55 ans creuseraient massivement le déficit public, violant immédiatement les critères de Maastricht (déficit sous les 3 % et dette sous 60 % du PIB) et exposant la France à des sanctions européennes."
  },
  {
   "type": "h3",
   "text": "Effets pervers sur l'offre : Le retrait précoce des travailleurs prive l'économie de forces productives expérimentées et fragilise l'équilibre des régimes par répartition face au vieillissement de la population. Une stratégie efficace doit impérativement combiner amortissement social raisonné et politiques actives d'élévation des compétences."
  }
 ]
};

window.COURSE_SOURCES["tstmg-eco"].ch08 = {
 "titre": "Les transformations du commerce mondial (Régionalisation, DIPP, balance commerciale, FMN et IDE",
 "theme": "Thème 8 : Comment organiser le commerce international dans un contexte d'ouverture des échanges ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Classe inversée (Phase 1 à la maison : repérage autonome de la régionalisation et de la DIPP, de la balance des biens et services et des stratégies des FMN/IDE + vidéo | Phase 2 en classe : atelier d'analyse des chaînes de valeur et des soldes commerciaux) Livrable de synthèse finale : Schéma « DIPP, Compétitivité & Balance commerciale »"
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 8 : Comment organiser le commerce international dans un contexte d'ouverture des échanges ? Notions obligatoires : Essor des échanges et régionalisation des échanges (UE, AEUMC, ASEAN), Décomposition Internationale des Processus Productifs (DIPP) / segmentation de la chaîne de valeur ajoutée (« courbe du sourire »), biens intermédiaires, balance des biens et services (exportations, importations, solde commercial excédentaire ou déficitaire), compétitivité-prix et compétitivité hors-prix, Firmes Multinationales (FMN), Investissements Directs à l'Étranger (IDE : seuil supérieur ou égal à 10 % des droits de vote ou création ex nihilo / greenfield ; IDE verticaux vs IDE horizontaux) et effets contrastés sur les pays d'accueil et d'origine. Capacités attendues : Expliquer l'essor du commerce international, la régionalisation et la segmentation de la chaîne de valeur ; interpréter le solde de la balance des biens et services et distinguer compétitivité-prix et hors-prix ; analyser les stratégies d'IDE des FMN et leurs effets économiques selon la démarche d'argumentation économique (Constater, Expliquer, Illustrer)."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "h3",
   "text": "Regardez les étiquettes de vos vêtements ou le dos de vos smartphones : de quels pays proviennent-ils majoritairement ?"
  },
  {
   "type": "h3",
   "text": "À votre avis, un produit électronique moderne est-il conçu, fabriqué et assemblé à 100 % dans un seul et même pays ?"
  },
  {
   "type": "h3",
   "text": "Avez-vous déjà entendu parler des \"firmes multinationales\" ? Pouvez-vous en citer au moins trois qui sont présentes dans votre quotidien ?"
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Apple, Foxconn et TSMC : chaîne de valeur mondiale, IDE et balance extérieure »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Un iPhone vendu en Europe illustre la Décomposition Internationale des Processus Productifs (DIPP) : conçu en Californie par Apple (R&D, design et marketing à forte valeur ajoutée), il intègre des puces gravées à Taïwan (TSMC), des écrans sud-coréens, et est assemblé par Foxconn en Chine et de plus en plus en Inde via des Investissements Directs à l'Étranger (IDE). Ces flux croisés de composants, de services et de capitaux redessinent la « courbe du sourire » et pèsent directement sur le solde commercial des nations. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : La balance des paiements — Cité de l'Économie (Citéco) (05:25)",
    "Consigne : Repérez pendant le visionnage comment sont comptabilisés les échanges de biens et de services (solde excédentaire ou déficitaire) ainsi que les flux d'investissements directs à l'étranger (IDE)."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Repérage & Qualification) : À l'aide du cas Apple et de la vidéo, distinguez les étapes immatérielles à forte valeur ajoutée des étapes d'assemblage matériel, et expliquez pourquoi les firmes multinationales fragmentent ainsi leur production via des IDE."
  },
  {
   "type": "h3",
   "text": "Question 2 (Analyse macroéconomique) : À partir de la vidéo Citéco, expliquez comment se mesure le solde des échanges extérieurs de biens et services d'un pays et ce que révèle un déficit commercial structurel sur sa compétitivité."
  },
  {
   "type": "h3",
   "text": "Scénario pédagogique en classe inversée (Maison vs Classe)"
  },
  {
   "type": "h4",
   "text": "Phase 1 — Travail préparatoire à la maison (Avant la séance — 25 min)"
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome A : Régionalisation des échanges et segmentation de la chaîne de valeur (DIPP)"
  },
  {
   "type": "p",
   "text": "Depuis 1945, les accords multilatéraux (GATT puis OMC en 1995) ont abaissé les barrières douanières tarifaires. Toutefois, la mondialisation des échanges s'accompagne d'une intense régionalisation des flux, structurée autour de trois pôles majeurs :"
  },
  {
   "type": "ul",
   "items": [
    "L'Union européenne (UE) : près des deux tiers du commerce des pays membres s'effectuent entre États membres (marché unique sans frontières tarifaires).",
    "L'AEUMC (ex-ALÉNA) : zone de libre-échange unissant les États-Unis, le Canada et le Mexique.",
    "L'ASEAN : association régionale d'Asie du Sud-Est, moteur des échanges industriels asiatiques."
   ]
  },
  {
   "type": "p",
   "text": "Parallèlement, la production est marquée par la Décomposition Internationale des Processus Productifs (DIPP), désignant le fractionnement géographique des étapes de production selon les avantages spécifiques des territoires. Ce phénomène est modélisé par la « courbe du sourire » :"
  },
  {
   "type": "ul",
   "items": [
    "Segments amont et aval (très forte valeur ajoutée) : R&D, conception, ingénierie, marketing, distribution et service client, implantés dans les pays avancés disposant d'une main-d'œuvre très qualifiée.",
    "Segment central (faible valeur ajoutée) : fabrication standardisée et assemblage manuel, localisés dans les pays en développement ou émergents à faibles coûts salariaux."
   ]
  },
  {
   "type": "p",
   "text": "Cette fragmentation démultiplie le trafic des biens intermédiaires (produits semi-finis, matières transformées, puces électroniques, moteurs) qui traversent plusieurs frontières avant l'obtention du produit fini, constituant plus de 50 % du commerce mondial de marchandises."
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome B : La balance des biens et services et les leviers de compétitivité"
  },
  {
   "type": "p",
   "text": "Pour mesurer les flux commerciaux d'une économie avec l'extérieur, la comptabilité nationale établit la balance des biens et services. Ce document statistique récapitule deux catégories de flux :"
  },
  {
   "type": "ul",
   "items": [
    "Les exportations : ventes de biens et services nationaux à des agents économiques non-résidents (générant des entrées monétaires de devises).",
    "Les importations : achats de biens et services étrangers par des agents résidents nationaux (générant des sorties de devises)."
   ]
  },
  {
   "type": "p",
   "text": "Le solde commercial s'obtient par la formule : Solde = Exportations - Importations."
  },
  {
   "type": "ul",
   "items": [
    "Solde excédentaire (Exportations supérieures aux Importations) : capacité de financement et créance nette sur l'extérieur.",
    "Solde déficitaire (Importations supérieures aux Exportations) : besoin de financement extérieur et dépendance aux productions étrangères."
   ]
  },
  {
   "type": "p",
   "text": "Le solde de la balance commerciale reflète la compétitivité des entreprises résidentes à travers deux composantes clés :"
  },
  {
   "type": "ul",
   "items": [
    "Compétitivité-prix : capacité à proposer des biens ou services à des prix inférieurs à ceux des concurrents (maîtrise du coût salarial unitaire, de l'énergie, de la fiscalité et taux de change de la monnaie).",
    "Compétitivité hors-prix (ou structurelle) : capacité à vendre indépendamment du prix, grâce à la qualité supérieure, l'innovation technique, le design, l'image de marque et la qualité du service après-vente."
   ]
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome C : Firmes Multinationales (FMN) et Investissements Directs à l'Étranger (IDE)"
  },
  {
   "type": "p",
   "text": "Une Firme Multinationale (FMN) est une entreprise disposant d'un siège social dans son pays d'origine et d'au moins une filiale de production ou de distribution à l'étranger. Elle déploie sa stratégie mondiale au moyen d'Investissements Directs à l'Étranger (IDE), définis sur le plan statistique comme l'acquisition d'au moins 10 % du capital avec droit de vote d'une entreprise étrangère, ou la création complète d'une nouvelle entité (implantation « greenfield »). Typologie des stratégies d'IDE :"
  },
  {
   "type": "ul",
   "items": [
    "IDE verticaux (recherche de coûts réduits) : délocalisation d'un maillon de la chaîne vers un pays où la main-d'œuvre est peu coûteuse, la fiscalité légère ou les matières premières disponibles, afin de réexporter les composants ou biens assemblés vers d'autres marchés.",
    "IDE horizontaux (conquête de marchés) : création ou rachat d'une unité directement au cœur du marché de destination afin de contourner des droits de douane, réduire les frais de transport et adapter l'offre aux préférences locales."
   ]
  },
  {
   "type": "p",
   "text": "Effets économiques contrastés des IDE :"
  },
  {
   "type": "ul",
   "items": [
    "Pour le pays d'accueil : effets positifs (création d'emplois, rentrées fiscales, transferts de compétences et de technologie) ; risques (rapatriement des bénéfices, pressions sur les normes sociales et environnementales, dépendance économique).",
    "Pour le pays d'origine : effets positifs (hausse de la compétitivité globale des entreprises nationales, recentrage sur la haute valeur ajoutée) ; risques (destructions d'emplois peu qualifiés, désindustrialisation locale)."
   ]
  },
  {
   "type": "p",
   "text": "Auto-contrôle à préparer avant le cours (Q1 à Q4)"
  },
  {
   "type": "h3",
   "text": "Q1. Expliquez la notion de Décomposition Internationale des Processus Productifs (DIPP) et justifiez, en utilisant la « courbe du sourire », pourquoi un pays assembleur capte une part de valeur ajoutée plus faible qu'un pays concepteur."
  },
  {
   "type": "h3",
   "text": "Q2. Définissez ce qu'est un bien intermédiaire et expliquez comment la DIPP a entraîné l'explosion du commerce mondial de ces biens."
  },
  {
   "type": "h3",
   "text": "Q3. Présentez la structure de la balance des biens et services (flux enregistrés) et précisez la signification économique d'un solde déficitaire."
  },
  {
   "type": "h3",
   "text": "Q4. Distinguez la logique d'un IDE vertical de celle d'un IDE horizontal, puis mentionnez un risque économique associé pour le pays d'accueil."
  },
  {
   "type": "h4",
   "text": "Phase 2 — Atelier d'appropriation en classe : Audit de chaînes de valeur et balances commerciales (En séance — 35 min)"
  },
  {
   "type": "p",
   "text": "Déroulement chronométré de l'atelier collaboratif :"
  },
  {
   "type": "ul",
   "items": [
    "Étape 1 — Confrontation croisée des fiches de découverte (10 min) : En binôme, vérification mutuelle des réponses à l'auto-contrôle (Q1 à Q4). Clarification par l'enseignant des notions de solde commercial et de courbe du sourire projetées au tableau.",
    "Étape 2 — Résolution guidée d'études de cas appliquées (15 min) : Traitement de l'Exercice 1 (QCM argumentés) et analyse collective de la stratégie de l'entreprise Stanislas-Tech (classification des segments amont/aval, identification des biens intermédiaires et qualification juridique et financière de l'IDE au Vietnam).",
    "Étape 3 — Synthèse collective et restitution au tableau (10 min) : Complétion interactive du schéma récapitulatif « DIPP, Compétitivité & Balance commerciale » et validation des repères d'argumentation économique pour l'examen du Bac."
   ]
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Schéma « DIPP, Compétitivité & Balance commerciale »"
  },
  {
   "type": "h4",
   "text": "Schéma « DIPP, Compétitivité & Balance commerciale » (Grille opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Tableau A : DIPP, Compétitivité et Solde commercial Segment de la DIPP Activités & Valeur Ajoutée (Courbe du sourire) Levier de compétitivité & Flux commerciaux Amont (Conception) R&D, conception, brevets techniques, design industriel. Valeur ajoutée maximale. Compétitivité hors-prix (innovation, avance technologique). Exportations de brevets et de technologies de pointe. Centre (Fabrication) Fabrication de pièces détachées, assemblage mécanique standardisé. Faible valeur ajoutée. Compétitivité-prix (salaires bas, charges allégées). Importations massives de biens intermédiaires et réexportation de biens assemblés. Aval (Commercialisation) Marketing, logistique avancée, distribution, services après-vente (SAV). Très forte valeur ajoutée. Compétitivité hors-prix (image de marque, fidélisation, fiabilité du service). Ventes de produits finis aux consommateurs finaux."
  },
  {
   "type": "p",
   "text": "Tableau B : Typologie des IDE et effets contrastés Nature de l'IDE Objectif stratégique Effets contrastés (Accueil vs Origine) IDE vertical (compétitivité-coût) Délocalisation d'étapes de fabrication pour profiter de coûts salariaux bas et d'avantages fiscaux. Accueil : industrialisation et emplois, mais dépendance économique. Origine : baisse des prix de revient, mais pertes d'emplois peu qualifiés. IDE horizontal (conquête de marché) Implantation directe sur la zone de consommation pour contourner les droits de douane et s'adapter aux clients locaux. Accueil : nouveaux investissements et offre enrichie. Origine : profits et dividendes rapatriés au siège sans destructions massives d'usines nationales."
  },
  {
   "type": "p",
   "text": "Pièges fréquents à éviter à l'écrit du Bac :"
  },
  {
   "type": "ul",
   "items": [
    "Ne pas confondre bien intermédiaire (détruit ou transformé pendant la production) et bien final (prêt à l'usage du consommateur).",
    "Un IDE exige une participation durable d'au moins 10 % du capital (pouvoir de gestion), à la différence d'un investissement de portefeuille purement spéculatif.",
    "Un déficit commercial n'est pas synonyme de faillite : il reflète un besoin de financement et une dépendance aux importations qui peut être compensée par des flux financiers ou de services."
   ]
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "h3",
   "text": "I. L'essor des échanges internationaux et la régionalisation : croissance des échanges mondiaux, rôle des accords multilatéraux et structuration régionale (UE, AEUMC, ASEAN)."
  },
  {
   "type": "h3",
   "text": "II. La mesure des flux extérieurs et la compétitivité : balance des biens et services (exportations, importations, solde commercial), compétitivité-prix et compétitivité hors-prix."
  },
  {
   "type": "h3",
   "text": "III. La fragmentation productive (DIPP) : segmentation des chaînes de valeur, modèle de la courbe du sourire et explosion du commerce des biens intermédiaires."
  },
  {
   "type": "h3",
   "text": "IV. Les Firmes Multinationales (FMN) et les Investissements Directs à l'Étranger (IDE) : stratégies verticales et horizontales, impacts économiques sur le pays d'accueil et le pays d'origine."
  },
  {
   "type": "h4",
   "text": "Lexique économique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "Régionalisation des échanges : Concentration privilégiée des flux commerciaux au sein d'une zone géographique regroupant des pays signataires d'accords d'intégration régionale.",
    "DIPP (Décomposition Internationale des Processus Productifs) : Organisation industrielle où les différentes étapes de production d'un bien sont réparties dans plusieurs pays selon leurs avantages comparatifs.",
    "Bien intermédiaire : Bien qui disparaît ou s'incorpore dans le produit final lors du processus de fabrication (pièce, composant électronique, sous-ensemble).",
    "Balance des biens et services : Document statistique comptabilisant la valeur des exportations et des importations de marchandises et de services entre un pays et le reste du monde sur une période donnée.",
    "Firme Multinationale (FMN) : Entreprise ayant son siège national dans un pays d'origine et exerçant une activité productive dans un ou plusieurs pays étrangers par l'intermédiaire de filiales.",
    "Investissement Direct à l'Étranger (IDE) : Investissement international par lequel une entité résidente d'une économie acquiert un intérêt durable (au moins 10 % des droits de vote) ou crée une filiale dans une autre économie."
   ]
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "p",
   "text": "Exercice 1 : Qualifications et mécanismes du commerce international Cochez la bonne réponse pour chaque affirmation économique et justifiez succinctement votre choix."
  },
  {
   "type": "h3",
   "text": "L'achat par une entreprise française d'une usine textile située au Vietnam est considéré comme :"
  },
  {
   "type": "ul",
   "items": [
    "☐ Un bien intermédiaire",
    "☐ Un Investissement Direct à l'Étranger (IDE)",
    "☐ Une exportation"
   ]
  },
  {
   "type": "p",
   "text": "Justification : [ Zone de réponse élève ]"
  },
  {
   "type": "h3",
   "text": "Si la France importe pour 500 milliards d'euros de biens et exporte pour 450 milliards d'euros, le solde de sa balance des biens et services est :"
  },
  {
   "type": "ul",
   "items": [
    "☐ Excédentaire",
    "☐ Déficitaire",
    "☐ Équilibré"
   ]
  },
  {
   "type": "p",
   "text": "Justification : [ Zone de réponse élève ]"
  },
  {
   "type": "h3",
   "text": "Le microprocesseur acheté par un constructeur informatique pour être intégré dans un ordinateur portable final est :"
  },
  {
   "type": "ul",
   "items": [
    "☐ Un produit fini",
    "☐ Un investissement direct à l'étranger",
    "☐ Un bien intermédiaire"
   ]
  },
  {
   "type": "p",
   "text": "Justification : [ Zone de réponse élève ]"
  },
  {
   "type": "p",
   "text": "Étude de cas globale : La stratégie d'internationalisation de Stanislas-Tech à Nancy"
  },
  {
   "type": "p",
   "text": "La société Stanislas-Tech, basée à Nancy, est une moyenne entreprise spécialisée dans les équipements domotiques connectés. Pour consolider sa position face à la concurrence mondiale, la direction a réorganisé l'ensemble de sa chaîne productive. L'ingénierie logicielle, les activités de R&D et la gestion des brevets restent intégralement localisées à Nancy. En revanche, les composants électroniques de base sont commandés auprès de fournisseurs spécialisés à Taïwan. Afin d'aborder directement la zone Asie-Pacifique et d'abaisser ses coûts d'assemblage, l'entreprise a investi 15 millions d'euros pour construire sa propre unité d'assemblage au Vietnam, dont la production est distribuée sur les marchés asiatiques."
  },
  {
   "type": "p",
   "text": "Questions d'analyse économique :"
  },
  {
   "type": "h3",
   "text": "1. Qualifiez la stratégie mise en place par Stanislas-Tech : s'agit-il d'une production intégrée ou d'une segmentation de la chaîne de valeur ? Justifiez votre réponse en situant Nancy et le Vietnam sur la « courbe du sourire »."
  },
  {
   "type": "h3",
   "text": "2. Comment qualifie-t-on économiquement les composants électroniques importés de Taïwan ? Précisez l'effet direct de ces achats sur la balance des biens et services française."
  },
  {
   "type": "h3",
   "text": "3. À quelle notion économique précise correspondent les 15 millions d'euros investis au Vietnam ? Identifiez dans le texte les deux motivations stratégiques poursuivies par Stanislas-Tech."
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Sujet d'évaluation : Un responsable politique déclare lors d'une intervention médiatique : « La mondialisation est une erreur totale. Pour enrichir notre pays, c'est très simple : nous devons interdire à nos entreprises de s'implanter à l'étranger, bloquer toutes les importations de composants et de pièces détachées, et forcer les constructeurs à fabriquer 100 % de leurs biens sur notre territoire national ! » Consigne méthodologique : En mobilisant impérativement les concepts de segmentation de la chaîne de valeur, de biens intermédiaires, de Firmes Multinationales (FMN) et d'Investissements Directs à l'Étranger (IDE), rédigez une réponse structurée et argumentée (environ 15 à 20 lignes) pour réfuter cette proposition politique. Démontrez que la spécialisation sur des segments amont/aval à haute valeur ajoutée est plus avantageuse que le repli autarcique, et montrez l'intérêt des IDE pour conquérir des marchés extérieurs."
  },
  {
   "type": "p",
   "text": "Grille d'évaluation critériée (Barème sur 10 points) : Critères d'évaluation Indicateurs attendus Points"
  },
  {
   "type": "h3",
   "text": "Définition et maîtrise des notions clés"
  },
  {
   "type": "p",
   "text": "Mobilisation exacte des notions : DIPP, biens intermédiaires, FMN, IDE. / 3 pts"
  },
  {
   "type": "h3",
   "text": "Justification économique de la DIPP"
  },
  {
   "type": "p",
   "text": "Explication de la courbe du sourire et des gains de productivité liés à la spécialisation amont/aval. / 3 pts"
  },
  {
   "type": "h3",
   "text": "Analyse du rôle des IDE et des FMN"
  },
  {
   "type": "p",
   "text": "Démonstration de la conquête des marchés extérieurs et de la compétitivité-prix. / 2 pts"
  },
  {
   "type": "h3",
   "text": "Qualité de la rédaction et structure"
  },
  {
   "type": "p",
   "text": "Organisation logique de l'argumentation (Constater, Expliquer, Illustrer) et clarté de l'expression. / 2 pts"
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : Selon la « courbe du sourire », l'essentiel de la valeur ajoutée est capté en amont (R&D, conception, brevets en Californie ou gravure de semi-conducteurs à Taïwan) et en aval (marque, marketing, services numériques), tandis que l'assemblage manufacturier intermédiaire dégage une faible marge unitaire. Les FMN réalisent des IDE pour combiner avantages de coûts salariaux, sécurisation des approvisionnements (stratégie Chine + Inde) et accès direct aux grands marchés régionaux."
  },
  {
   "type": "h3",
   "text": "Question 2 : La balance des biens et services compare la valeur des exportations (ventes des résidents aux non-résidents) à celle des importations (achats à l'étranger). Lorsque les importations excèdent les exportations, le solde est déficitaire, ce qui signale soit un déficit de compétitivité-prix ou hors-prix de l'appareil productif national, soit une forte dépendance aux importations énergétiques et industrielles."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Phase 1 — Auto-contrôle maison Q1 à Q4"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Q1. DIPP et courbe du sourire : La DIPP est le fractionnement géographique des étapes de production. Selon la courbe du sourire, les segments amont (R&D, conception) et aval (commercialisation, marque) concentrent la valeur ajoutée car ils mobilisent un capital intellectuel rare. À l'inverse, l'assemblage standardisé est facilement substituable, ce qui maintient les marges et les salaires à un niveau réduit."
  },
  {
   "type": "h3",
   "text": "Q2. Biens intermédiaires : Un bien intermédiaire est un composant ou un produit semi-fini détruit ou incorporé au cours du processus productif (ex. puce électronique). Avec la DIPP, un même composant traverse plusieurs frontières pour des transformations successives, multipliant ainsi les échanges de biens intermédiaires qui représentent aujourd'hui plus de la moitié du commerce mondial."
  },
  {
   "type": "h3",
   "text": "Q3. Balance des biens et services : Elle enregistre les exportations (ventes à des non-résidents) et les importations (achats à l'étranger). Un solde négatif (déficit) indique que le pays achète plus de richesses à l'extérieur qu'il n'en vend, révélant un déficit de compétitivité et un besoin net de financement extérieur."
  },
  {
   "type": "h3",
   "text": "Q4. IDE verticaux vs horizontaux : L'IDE vertical vise la réduction des coûts en délocalisant une étape de production (ex. usine d'assemblage textile). L'IDE horizontal vise l'accès direct à un marché de consommation (ex. implantation commerciale pour contourner des taxes). Risque pour le pays d'accueil : dépendance financière et fuite des profits vers le siège de la FMN."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Section 4 : QCM et Étude de cas Stanislas-Tech"
    },
    {
     "type": "ul",
     "items": [
      "Exercice 1 : 1. Un Investissement Direct à l'Étranger (IDE) (acquisition d'un appareil productif durable à l'étranger). 2. Déficitaire (Solde = 450 - 500 = -50 milliards d'euros). 3. Un bien intermédiaire (composant destiné à être intégré dans un produit fini).",
      "Stanislas-Tech Q1 : Il s'agit d'une segmentation de la chaîne de valeur (DIPP). Nancy assure la R&D et les brevets (segment amont à haute valeur ajoutée), tandis que l'usine au Vietnam assure l'assemblage final (segment central à faible valeur ajoutée).",
      "Stanislas-Tech Q2 : Ce sont des biens intermédiaires. Ces achats constituent des importations de marchandises pour la France, ce qui dégrade le solde de la balance commerciale française (sortie de devises).",
      "Stanislas-Tech Q3 : Ces 15 millions d'euros sont un Investissement Direct à l'Étranger (création ex nihilo / greenfield). Motivations : un objectif d'IDE vertical (réduire les coûts d'assemblage grâce à une main-d'œuvre compétitive) et un objectif d'IDE horizontal (vendre directement sur le marché asiatique en contournant les frais logistiques et douaniers)."
     ]
    },
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Réponse argumentée sur 10 points"
    },
    {
     "type": "p",
     "text": "La proposition d'interdire les implantations étrangères et de forcer la fabrication intégrale à 100 % sur le sol national repose sur une méconnaissance profonde du commerce contemporain. D'une part, l'organisation productive mondiale est régie par la Décomposition Internationale des Processus Productifs (DIPP). Selon la « courbe du sourire », la création de richesse se concentre dans les segments amont (R&D, conception, brevets) et aval (commercialisation, services), tandis que l'assemblage physique dégage une faible valeur ajoutée. Imposer à un pays développé de réintégrer l'assemblage de masse entraînerait une hausse massive des coûts salariaux, détruisant la compétitivité-prix des entreprises et augmentant fortement les prix pour les consommateurs. D'autre part, le commerce de biens intermédiaires représente plus de la moitié des flux internationaux : priver les entreprises nationales de composants spécialisés bloquerait leurs chaînes industrielles. Enfin, les Firmes Multinationales (FMN) réalisent des Investissements Directs à l'Étranger (IDE) horizontaux indispensables pour contourner les barrières protectionnistes et conquérir des parts de marché à l'exportation. Interdire ces investissements priverait l'économie nationale de rentrées de dividendes majeures et affaiblirait durablement le solde de ses transactions extérieures."
    }
   ]
  }
 ]
};

window.COURSE_SOURCES["tstmg-eco"].ch09 = {
 "titre": "Des politiques commerciales divergentes (Libre-échange, protectionnisme tarifaire/non tarifaire et autarcie",
 "theme": "Thème 8 : Comment organiser le commerce international dans un contexte d'ouverture des échanges ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Travaux de groupe (analyse collaborative par ateliers d'îlots des effets du libre-échange, du protectionnisme tarifaire et des barrières non tarifaires / autarcie + restitution croisée). Livrable de synthèse finale : Tableau comparatif « Libre-échange vs Protectionnisme » (Synthèse opérationnelle Bac)."
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 8 : Comment organiser le commerce international dans un contexte d'ouverture des échanges ? Notions obligatoires : Libre-échange et théorie des avantages comparatifs (Smith, Ricardo), gains mutuels (baisse des prix / pouvoir d'achat, économies d'échelle, innovation, réduction des inégalités entre pays) et coûts d'ajustement (destructions productives, délocalisations, inégalités internes de revenus, empreinte écologique), protectionnisme et « protectionnisme éducateur » (Friedrich List, industries naissantes, secteurs stratégiques, riposte au dumping), instruments tarifaires (droits de douane, subventions à la production/exportation) et risques (perte de pouvoir d'achat, escalade douanière), barrières non tarifaires (quotas / restrictions quantitatives, normes techniques et sanitaires, formalités douanières, teneur en éléments locaux), autarcie et ses limites. Capacités attendues : Analyser les avantages et limites du libre-échange ; distinguer protectionnisme tarifaire et protectionnisme non tarifaire et expliquer leurs effets ; évaluer les limites de l'autarcie selon la démarche d'argumentation économique (Constater, Expliquer, Illustrer)."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "h3",
   "text": "À votre avis, pourquoi un État déciderait-il d'augmenter le prix des voitures importées de l'étranger en leur appliquant une taxe à la frontière ?"
  },
  {
   "type": "h3",
   "text": "Quels pourraient être les avantages pour les consommateurs français de pouvoir acheter des produits fabriqués partout dans le monde sans aucune restriction ?"
  },
  {
   "type": "h3",
   "text": "Selon vous, que se passerait-il si la France décidait subitement de fermer toutes ses frontières commerciales et de ne consommer que ce qu'elle produit elle-même ?"
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Surtaxes européennes et implantation de BYD en Moselle : libre-échange ou protectionnisme ? »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Face à l'essor massif des constructeurs automobiles chinois subventionnés et ultra-compétitifs sur les batteries, l'Union européenne et les États-Unis ont relevé leurs droits de douane sur les véhicules électriques importés de Chine. En réponse à cette barrière tarifaire, le géant chinois BYD négocie l'implantation directe d'usines d'assemblage sur le sol européen — notamment sur le site industriel d'Hambach en Moselle — ravivant le débat entre gains consommateurs du libre-échange et protection des emplois industriels chez Renault ou Stellantis. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : BYD en Moselle : ce que l'arrivée du géant chinois change pour l'automobile française — RTL / Les Échos (03:20)",
    "Consigne : Identifiez dans la chronique l'effet recherché par les droits de douane européens, la stratégie de contournement adoptée par BYD et la distinction entre usine de fabrication intégrée et simple site d'assemblage."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Qualification économique) : À partir de la vidéo, qualifiez l'instrument commercial utilisé par l'Union européenne face aux importations chinoises et expliquez comment il modifie la décision d'implantation de BYD en Moselle."
  },
  {
   "type": "h3",
   "text": "Question 2 (Conflit d'objectifs) : Montrez en quoi ce dossier illustre une tension économique classique entre l'intérêt immédiat des consommateurs (pouvoir d'achat) et la défense des producteurs et emplois européens."
  },
  {
   "type": "h3",
   "text": "Travaux de groupe : Ateliers d'îlots et restitution croisée"
  },
  {
   "type": "p",
   "text": "Consigne d'organisation des îlots (25 min en groupe + 15 min de restitution croisée) : La classe est répartie en trois pôles d'îlots d'experts chargés chacun d'étudier un dossier économique (Îlot 1 : Les effets contrastés du libre-échange ; Îlot 2 : Le protectionnisme tarifaire et l'argument des industries naissantes ; Îlot 3 : Les barrières non tarifaires et l'impasse de l'autarcie), de résoudre leurs questions d'atelier puis de renseigner la grille de restitution croisée."
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 1 — Les effets contrastés du libre-échange sur les économies"
  },
  {
   "type": "p",
   "text": "Le libre-échange désigne un système de commerce international reposant sur la suppression ou la réduction progressive de l'ensemble des entraves tarifaires (droits de douane) et non tarifaires (quotas, formalités administratives) afin de faciliter la libre circulation des biens, des services et des capitaux. Théorisé par des économistes classiques comme Adam Smith et David Ricardo (théorie des avantages comparatifs), ce modèle stipule que chaque nation gagne à se spécialiser là où elle détient le plus grand avantage relatif, puis à échanger ses surplus. Les gains mutuels du libre-échange :"
  },
  {
   "type": "ul",
   "items": [
    "Pour les entreprises exportatrices : Réalisation d'économies d'échelle, amortissement de la R&D et stimulation de l'innovation par la concurrence.",
    "Pour les consommateurs : Diversification de l'offre et surtout baisse des prix, soutenant le pouvoir d'achat des ménages.",
    "À l'échelle mondiale :Réduction des inégalités entre pays grâce au rattrapage économique rapide de nombreuses économies émergentes."
   ]
  },
  {
   "type": "p",
   "text": "Les limites et coûts d'ajustement :"
  },
  {
   "type": "ul",
   "items": [
    "Destructions productives : Faillites des entreprises moins compétitives, désindustrialisation et délocalisations vers des zones à moindres coûts.",
    "Fracture sociale :Accroissement des inégalités de revenus au sein de chaque pays (avantage aux travailleurs qualifiés et au capital, chômage ou précarité pour les moins qualifiés).",
    "Défi écologique : Empreinte carbone massive causée par l'intensification des transports transcontinentaux de marchandises."
   ]
  },
  {
   "type": "p",
   "text": "Mission de l'Îlot 1 :"
  },
  {
   "type": "h3",
   "text": "Expliquez comment le libre-échange contribue à la baisse des prix pour les ménages et stimule la compétitivité des entreprises."
  },
  {
   "type": "h3",
   "text": "Distinguez la réduction des inégalités entre pays de l'accroissement des inégalités de revenus au sein de chaque nation."
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 2 — Le retour du protectionnisme tarifaire et la thèse de Friedrich List"
  },
  {
   "type": "p",
   "text": "Face aux chocs industriels et aux destructions d'emplois, plusieurs gouvernements réactivent le protectionnisme : l'ensemble des politiques publiques visant à protéger les producteurs nationaux contre la concurrence étrangère afin de soutenir l'activité intérieure. Théorisé par Friedrich List, le « protectionnisme éducateur » abrite temporairement les industries naissantes le temps d'atteindre une taille critique. Il protège également les secteurs stratégiques (énergie, défense, technologies, souveraineté alimentaire) et riposte au dumping social, fiscal ou environnemental. Les instruments tarifaires :"
  },
  {
   "type": "ul",
   "items": [
    "Droits de douane : Taxes prélevées aux frontières (pourcentage ad valorem ou montant fixe unitaire) pour renchérir le prix des biens importés et inciter à privilégier l'offre locale.",
    "Subventions directes : Aides financières publiques à la production ou à l'exportation pour abaisser artificiellement les coûts des fabricants nationaux."
   ]
  },
  {
   "type": "p",
   "text": "Les risques du protectionnisme tarifaire :"
  },
  {
   "type": "ul",
   "items": [
    "Perte de pouvoir d'achat : Hausse du coût de la vie pour les ménages et renchérissement des composants importés pour l'industrie.",
    "Escalade douanière : Risque immédiat de représailles commerciales de la part des pays partenaires, pénalisant la croissance mondiale."
   ]
  },
  {
   "type": "p",
   "text": "Mission de l'Îlot 2 :"
  },
  {
   "type": "h3",
   "text": "Précisez les mécanismes du protectionnisme éducateur théorisé par Friedrich List et ses conditions d'efficacité."
  },
  {
   "type": "h3",
   "text": "Analysez les effets néfastes possibles des droits de douane pour le pouvoir d'achat des consommateurs et le risque d'escalade commerciale."
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 3 — Les barrières non tarifaires et les limites de l'autarcie"
  },
  {
   "type": "p",
   "text": "Le protectionnisme non tarifaire regroupe les mesures administratives et réglementaires visant à limiter, retarder ou bloquer l'entrée de biens étrangers sans prélèvement fiscal direct. Les principales barrières non tarifaires :"
  },
  {
   "type": "ul",
   "items": [
    "Quotas (restrictions quantitatives) : Plafond légal maximal en volume ou en valeur d'importation sur une période donnée.",
    "Normes techniques et sanitaires : Exigences de sécurité ou d'environnement parfois utilisées pour disqualifier les compétiteurs étrangers.",
    "Complexification douanière : Multiplication délibérée des formalités et contrôles pour ralentir l'acheminement des produits.",
    "Teneur en éléments locaux : Obligation d'intégrer un pourcentage minimal de pièces ou de main-d'œuvre locale pour commercialiser un produit."
   ]
  },
  {
   "type": "p",
   "text": "L'impasse de l'autarcie : Poussé à l'extrême, le repli mène à l'autarcie : la fermeture totale où une économie prétend vivre exclusivement de ses propres ressources. L'analyse économique démontre qu'il s'agit d'une impasse : pénuries de ressources clés, absence de concurrence stimulant l'innovation, dégradation de la qualité et effondrement drastique du niveau de vie. Mission de l'Îlot 3 :"
  },
  {
   "type": "h3",
   "text": "Présentez les différentes formes de barrières non tarifaires et expliquez comment elles freinent les échanges sans passer par une taxe douanière."
  },
  {
   "type": "h3",
   "text": "Démontrez pourquoi l'autarcie constitue une régression économique majeure pour une nation moderne."
  },
  {
   "type": "p",
   "text": "Grille de restitution croisée (Mise en commun en classe) Îlot Notions clés dégagées Mécanisme économique pivot Piège évité Îlot 1 (Libre-échange) Avantages comparatifs, baisse des prix, économies d'échelle. Spécialisation et concurrence élargie soutenant le pouvoir d'achat. Ne pas oublier les inégalités internes et les destructions d'emplois. Îlot 2 (Tarifaire) Droits de douane, subventions, protectionnisme éducateur. Renchérissement des importations pour préserver les industries naissantes. Risque de représailles et d'inflation importée pour les ménages. Îlot 3 (Non tarifaire & Autarcie) Quotas, normes, teneur locale, fermeture autarcique. Blocage quantitatif et réglementaire ; pénurie et régression en autarcie. Confondre protectionnisme non tarifaire et absence de règles douanières."
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Tableau comparatif « Libre-échange vs Protectionnisme »"
  },
  {
   "type": "h4",
   "text": "Tableau comparatif « Libre-échange vs Protectionnisme » (Synthèse opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Critère Libre-échange Protectionnisme (Tarifaire & Non tarifaire) Principe directeur Libre circulation des biens, des services et des capitaux sans obstacles frontaliers. Intervention de l'État pour protéger les producteurs domestiques face aux concurrents étrangers. Leviers d'action Démantèlement des droits de douane, harmonisation réglementaire, accords bilatéraux et multilatéraux. Droits de douane, subventions, quotas d'importation, normes sanitaires/techniques, teneur en éléments locaux. Avantages économiques Baisse des prix, gain de pouvoir d'achat, variété des produits, économies d'échelle, rattrapage mondial. Préservation des emplois menacés, protection des industries naissantes et souveraineté stratégique. Limites et risques Désindustrialisation, creusement des inégalités de revenus internes, chômage structurel ouvrier, coût écologique. Inflation importée, perte de pouvoir d'achat, représailles commerciales, manque d'incitation à innover. Cadre théorique Avantages absolus (A. Smith) et avantages comparatifs (D. Ricardo). Théorie du « protectionnisme éducateur » (F. List). Pièges fréquents à éviter à l'écrit du Bac :"
  },
  {
   "type": "h3",
   "text": "Confondre la réduction des inégalités entre pays (convergence économique) et le creusement des inégalités au sein des pays (défavorisant les travailleurs peu qualifiés)."
  },
  {
   "type": "h3",
   "text": "Confondre protectionnisme tarifaire (taxation financière) et protectionnisme non tarifaire (normes, quotas, règles sans taxe directe)."
  },
  {
   "type": "h3",
   "text": "Assimiler le protectionnisme (politique ciblée et souvent temporaire) à l'autarcie (fermeture totale et régression économique)."
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "ul",
   "items": [
    "I. Le libre-échange : Politiques d'ouverture, baisse des prix et réduction des inégalités entre pays, mais hausse des inégalités internes.",
    "II. Le protectionnisme tarifaire : Utilisation stratégique des droits de douane et des subventions.",
    "III. Le protectionnisme non tarifaire : Quotas, normes, barrières administratives et limites de l'autarcie."
   ]
  },
  {
   "type": "p",
   "text": "Synthèse rédigée - Cours approfondi du Chapitre 9 : I. Le libre-échange : fondements, vertus concurrentielles et fractures socio-économiques Le libre-échange s'articule autour de la liberté de circulation transfrontalière des marchandises, services et facteurs de production via la suppression des droits de douane et obstacles non tarifaires. Fondé sur la théorie des avantages comparatifs (David Ricardo), il montre que la spécialisation mondiale optimise l'allocation des ressources rares :"
  },
  {
   "type": "ul",
   "items": [
    "Consommateurs : Choix plus large et forte baisse des prix préservant le pouvoir d'achat.",
    "Entreprises : Économies d'échelle sur un grand marché mondial et incitation à innover.",
    "Convergence :Réduction des inégalités entre pays grâce à l'intégration des pays émergents."
   ]
  },
  {
   "type": "p",
   "text": "Cependant, les coûts sociaux sont asymétriques : la concurrence accélère les fermetures d'usines et les délocalisations dans les branches vulnérables. Il en découle un accroissement des inégalités de revenus au sein de chaque pays, scindant la population entre actifs qualifiés mobiles et travailleurs peu qualifiés exposés à la précarité. II. Le protectionnisme tarifaire : instruments de défense et risques de distorsion Face à ces déstabilisations, les États mobilisent le protectionnisme pour avantager les producteurs domestiques. Selon Friedrich List, protéger temporairement les « industries naissantes » permet de consolider l'appareil productif avant de s'ouvrir à la concurrence mondiale. Il sert aussi à préserver les emplois et la souveraineté stratégique. Le volet tarifaire agit principalement par les droits de douane (taxes ad valorem ou forfaitaires renchérissant les importations) et les subventions à la production. S'ils protègent des emplois locaux, ces leviers réduisent le pouvoir d'achat des ménages et risquent d'enclencher des représailles commerciales. III. Le protectionnisme non tarifaire et l'impasse économique de l'autarcie Le protectionnisme non tarifaire contourne l'interdiction d'augmenter les droits de douane. Il mobilise :"
  },
  {
   "type": "ul",
   "items": [
    "Quotas : Restrictions quantitatives à l'importation.",
    "Normes protectrices : Critères techniques et sanitaires stricts.",
    "Freins administratifs : Formalités douanières ralenties.",
    "Teneur locale : Obligation d'incorporer des intrants nationaux."
   ]
  },
  {
   "type": "p",
   "text": "Le repli intégral conduit à l'autarcie (fermeture absolue sans échanges extérieurs). Dans une économie mondialisée, l'autarcie représente une régression majeure : pénuries immédiates, absence d'émulation, raréfaction des choix et chute inévitable du niveau de vie."
  },
  {
   "type": "h4",
   "text": "Lexique économique officiel à maîtriser"
  },
  {
   "type": "p",
   "text": "Libre-échange : Régime commercial autorisant la libre circulation des biens et services par élimination des barrières tarifaires et non tarifaires. Protectionnisme éducateur : Thèse de Friedrich List préconisant la protection temporaire des industries naissantes afin qu'elles atteignent une taille critique concurrentielle. Droit de douane : Taxe prélevée sur un produit importé lors de son passage à la frontière, renchérissant son prix de vente. Barrière non tarifaire : Mesure réglementaire, technique ou quantitative restreignant l'importation sans perception d'impôt frontalier direct. Autarcie : État d'un pays qui vit replié sur lui-même, sans aucun échange économique avec l'extérieur."
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "p",
   "text": "Exercice 1 : Qualification des politiques commerciales Pour chaque décision gouvernementale listée ci-dessous, cochez la politique correspondante :"
  },
  {
   "type": "h3",
   "text": "Taxe additionnelle de 25% sur l'acier importé de l'étranger :"
  },
  {
   "type": "p",
   "text": "☐ Libre-échange | ☑ Protectionnisme tarifaire | ☐ Protectionnisme non tarifaire"
  },
  {
   "type": "h3",
   "text": "Élimination définitive des taxes à l'exportation vers les pays voisins :"
  },
  {
   "type": "p",
   "text": "☑ Libre-échange | ☐ Protectionnisme tarifaire | ☐ Protectionnisme non tarifaire"
  },
  {
   "type": "h3",
   "text": "Quota maximum de 100 000 tonnes de blé étranger par an :"
  },
  {
   "type": "p",
   "text": "☐ Libre-échange | ☐ Protectionnisme tarifaire | ☑ Protectionnisme non tarifaire"
  },
  {
   "type": "h3",
   "text": "Durcissement drastique des normes sanitaires et des procédures douanières pour les jouets :"
  },
  {
   "type": "p",
   "text": "☐ Libre-échange | ☐ Protectionnisme tarifaire | ☑ Protectionnisme non tarifaire Étude de cas globale : Tensions dans l'électronique à « Techlandia » Le pays « Techlandia » possédait une industrie florissante de téléviseurs. Il y a 10 ans, l'ouverture totale des frontières et la suppression des taxes ont permis aux téléviseurs étrangers, produits à moindre coût, d'inonder le marché. Les consommateurs profitent d'une chute des prix de 40 %, mais les usines locales ferment, creusant de profondes inégalités entre cadres du tertiaire et ouvriers licenciés. Face à la crise, le gouvernement riposte : instauration de droits d'importation de 50 % sur les appareils électroniques étrangers et obligation d'intégrer au moins 30 % de pièces fabriquées à Techlandia. Questions sur l'étude de cas :"
  },
  {
   "type": "h3",
   "text": "À partir du texte, citez le passage qui illustre l'un des bénéfices majeurs du libre-échange identifié dans le cours. Quel agent économique profite directement de cette situation ?"
  },
  {
   "type": "h3",
   "text": "Identifiez et qualifiez, en utilisant le vocabulaire économique approprié, la conséquence négative de cette ouverture commerciale sur la population de Techlandia."
  },
  {
   "type": "h3",
   "text": "Qualifiez juridiquement et économiquement la première mesure de riposte du nouveau gouvernement (la hausse de 50%). À quelle catégorie précise d'instrument appartient-elle ?"
  },
  {
   "type": "h3",
   "text": "Qualifiez la seconde mesure (l'obligation d'utiliser 30% de pièces locales). Expliquez pourquoi il s'agit d'une restriction des échanges."
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Sujet d'évaluation court (Noté sur 10 points) : Un candidat à l'élection présidentielle prononce le discours suivant : \"Notre pays est en train de mourir à cause de la mondialisation ! Si je suis élu, je mettrai fin à tout ce libre-échange destructeur. Je fermerai totalement nos frontières pour que nous vivions en parfaite autarcie, et j'instaurerai des restrictions quantitatives drastiques sur absolument tout ce qui vient de l'extérieur. C'est la seule façon d'effacer les inégalités dans notre pays !\" En mobilisant impérativement vos connaissances économiques, les concepts de libre-échange, de baisse des prix, d'inégalités de revenus, de restrictions quantitatives à l'importation (barrières non tarifaires), et en expliquant les limites du modèle de l'autarcie, rédigez une réponse argumentée et nuancée (15 à 20 lignes) pour démontrer à ce candidat que si le protectionnisme possède certains atouts pour protéger l'industrie, une fermeture totale et irréfléchie des frontières aurait des conséquences désastreuses pour l'économie et le pouvoir d'achat des citoyens. Grille d'évaluation critériée (10 points) : - Définition et analyse des bénéfices du libre-échange (baisse des prix, diversité) : 2 pts - Prise en compte nuancée des limites (inégalités internes, destructions productives) : 2 pts - Rôle et limites du protectionnisme ciblé (Friedrich List, riposte aux distorsions) : 2 pts - Démonstration critique de l'impasse de l'autarcie et des quotas massifs : 2 pts - Rigueur de la structure argumentative (Constater, Expliquer, Illustrer) et vocabulaire : 2 pts"
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : L'Union européenne mobilise un instrument de protectionnisme tarifaire (hausse des droits de douane sur les véhicules électriques importés) afin de renchérir le prix des véhicules produits en Chine et de compenser les subventions publiques jugées déloyales. Pour contourner cette barrière douanière tout en accédant au marché unique européen, BYD réalise un investissement industriel local (implantation à Hambach en Moselle), posant toutefois la question de la teneur en valeur ajoutée locale (vraie production vs simple assemblage de pièces importées)."
  },
  {
   "type": "h3",
   "text": "Question 2 : Le libre-échange favorise le pouvoir d'achat des ménages et accélère l'équipement en véhicules électriques abordables, mais expose les constructeurs européens historiques (Stellantis, Renault) et leurs sous-traitants à des destructions d'emplois. À l'inverse, le protectionnisme protège temporairement l'industrie locale mais renchérit les prix pour les acheteurs et expose les exportateurs européens à des mesures de rétorsion chinoises."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Ateliers Îlots 1, 2 et 3"
    },
    {
     "type": "p",
     "text": "Îlot 1 (Libre-échange) : La suppression des droits de douane intensifie la concurrence et élargit la taille des marchés, permettant des économies d'échelle répercutées en baisse de prix pour les ménages. À l'échelle mondiale, cela permet un rattrapage économique des pays émergents (baisse des inégalités entre nations), mais au détriment des ouvriers peu qualifiés des pays développés (hausse des inégalités internes de revenus). Îlot 2 (Protectionnisme tarifaire) : Friedrich List préconise de protéger temporairement les industries naissantes le temps d'atteindre une taille critique. Cependant, surtaxer les importations majore le coût des biens pour les ménages et déclenche des représailles immédiates des partenaires commerciaux. Îlot 3 (Barrières non tarifaires & Autarcie) : Les quotas, normes strictes et exigences de contenu local restreignent les importations par voie réglementaire sans taxe directe. L'autarcie constitue une impasse car elle engendre pénuries, perte d'émulation, vieillissement technologique et effondrement drastique du niveau de vie."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 : Qualification et Étude de cas Techlandia"
    },
    {
     "type": "p",
     "text": "Exercice 1 : 1. Protectionnisme tarifaire (taxe douanière de 25 %) ; 2. Libre-échange (suppression de taxes) ; 3. Protectionnisme non tarifaire (quota quantitatif) ; 4. Protectionnisme non tarifaire (normes sanitaires et formalités administratives). Étude de cas Techlandia Q1 : « Les consommateurs profitent d'une chute des prix de 40 % ». L'agent économique bénéficiaire direct est le consommateur (ménages dont le pouvoir d'achat augmente). Étude de cas Techlandia Q2 : Conséquence négative : désindustrialisation, destruction d'emplois manufacturiers locaux et accroissement des inégalités internes de revenus (salariés qualifiés préservés vs ouvriers licenciés). Étude de cas Techlandia Q3 : La taxe de 50 % est un droit de douane (barrière tarifaire ad valorem) visant à renchérir artificiellement les produits importés pour avantager les producteurs locaux. Étude de cas Techlandia Q4 : L'obligation d'utiliser 30 % de pièces locales est une barrière non tarifaire (exigence de contenu local). Elle contraint les circuits d'approvisionnement et limite l'entrée de biens finis conçus à l'étranger."
    },
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Réponse argumentée sur 10 points"
    },
    {
     "type": "p",
     "text": "Une fermeture totale des frontières et le repli sur l'autarcie reposent sur un diagnostic économique erroné. Si le libre-échange a effectivement pu aggraver les inégalités de revenus internes en pénalisant les secteurs industriels exposés, il a permis aux consommateurs d'accéder à une offre variée et à une baisse durable des prix, préservant ainsi le pouvoir d'achat des plus modestes. Recourir au protectionnisme peut se concevoir de façon ciblée et temporaire pour soutenir des industries stratégiques ou naissantes (selon l'approche de Friedrich List) ; en revanche, instaurer des restrictions quantitatives généralisées et basculer dans l'autarcie provoquerait une rupture immédiate des chaînes de production, une inflation galopante et des pénuries massives. Loin d'effacer les inégalités, l'autarcie détruirait le niveau de vie de l'ensemble de la population."
    }
   ]
  }
 ]
};

window.COURSE_SOURCES["tstmg-eco"].ch10 = {
 "titre": "Une organisation mondiale pour gérer les différends (OMC, principes NPF/traitement national/réciprocité et ORD",
 "theme": "Thème 8 : Comment organiser le commerce international dans un contexte d'ouverture des échanges ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Cours magistral structuré (formalisation pas à pas en 3 séquences balisées : missions et périmètre de l'OMC ➔ cycles de négociations Rounds & principes fondamentaux NPF/traitement national/réciprocité ➔ procédure de l'ORD, rétorsions et défis contemporains, avec point de vigilance et application immédiate avant chaque passage de bloc). Livrable de synthèse finale : Fiche « Principes OMC (NPF, Traitement national, Réciprocité) & ORD »."
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 8 : Comment organiser le commerce international dans un contexte d'ouverture des échanges ? Notions obligatoires : Organisation Mondiale du Commerce (OMC, créée en 1995 par les accords de Marrakech succédant au GATT de 1947, siège à Genève, plus de 160 États membres, > 98 % du commerce mondial), champs d'action (marchandises / GATT, services / AGCS, propriété intellectuelle / ADPIC, intégration des PMA), cycles de négociations multilatérales (Rounds, consensus, Uruguay Round, Doha), principes fondateurs (clause de la nation la plus favorisée NPF et exception des accords commerciaux régionaux, principe du traitement national, principe de réciprocité et de transparence), Organe de Règlement des Différends (ORD : consultations bilatérales 60 jours, groupe spécial / panel, appel, adoption et mesures de rétorsion commerciale proportionnées) et défis contemporains (blocage de l'Organe d'appel, sécurité nationale, bilatéralisme). Capacités attendues : Expliquer le rôle de régulation mondiale de l'OMC face aux guerres commerciales ; distinguer les grands principes de non-discrimination (NPF vs traitement national) et le rôle des Rounds ; décrire le fonctionnement de l'ORD et la portée des mesures de rétorsion selon la démarche d'argumentation économique (Constater, Expliquer, Illustrer)."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "h3",
   "text": "Que se passe-t-il concrètement à l'échelle internationale lorsque deux puissances économiques décident de se surtaxer mutuellement (guerre commerciale) ?"
  },
  {
   "type": "h3",
   "text": "Connaissez-vous l'institution internationale dont le siège est à Genève et qui a pour rôle de surveiller les règles du commerce entre les pays ?"
  },
  {
   "type": "h3",
   "text": "Selon vous, est-il possible de sanctionner un État souverain s'il refuse de respecter ses engagements commerciaux envers ses partenaires ?"
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Surtaxes unilatérales et litiges Airbus-Boeing : l'OMC face au retour des rapports de force »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Pendant plus de quinze ans, l'Union européenne et les États-Unis ont porté leur différend sur les subventions publiques versées à Airbus et Boeing devant l'Organe de Règlement des Différends (ORD) de l'OMC, qui a encadré juridiquement le montant des droits de douane de rétorsion autorisés. Mais la multiplication récente des surtaxes douanières unilatérales et la paralysie de l'Organe d'appel fragilisent le multilatéralisme commercial. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Jean-Marie Paugam (OMC) : un « choc violent » pour le commerce mondial — RFI (09:10, visionner les 4 premières minutes)",
    "Consigne : Repérez dans l'intervention du directeur général adjoint de l'OMC pourquoi les hausses unilatérales de droits de douane menacent les règles communes et ce qui distingue un système multilatéral d'un monde régi par les rapports de force."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Rôle institutionnel) : À partir de la vidéo et du cas Airbus-Boeing, expliquez pourquoi les États ont intérêt à confier l'arbitrage de leurs conflits commerciaux à l'ORD de l'OMC plutôt que d'appliquer des représailles unilatérales."
  },
  {
   "type": "h3",
   "text": "Question 2 (Enjeux contemporains) : Quelles sont les conséquences économiques concrètes pour les entreprises et la croissance mondiale lorsque de grandes puissances contournent les règles multilatérales de non-discrimination de l'OMC ?"
  },
  {
   "type": "h3",
   "text": "Cours magistral structuré (3 séquences balisées)"
  },
  {
   "type": "h4",
   "text": "Séquence 1 — L'OMC, garante de la régulation mondiale des échanges (GATT à l'OMC)"
  },
  {
   "type": "p",
   "text": "Créée le 1er janvier 1995 lors des accords de Marrakech pour succéder à l'Accord général sur les tarifs douaniers et le commerce (GATT) de 1947, l'Organisation Mondiale du Commerce (OMC) a établi son siège à Genève. Elle regroupe plus de 160 États membres qui représentent à eux seuls plus de 98 % des échanges marchands de la planète. Sa vocation fondamentale est de fournir un cadre institutionnel stable, prévisible et transparent pour assurer une véritable régulation mondiale des échanges et éviter les spirales de guerre commerciale dévastatrices pour l'économie globale. Contrairement à l'ancien GATT, le mandat de l'OMC couvre un champ d'intervention profondément élargi :"
  },
  {
   "type": "ul",
   "items": [
    "Le commerce des marchandises : via le GATT actualisé (tarifs douaniers, contingents, normes industrielles et agricoles).",
    "Le commerce des services (AGCS) : services financiers, banques, assurances, télécommunications, transports et ingénierie.",
    "La propriété intellectuelle (ADPIC) : protection des brevets, marques déposées, droits d'auteur et lutte contre la contrefaçon.",
    "Le développement et l'assistance technique : mesures adaptées et régimes transitoires en faveur des pays les moins avancés (PMA)."
   ]
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : L'OMC ne se limite en aucun cas au seul commerce physique de marchandises. Une erreur classique au Bac consiste à oublier que les services (AGCS) et la propriété intellectuelle (ADPIC) relèvent pleinement de son autorité juridique et de ses mécanismes de surveillance."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 1 :",
   "items": []
  },
  {
   "type": "h3",
   "text": "Quelle est la différence majeure de périmètre d'action entre le GATT de 1947 et l'OMC créée en 1995 ?"
  },
  {
   "type": "h3",
   "text": "Pourquoi la régulation mondiale du commerce est-elle indispensable à la stabilité économique internationale ?"
  },
  {
   "type": "h4",
   "text": "Séquence 2 — Les cycles de négociations (Rounds) et les principes fondateurs de non-discrimination"
  },
  {
   "type": "p",
   "text": "L'OMC est une organisation démocratique fonctionnant sur la base du consensus : aucune règle nouvelle ne peut être arrêtée sans l'approbation formelle de chaque État membre. Les règles régissant le commerce international se négocient lors de grands cycles de négociations multilatérales (Rounds), tels que l'Uruguay Round (1986-1994) qui a donné naissance à l'OMC ou le cycle de Doha lancé en 2001. La finalité centrale de ces cycles est l'abaissement progressif des tarifs douaniers et des barrières non tarifaires (quotas, subventions illégales, normes protectionnistes détournées). L'ensemble de l'édifice multilatéral repose sur trois principes juridiques fondamentaux :"
  },
  {
   "type": "ul",
   "items": [
    "1. La clause de la nation la plus favorisée (NPF) : Pilier de la non-discrimination externe, elle impose que tout avantage commercial, abaissement tarifaire ou franchise accordé par un pays membre à un partenaire soit immédiatement et sans condition étendu à tous les autres membres de l'OMC. Une exception majeure et encadrée est réservée aux accords commerciaux régionaux (unions douanières ou zones de libre-échange comme l'Union européenne).",
    "2. Le principe du traitement national : Règle d'égalité de traitement interne, il interdit à un État d'imposer à des produits, services ou brevets importés (une fois la douane légalement franchie) des taxes intérieures ou des réglementations plus contraignantes que celles imposées aux produits locaux similaires.",
    "3. Le principe de réciprocité et de transparence : Toute ouverture de marché accordée par un État appelle une ouverture comparable de ses partenaires, et chaque pays membre est tenu de publier l'intégralité de ses réglementations commerciales pour garantir une visibilité totale."
   ]
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : Ne confondez pas clause NPF et traitement national ! La clause NPF opère à la frontière entre pays étrangers (non-discrimination externe : pays A traite pays B aussi bien que pays C). Le traitement national s'applique à l'intérieur du territoire national (non-discrimination interne : produit importé traité à égalité absolue avec le produit domestique)."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 2 :",
   "items": []
  },
  {
   "type": "h3",
   "text": "Si la France réduit ses droits de douane sur l'électronique japonaise, doit-elle appliquer ce même taux à la Corée du Sud ? Quel principe s'applique ?"
  },
  {
   "type": "h3",
   "text": "Un pays peut-il créer une taxe environnementale spécifique ne ciblant que les voitures importées ? Justifiez au regard du traitement national."
  },
  {
   "type": "h4",
   "text": "Séquence 3 — L'Organe de règlement des différends (ORD), les rétorsions et les défis actuels"
  },
  {
   "type": "p",
   "text": "Pour prévenir le recours unilatéral à la force économique, l'OMC s'est dotée d'une juridiction internationale spécialisée : l'Organe de Règlement des Différends (ORD). La procédure comprend 4 phases strictement ordonnées :"
  },
  {
   "type": "ul",
   "items": [
    "Phase 1 : Consultations bilatérales préalables (60 jours) : Recherche d'un arrangement amiable direct entre les États en conflit sous l'égide de l'OMC.",
    "Phase 2 : Constitution d'un groupe spécial d'experts (panel) : En cas d'échec, des juristes indépendants instruisent l'affaire et publient un rapport constatant la légalité ou l'illégalité de la mesure contestée.",
    "Phase 3 : Procédure d'appel et adoption de la décision : Possibilité d'appel devant l'Organe d'appel. Une fois entériné, le rapport oblige l'État fautif à mettre sa législation en conformité.",
    "Phase 4 : Mesures de rétorsion commerciale autorisées : Si l'État refuse d'obtempérer, l'ORD autorise le pays plaignant à appliquer des sanctions compensatoires (hausse ciblée de tarifs douaniers) équivalentes au préjudice subi."
   ]
  },
  {
   "type": "vigilance",
   "text": "Point de vigilance anti-confusion : L'ORD n'impose pas d'amendes financières directes et ne dispose d'aucune police supranationale. Les sanctions consistent en mesures de rétorsion commerciale (surtaxes douanières) que l'ORD autorise le pays plaignant à appliquer. Ces mesures sont impérativement proportionnées au préjudice pour éviter une escalade non maîtrisée."
  },
  {
   "type": "application",
   "titre": "Application immédiate — Séquence 3 :",
   "items": []
  },
  {
   "type": "h3",
   "text": "Un État lésé peut-il instaurer de son propre chef des mesures de rétorsion douanières sans l'accord préalable de l'ORD ?"
  },
  {
   "type": "h3",
   "text": "Quels sont les trois défis contemporains majeurs qui fragilisent actuellement l'efficacité du système de règlement des différends de l'OMC ?"
  },
  {
   "type": "h3",
   "text": "Fiche de synthèse opérationnelle & Repères Bac"
  },
  {
   "type": "h4",
   "text": "Fiche « Principes OMC (NPF, Traitement national, Réciprocité) & ORD »"
  },
  {
   "type": "p",
   "text": "Tableau A : Les trois principes fondateurs de l'OMC Principe juridique Définition & Contenu Portée & Exceptions Clause de la nation la plus favorisée (NPF) Tout avantage commercial accordé à un pays tiers est immédiatement étendu à l'ensemble des membres de l'OMC. Non-discrimination externe. Exception autorisée : accords commerciaux régionaux (UE, ALEENA). Traitement national Interdiction d'imposer aux produits importés des taxes ou normes plus sévères qu'aux produits nationaux similaires. Non-discrimination interne (dès que la marchandise a légalement passé la frontière). Réciprocité et transparence Bénéfice mutuel lors des négociations tarifaires et obligation de publier l'ensemble des lois commerciales. Équilibre des concessions et prévisibilité des règles de concurrence internationale. Tableau B : Les 4 étapes de la procédure de l'ORD Étape ORD Acteurs impliqués Finalité & Conséquence"
  },
  {
   "type": "h3",
   "text": "Consultations"
  },
  {
   "type": "p",
   "text": "États en litige (plaignant et défendeur) Négociation bilatérale obligatoire pendant 60 jours en quête d'une solution amiable."
  },
  {
   "type": "h3",
   "text": "Groupe spécial (Panel)"
  },
  {
   "type": "p",
   "text": "Experts juridiques indépendants désignés par l'ORD Instruction de l'affaire, examen des preuves et rédaction d'un rapport motivé sur la légalité."
  },
  {
   "type": "h3",
   "text": "Appel & Adoption"
  },
  {
   "type": "p",
   "text": "Organe d'appel permanent et membres de l'ORD Confirmation ou infirmation en droit, puis adoption du rapport. Sommation de mise en conformité."
  },
  {
   "type": "h3",
   "text": "Rétorsion"
  },
  {
   "type": "p",
   "text": "ORD et État plaignant lésé En cas de non-respect, autorisation d'appliquer des surtaxes douanières strictement proportionnées. Pièges fréquents à éviter à l'écrit du Bac :"
  },
  {
   "type": "ul",
   "items": [
    "Erreur 1 : Affirmer que l'ORD est un tribunal supranational doté d'une force de police capable d'infliger des amendes directes. L'ORD constate l'infraction et autorise le pays plaignant à appliquer des hausses de droits de douane ciblées.",
    "Erreur 2 : Croire que la clause NPF interdit les unions douanières comme l'Union européenne. Les accords d'intégration régionale sont des exceptions explicitement reconnues par l'OMC.",
    "Erreur 3 : Restreindre l'action de l'OMC aux seules marchandises en ignorant les services (AGCS) et la propriété intellectuelle (ADPIC)."
   ]
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "p",
   "text": "I. L'OMC au cœur de la régulation mondiale des échanges : Origines (GATT 1947 ➔ Accords de Marrakech 1995), missions multilatérales et élargissement aux services (AGCS) et brevets (ADPIC). II. La négociation des règles communes et les piliers de non-discrimination : Cycles multilatéraux (Rounds), consensus, clause de la nation la plus favorisée (NPF), principe du traitement national et réciprocité/transparence. III. L'arbitrage pacifié des conflits commerciaux par l'ORD : Procédure en 4 temps, mesures de rétorsion commerciale proportionnées et vulnérabilités contemporaines (crise de l'Organe d'appel, sécurité nationale)."
  },
  {
   "type": "h4",
   "text": "Lexique économique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "Régulation mondiale des échanges : Ensemble des règles et institutions supranationales destinées à organiser le commerce international et à stabiliser les flux mondiaux.",
    "Cycles de négociations (Rounds) : Grandes sessions pluriannuelles de négociations entre pays membres visant l'abaissement concerté des barrières tarifaires et non tarifaires.",
    "Clause de la nation la plus favorisée (NPF) : Obligation de généraliser tout avantage commercial consenti à un pays tiers à l'ensemble des États membres (non-discrimination externe).",
    "Principe du traitement national : Obligation d'accorder aux produits étrangers importés des conditions fiscales et réglementaires équivalentes à celles des produits locaux (non-discrimination interne).",
    "Mesures de rétorsion commerciale : Surtaxes douanières autorisées par l'ORD au profit d'un État lésé pour compenser le préjudice causé par une mesure illégale non retirée."
   ]
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "p",
   "text": "Exercice 1 : Maîtrise des principes et rouages de l'OMC Associez chacune des 4 situations concrètes suivantes à la règle ou l'institution correspondante étudiée :"
  },
  {
   "type": "ul",
   "items": [
    "A. Clause de la nation la plus favorisée (NPF)",
    "B. Organe de règlement des différends (ORD)",
    "C. Principe du traitement national",
    "D. Cycles de négociations (Rounds)"
   ]
  },
  {
   "type": "h3",
   "text": "L'Union européenne porte plainte contre un pays tiers qui subventionne illégalement ses constructeurs aéronautiques de manière déloyale. (....)"
  },
  {
   "type": "h3",
   "text": "Des diplomates de plus de 150 pays se réunissent pendant plusieurs années pour convenir d'un abaissement général des tarifs douaniers agricoles. (....)"
  },
  {
   "type": "h3",
   "text": "La France ne peut pas imposer des normes de sécurité plus strictes aux véhicules japonais qu'à ceux fabriqués sur son territoire national. (....)"
  },
  {
   "type": "h3",
   "text": "Si les États-Unis accordent une baisse de taxes sur l'importation de coton à l'Inde, ils doivent accorder ce même taux à tous les membres de l'OMC. (....)"
  },
  {
   "type": "p",
   "text": "Étude de cas : Tensions sur les exportations d'une entreprise du Grand Est La société Lorraine-Connect (implantée à Nancy) est un acteur européen reconnu dans la conception de solutions domotiques connectées à haute valeur ajoutée. Afin de protéger ses propres entreprises nationales, un grand État nord-américain décide unilatéralement d'imposer un droit de douane punitif de 35 % sur ces équipements européens, tout en introduisant des exigences de certification technique volontairement inaccessibles aux fabricants étrangers. Menacée de perdre ses débouchés et confrontée à des risques de licenciements économiques, l'entreprise sollicite les pouvoirs publics. L'Union européenne exclut tout engrenage de rétorsion sauvage et saisit l'instance internationale compétente. Questions sur l'étude de cas :"
  },
  {
   "type": "h3",
   "text": "Qualifiez précisément la nature économique des deux obstacles mis en place : comment nomme-t-on le droit de 35 % et la certification technique exigée, au regard des notions du cours ?"
  },
  {
   "type": "h3",
   "text": "Vers quelle institution juridictionnelle exacte l'Union européenne doit-elle se tourner pour faire condamner et cesser ces pratiques déloyales ?"
  },
  {
   "type": "h3",
   "text": "Exposez la démarche procédurale que suivra cette juridiction et précisez ce qui se passera si l'État condamné s'obstine à maintenir ses barrières illégales."
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Sujet d'évaluation : Lors d'un colloque économique, un intervenant affirme : « Dans un monde en proie aux crises économiques, chaque pays a la souveraineté absolue de protéger son marché intérieur en taxant arbitrairement ses voisins ou en bloquant ses frontières. Les organisations internationales comme l'OMC ne sont que des coquilles vides dénuées d'autorité réelle. » Consigne méthodologique : En mobilisant rigoureusement les notions de régulation mondiale des échanges, de cycles de négociations d'abaissement des tarifs douaniers et des barrières non tarifaires (Rounds) et le rôle de l'Organe de règlement des différends (ORD), rédigez une réponse argumentée et structurée (15 à 20 lignes) réfutant cette affirmation. Adoptez la démarche économique attendue au Baccalauréat (Constater, Expliquer, Illustrer). Barème d'évaluation officiel (sur 10 points) :"
  },
  {
   "type": "ul",
   "items": [
    "Compréhension des enjeux et régulation mondiale (3 pts) : Mise en évidence des risques d'un protectionnisme sans règles et légitimité de l'OMC comme cadre multilatéral.",
    "Rôle des Rounds et des règles de non-discrimination (3 pts) : Explication de l'abaissement concerté des barrières et application des principes NPF et traitement national.",
    "Portée juridique de l'ORD et sanctions (3 pts) : Description des étapes du règlement des litiges et force dissuasive des mesures de rétorsion commerciale.",
    "Structure, rigueur et démarche CEI (1 pt) : Enchaînement logique, vocabulaire économique précis et argumentation structurée."
   ]
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : L'OMC et son Organe de Règlement des Différends (ORD) substituent l'État de droit international à la loi du plus fort : les litiges (comme Airbus vs Boeing) sont instruits par des experts indépendants et les éventuelles mesures de rétorsion sont strictement plafonnées au préjudice subi, évitant une escalade protectionniste incontrôlée."
  },
  {
   "type": "h3",
   "text": "Question 2 : Le contournement des principes de l'OMC (clause de la nation la plus favorisée, prévisibilité tarifaire) par des surtaxes unilatérales engendre une forte incertitude juridique pour les entreprises exportatrices, fragmente les chaînes d'approvisionnement, renchérit les biens importés (inflation) et pénalise particulièrement les économies de taille moyenne ou en développement dépourvues de poids géopolitique."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Applications immédiates — Séquences 1, 2 et 3"
    },
    {
     "type": "h4",
     "text": "Séquence 1 :"
    },
    {
     "type": "ul",
     "items": [
      "Q1 : Le GATT se cantonnait pour l'essentiel aux marchandises industrielles. L'OMC élargit son mandat aux services (AGCS), à la propriété intellectuelle (ADPIC) et dispose d'un organe juridictionnel permanent contraignant (ORD).",
      "Q2 : Sans régulation, le protectionnisme non concerté détruit les chaînes de valeur mondiales et bride l'activité économique globale."
     ]
    },
    {
     "type": "h4",
     "text": "Séquence 2 :"
    },
    {
     "type": "ul",
     "items": [
      "Q1 : Oui, la France doit immédiatement et sans condition accorder le même abaissement tarifaire à la Corée du Sud en vertu de la clause de la nation la plus favorisée (NPF).",
      "Q2 : Non, une fiscalité environnementale discriminatoire frappant uniquement les produits importés viole formellement le principe du traitement national."
     ]
    },
    {
     "type": "h4",
     "text": "Séquence 3 :"
    },
    {
     "type": "ul",
     "items": [
      "Q1 : Non, toute mesure de rétorsion unilatérale non validée par l'ORD est illégale au regard du droit commercial international.",
      "Q2 : Le blocage de nominations des juges à l'Organe d'appel, l'utilisation abusive de la clause de sécurité nationale et la prolifération d'accords bilatéraux préférentiels."
     ]
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 : Exercice 1 et Étude de cas"
    },
    {
     "type": "p",
     "text": "Exercice 1 :"
    },
    {
     "type": "ul",
     "items": [
      "Plainte contre des subventions aéronautiques déloyales ➔ B. Organe de règlement des différends (ORD)",
      "Réunion multilatérale de négociation pour abaisser les droits ➔ D. Cycles de négociations (Rounds)",
      "Interdiction d'imposer des normes plus sévères aux véhicules étrangers ➔ C. Principe du traitement national",
      "Baisse tarifaire accordée à un pays et étendue à tous ➔ A. Clause de la nation la plus favorisée (NPF)"
     ]
    },
    {
     "type": "p",
     "text": "Étude de cas Lorraine-Connect :"
    }
   ]
  },
  {
   "type": "h3",
   "text": "1. Nature des obstacles : La taxe de 35 % constitue un tarif douanier (barrière tarifaire). Les certifications techniques inaccessibles représentent une barrière non tarifaire technique visant à empêcher l'accès au marché."
  },
  {
   "type": "h3",
   "text": "2. Institution compétente : L'Union européenne doit saisir l'Organe de Règlement des Différends (ORD) de l'OMC à Genève."
  },
  {
   "type": "h3",
   "text": "3. Procédure et issue : L'ORD initiera 60 jours de consultations. Sans accord, un panel sera constitué pour statuer sur la violation des accords. Si l'État condamné refuse de retirer ses mesures, l'ORD autorisera l'Union européenne à instaurer des mesures de rétorsion commerciale proportionnées (surtaxes sur des produits nord-américains)."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Rédaction argumentée (Faites le point — 10 points)"
    },
    {
     "type": "p",
     "text": "Proposition de corrigé rédigé selon la méthode CEI : [Constater] L'affirmation selon laquelle les États disposent d'un droit souverain absolu de taxer arbitrairement leurs partenaires et que l'OMC est impuissante est économiquement et juridiquement inexacte. Depuis 1995, plus de 160 pays ont librement choisi de lier leur souveraineté commerciale au sein de l'Organisation Mondiale du Commerce. [Expliquer] L'expérience des années 1930 a démontré que le protectionnisme non concerté débouche sur des guerres commerciales destructrices de valeur. C'est pour conjurer ce risque qu'a été mise en place une régulation mondiale des échanges. D'une part, les cycles de négociations multilatérales (Rounds) permettent un abaissement concerté des tarifs douaniers et des barrières non tarifaires, assis sur des principes fondamentaux : la clause NPF (non-discrimination externe) et le traitement national (non-discrimination interne). D'autre part, l'OMC dispose d'un instrument juridictionnel contraignant, l'Organe de Règlement des Différends (ORD). L'ORD instruit les plaintes via des panels impartiaux et somme les États fautifs d'abroger leurs dispositions illicites. [Illustrer] En cas de refus persistant d'obtempérer, l'ORD autorise la mise en œuvre de mesures de rétorsion commerciale ciblées et proportionnées, comme cela s'est vérifié lors du long litige aéronautique Airbus-Boeing entre l'Union européenne et les États-Unis. Si l'institution affronte des défis contemporains (crise de l'Organe d'appel), elle demeure le rempart multilatéral évitant le basculement dans l'arbitraire économique."
    }
   ]
  }
 ]
};

window.COURSE_SOURCES["tstmg-eco"].ch11 = {
 "titre": "Les sources d'une croissance économique soutenable (Croissance/PGF, ressources & transition, économie circulaire/collaborative, ESS et biens publics mondiaux",
 "theme": "Thème 9 : Comment concilier la croissance économique et le développement durable ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Classe inversée (Phase 1 à la maison : repérage autonome de la croissance/PGF et des ressources, du développement durable et de l'économie circulaire/collaborative, et de l'ESS / biens publics mondiaux + vidéo | Phase 2 en classe : atelier d'analyse sur les modèles soutenables et la coopération climatique). Livrable de synthèse finale : Matrice « Ressources, Économie circulaire & Soutenabilité »."
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 9 : Comment concilier la croissance économique et le développement durable ? Notions obligatoires : Croissance économique (PIB en volume), croissance extensive vs intensive, Productivité Globale des Facteurs (PGF), croissance endogène et progrès technique, droits de propriété et brevets, ressources renouvelables vs ressources non renouvelables, développement durable (rapport Brundtland 1987 : efficacité économique, justice sociale, qualité environnementale), instruments de transition écologique (réglementation, fiscalité écologique / pollueur-payeur, subventions/incitations), économie circulaire (écoconception/ACV, allongement durée de vie/réparabilité/reconditionnement, économie de la fonctionnalité, recyclage), économie collaborative, Économie Sociale et Solidaire (ESS : loi 2014, gouvernance démocratique, lucrativité limitée, réserves impartageables ; coopératives, mutuelles, associations, fondations, ESUS), biens publics mondiaux (non-rivalité, non-excluabilité, passager clandestin, coopération internationale). Capacités attendues : Expliquer les sources de la croissance économique et les limites liées aux ressources non renouvelables ; caractériser l'économie circulaire, l'économie collaborative et l'ESS ; justifier la coopération internationale pour préserver les biens publics mondiaux selon la démarche d'argumentation économique (Constater, Expliquer, Illustrer)."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "h3",
   "text": "Quelle est la différence fondamentale entre l'exploitation d'une forêt gérée durablement et l'extraction du pétrole de notre sous-sol ?"
  },
  {
   "type": "h3",
   "text": "Lorsque votre téléphone portable tombe en panne, le jetez-vous systématiquement ou cherchez-vous à le réparer ? Pourquoi ?"
  },
  {
   "type": "h3",
   "text": "Avez-vous déjà utilisé des applications pour revendre des vêtements d'occasion ou partager un trajet en voiture ? Quel est l'intérêt économique et écologique de ces pratiques ?"
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Renault Refactory à Flins & Groupe SEB : l'économie circulaire au service d'une croissance soutenable »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : Face à l'épuisement des matières premières non renouvelables (lithium, cuivre, pétrole) et aux émissions carbone du modèle linéaire « extraire, fabriquer, jeter », des groupes industriels réinventent leur création de valeur. Tandis que le Groupe SEB garantit la réparabilité de son petit électroménager pendant 15 ans, Renault a reconverti son usine historique de Flins en « Refactory » dédiée au reconditionnement industriel de véhicules d'occasion, à la réparation de batteries et au recyclage de pièces détachées. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Renault prend le virage du reconditionnement à Flins — Les Échos (03:03)",
    "Consigne : Relevez dans le reportage les nouvelles activités déployées sur le site de Flins, les objectifs économiques visés (volumes, chiffre d'affaires) et les bénéfices environnementaux attendus."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Qualification économique) : À partir de la vidéo, montrez comment le modèle industriel de la Refactory de Flins rompt avec la croissance linéaire traditionnelle fondée sur l'extraction de ressources non renouvelables."
  },
  {
   "type": "h3",
   "text": "Question 2 (Soutenabilité & Développement durable) : Expliquez en quoi ce type d'innovation industrielle illustre la recherche d'une croissance soutenable conciliant les trois piliers du développement durable (économique, social et environnemental)."
  },
  {
   "type": "h3",
   "text": "Scénario pédagogique en classe inversée (Maison vs Classe)"
  },
  {
   "type": "h4",
   "text": "Phase 1 — Travail préparatoire à la maison (Avant la séance — 25 min)"
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome A : Sources de la croissance (PGF, innovation endogène, brevets) et limites des ressources"
  },
  {
   "type": "p",
   "text": "En sciences économiques, la croissance économique désigne l'augmentation soutenue et durable de la production de biens et services sur longue période. Elle se mesure quantitativement par le taux de variation du produit intérieur brut en volume (PIB réel). Historiquement, cette expansion résulte de la combinaison de deux sources fondamentales :"
  },
  {
   "type": "ul",
   "items": [
    "L'accumulation des facteurs : facteur travail (volume d'heures, population active) et facteur capital (machines, bâtiments, logiciels via l'investissement)."
   ]
  },
  {
   "type": "p",
   "text": "Quand la hausse repose uniquement sur la quantité des facteurs, il s'agit d'une croissance extensive."
  },
  {
   "type": "ul",
   "items": [
    "L'accroissement de la PGF (Productivité Globale des Facteurs) : mesure l'efficacité combinée du travail et du capital."
   ]
  },
  {
   "type": "p",
   "text": "La théorie de la croissance endogène montre que le progrès technique est généré par des investissements créateurs d'externalités positives (R&D, formation et infrastructures publiques). Pour inciter à innover et assumer les lourds investissements de R&D, le cadre institutionnel joue un rôle déterminant. Les institutions garantissent les droits de propriété, notamment via les brevets industriels et droits d'auteur. En accordant un monopole temporaire d'exploitation commerciale, le brevet procure une rente d'innovation qui compense le risque, avant que la découverte n'entre dans le domaine public. Néanmoins, ce modèle de croissance économique productiviste et fordiste se heurte aujourd'hui à des contraintes écologiques majeures. D'un point de vue matériel, la production repose sur deux grandes catégories de ressources :"
  },
  {
   "type": "h3",
   "text": "Ressources renouvelables : capables de se régénérer spontanément à l'échelle temporelle humaine à un rythme au moins égal à leur prélèvement (solaire, éolien, biomasse, forêts gérées durablement)."
  },
  {
   "type": "h3",
   "text": "Ressources non renouvelables : gisements naturels finis dont l'extraction conduit inéluctablement à l'épuisement irréversible (énergies fossiles, terres rares, lithium, cuivre, cobalt)."
  },
  {
   "type": "p",
   "text": "En se fondant sur la surconsommation de ressources non renouvelables, le modèle économique dominant engendre des impasses critiques :"
  },
  {
   "type": "ul",
   "items": [
    "Raréfaction aiguë des matières premières et accumulation des déchets non dégradables.",
    "Déforestation massive et effondrement de la biodiversité.",
    "Émissions massives de gaz à effet de serre (GES) et dérèglement climatique systémique."
   ]
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome B : Développement durable, instruments de transition, économie circulaire et collaborative"
  },
  {
   "type": "p",
   "text": "Face aux crises écologiques, la notion de développement durable a été formalisée en 1987 par le rapport Brundtland (ONU) : « Un développement qui répond aux besoins des générations du présent sans compromettre la capacité des générations futures à répondre aux leurs. » Ce modèle repose sur l'équilibre entre trois dimensions interdépendantes :"
  },
  {
   "type": "ul",
   "items": [
    "Efficacité économique : création pérenne de richesses.",
    "Justice sociale : réduction des inégalités, accès aux soins et à l'éducation.",
    "Qualité environnementale : préservation des ressources et du climat."
   ]
  },
  {
   "type": "p",
   "text": "Pour impulser concrètement cette transition écologique, la puissance publique déploie un faisceau diversifié d'instruments économiques et juridiques :"
  },
  {
   "type": "ul",
   "items": [
    "Réglementation et normes contraignantes : interdiction de substances nocives, quotas de CO2, fin des plastiques à usage unique, audits et labels obligatoires.",
    "Fiscalité écologique (pollueur-payeur) : taxe carbone, malus sur les véhicules polluants et redevances pour internaliser le coût social des dégradations.",
    "Incitations financières et subventions vertes : aides à la rénovation thermique, bonus écologique et crédits d'impôt pour la R&D en technologies propres."
   ]
  },
  {
   "type": "p",
   "text": "Sous l'impulsion de ces politiques publiques et de l'évolution des attentes citoyennes, les entreprises et les consommateurs réinventent l'organisation des marchés à travers deux paradigmes novateurs :"
  },
  {
   "type": "h3",
   "text": "L'économie circulaire : rupture avec le schéma linéaire « extraire, fabriquer, consommer, jeter » pour instaurer un cycle vertueux en 4 piliers :"
  },
  {
   "type": "ul",
   "items": [
    "Écoconception : concevoir des produits réparables et démontables dès l'origine.",
    "Allongement de la durée de vie : réparation, reconditionnement et réemploi.",
    "Économie de la fonctionnalité : vendre l'usage du bien plutôt que le bien lui-même.",
    "Recyclage intégral : réinjecter les déchets valorisés dans les cycles productifs."
   ]
  },
  {
   "type": "h3",
   "text": "L'économie collaborative :"
  },
  {
   "type": "p",
   "text": "Modèle décentralisé fondé sur le troc, la location, le partage ou la mutualisation de biens et de services entre pairs. Amplifiée par les plateformes numériques (covoiturage, coworking, seconde main), elle maximise l'utilisation d'actifs sous-employés et réduit la surproduction industrielle."
  },
  {
   "type": "h4",
   "text": "Fiche de découverte autonome C : L'Économie Sociale et Solidaire (ESS) et les biens publics mondiaux"
  },
  {
   "type": "p",
   "text": "Au-delà de la réorganisation des marchés concurrentiels ordinaires, la recherche d'une croissance soutenable mobilise des acteurs institutionnels aux valeurs spécifiques et impose une régulation géopolitique à l'échelle du globe. Consolidée par la loi du 31 juillet 2014, l'Économie Sociale et Solidaire (ESS) regroupe des structures privées privilégiant l'utilité sociale au profit financier. Elle obéit à trois principes directeurs :"
  },
  {
   "type": "ul",
   "items": [
    "Gouvernance démocratique : application de la règle « une personne = une voix », indépendamment du capital apporté.",
    "Lucrativité limitée : réinvestissement des excédents dans l'activité et mise en réserves financières impartageables (pas de dividendes spéculatifs).",
    "Finalité sociale et environnementale : insertion des personnes vulnérables, lien social et transition écologique de proximité."
   ]
  },
  {
   "type": "p",
   "text": "Acteurs juridiques de l'ESS en France :"
  },
  {
   "type": "ul",
   "items": [
    "Associations d'intérêt général.",
    "Coopératives (SCOP, SCIC, banques mutualistes, coopératives agricoles).",
    "Mutuelles (santé et prévoyance solidaires).",
    "Fondations philanthropiques.",
    "Sociétés commerciales d'utilité sociale labellisées ESUS."
   ]
  },
  {
   "type": "p",
   "text": "À l'échelle internationale, la durabilité dépend des biens publics mondiaux. Ces biens cumulent deux propriétés économiques intrinsèques :"
  },
  {
   "type": "h3",
   "text": "Non-rivalité : la consommation de ce bien par un agent ne diminue en rien la quantité accessible aux autres."
  },
  {
   "type": "h3",
   "text": "Non-excluabilité : impossible d'empêcher quiconque d'en bénéficier, même s'il refuse d'en payer le coût."
  },
  {
   "type": "p",
   "text": "Exemples majeurs de biens publics mondiaux : la stabilité climatique, la biodiversité, la couche d'ozone et la sécurité sanitaire mondiale. Sans régulation, ces biens subissent la défaillance du passager clandestin (free rider) : chaque État est tenté de profiter des efforts des autres pays tout en continuant à polluer. Dès lors, seule une coopération internationale multilatérale (traités contraignants type Accord de Paris, marchés de quotas de carbone et fonds verts de solidarité) permet d'assurer leur préservation collective. Auto-contrôle à préparer avant le cours (Q1 à Q4)"
  },
  {
   "type": "h3",
   "text": "À l'aide du Document 1, expliquez le lien entre le progrès technique, l'innovation endogène et le rôle incitatif des \"droits de propriété\"."
  },
  {
   "type": "h3",
   "text": "En vous appuyant sur le Document 1, définissez la différence entre une \"ressource renouvelable\" et une \"ressource non renouvelable\", et citez la conséquence principale d'une croissance reposant uniquement sur le second type."
  },
  {
   "type": "h3",
   "text": "À partir du Document 2, définissez l'économie circulaire et l'économie collaborative, en démontrant comment ces deux modèles économiques permettent concrètement de répondre aux limites écologiques mentionnées dans le premier texte."
  },
  {
   "type": "h3",
   "text": "À l'aide du Document 3, dressez la liste des structures qui composent l'économie sociale et solidaire (ESS) en France, puis définissez la notion de « bien public mondial » en expliquant pourquoi une coopération internationale est indispensable pour les préserver."
  },
  {
   "type": "h4",
   "text": "Phase 2 — Atelier d'appropriation en classe : Modèles soutenables et coopération climatique (En séance — 35 min)"
  },
  {
   "type": "h3",
   "text": "Étape 1 : Contrôle croisé et consolidation des fiches A, B et C (10 min)"
  },
  {
   "type": "p",
   "text": "Échange en binômes pour comparer les réponses d'auto-contrôle et harmoniser le vocabulaire économique (PGF, externalités, instruments de transition, ESS)."
  },
  {
   "type": "h3",
   "text": "Étape 2 : Résolution guidée en équipe sur l'économie circulaire, la fonctionnalité et l'ESS (15 min)"
  },
  {
   "type": "p",
   "text": "Traitement collaboratif d'un cas pratique d'entreprise transformant son modèle d'affaires pour découpler création de valeur et consommation de ressources finies."
  },
  {
   "type": "h3",
   "text": "Étape 3 : Synthèse collective et confrontation d'arguments (10 min)"
  },
  {
   "type": "p",
   "text": "Mise en commun des solutions au tableau, validation institutionnelle par le professeur et projection de la matrice opérationnelle."
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Matrice « Ressources, Économie circulaire & Soutenabilité »"
  },
  {
   "type": "h4",
   "text": "Matrice « Ressources, Économie circulaire & Soutenabilité » (Synthèse opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Tableau A : Ressources, Croissance et Instruments de transition Notion / Concept Caractéristiques économiques Exemples / Rôle pour la soutenabilité Croissance & PGF Croissance intensive générée par le progrès technique, l'innovation endogène et la protection par brevets. Amélioration de l'efficacité énergétique et décarbonation des procédés industriels. Ressources finies vs renouvelables Stocks épuisables sans régénération spontanée vs flux naturels permanents ou gérés durablement. Pétrole, cobalt, terres rares vs solaire, éolien, forêts certifiées FSC/PEFC. Instruments de transition Réglementations contraignantes, fiscalité écologique (principe pollueur-payeur) et subventions incitatives. Normes d'émission CO2, taxe carbone, aides à la rénovation thermique (MaPrimeRénov'). Tableau B : Économie circulaire, Économie collaborative, ESS et Biens publics mondiaux Modèle / Acteur Principes de fonctionnement Impact sur la soutenabilité Économie circulaire Écoconception, réparation, économie de la fonctionnalité (vente de l'usage) et recyclage systématique. Sortie du modèle linéaire « extraire-fabriquer-jeter », réduction des déchets ultimes. Économie collaborative Mise en relation directe entre pairs via des plateformes numériques pour le partage et la seconde main. Maximisation du taux d'utilisation des actifs sous-employés, limitation de la surproduction. Économie Sociale et Solidaire (ESS) Gouvernance démocratique (1 personne = 1 voix), lucrativité encadrée et réserves impartageables. Primauté du service aux adhérents et de l'utilité sociale sur la rentabilité financière immédiate. Biens publics mondiaux Propriétés de non-rivalité et de non-excluabilité exposées au passager clandestin (free rider). Nécessité de traités internationaux contraignants et de solidarité financière multilatérale. Pièges fréquents à éviter à l'écrit du Bac : Ne pas confondre croissance extensive (hausse du volume de travail et de capital) et croissance intensive (gains de PGF et innovation). Veiller à distinguer l'économie circulaire (changement global du cycle industriel) de l'économie collaborative (partage et mise en relation de pairs). Rappeler impérativement que les biens publics mondiaux souffrent de la défaillance du marché liée au passager clandestin, rendant la coopération internationale obligatoire."
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "p",
   "text": "I. La dynamique de la croissance économique (innovation, productivité globale des facteurs, droits de propriété) face à ses limites écologiques (épuisement des ressources, pollution). II. Le développement durable et l'adaptation des marchés : la transition vers l'économie circulaire et l'économie collaborative. III. Les nouveaux acteurs de l'Économie Sociale et Solidaire (ESS) et la coopération internationale pour préserver les biens publics mondiaux."
  },
  {
   "type": "h4",
   "text": "Lexique économique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "Croissance soutenable : Croissance économique capable de répondre aux besoins du présent sans compromettre la satisfaction des besoins des générations futures.",
    "Productivité Globale des Facteurs (PGF) : Mesure de l'efficacité avec laquelle les facteurs de production (travail et capital) sont combinés, assimilée au progrès technique.",
    "Économie de la fonctionnalité : Modèle consistant à commercialiser l'usage d'un bien ou d'un service plutôt que la propriété matérielle du bien.",
    "Passager clandestin (free rider) : Comportement d'un agent qui bénéficie des retombées positives d'une action collective ou d'un bien public sans participer à son financement ou à son entretien.",
    "Réserve impartageable : Règle financière de l'ESS imposant d'affecter les excédents au développement pérenne de la structure plutôt qu'à la distribution de dividendes individuels."
   ]
  },
  {
   "type": "p",
   "text": "Cours magistral rédigé : Les sources d'une croissance économique soutenable I. La dynamique traditionnelle de la croissance économique et la confrontation aux limites écologiques La croissance économique correspond à l'accroissement durable de la production globale de biens et services sur un territoire, mesurée par l'évolution annuelle du PIB en volume. Elle s'appuie sur deux dynamiques :"
  },
  {
   "type": "ul",
   "items": [
    "Croissance extensive : hausse des volumes de travail et accumulation de capital matériel.",
    "Croissance intensive : gains de productivité globale des facteurs (PGF)."
   ]
  },
  {
   "type": "p",
   "text": "Selon la théorie de la croissance endogène, le progrès technique naît d'investissements stratégiques en R&D, capital humain (formation) et infrastructures collectives. Ce moteur exige un cadre institutionnel protecteur. Les droits de propriété et brevets industriels confèrent aux innovateurs un monopole temporaire d'exploitation. Cette rente d'innovation récompense le risque pris et stimule la recherche et l'efficacité générale de l'appareil productif. Toutefois, la production se confronte à la finitude écologique des ressources :"
  },
  {
   "type": "ul",
   "items": [
    "Ressources renouvelables : flux naturels régénérés en continu (soleil, vent, biomasse).",
    "Ressources non renouvelables : stocks voués à l'épuisement (pétrole, gaz, charbon, minerais rares)."
   ]
  },
  {
   "type": "p",
   "text": "L'exploitation intensive de ces gisements finis entraîne des externalités négatives graves : pollutions chroniques, déchets durables et dérèglement climatique dû au CO2. II. Le développement durable et la transformation des marchés : l'essor de l'économie circulaire et collaborative Le développement durable (rapport Brundtland de 1987) concilie la pérennité économique, le progrès social et l'intégrité de l'environnement. Pour guider les marchés, la puissance publique combine trois instruments majeurs :"
  },
  {
   "type": "ul",
   "items": [
    "Réglementation normative : normes techniques et interdiction de polluants.",
    "Fiscalité écologique : application concrète du principe pollueur-payeur.",
    "Subventions incitatives : aides et bonus orientés vers les technologies propres."
   ]
  },
  {
   "type": "p",
   "text": "En réponse à ce cadre, deux nouveaux modèles économiques structurent la réorganisation des marchés :"
  },
  {
   "type": "ul",
   "items": [
    "L'économie circulaire : rupture avec le schéma linéaire « extraire, fabriquer, consommer, jeter »."
   ]
  },
  {
   "type": "p",
   "text": "Elle repose sur 4 piliers majeurs : - Écoconception : concevoir des biens réparables et démontables dès l'origine. - Allongement de la durée de vie : réparation, reconditionnement et réemploi. - Économie de la fonctionnalité : vendre l'usage d'un bien plutôt que sa possession. - Recyclage systématique : réinjecter les matières valorisées dans la production."
  },
  {
   "type": "ul",
   "items": [
    "L'économie collaborative : organisation de l'échange, de la location temporaire et du partage d'actifs entre pairs via les plateformes numériques."
   ]
  },
  {
   "type": "p",
   "text": "En intensifiant l'usage des biens existants (covoiturage, hébergement, seconde main), elle tempère la surproduction industrielle et freine le prélèvement des ressources naturelles. III. Les nouveaux acteurs de l'Économie Sociale et Solidaire et la coopération pour les biens publics mondiaux L'Économie Sociale et Solidaire (ESS) (loi du 31 juillet 2014) rassemble des entreprises privées privilégiant l'humain et l'utilité sociale."
  },
  {
   "type": "ul",
   "items": [
    "Structures : coopératives (SCOP, SCIC), mutuelles, associations, fondations et entreprises agréées ESUS.",
    "Principes clés : gouvernance démocratique (« 1 personne = 1 voix »), lucrativité limitée et mise en réserve impartageable des excédents."
   ]
  },
  {
   "type": "p",
   "text": "À l'échelle planétaire, la durabilité dépend des biens publics mondiaux (climat stable, biodiversité, santé globale). Caractérisés par la non-rivalité et la non-excluabilité, ils sont menacés par la stratégie du passager clandestin. Seule une coopération multilatérale contraignante (COP, accords internationaux, transferts de solidarité) assure leur préservation pérenne."
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "p",
   "text": "Exercice 1 : Qualifications et concepts du développement durable Cochez la bonne réponse pour chaque affirmation économique et justifiez très brièvement."
  },
  {
   "type": "h3",
   "text": "Une entreprise qui conçoit un modèle économique basé sur le recyclage systématique de ses déchets industriels pour fabriquer de nouveaux biens s'inscrit dans :"
  },
  {
   "type": "ul",
   "items": [
    "☐ L'économie collaborative",
    "☐ L'économie circulaire",
    "☐ L'économie souterraine"
   ]
  },
  {
   "type": "p",
   "text": "Justification : [ Réponse en 1-2 lignes ]"
  },
  {
   "type": "h3",
   "text": "Une mutuelle d'assurance santé, dont les bénéfices sont réinvestis au profit de ses adhérents sans recherche d'enrichissement personnel de ses dirigeants, fait partie de :"
  },
  {
   "type": "ul",
   "items": [
    "☐ L'Économie Sociale et Solidaire (ESS)",
    "☐ Un marché de concurrence pure et parfaite",
    "☐ L'économie collaborative"
   ]
  },
  {
   "type": "p",
   "text": "Justification : [ Réponse en 1-2 lignes ]"
  },
  {
   "type": "h3",
   "text": "Le soleil, le vent et la chaleur géothermique du sous-sol sont considérés économiquement comme :"
  },
  {
   "type": "ul",
   "items": [
    "☐ Des ressources non renouvelables",
    "☐ Des ressources renouvelables",
    "☐ Des droits de propriété"
   ]
  },
  {
   "type": "p",
   "text": "Justification : [ Réponse en 1-2 lignes ]"
  },
  {
   "type": "h3",
   "text": "La stabilité du climat mondial et la préservation de la couche d'ozone, dont aucun pays ne peut être exclu et qui profitent à toute l'humanité, constituent :"
  },
  {
   "type": "ul",
   "items": [
    "☐ Des ressources non renouvelables",
    "☐ Des biens publics mondiaux",
    "☐ Des droits de propriété industrielle"
   ]
  },
  {
   "type": "p",
   "text": "Justification : [ Réponse en 1-2 lignes ] Étude de cas globale : La stratégie de \"Mobi-Vert\" La coopérative Mobi-Vert a été fondée il y a cinq ans face à l'épuisement des minerais automobiles et à la pollution urbaine. Ses créateurs ont déposé un brevet d'innovation pour un moteur électrique à très haut rendement, protégeant légalement leur avancée technologique. Plutôt que de construire de nouveaux véhicules, l'entreprise rachète d'anciennes voitures thermiques destinées à la casse, remplace le moteur polluant par leur système électrique et recycle entièrement les pièces usagées. Enfin, les véhicules reconditionnés sont partagés : via une plateforme numérique, les habitants peuvent louer une voiture pour quelques heures, favorisant la mutualisation de l'usage. Questions sur l'étude de cas :"
  },
  {
   "type": "h3",
   "text": "À partir du texte, justifiez pourquoi le dépôt d'un brevet (droit de propriété) a été une étape indispensable pour stimuler l'innovation et le progrès technique de l'entreprise Mobi-Vert."
  },
  {
   "type": "h3",
   "text": "En vous appuyant sur vos connaissances du cours, identifiez et qualifiez la démarche de Mobi-Vert consistant à racheter d'anciennes voitures pour les rénover et recycler les composants usagés. Quel modèle cela illustre-t-il ?"
  },
  {
   "type": "h3",
   "text": "Identifiez le modèle économique illustré par la mise à disposition des véhicules sur une plateforme numérique de location ponctuelle. Quel défi écologique cette stratégie de \"mutualisation des ressources\" permet-elle de relever ?"
  },
  {
   "type": "h3",
   "text": "Sachant que Mobi-Vert est constituée sous la forme d'une coopérative, à quel grand secteur d'activité, défini par le programme, cette entreprise appartient-elle obligatoirement ?"
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Sujet d'évaluation : Un chroniqueur économique déclare à la radio : « La transition écologique est une pure utopie ! Pour lutter contre l'épuisement des ressources et la pollution, nous n'avons qu'une seule et unique solution : arrêter totalement la croissance économique, cesser toute innovation technologique et retourner à un mode de vie rudimentaire. Les entreprises traditionnelles ne changeront jamais leur façon de produire. » En mobilisant vos connaissances économiques, rédigez une réponse argumentée et structurée (15 à 20 lignes) démontrant qu'une autre voie est possible. Notions clés à intégrer impérativement :"
  },
  {
   "type": "ul",
   "items": [
    "Innovation endogène et progrès technique",
    "Économie circulaire et économie collaborative",
    "Économie Sociale et Solidaire (ESS) et biens publics mondiaux"
   ]
  },
  {
   "type": "p",
   "text": "Expliquez comment l'adaptation des marchés et l'émergence de nouveaux modèles permettent de concilier développement humain et impératifs environnementaux. Barème d'évaluation détaillé (10 points) :"
  },
  {
   "type": "ul",
   "items": [
    "Mobilisation des concepts théoriques (3 pts) : Justesse de la définition de l'innovation endogène, des gains de PGF et de la distinction ressources renouvelables / finies.",
    "Analyse des modèles émergents (3 pts) : Pertinence de la démonstration sur l'économie circulaire, la fonctionnalité et l'économie collaborative.",
    "Rôle de l'ESS et régulation des biens publics mondiaux (2 pts) : Explication de la lucrativité limitée et de la nécessité de la coopération internationale face au passager clandestin.",
    "Qualité de l'argumentation économique (2 pts) : Démarche rigoureuse (Constater, Expliquer, Illustrer) et fluidité rédactionnelle."
   ]
  },
  {
   "type": "p",
   "text": "[ Zone de rédaction élève — Synthèse argumentée (15 à 20 lignes) ]"
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Question 1 : Au lieu de produire uniquement des véhicules neufs gourmands en ressources naturelles vierges et en énergie, l'usine de Flins applique les principes de l'économie circulaire : allongement de la durée d'usage par le reconditionnement à la chaîne (jusqu'à 180 voitures d'occasion par jour), réemploi des composants, réparation des batteries électriques et recyclage des matériaux en fin de vie."
  },
  {
   "type": "h3",
   "text": "Question 2 : Ce modèle articule les trois piliers du rapport Brundtland : efficacité économique (création de valeur ajoutée et objectif d'un milliard d'euros de chiffre d'affaires sur de nouveaux métiers), dimension sociale (maintien de l'emploi industriel local et reconversion/formation des salariés sur le site) et préservation environnementale (réduction de l'empreinte carbone et économie de matières premières non renouvelables)."
  },
  {
   "type": "details",
   "titre": "Corrigés détaillés (espace professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé Phase 1 — Auto-contrôle maison (Q1 à Q4)"
    },
    {
     "type": "ul",
     "items": [
      "Q1 : Le progrès technique est endogène car stimulé par les investissements en R&D et formation. Les brevets (droits de propriété) créent un monopole temporaire protégeant les gains de l'innovateur et rentabilisant le risque encouru.",
      "Q2 : Une ressource renouvelable se régénère à l'échelle humaine à un rythme égal ou supérieur au prélèvement (ex. soleil, bois géré), contrairement aux ressources non renouvelables (stocks finis). S'appuyer exclusivement sur ces dernières mène à la pénurie globale et aux crises écologiques majeures.",
      "Q3 : L'économie circulaire (écoconception, réemploi, recyclage) maintient la matière dans le cycle économique, tandis que l'économie collaborative optimise l'usage d'actifs partagés. Les deux réduisent drastiquement le prélèvement de matières premières vierges et les volumes de déchets.",
      "Q4 : L'ESS rassemble coopératives, mutuelles, associations, fondations et entreprises ESUS. Un bien public mondial (non-rival, non-excluable) exige une régulation internationale car chaque État pris isolément est incité à adopter un comportement passager clandestin."
     ]
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 : QCM et Étude de cas Mobi-Vert"
    },
    {
     "type": "ul",
     "items": [
      "Exercice 1 : 1. Économie circulaire (réintroduction des matières) ; 2. ESS (finalité sociale et non-enrichissement des dirigeants) ; 3. Ressources renouvelables (flux naturels permanents) ; 4. Biens publics mondiaux (non-excluabilité et non-rivalité planétaires).",
      "Mobi-Vert Q1 : Le brevet accorde une protection juridique temporaire conférant un avantage concurrentiel légitime, incitant la coopérative à engager des dépenses substantielles en R&D sans risque d'imitation immédiate.",
      "Mobi-Vert Q2 : Il s'agit de l'économie circulaire (allongement de la durée de vie par rétrofit/rénovation et recyclage intégral des composants).",
      "Mobi-Vert Q3 : Cela illustre l'économie collaborative et de fonctionnalité. Le défi relevé est l'optimisation du taux de rotation du parc de véhicules, diminuant le besoin de produire de nouvelles voitures et réduisant l'empreinte carbone globale.",
      "Mobi-Vert Q4 : Mobi-Vert appartient obligatoirement au secteur de l'Économie Sociale et Solidaire (ESS), régi par une gouvernance coopérative démocratique (« une personne = une voix ») et une lucrativité encadrée."
     ]
    },
    {
     "type": "h4",
     "text": "Corrigé Section 5 : Réponse argumentée sur 10 points"
    },
    {
     "type": "p",
     "text": "L'affirmation du chroniqueur oppose à tort progrès économique et préservation écologique. L'analyse économique démontre qu'une croissance soutenable est réalisable sans renoncer à la modernité :"
    }
   ]
  },
  {
   "type": "h3",
   "text": "Le progrès technique et l'innovation endogène : Les gains de PGF permettent d'obtenir une production équivalente ou supérieure tout en consommant nettement moins d'énergie et de matières premières grâce à la R&D soutenue par les droits de propriété."
  },
  {
   "type": "h3",
   "text": "La transformation par l'économie circulaire et collaborative : En substituant la vente de l'usage à la vente du bien physique et en écoconcevant des biens recyclables, les marchés découplent la création de valeur de l'extraction des ressources finies."
  },
  {
   "type": "h3",
   "text": "L'ESS et la coopération internationale : Les structures de l'ESS prouvent la viabilité de modèles d'affaires orientés vers l'utilité sociale, tandis que la coopération multilatérale surmonte le problème du passager clandestin pour sauvegarder les biens publics mondiaux comme le climat."
  }
 ]
};

window.COURSE_SOURCES["tstmg-eco"].ch12 = {
 "titre": "La réduction de la pauvreté et le rôle de l'éducation (Pauvreté absolue/relative, inégalités et capital humain",
 "theme": "Thème 9 : Comment concilier la croissance économique et le développement durable ?",
 "blocs": [
  {
   "type": "p",
   "text": "Dispositif pédagogique : Travaux de groupe (analyse collaborative par ateliers d'îlots de la pauvreté absolue/relative, du paradoxe croissance/inégalités internes et du rôle de l'éducation/capital humain + restitution croisée) Livrable de synthèse finale : Fiche « Pauvreté absolue/relative & Capital humain »"
  },
  {
   "type": "h3",
   "text": "Repères du programme officiel (BO)"
  },
  {
   "type": "p",
   "text": "Thème 9 : Comment concilier la croissance économique et le développement durable ? Notions obligatoires : Pauvreté absolue (besoins vitaux, seuil Banque mondiale 2,15 $ par jour en PPA), pauvreté relative (inégalités et exclusion sociale, seuil INSEE/Eurostat à 60 % du revenu disponible médian), recul mondial de la pauvreté absolue vs persistance/hausse des inégalités internes (progrès technique biaisé, concurrence internationale, hyper-concentration), limites de la « théorie du ruissellement », rôle de l'État (redistribution et services publics), capital humain (Gary Becker), effets microéconomiques (employabilité, productivité, rémunération, mobilité sociale intergénérationnelle) et macroéconomiques (externalités positives, innovation, IDH / développement humain durable). Capacités attendues : Distinguer pauvreté absolue et pauvreté relative ; analyser le paradoxe entre réduction de la pauvreté absolue mondiale et hausse des inégalités internes ; expliquer le rôle de l'éducation et de la formation dans la lutte contre la pauvreté et le développement selon la démarche d'argumentation économique (Constater, Expliquer, Illustrer)."
  },
  {
   "type": "h3",
   "text": "Diagnostic et situation d'accroche"
  },
  {
   "type": "h4",
   "text": "Évaluation diagnostique (Vérification flash — 5 min)"
  },
  {
   "type": "h3",
   "text": "Selon vous, quelle est la différence entre une personne qui ne dispose pas de quoi se nourrir pour survivre et une personne pauvre vivant dans un pays riche comme la France ?"
  },
  {
   "type": "h3",
   "text": "En quoi le fait d'aller à l'école et de se former tout au long de sa vie peut-il changer l'avenir professionnel et financier d'un individu ?"
  },
  {
   "type": "h3",
   "text": "Pourquoi les organisations internationales mesurent-elles régulièrement le taux d'alphabétisation et le niveau d'éducation pour évaluer le développement d'un pays ?"
  },
  {
   "type": "h4",
   "text": "Situation d'accroche & Protocole vidéo : « Du recul de l'extrême pauvreté aux inégalités internes : le levier décisif du capital humain »"
  },
  {
   "type": "p",
   "text": "Cas d'accroche : À l'échelle mondiale, l'essor économique asiatique (comme l'investissement éducatif massif de la Corée du Sud) et des innovations sociales telles que le microcrédit de la Grameen Bank (Muhammad Yunus) ont fait reculer la pauvreté absolue. Pourtant, au sein même des pays riches comme la France, la pauvreté relative et les inégalités cumulatives (revenus, patrimoine, cadre d'études) persistent : la simple croissance du PIB ne ruisselle pas automatiquement sur tous les ménages sans politiques redistributives et d'investissement dans l'éducation. Protocole vidéo d'observation (à lire AVANT visionnage) :"
  },
  {
   "type": "ul",
   "items": [
    "Support vidéo : Les inégalités et la justice sociale — Les Clés de l'éco | Lumni (03:19)",
    "Consigne : Repérez dans la vidéo comment les inégalités économiques et culturelles se cumulent dès le lycée, ainsi que le rôle de l'école et des pouvoirs publics face à la reproduction sociale."
   ]
  },
  {
   "type": "p",
   "text": "Questions d'analyse :"
  },
  {
   "type": "h3",
   "text": "Question 1 (Repérage & Qualification) : À partir du cas et de la vidéo, expliquez pourquoi la croissance globale du PIB ne suffit pas à éliminer la pauvreté relative ni le cumul des inégalités économiques et sociales au sein d'un pays développé."
  },
  {
   "type": "h3",
   "text": "Question 2 (Mécanisme du capital humain) : Montrez de quelle manière l'accès effectif à l'éducation et à la formation (investissement en capital humain) permet de lutter contre la reproduction des inégalités d'une génération à la suivante."
  },
  {
   "type": "h3",
   "text": "Travaux de groupe : Ateliers d'îlots et restitution croisée"
  },
  {
   "type": "p",
   "text": "Consigne d'organisation (25 min de travail en îlots + 15 min de restitution croisée) : La classe est répartie en trois pôles d'îlots d'experts. Chaque îlot traite son dossier documentaire, répond aux questions de mission, puis renseigne la grille de restitution croisée collective."
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 1 — Mesurer les fractures sociales : pauvreté absolue et pauvreté relative"
  },
  {
   "type": "p",
   "text": "Pour appréhender la diversité des situations de privation et guider les politiques économiques et sociales, les économistes distinguent deux approches complémentaires de la précarité :"
  },
  {
   "type": "h3",
   "text": "La pauvreté absolue (approche universelle liée aux besoins vitaux) : Elle correspond à l'incapacité monétaire d'un individu ou d'un ménage à satisfaire ses besoins physiologiques élémentaires et vitaux : se nourrir en quantité suffisante, avoir accès à une eau potable salubre, disposer d'un logement décent et bénéficier de soins médicaux de première nécessité. Cette approche est universelle et indépendante du niveau d'opulence globale du pays. Elle est quantifiée par la Banque mondiale via le seuil international d'extrême pauvreté, fixé à 2,15 $ par jour et par personne en PPA (parité de pouvoir d'achat)."
  },
  {
   "type": "h3",
   "text": "La pauvreté relative (approche comparative liée aux inégalités et à l'exclusion) : Elle s'évalue par comparaison directe avec le niveau de vie général de la population de référence et s'apprécie en termes d'inégalités et d'exclusion sociale. Une personne est considérée comme pauvre lorsqu'elle est privée des modes de vie, de consommation et d'accès aux loisirs jugés normaux dans la société où elle réside. En France (INSEE) et dans l'Union européenne (Eurostat), le seuil de pauvreté monétaire est conventionnellement fixé à 60 % du revenu disponible médian de la nation (soit environ 1 150 à 1 200 € par mois pour une personne seule)."
  },
  {
   "type": "p",
   "text": "Mission de l'Îlot 1 :"
  },
  {
   "type": "h3",
   "text": "Question 1 : Distinguez précisément le critère de calcul et l'objectif de mesure de la pauvreté absolue par rapport à la pauvreté relative."
  },
  {
   "type": "h3",
   "text": "Question 2 : Expliquez pourquoi une personne en situation de pauvreté relative en France n'est pas considérée en pauvreté absolue selon les critères de la Banque mondiale, mais subit néanmoins une situation d'exclusion grave."
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 2 — Le paradoxe de la croissance et la persistance des inégalités internes"
  },
  {
   "type": "p",
   "text": "La croissance économique — accroissement durable de la production globale de biens et services mesurée par le PIB — a permis à l'échelle planétaire un recul sans précédent de l'extrême pauvreté absolue au cours des quarante dernières années, notamment en Chine et en Inde. Le paradoxe des inégalités internes : Pourtant, au sein d'une large majorité de pays développés et émergents, les inégalités de revenus et de patrimoine se sont accrues et la pauvreté relative progresse. Trois facteurs majeurs expliquent cette divergence :"
  },
  {
   "type": "ul",
   "items": [
    "Le progrès technique biaisé en faveur des compétences : la digitalisation et l'automatisation valorisent fortement les profils très qualifiés mais détruisent des emplois intermédiaires et routiniers.",
    "La concurrence internationale : la mondialisation pèse sur les salaires des travailleurs peu qualifiés des pays avancés.",
    "L'hyper-concentration des patrimoines : les revenus du capital et les actifs financiers augmentent souvent plus vite que les salaires réels."
   ]
  },
  {
   "type": "p",
   "text": "Les limites de la « théorie du ruissellement » : Les faits économiques montrent que l'enrichissement spontané des plus hauts revenus ne « ruisselle » pas automatiquement sur le reste de la société. Pour maintenir la cohésion et réduire la pauvreté relative, l'intervention des pouvoirs publics est indispensable par la redistribution fiscale et sociale (impôt progressif, minima sociaux, allocations) et la mise à disposition de services publics (santé, transports, justice, éducation). Mission de l'Îlot 2 :"
  },
  {
   "type": "h3",
   "text": "Question 1 : Décrivez le paradoxe observé entre l'évolution de la pauvreté absolue à l'échelle internationale et celle de la pauvreté relative à l'échelle nationale."
  },
  {
   "type": "h3",
   "text": "Question 2 : Pourquoi la théorie libérale du ruissellement est-elle invalidée par les données empiriques, et quels sont les deux leviers de l'État pour corriger ces déséquilibres ?"
  },
  {
   "type": "h4",
   "text": "Atelier Îlot 3 — L'éducation et la formation : capital humain et développement durable"
  },
  {
   "type": "p",
   "text": "Parmi l'ensemble des instruments économiques, l'investissement éducatif constitue le moteur structurel le plus puissant pour réconcilier croissance et réduction des inégalités. Théorisé par le prix Nobel Gary Becker, le concept de capital humain désigne le stock de connaissances, de compétences, de savoir-faire et d'aptitudes productives accumulées par un individu au moyen de l'éducation initiale, de la formation continue et de son expérience. Cet investissement engendre un double dividende économique :"
  },
  {
   "type": "h3",
   "text": "Dividende microéconomique (individuel) : Le capital humain accroît la productivité individuelle, ce qui améliore l'employabilité face aux mutations technologiques, protège contre le chômage de longue durée, garantit des salaires plus élevés et favorise la mobilité sociale ascendante en brisant la transmission intergénérationnelle de la pauvreté."
  },
  {
   "type": "h3",
   "text": "Dividende macroéconomique (collectif) : L'élévation du niveau général d'instruction génère de puissantes externalités positives : stimulation de la recherche et développement (R&D), diffusion accélérée de l'innovation, attractivité du territoire pour les investissements directs étrangers (IDE), renforcement de la cohésion citoyenne et amélioration de l'Indice de Développement Humain (IDH)."
  },
  {
   "type": "p",
   "text": "Mission de l'Îlot 3 :"
  },
  {
   "type": "h3",
   "text": "Question 1 : Définissez la notion de capital humain selon Gary Becker et donnez deux exemples d'actions qui permettent de l'augmenter."
  },
  {
   "type": "h3",
   "text": "Question 2 : Démontrez comment l'investissement éducatif agit simultanément sur le plan individuel (micro) et sur le plan collectif (macro) pour assurer un développement durable."
  },
  {
   "type": "p",
   "text": "Grille de restitution croisée (Mise en commun en classe) Îlot Notions clés dégagées Mécanisme économique pivot Piège évité Îlot 1 Pauvreté absolue vs relative, besoins vitaux, seuil Banque mondiale, seuil médian INSEE 60 %. La pauvreté absolue concerne la survie biologique ; la relative mesure les inégalités et l'exclusion d'une société donnée. Ne pas croire qu'être pauvre en France signifie vivre avec moins de 2,15 $ par jour. Îlot 2 Paradoxe mondial/national, progrès technique biaisé, limites du ruissellement, État régulateur. La croissance réduit la pauvreté absolue mondiale mais creuse les inégalités internes sans redistribution publique. Ne pas supposer que le marché seul diffuse équitablement la valeur créée. Îlot 3 Capital humain (Gary Becker), employabilité, mobilité sociale, externalités positives, IDH. L'éducation élève la productivité individuelle et génère des externalités macroéconomiques durables. Ne pas réduire l'éducation à un simple coût budgétaire : c'est un investissement stratégique."
  },
  {
   "type": "h3",
   "text": "Synthèse structurée : Fiche « Pauvreté absolue/relative & Capital humain »"
  },
  {
   "type": "h4",
   "text": "Fiche « Pauvreté absolue/relative & Capital humain » (Synthèse opérationnelle Bac)"
  },
  {
   "type": "p",
   "text": "Tableau synthétique A : Comparaison des deux formes de pauvreté Critère Pauvreté absolue Pauvreté relative Définition Incapacité monétaire à satisfaire les besoins physiologiques vitaux élémentaires. Privation par rapport aux standards de vie et de consommation normaux de la société de résidence. Indicateur de référence Seuil international de la Banque mondiale : 2,15 $ par jour et par personne en PPA. Seuil INSEE / Eurostat : 60 % du revenu disponible médian (ou parfois 50 %). Nature de l'approche Universelle, biologique, indépendante du niveau d'opulence du pays. Comparative, socio-économique, axée sur les inégalités et l'exclusion. Zone prioritaire Pays les moins avancés (PMA) et pays en développement. Pays développés (France, UE) et économies émergentes. Tableau synthétique B : Les deux piliers du capital humain (Gary Becker) Dimension Mécanismes économiques Résultats économiques constatés Échelle microéconomique (Individuelle) Acquisition de diplômes et savoirs, hausse de la productivité du travail, adaptabilité technologique. Rempart contre le chômage, rémunérations supérieures, stabilité contractuelle et mobilité sociale ascendante. Échelle macroéconomique (Collective) Diffusion des compétences, production d'externalités positives, recherche & innovation. Accroissement de la croissance potentielle, attractivité territoriale (IDE), amélioration globale de l'IDH. Pièges fréquents à éviter à l'écrit du Bac :"
  },
  {
   "type": "ul",
   "items": [
    "Confusion des seuils : Ne jamais appliquer le seuil de 2,15 $ à la situation des ménages en France. En France, la pauvreté est relative (seuil à 60 % du revenu médian).",
    "Croyance au ruissellement automatique : Une augmentation du PIB ne supprime pas automatiquement les inégalités internes sans politiques publiques actives de redistribution et de formation.",
    "Vision étroite de l'éducation : Ne pas considérer la dépense éducative comme un simple coût pour l'État, mais comme un investissement productif générateur d'externalités positives."
   ]
  },
  {
   "type": "h4",
   "text": "Plan structuré du chapitre"
  },
  {
   "type": "p",
   "text": "I. Mesure des déséquilibres : Pauvreté absolue (besoins vitaux) contre pauvreté relative (inégalités et exclusion). II. Le constat macroéconomique : Croissance mondiale, recul de la pauvreté absolue et persistance des inégalités internes. III. Le rôle stratégique de l'éducation : Capital humain (Gary Becker), effets microéconomiques et externalités macroéconomiques."
  },
  {
   "type": "h4",
   "text": "Lexique économique officiel à maîtriser"
  },
  {
   "type": "ul",
   "items": [
    "Pauvreté absolue : Situation d'une personne dont les ressources matérielles et monétaires sont insuffisantes pour satisfaire ses besoins vitaux de base (nourriture, eau, abri, santé).",
    "Pauvreté relative : Situation d'une personne disposant d'un revenu sensiblement inférieur au revenu médian de son pays, l'excluant du mode de vie dominant.",
    "Capital humain : Ensemble des connaissances, qualifications, compétences professionnelles et aptitudes accumulées par un travailleur tout au long de sa vie.",
    "Externalité positive : Conséquence avantageuse d'une activité économique pour des tiers ou la collectivité sans compensation monétaire sur le marché.",
    "Indice de Développement Humain (IDH) : Indicateur composite (de 0 à 1) calculé par le PNUD combinant PIB par habitant, espérance de vie à la naissance et niveau moyen d'instruction."
   ]
  },
  {
   "type": "h3",
   "text": "Entraînement méthodologique et application"
  },
  {
   "type": "p",
   "text": "Exercice 1 : Qualifications et concepts socio-économiques (QCM avec justification flash)"
  },
  {
   "type": "h3",
   "text": "Un habitant disposant de moins de 2,15 $ par jour et ne pouvant satisfaire ses besoins alimentaires vitaux est confronté à :"
  },
  {
   "type": "p",
   "text": "☐ La pauvreté relative ☐ La pauvreté absolue ☐ L'inégalité de capital humain Justification : [ Zone de réponse élève : 1 ligne ]"
  },
  {
   "type": "h3",
   "text": "En France, une personne dont le revenu disponible est inférieur à 60 % du revenu médian est considérée par l'INSEE comme touchée par :"
  },
  {
   "type": "p",
   "text": "☐ La pauvreté absolue ☐ La pauvreté relative ☐ L'exclusion totale Justification : [ Zone de réponse élève : 1 ligne ]"
  },
  {
   "type": "h3",
   "text": "L'investissement réalisé par une collectivité publique pour développer les filières professionnelles et les universités renforce en priorité :"
  },
  {
   "type": "p",
   "text": "☐ Le capital humain ☐ Les ressources non renouvelables ☐ Le déficit public sans contrepartie Justification : [ Zone de réponse élève : 1 ligne ] Étude de cas globale : Le programme « Avenir-Jeunes » (Région Grand Est) Dans un bassin industriel en reconversion, de nombreux ouvriers subissent le chômage de longue durée suite à l'automatisation et à la fermeture d'usines métallurgiques traditionnelles. Simultanément, les entreprises régionales du numérique, de la chaudronnerie de précision et de la rénovation thermique peinent à recruter des profils qualifiés. Pour enrayer cette précarité croissante et réduire la pauvreté relative qui fragilise les familles locales, le Conseil régional déploie le programme « Avenir-Jeunes », un plan de formation professionnelle gratuite, qualifiante et indemnisée. Le dispositif cible les demandeurs d'emploi peu qualifiés et les jeunes sortis du système scolaire sans diplôme. Après 18 mois, les évaluations montrent un taux de retour à l'emploi durable de 76 %, une augmentation nette des revenus des ménages bénéficiaires et un regain d'activité économique pour les entreprises du secteur. Questions sur l'étude de cas :"
  },
  {
   "type": "h3",
   "text": "Question 1 : Qualifiez la situation des ouvriers au chômage de longue durée : relève-t-elle de la pauvreté absolue ou de la pauvreté relative ? Justifiez précisément à l'aide des définitions économiques."
  },
  {
   "type": "h3",
   "text": "Question 2 : Expliquez en quoi le programme « Avenir-Jeunes » illustre concrètement l'impact microéconomique de l'accumulation de capital humain pour les participants."
  },
  {
   "type": "h3",
   "text": "Question 3 : Identifiez les externalités positives macroéconomiques générées par ce plan régional de formation pour l'ensemble de la collectivité territoriale."
  },
  {
   "type": "h3",
   "text": "Évaluation formative : « Faites le point » (20 minutes — Sur 10 points)"
  },
  {
   "type": "p",
   "text": "Sujet d'évaluation économique : Un représentant politique déclare lors d'un débat médiatique : « Il est totalement inutile que l'État dépense des fonds publics massifs dans l'école, la formation professionnelle et la redistribution sociale. La croissance économique mondiale suffit à elle seule à faire disparaître la pauvreté par le simple ruissellement des richesses ! » Consigne de travail : En mobilisant rigoureusement les concepts de pauvreté absolue, de pauvreté relative, de hausse des inégalités internes, et le rôle de l'éducation/capital humain, rédigez une réponse argumentée et structurée (15 à 20 lignes) pour contrecarrer cette affirmation selon la méthodologie du Bac STMG (Constater, Expliquer, Illustrer). Barème de notation officiel (sur 10 points) : Critère d'évaluation Barème Distinction rigoureuse entre recul de la pauvreté absolue et persistance de la pauvreté relative. 3 points Réfutation économique du ruissellement spontané (inégalités internes, progrès technique biaisé). 3 points Démonstration du rôle de l'éducation/capital humain (micro : employabilité ; macro : externalités et IDH). 3 points Structure argumentative (Constater, Expliquer, Illustrer) et clarté d'expression. 1 point"
  },
  {
   "type": "details",
   "titre": "Corrigé détaillé (Espace Professeur)",
   "blocs": [
    {
     "type": "h4",
     "text": "Corrigé 1.2 — Situation d'accroche & Protocole vidéo"
    },
    {
     "type": "ul",
     "items": [
      "Question 1 : La hausse du PIB mesure un enrichissement moyen mais ne garantit pas un partage équitable des fruits de la croissance : lorsque les revenus du patrimoine et des emplois très qualifiés progressent plus vite que les bas revenus, les inégalités se creusent et la pauvreté relative (revenu inférieur à 60 % du revenu médian) persiste, entraînant un cumul d'inégalités de logement, de loisirs et de conditions d'apprentissage.",
      "Question 2 : En permettant à tous les jeunes d'accumuler du capital humain (savoirs, diplômes, compétences valorisables sur le marché du travail au sens de Gary Becker), le service public d'éducation compense en partie les écarts de capital économique et culturel familial : il accroît la productivité individuelle, sécurise l'insertion professionnelle, élève les revenus futurs et favorise la mobilité sociale ascendante."
     ]
    },
    {
     "type": "h4",
     "text": "Corrigé des Missions d'Ateliers Îlots"
    },
    {
     "type": "ul",
     "items": [
      "Îlot 1 (Q1 & Q2) : La pauvreté absolue repose sur un seuil monétaire fixe universel (2,15 $/jour PPA) mesurant la privation des besoins vitaux. La pauvreté relative repose sur un seuil proportionnel au revenu médian national (60 % en France). Un individu sous le seuil relatif français mange à sa faim mais souffre d'exclusion sociale, d'impossibilité de se loger dignement ou d'accéder aux loisirs et technologies indispensables à la vie collective.",
      "Îlot 2 (Q1 & Q2) : Le paradoxe tient au fait que la croissance mondialisée a fait chuter l'extrême pauvreté absolue de plus d'un milliard d'humains, mais a accru les inégalités de revenus internes dans les économies avancées et émergentes en raison du progrès technique biaisé. La théorie du ruissellement est infirmée car le marché ne distribue pas spontanément les richesses ; l'État doit intervenir par la redistribution fiscale/sociale et l'offre de services publics gratuits.",
      "Îlot 3 (Q1 & Q2) : Selon Gary Becker, le capital humain est le stock de savoirs et aptitudes valorisables d'un individu (ex. : formation professionnelle continue, études supérieures). Au niveau microéconomique, il dope l'employabilité et les salaires ; au niveau macroéconomique, il génère des externalités positives (R&D, innovation, santé publique) qui améliorent l'IDH et rendent le développement soutenable."
     ]
    },
    {
     "type": "h4",
     "text": "Corrigé Section 4 — QCM et Étude de cas Avenir-Jeunes"
    },
    {
     "type": "ul",
     "items": [
      "QCM 1 : Pauvreté absolue. Moins de 2,15 $/jour compromet la satisfaction des besoins vitaux élémentaires.",
      "QCM 2 : Pauvreté relative. Le seuil de 60 % du revenu disponible médian évalue l'écart à la norme nationale de consommation.",
      "QCM 3 : Le capital humain. L'éducation enrichit les compétences et qualifications productives des agents.",
      "Étude de cas Q1 : Il s'agit de pauvreté relative. En France, ces ouvriers ne manquent pas d'eau salubre ou de ration calorique de survie (pauvreté absolue), mais ils subissent une privation monétaire les éloignant du niveau de vie standard, causant déclassement et précarité.",
      "Étude de cas Q2 : Le plan rehausse leur capital humain en leur fournissant des compétences recherchées (transition énergétique, numérique), ce qui rétablit leur employabilité (76 % d'emploi) et génère des revenus du travail stables et rehaussés.",
      "Étude de cas Q3 : Pour la collectivité, le plan réduit les dépenses d'aide sociale, améliore les recettes fiscales locales, fournit aux entreprises industrielles régionales la main-d'œuvre qualifiée nécessaire et consolide l'attractivité économique du territoire."
     ]
    },
    {
     "type": "h4",
     "text": "Corrigé Section 5 — Réponse argumentée sur 10 points"
    },
    {
     "type": "p",
     "text": "L'affirmation selon laquelle la croissance économique mondiale résoudrait seule la pauvreté sans intervention publique repose sur une vision théorique erronée du ruissellement spontané. Si la mondialisation et la croissance du PIB ont effectivement fait reculer de façon spectaculaire la pauvreté absolue (en deçà du seuil de 2,15 $ par jour en PPA de la Banque mondiale, notamment en Asie), la réalité socio-économique est tout autre à l'intérieur des nations. Au sein des économies développées et émergentes, la croissance s'accompagne d'un creusement marqué des inégalités internes et d'une persistance de la pauvreté relative (revenus inférieurs à 60 % du niveau de vie médian). Le progrès technique biaisé privilégie les salariés hautement qualifiés et dévalorise le travail non qualifié, tandis que les richesses se concentrent au sommet de l'échelle des patrimoines. Sans intervention régulatrice de l'État par la redistribution fiscale et les transferts sociaux, le marché engendre l'exclusion. Dès lors, l'investissement massif dans l'école et la formation professionnelle est incontournable. Comme l'a modélisé Gary Becker, l'accumulation de capital humain protège individuellement contre l'obsolescence des compétences et la précarité en favorisant l'ascenseur social, tout en dégageant des externalités positives macroéconomiques (croissance de la productivité globale, innovation et amélioration de l'IDH). L'éducation ne constitue pas une dépense superflue, mais le levier indispensable pour concilier dynamisme économique et cohésion durable."
    }
   ]
  }
 ]
};


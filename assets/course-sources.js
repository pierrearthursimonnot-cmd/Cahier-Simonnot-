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

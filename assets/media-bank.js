/*
 * assets/media-bank.js : registre multimédia par chapitre, au contrat normatif du
 * Document Maître (window.MEDIA_BANK). Titres sourcés identiques à chapter-titles.js.
 * youtubeId et videoUrl remplis depuis docs/wix/cibles-medias.csv (cibles validées par
 * le pilote) via scripts/import-cibles-medias-csv.mjs ; audioUrl reste vide tant que les
 * podcasts ne sont pas hébergés en MP3 Wix (scripts/import-media-bank-csv.mjs).
 */

window.MEDIA_BANK = window.MEDIA_BANK || {};

window.MEDIA_BANK =
{
  "ses-seconde": {
    ch01: { youtubeId: "PXylqvAhvOw", videoUrl: "https://www.youtube.com/watch?v=PXylqvAhvOw", audioUrl: "", audioDuration: "", title: "Comment les économistes, les sociologues et les politistes raisonnent-ils et travaillent-ils ?" },
    ch02: { youtubeId: "ROpFSrUMs-A", videoUrl: "https://www.youtube.com/watch?v=ROpFSrUMs-A", audioUrl: "", audioDuration: "", title: "Comment la richesse se crée-t-elle et se répartit-elle ?" },
    ch03: { youtubeId: "7Eya1vdFfNA", videoUrl: "https://www.youtube.com/watch?v=7Eya1vdFfNA", audioUrl: "", audioDuration: "", title: "Comment se forment les prix sur un marché ?" },
    ch04: { youtubeId: "gmfEGI4ujGw", videoUrl: "https://www.youtube.com/watch?v=gmfEGI4ujGw", audioUrl: "", audioDuration: "", title: "Comment devenons-nous des acteurs sociaux ?" },
    ch05: { youtubeId: "IVvrawY_0ck", videoUrl: "https://www.youtube.com/watch?v=IVvrawY_0ck", audioUrl: "", audioDuration: "", title: "Comment s'organise la vie politique ?" },
    ch06: { youtubeId: "HWG9JGbtAK4", videoUrl: "https://www.youtube.com/watch?v=HWG9JGbtAK4", audioUrl: "", audioDuration: "", title: "Quelles relations entre le diplôme, l'emploi et le salaire ?" }
  },
  "1stmg-mgmt": {
    ch01: { youtubeId: "bcNQmKv3Py0", videoUrl: "https://www.youtube.com/watch?v=bcNQmKv3Py0", audioUrl: "", audioDuration: "" },
    ch02: { youtubeId: "C3EzLpuLvT8", videoUrl: "https://www.youtube.com/watch?v=C3EzLpuLvT8", audioUrl: "", audioDuration: "" },
    ch03: { youtubeId: "4M1qtC8xuno", videoUrl: "https://www.youtube.com/watch?v=4M1qtC8xuno", audioUrl: "", audioDuration: "" },
    ch04: { youtubeId: "d_jUldsWYGs", videoUrl: "https://www.youtube.com/watch?v=d_jUldsWYGs", audioUrl: "", audioDuration: "" },
    ch05: { youtubeId: "etbk7aR8Jik", videoUrl: "https://www.youtube.com/watch?v=etbk7aR8Jik", audioUrl: "", audioDuration: "" },
    ch06: { youtubeId: "08SZlfYsJiU", videoUrl: "https://www.youtube.com/watch?v=08SZlfYsJiU", audioUrl: "", audioDuration: "" },
    ch07: { youtubeId: "yYQMl5AFBUg", videoUrl: "https://www.youtube.com/watch?v=yYQMl5AFBUg", audioUrl: "", audioDuration: "" },
    ch08: { youtubeId: "MHjIMyWi8P0", videoUrl: "https://www.youtube.com/watch?v=MHjIMyWi8P0", audioUrl: "", audioDuration: "" }
  },
  "1stmg-droit": {
    ch01: { youtubeId: "SAvYHuK42eY", videoUrl: "https://www.youtube.com/watch?v=SAvYHuK42eY", audioUrl: "", audioDuration: "" },
    ch02: { youtubeId: "6HmgA9C2fzQ", videoUrl: "https://www.youtube.com/watch?v=6HmgA9C2fzQ", audioUrl: "", audioDuration: "" },
    ch03: { youtubeId: "lsB76EmPZT0", videoUrl: "https://www.youtube.com/watch?v=lsB76EmPZT0", audioUrl: "", audioDuration: "" },
    ch04: { youtubeId: "3KWkYPPZiPM", videoUrl: "https://www.youtube.com/watch?v=3KWkYPPZiPM", audioUrl: "", audioDuration: "" },
    ch05: { youtubeId: "jqEsqJ73Ef8", videoUrl: "https://www.youtube.com/watch?v=jqEsqJ73Ef8", audioUrl: "", audioDuration: "" },
    ch06: { youtubeId: "BocEzFc7M-A", videoUrl: "https://www.youtube.com/watch?v=BocEzFc7M-A", audioUrl: "", audioDuration: "" },
    ch07: { youtubeId: "z9j6TRymLPs", videoUrl: "https://www.youtube.com/watch?v=z9j6TRymLPs", audioUrl: "", audioDuration: "" },
    ch08: { youtubeId: "iMD3pWAFXEY", videoUrl: "https://www.youtube.com/watch?v=iMD3pWAFXEY", audioUrl: "", audioDuration: "" },
    ch09: { youtubeId: "yCQ1E3Da9s8", videoUrl: "https://www.youtube.com/watch?v=yCQ1E3Da9s8", audioUrl: "", audioDuration: "" }
  },
  "1stmg-eco": {
    ch01: { youtubeId: "06DnEsZJt9M", videoUrl: "https://www.youtube.com/watch?v=06DnEsZJt9M", audioUrl: "", audioDuration: "" },
    ch02: { youtubeId: "3ObKgGda95A", videoUrl: "https://www.youtube.com/watch?v=3ObKgGda95A", audioUrl: "", audioDuration: "" },
    ch03: { youtubeId: "amekTmIw1WA", videoUrl: "https://www.youtube.com/watch?v=amekTmIw1WA", audioUrl: "", audioDuration: "" },
    ch04: { youtubeId: "TBScAD_O5jk", videoUrl: "https://www.youtube.com/watch?v=TBScAD_O5jk", audioUrl: "", audioDuration: "" },
    ch05: { youtubeId: "CZNHrHIjOjw", videoUrl: "https://www.youtube.com/watch?v=CZNHrHIjOjw", audioUrl: "", audioDuration: "" },
    ch06: { youtubeId: "WYTy7Es_tuU", videoUrl: "https://www.youtube.com/watch?v=WYTy7Es_tuU", audioUrl: "", audioDuration: "" },
    ch07: { youtubeId: "g8UVk7EvgqM", videoUrl: "https://www.youtube.com/watch?v=g8UVk7EvgqM", audioUrl: "", audioDuration: "" },
    ch08: { youtubeId: "ZYkbXe_lmBo", videoUrl: "https://www.youtube.com/watch?v=ZYkbXe_lmBo", audioUrl: "", audioDuration: "" },
    ch09: { youtubeId: "RUJg5cZ-Bl0", videoUrl: "https://www.youtube.com/watch?v=RUJg5cZ-Bl0", audioUrl: "", audioDuration: "" }
  },
  "tstmg-droit": {
    ch01: { youtubeId: "E6qsb03NsVE", videoUrl: "https://www.youtube.com/watch?v=E6qsb03NsVE", audioUrl: "", audioDuration: "", title: "La formation du contrat" },
    ch02: { youtubeId: "D_dMXE-6zoo", videoUrl: "https://www.youtube.com/watch?v=D_dMXE-6zoo", audioUrl: "", audioDuration: "", title: "L'exécution du contrat" },
    ch03: { youtubeId: "JVdYv_MvBr4", videoUrl: "https://www.youtube.com/watch?v=JVdYv_MvBr4", audioUrl: "", audioDuration: "", title: "Le dommage réparable" },
    ch04: { youtubeId: "B4QWpqrkKuk", videoUrl: "https://www.youtube.com/watch?v=B4QWpqrkKuk", audioUrl: "", audioDuration: "", title: "Les différents régimes de responsabilité" },
    ch05: { youtubeId: "IkO9QszP1XA", videoUrl: "https://www.youtube.com/watch?v=IkO9QszP1XA", audioUrl: "", audioDuration: "", title: "Le contrat de travail" },
    ch06: { youtubeId: "3l7vaR3VIfg", videoUrl: "https://www.youtube.com/watch?v=3l7vaR3VIfg", audioUrl: "", audioDuration: "", title: "La rupture du contrat de travail" },
    ch07: { youtubeId: "MIj6srCR0Fw", videoUrl: "https://www.youtube.com/watch?v=MIj6srCR0Fw", audioUrl: "", audioDuration: "", title: "Les libertés individuelles et collectives des salariés" },
    ch08: { youtubeId: "SyOxWKvFW1w", videoUrl: "https://www.youtube.com/watch?v=SyOxWKvFW1w", audioUrl: "", audioDuration: "", title: "L'entreprise individuelle et la société commerciale" },
    ch09: { youtubeId: "H_h_NO6SoyY", videoUrl: "https://www.youtube.com/watch?v=H_h_NO6SoyY", audioUrl: "", audioDuration: "", title: "Le respect de la concurrence" },
    ch10: { youtubeId: "V9I7HH33Ofs", videoUrl: "https://www.youtube.com/watch?v=V9I7HH33Ofs", audioUrl: "", audioDuration: "", title: "Les partenariats contractuels" }
  },
  "tstmg-eco": {
    ch01: { youtubeId: "yUGR4S8RrnA", videoUrl: "https://www.youtube.com/watch?v=yUGR4S8RrnA", audioUrl: "", audioDuration: "", title: "L'intervention de l'État" },
    ch02: { youtubeId: "rgiUVuzGxe0", videoUrl: "https://www.youtube.com/watch?v=rgiUVuzGxe0", audioUrl: "", audioDuration: "", title: "Défaillances des marchés et défaillances de l'État" },
    ch03: { youtubeId: "o2u7Xa57y8A", videoUrl: "https://www.youtube.com/watch?v=o2u7Xa57y8A", audioUrl: "", audioDuration: "", title: "Les politiques économiques de l'État et de l'Europe" },
    ch04: { youtubeId: "Z0IPxLcD_fA", videoUrl: "https://www.youtube.com/watch?v=Z0IPxLcD_fA", audioUrl: "", audioDuration: "", title: "Les politiques sociales" },
    ch05: { youtubeId: "0AJLLsL2mZg", videoUrl: "https://www.youtube.com/watch?v=0AJLLsL2mZg", audioUrl: "", audioDuration: "", title: "Activité et chômage" },
    ch06: { youtubeId: "IgLbjvzzvWM", videoUrl: "https://www.youtube.com/watch?v=IgLbjvzzvWM", audioUrl: "", audioDuration: "", title: "L'offre et la demande de travail" },
    ch07: { youtubeId: "s3cM2Kx-jUY", videoUrl: "https://www.youtube.com/watch?v=s3cM2Kx-jUY", audioUrl: "", audioDuration: "", title: "Politiques de l'emploi" },
    ch08: { youtubeId: "ip9d1UJ4RYg", videoUrl: "https://www.youtube.com/watch?v=ip9d1UJ4RYg", audioUrl: "", audioDuration: "", title: "Les transformations du commerce mondial" },
    ch09: { youtubeId: "_zcKMvFZRBg", videoUrl: "https://www.youtube.com/watch?v=_zcKMvFZRBg", audioUrl: "", audioDuration: "", title: "Des politiques commerciales divergentes" },
    ch10: { youtubeId: "uHDpRAXiiq0", videoUrl: "https://www.youtube.com/watch?v=uHDpRAXiiq0", audioUrl: "", audioDuration: "", title: "Une organisation mondiale pour gérer les différends" },
    ch11: { youtubeId: "3T1nxpW-fDQ", videoUrl: "https://www.youtube.com/watch?v=3T1nxpW-fDQ", audioUrl: "", audioDuration: "", title: "Les sources d'une croissance économique soutenable" },
    ch12: { youtubeId: "v4divdVIrYo", videoUrl: "https://www.youtube.com/watch?v=v4divdVIrYo", audioUrl: "", audioDuration: "", title: "La réduction de la pauvreté et le rôle de l'éducation" }
  },
  "bts-cejm": {
    ch01: { youtubeId: "xNejuyEl-rE", videoUrl: "https://www.youtube.com/watch?v=xNejuyEl-rE", audioUrl: "", audioDuration: "", title: "Finalités de l'entreprise, parties prenantes et logiques entrepreneuriale / managériale" },
    ch02: { youtubeId: "_EiSua1eS44", videoUrl: "https://www.youtube.com/watch?v=_EiSua1eS44", audioUrl: "", audioDuration: "", title: "L'intégration de l'entreprise dans son environnement économique et contractuel" },
    ch03: { youtubeId: "vXBPvqchasE", videoUrl: "https://www.youtube.com/watch?v=vXBPvqchasE", audioUrl: "", audioDuration: "", title: "La régulation de l'activité économique par l'État et les AAI" },
    ch04: { youtubeId: "9PLqv3eqzRs", videoUrl: "https://www.youtube.com/watch?v=9PLqv3eqzRs", audioUrl: "", audioDuration: "", title: "Le choix de la structure juridique et la gouvernance de l'entreprise" },
    ch05: { youtubeId: "Zkn5atns0E8", videoUrl: "https://www.youtube.com/watch?v=Zkn5atns0E8", audioUrl: "", audioDuration: "" },
    ch06: { youtubeId: "4tIH7buFUks", videoUrl: "https://www.youtube.com/watch?v=4tIH7buFUks", audioUrl: "", audioDuration: "", title: "L'impact du numérique sur la création de valeur, les marchés et le management" },
    ch07: { youtubeId: "q7_afJRJkHc", videoUrl: "https://www.youtube.com/watch?v=q7_afJRJkHc", audioUrl: "", audioDuration: "", title: "Les mutations du travail" },
    ch08: { youtubeId: "sO46w9h2PFg", videoUrl: "https://www.youtube.com/watch?v=sO46w9h2PFg", audioUrl: "", audioDuration: "", title: "La GEPP (ex-GPEC), la motivation, la marque employeur et le dialogue social" },
    ch09: { youtubeId: "OeoYOHjnN-0", videoUrl: "https://www.youtube.com/watch?v=OeoYOHjnN-0", audioUrl: "", audioDuration: "", title: "Le cadre juridique de la relation d'emploi" },
    ch10: { youtubeId: "9ozkshD1Rmk", videoUrl: "https://www.youtube.com/watch?v=9ozkshD1Rmk", audioUrl: "", audioDuration: "", title: "Financement du développement" },
    ch11: { youtubeId: "kmHfyybz99o", videoUrl: "https://www.youtube.com/watch?v=kmHfyybz99o", audioUrl: "", audioDuration: "" },
    ch12: { youtubeId: "MKHlow1CQXU", videoUrl: "https://www.youtube.com/watch?v=MKHlow1CQXU", audioUrl: "", audioDuration: "", title: "Diagnostic stratégique 360°, choix stratégiques" }
  },
  "bts-ndrc": {
    ch01: { youtubeId: "pA-Li4CsRcs", videoUrl: "https://www.youtube.com/watch?v=pA-Li4CsRcs", audioUrl: "", audioDuration: "", title: "Parcours client omnicanal" },
    ch02: { youtubeId: "RaNVX-cG_mE", videoUrl: "https://www.youtube.com/watch?v=RaNVX-cG_mE", audioUrl: "", audioDuration: "", title: "Architecture E-Commerce, CMS" },
    ch03: { youtubeId: "s2-RuQt4ws8", videoUrl: "https://www.youtube.com/watch?v=s2-RuQt4ws8", audioUrl: "", audioDuration: "", title: "Référencement naturel SEO, sémantique et données structurées JSON-LD" },
    ch04: { youtubeId: "mBdEwf7bwJ4", videoUrl: "https://www.youtube.com/watch?v=mBdEwf7bwJ4", audioUrl: "", audioDuration: "", title: "Inbound Marketing, Content Marketing et Social Selling" },
    ch05: { youtubeId: "50NYLqzTv-Q", videoUrl: "https://www.youtube.com/watch?v=50NYLqzTv-Q", audioUrl: "", audioDuration: "", title: "Cadre juridique du digital, RGPD/CNIL et vente à distance" },
    ch06: { youtubeId: "hdXKDIlS_V0", videoUrl: "https://www.youtube.com/watch?v=hdXKDIlS_V0", audioUrl: "", audioDuration: "", title: "CRM, Marketing Automation, segmentation RFM et Emailing" },
    ch07: { youtubeId: "0bFafGAjBPM", videoUrl: "https://www.youtube.com/watch?v=0bFafGAjBPM", audioUrl: "", audioDuration: "" },
    ch08: { youtubeId: "cGewWgBIiM4", videoUrl: "https://www.youtube.com/watch?v=cGewWgBIiM4", audioUrl: "", audioDuration: "", title: "Web Analytics, KPIs e-commerce, CAC et LTV" }
  },
  "bts-sam": {
    ch01: { youtubeId: "y6EqaGyrxYE", videoUrl: "https://www.youtube.com/watch?v=y6EqaGyrxYE", audioUrl: "", audioDuration: "", title: "Gouvernance de projet, MOA / MOE et matrice RACI" },
    ch02: { youtubeId: "PckETQlHG8U", videoUrl: "https://www.youtube.com/watch?v=PckETQlHG8U", audioUrl: "", audioDuration: "", title: "Planification opérationnelle : WBS, Gantt, PERT et chemin critique" },
    ch03: { youtubeId: "xAidvykSNXo", videoUrl: "https://www.youtube.com/watch?v=xAidvykSNXo", audioUrl: "", audioDuration: "", title: "Budgétisation, cartographie des risques et pilotage" },
    ch04: { youtubeId: "6vgPG7wRcFg", videoUrl: "https://www.youtube.com/watch?v=6vgPG7wRcFg", audioUrl: "", audioDuration: "" },
    ch05: { youtubeId: "7V5ZY-CqaG4", videoUrl: "https://www.youtube.com/watch?v=7V5ZY-CqaG4", audioUrl: "", audioDuration: "", title: "Conduite du changement, clôture REX et soutenance Jury E5 SAM" }
  },
  "sup-strategie": {
    ch01: { youtubeId: "P4wvggjPOdo", videoUrl: "https://www.youtube.com/watch?v=P4wvggjPOdo", audioUrl: "", audioDuration: "" },
    ch02: { youtubeId: "KsOKoFjnmGw", videoUrl: "https://www.youtube.com/watch?v=KsOKoFjnmGw", audioUrl: "", audioDuration: "" },
    ch03: { youtubeId: "LFhv3ZZ6ryE", videoUrl: "https://www.youtube.com/watch?v=LFhv3ZZ6ryE", audioUrl: "", audioDuration: "" },
    ch04: { youtubeId: "MOCaGBpHhT0", videoUrl: "https://www.youtube.com/watch?v=MOCaGBpHhT0", audioUrl: "", audioDuration: "" },
    ch05: { youtubeId: "SkQ9OqYlddc", videoUrl: "https://www.youtube.com/watch?v=SkQ9OqYlddc", audioUrl: "", audioDuration: "" },
    ch06: { youtubeId: "-vxmpi-B2XE", videoUrl: "https://www.youtube.com/watch?v=-vxmpi-B2XE", audioUrl: "", audioDuration: "" },
    ch07: { youtubeId: "PdytunQSGDI", videoUrl: "https://www.youtube.com/watch?v=PdytunQSGDI", audioUrl: "", audioDuration: "" },
    ch08: { youtubeId: "M2JgYxjX2P8", videoUrl: "https://www.youtube.com/watch?v=M2JgYxjX2P8", audioUrl: "", audioDuration: "" }
  },
  "sup-luxe": {
    ch01: { youtubeId: "efVv0YtI9Bg", videoUrl: "https://www.youtube.com/watch?v=efVv0YtI9Bg", audioUrl: "", audioDuration: "" },
    ch02: { youtubeId: "b8hyl49qd3M", videoUrl: "https://www.youtube.com/watch?v=b8hyl49qd3M", audioUrl: "", audioDuration: "" },
    ch03: { youtubeId: "tuSIlb79B_U", videoUrl: "https://www.youtube.com/watch?v=tuSIlb79B_U", audioUrl: "", audioDuration: "" },
    ch04: { youtubeId: "Lv_YJoVOgAw", videoUrl: "https://www.youtube.com/watch?v=Lv_YJoVOgAw", audioUrl: "", audioDuration: "" },
    ch05: { youtubeId: "LWXWPExzlCw", videoUrl: "https://www.youtube.com/watch?v=LWXWPExzlCw", audioUrl: "", audioDuration: "" },
    ch06: { youtubeId: "sVFlJ4Jv1J4", videoUrl: "https://www.youtube.com/watch?v=sVFlJ4Jv1J4", audioUrl: "", audioDuration: "" },
    ch07: { youtubeId: "y5ibdXSsFpw", videoUrl: "https://www.youtube.com/watch?v=y5ibdXSsFpw", audioUrl: "", audioDuration: "" },
    ch08: { youtubeId: "c6D8JrAgiHo", videoUrl: "https://www.youtube.com/watch?v=c6D8JrAgiHo", audioUrl: "", audioDuration: "" },
    ch09: { youtubeId: "RVmF00Wll1Y", videoUrl: "https://www.youtube.com/watch?v=RVmF00Wll1Y", audioUrl: "", audioDuration: "" },
    ch10: { youtubeId: "LERsveC8K7o", videoUrl: "https://www.youtube.com/watch?v=LERsveC8K7o", audioUrl: "", audioDuration: "" }
  },
  "tstmg-msgn": {
    ch01: { youtubeId: "JNpz47Ezr78", videoUrl: "https://www.youtube.com/watch?v=JNpz47Ezr78", audioUrl: "", audioDuration: "", title: "Organisations et business models" },
    ch02: { youtubeId: "_DOmPwOfFcc", videoUrl: "https://www.youtube.com/watch?v=_DOmPwOfFcc", audioUrl: "", audioDuration: "", title: "La création de valeur (valeur ajoutée, valeur perçue, valeur financière)" },
    ch03: { youtubeId: "tIhhLBzzd7I", videoUrl: "https://www.youtube.com/watch?v=tIhhLBzzd7I", audioUrl: "", audioDuration: "", title: "Coûts, marges et seuil de rentabilité" },
    ch04: { youtubeId: "JyvGb4vUEcs", videoUrl: "https://www.youtube.com/watch?v=JyvGb4vUEcs", audioUrl: "", audioDuration: "", title: "Bilan fonctionnel, BFR et financement" },
    ch05: { youtubeId: "acR8Rd7J_4k", videoUrl: "https://www.youtube.com/watch?v=acR8Rd7J_4k", audioUrl: "", audioDuration: "", title: "GRH, motivation et QVCT" },
    ch06: { youtubeId: "jniLNzLwEqg", videoUrl: "https://www.youtube.com/watch?v=jniLNzLwEqg", audioUrl: "", audioDuration: "", title: "Transformation numérique, PGI/Cloud et intelligence artificielle" },
    ch07: { youtubeId: "b9oWhjE7Ubc", videoUrl: "https://www.youtube.com/watch?v=b9oWhjE7Ubc", audioUrl: "", audioDuration: "", title: "Personnalisation de l'offre et marketing expérientiel" },
    ch08: { youtubeId: "9fyb_gPhDD0", videoUrl: "https://www.youtube.com/watch?v=9fyb_gPhDD0", audioUrl: "", audioDuration: "", title: "Politique de prix et distribution omnicanale" },
    ch09: { youtubeId: "Ujtg9rrEJ_I", videoUrl: "https://www.youtube.com/watch?v=Ujtg9rrEJ_I", audioUrl: "", audioDuration: "", title: "Communication commerciale et éthique" },
    ch10: { youtubeId: "cOYxMNE3ZbQ", videoUrl: "https://www.youtube.com/watch?v=cOYxMNE3ZbQ", audioUrl: "", audioDuration: "", title: "Performance globale, RSE et préparation au Grand Oral" }
  },
  "bts-ndrc-nego": {
    ch01: { youtubeId: "_iRgeZE4VTw", videoUrl: "https://www.youtube.com/watch?v=_iRgeZE4VTw", audioUrl: "", audioDuration: "", title: "Ciblage, profilage et qualification (BANT, CRM)" },
    ch02: { youtubeId: "VxLvj_G72Ng", videoUrl: "https://www.youtube.com/watch?v=VxLvj_G72Ng", audioUrl: "", audioDuration: "", title: "Préparation de la négociation (objectifs, marges de manœuvre, BATNA, OAV)" },
    ch03: { youtubeId: "4G_SkzO5zPI", videoUrl: "https://www.youtube.com/watch?v=4G_SkzO5zPI", audioUrl: "", audioDuration: "", title: "Prise de contact, écoute active et découverte du besoin (SPIN)" },
    ch04: { youtubeId: "NLeYojG5U-I", videoUrl: "https://www.youtube.com/watch?v=NLeYojG5U-I", audioUrl: "", audioDuration: "", title: "Argumentaire structuré (CAP/SONCASE) et traitement des objections (ADERA/CRAC)" },
    ch05: { youtubeId: "ry7Ty8zWEog", videoUrl: "https://www.youtube.com/watch?v=ry7Ty8zWEog", audioUrl: "", audioDuration: "", title: "Défense du prix par le ROI, concessions et verrouillage (closing)" },
    ch06: { youtubeId: "xAj7PjpsxUQ", videoUrl: "https://www.youtube.com/watch?v=xAj7PjpsxUQ", audioUrl: "", audioDuration: "", title: "Suivi post-vente, up-selling/cross-selling, réclamations et LTV" }
  },
  "bts-ndrc-wp": {
    ch01: { youtubeId: "joahP0RW_I8", videoUrl: "https://www.youtube.com/watch?v=joahP0RW_I8", audioUrl: "", audioDuration: "", title: "Architecture CMS WordPress, réglages back-office, rôles et arborescence orientée UX" },
    ch02: { youtubeId: "RO-atJjQ7PY", videoUrl: "https://www.youtube.com/watch?v=RO-atJjQ7PY", audioUrl: "", audioDuration: "", title: "Édition Gutenberg, structuration sémantique et optimisation SEO on-page" },
    ch03: { youtubeId: "WVwVS2LHJs0", videoUrl: "https://www.youtube.com/watch?v=WVwVS2LHJs0", audioUrl: "", audioDuration: "", title: "Génération de prospects (formulaires, CTA), modération et conformité légale (LCEN/RGPD)" },
    ch04: { youtubeId: "RLqVHdTkMtg", videoUrl: "https://www.youtube.com/watch?v=RLqVHdTkMtg", audioUrl: "", audioDuration: "", title: "Déploiement marchand WooCommerce et simulation d'épreuve E5B" }
  },
  "bts-sp3s": {
    ch01: { youtubeId: "INJbP1prz0Q", videoUrl: "https://www.youtube.com/watch?v=INJbP1prz0Q", audioUrl: "", audioDuration: "", title: "Premier accueil, écoute active et distinction demande explicite / besoin réel" },
    ch02: { youtubeId: "sEXg9m7Gexg", videoUrl: "https://www.youtube.com/watch?v=sEXg9m7Gexg", audioUrl: "", audioDuration: "", title: "Co-construction du diagnostic partagé, autonomie et devis transparent (loi 2002-2)" },
    ch03: { youtubeId: "ys1PnP8fYak", videoUrl: "https://www.youtube.com/watch?v=ys1PnP8fYak", audioUrl: "", audioDuration: "", title: "Logistique administrative, dossier usager informatisé et secret professionnel/RGPD santé" },
    ch04: { youtubeId: "Z7-BeUaGnXQ", videoUrl: "https://www.youtube.com/watch?v=Z7-BeUaGnXQ", audioUrl: "", audioDuration: "", title: "Coordination pluridisciplinaire, animation d'équipe et prévention des ruptures de parcours" },
    ch05: { youtubeId: "l3BtMMKr1pA", videoUrl: "https://www.youtube.com/watch?v=l3BtMMKr1pA", audioUrl: "", audioDuration: "", title: "Inclusion numérique (FALC, illectronisme), gestion des réclamations et veille médico-sociale" }
  },
  "sup-paid-media": {
    ch01: { youtubeId: "85euPc-XjpE", videoUrl: "https://www.youtube.com/watch?v=85euPc-XjpE", audioUrl: "", audioDuration: "", title: "Du besoin business à l'objectif SMART et au plan média" },
    ch02: { youtubeId: "eZs-KfVTm14", videoUrl: "https://www.youtube.com/watch?v=eZs-KfVTm14", audioUrl: "", audioDuration: "", title: "Protocole de lancement et contrôle technique initial (tracking, pixels, UTM, 24-72 h)" },
    ch03: { youtubeId: "JKQZnLvpqp0", videoUrl: "https://www.youtube.com/watch?v=JKQZnLvpqp0", audioUrl: "", audioDuration: "", title: "Maîtrise des KPI d'acquisition (CPM, CTR, CPC, CPL, CPA, ROAS, MER, LTV)" },
    ch04: { youtubeId: "wS2qWA8Xnp4", videoUrl: "https://www.youtube.com/watch?v=wS2qWA8Xnp4", audioUrl: "", audioDuration: "", title: "Pile d'outils d'analytics, attribution et tableaux de bord (Looker Studio)" },
    ch05: { youtubeId: "QCZoeGUr9vc", videoUrl: "https://www.youtube.com/watch?v=QCZoeGUr9vc", audioUrl: "", audioDuration: "", title: "Optimisation continue (A/B testing créatifs, audiences, enchères, fatigue publicitaire)" },
    ch06: { youtubeId: "wTYKafjVlC8", videoUrl: "https://www.youtube.com/watch?v=wTYKafjVlC8", audioUrl: "", audioDuration: "", title: "Ingénierie complète d'une campagne Meta Ads (Facebook/Instagram)" },
    ch07: { youtubeId: "OTj5dv1jFm4", videoUrl: "https://www.youtube.com/watch?v=OTj5dv1jFm4", audioUrl: "", audioDuration: "", title: "Ingénierie complète d'une campagne Google Ads (Search et Performance Max)" },
    ch08: { youtubeId: "RWRJlBpdIvc", videoUrl: "https://www.youtube.com/watch?v=RWRJlBpdIvc", audioUrl: "", audioDuration: "", title: "Campagnes TikTok Ads, conformité vie privée (Consent Mode) et étude de cas budgétaire" }
  }
}

/* Questions des 4 quiz (tirées de tes cartes Quizlet). Pour de meilleures mauvaises réponses,
   ajoute  wrong: ["faux 1", "faux 2", "faux 3"]  à une question. */
var QUIZ_DATA = {
  'quiz-1': { url: 'https://quizlet.com/ca/1239715588/quiz-ia-et-education-section-1-flash-cards/', items: [
    { q: "Quel est le rôle principal de la pensée critique ?", a: "Analyser les informations et se faire sa propre opinion" },
    { q: "Pourquoi est-il important de développer sa pensée critique à l'école ?", a: "Pour mieux analyser, raisonner et prendre des décisions" },
    { q: "Quel risque apparaît lorsqu'un élève laisse souvent l'IA réfléchir à sa place ?", a: "Il peut devenir dépendant de l'outil" },
    { q: "Que signifie confier une tâche mentale à un outil externe, comme une IA ?", a: "La délégation cognitive" },
    { q: "Quelle attitude démontre une bonne pensée critique face à une réponse de l'IA ?", a: "La vérifier et la comparer à d'autres informations" },
    { q: "Quelle différence décrit le mieux la pensée intuitive et la pensée réfléchie ?", a: "L'une est rapide et automatique, l'autre demande une analyse plus lente" },
    { q: "Comment l'utilisation excessive de l'IA peut-elle affecter la créativité ?", a: "Elle peut réduire les occasions de produire ses propres idées" },
    { q: "Comment l'IA peut-elle soutenir la créativité humaine ?", a: "En proposant des pistes que l'utilisateur peut développer et transformer" },
    { q: "Pourquoi faut-il garder sa culture générale lorsqu'on utilise l'IA ?", a: "Pour pouvoir évaluer si les informations reçues sont crédibles" },
    { q: "Quel comportement correspond le mieux à un usage réfléchi de l'IA ?", a: "Utiliser ses réponses comme point de départ et exercer son propre jugement" }
  ]},
  'quiz-2': { url: 'https://quizlet.com/ca/1239716453/ia-et-education-opportunites-et-menaces-flash-cards/', items: [
    { q: "Quelle est une menace importante de l'IA pour les élèves ?", a: "La dépendance et la diminution de l'effort de réflexion" },
    { q: "Pourquoi l'utilisation passive de l'IA peut-elle nuire à l'apprentissage ?", a: "Elle peut empêcher l'élève de faire lui-même les liens et les raisonnements nécessaires" },
    { q: "Comment l'IA peut-elle contribuer à l'égalité des chances ?", a: "En donnant du soutien et des explications adaptées aux besoins" },
    { q: "Quel problème peut être causé par les inégalités d'accès à la technologie ?", a: "Certains élèves peuvent avoir moins de possibilités d'utiliser les outils d'IA" },
    { q: "Qu'est-ce qu'un biais algorithmique ?", a: "Une préférence ou une erreur systématique dans les résultats d'un système" },
    { q: "Pourquoi les réponses d'une IA peuvent-elles être moins pertinentes pour certains groupes ?", a: "Parce que les données utilisées peuvent représenter certains groupes de façon inégale" },
    { q: "Dans quel cas l'IA peut-elle être une aide utile à l'école ?", a: "Lorsqu'elle explique une notion difficile ou aide à réviser" },
    { q: "Comment l'IA peut-elle aider les enseignants ?", a: "En automatisant certaines tâches répétitives et administratives" },
    { q: "Pourquoi faut-il éviter de considérer toutes les réponses de l'IA comme fiables ?", a: "Parce qu'elle peut produire des erreurs ou des informations biaisées" },
    { q: "Quelle idée résume le mieux les opportunités et les menaces de l'IA ?", a: "Ses effets dépendent notamment de la façon dont on l'utilise" }
  ]},
  'quiz-3': { url: 'https://quizlet.com/ca/1239718223/ia-et-education-le-systeme-educatif-flash-cards/', items: [
    { q: "Quel rôle le système éducatif devrait-il jouer face à l'arrivée de l'IA ?", a: "Accompagner les élèves et encadrer son utilisation" },
    { q: "Pourquoi les enseignants doivent-ils être formés à l'utilisation de l'IA ?", a: "Pour comprendre ses possibilités, ses limites et ses risques" },
    { q: "Pourquoi les décisions proposées par une IA doivent-elles être supervisées par des humains ?", a: "Pour repérer les erreurs et éviter des décisions injustes" },
    { q: "Quel rôle les parents peuvent-ils jouer dans l'encadrement de l'IA ?", a: "Discuter avec les jeunes de leurs usages et des limites de l'IA" },
    { q: "Qui devrait participer à l'encadrement de l'IA à l'école ?", a: "Le gouvernement, les écoles, les enseignants, les parents et les entreprises technologiques" }
  ]},
  'quiz-4': { url: 'https://quizlet.com/ca/1239718494/section-4-les-solutions-flash-cards/', items: [
    { q: "Quelle activité peut aider les élèves à développer leur réflexion ?", a: "Créer un contenu original et expliquer leur démarche." },
    { q: "Pourquoi organiser des débats en classe ?", a: "Pour apprendre à défendre une position et considérer d'autres points de vue." },
    { q: "Quelle approche les enseignants devraient-ils privilégier face à l'IA ?", a: "Apprendre aux élèves à formuler de bonnes requêtes et à évaluer les réponses." },
    { q: "Quel est le bon rôle de l'IA dans les apprentissages ?", a: "Compléter l'enseignement et soutenir l'élève." },
    { q: "Quelle compétence les élèves devraient-ils développer pour utiliser l'IA de manière responsable ?", a: "La littératie numérique et le jugement critique." }
  ]}
};
Object.keys(QUIZ_DATA).forEach(function (id) { initQuiz(id, QUIZ_DATA[id].items, QUIZ_DATA[id].url); });

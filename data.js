window.CONNECTOR_DATA = {
  "groups": [
    {
      "id": "sequence",
      "name": "Chronology / sequence",
      "members": [
        "À ce moment-là",
        "Ensuite",
        "Puis",
        "Peu après",
        "Quelques instants plus tard",
        "Soudain",
        "Aussitôt",
        "Pendant ce temps"
      ],
      "desc": "Place events in time and move a narrative forward."
    },
    {
      "id": "addition",
      "name": "Addition / further information",
      "members": [
        "De plus",
        "Par ailleurs",
        "En outre",
        "Également"
      ],
      "desc": "Add another detail, fact or reaction."
    },
    {
      "id": "explanation",
      "name": "Explanation / cause",
      "members": [
        "En effet",
        "Car",
        "Puisque",
        "Étant donné que",
        "Grâce à",
        "À cause de"
      ],
      "desc": "Explain a reason or identify the cause of an event."
    },
    {
      "id": "contrast",
      "name": "Contrast / opposition",
      "members": [
        "Cependant",
        "Pourtant",
        "Toutefois",
        "Malgré cela",
        "En revanche"
      ],
      "desc": "Introduce an opposing idea, an obstacle or an unexpected contrast."
    },
    {
      "id": "consequence",
      "name": "Consequence / result",
      "members": [
        "Alors",
        "Ainsi",
        "Par conséquent",
        "C'est pourquoi",
        "Grâce à cela",
        "À la suite de cet événement"
      ],
      "desc": "Show the result or consequence of an action or situation."
    },
    {
      "id": "conclusion",
      "name": "Conclusion / closing",
      "members": [
        "Finalement",
        "Enfin",
        "Heureusement",
        "En fin de compte"
      ],
      "desc": "Bring the story to a close or summarize its outcome."
    }
  ],
  "equiv": [
    [
      "Ensuite, le docteur a fermé la clinique, car il était déjà tard.",
      "Ensuite",
      [
        "Puis",
        "Peu après",
        "Cependant",
        "En revanche"
      ],
      [
        0,
        1
      ],
      "sequence"
    ],
    [
      "Soudain, un homme est entré dans la salle d'attente alors que le médecin rangeait ses affaires.",
      "Soudain",
      [
        "Tout à coup",
        "À ce moment-là",
        "De plus",
        "Par conséquent"
      ],
      [
        0
      ],
      "sequence"
    ],
    [
      "De plus, plusieurs habitants ont proposé leur aide lorsque les bénévoles sont arrivés.",
      "De plus",
      [
        "En outre",
        "Par ailleurs",
        "Pourtant",
        "À cause de"
      ],
      [
        0,
        1
      ],
      "addition"
    ],
    [
      "Cependant, la famille était inquiète parce que le dernier train était déjà parti.",
      "Cependant",
      [
        "Toutefois",
        "Pourtant",
        "Grâce à",
        "Ensuite"
      ],
      [
        0,
        1
      ],
      "contrast"
    ],
    [
      "En effet, le jeune homme connaissait déjà le village puisqu'il y avait passé son enfance.",
      "En effet",
      [
        "Car",
        "Puisque",
        "Soudain",
        "Finalement"
      ],
      [
        0,
        1
      ],
      "explanation"
    ],
    [
      "Par conséquent, les organisateurs ont reporté la visite qui devait avoir lieu le lendemain.",
      "Par conséquent",
      [
        "C'est pourquoi",
        "Ainsi",
        "En revanche",
        "Pendant ce temps"
      ],
      [
        0,
        1
      ],
      "consequence"
    ],
    [
      "Finalement, les deux amis se sont retrouvés devant l'ancienne école où ils avaient étudié.",
      "Finalement",
      [
        "En fin de compte",
        "Enfin",
        "À cause de",
        "En outre"
      ],
      [
        0,
        1
      ],
      "conclusion"
    ],
    [
      "Pendant ce temps, les enfants jouaient dans la cour pendant que leurs parents discutaient avec le fromager.",
      "Pendant ce temps",
      [
        "Dans le même temps",
        "Par ailleurs",
        "À la suite de",
        "Cependant"
      ],
      [
        0
      ],
      "sequence"
    ],
    [
      "Heureusement, personne n'a été blessé lorsque l'arbre est tombé près de la maison.",
      "Heureusement",
      [
        "Par chance",
        "Malgré cela",
        "En effet",
        "Puis"
      ],
      [
        0
      ],
      "conclusion"
    ],
    [
      "À cause de la pluie, les visiteurs ont attendu sous un abri tandis que les organisateurs préparaient la salle.",
      "À cause de",
      [
        "En raison de",
        "Grâce à",
        "Par conséquent",
        "Aussitôt"
      ],
      [
        0
      ],
      "explanation"
    ],
    [
      "Grâce à l'intervention des voisins, la famille a retrouvé son chien qui s'était perdu la veille.",
      "Grâce à",
      [
        "Avec l'aide de",
        "À cause de",
        "En revanche",
        "Ensuite"
      ],
      [
        0
      ],
      "explanation"
    ],
    [
      "Peu après, les secours sont arrivés tandis que les témoins expliquaient ce qu'ils avaient vu.",
      "Peu après",
      [
        "Quelques instants plus tard",
        "Ensuite",
        "Toutefois",
        "En outre"
      ],
      [
        0,
        1
      ],
      "sequence"
    ],
    [
      "Pourtant, le commerçant semblait calme alors que la boutique était complètement inondée.",
      "Pourtant",
      [
        "Cependant",
        "Toutefois",
        "Grâce à cela",
        "Puisque"
      ],
      [
        0,
        1
      ],
      "contrast"
    ],
    [
      "C'est pourquoi la directrice a décidé de réunir toute l'équipe avant la réouverture du centre.",
      "C'est pourquoi",
      [
        "Par conséquent",
        "Ainsi",
        "En revanche",
        "Soudain"
      ],
      [
        0,
        1
      ],
      "consequence"
    ],
    [
      "Par ailleurs, le médecin avait déjà travaillé dans plusieurs régions avant de s'installer au Canada.",
      "Par ailleurs",
      [
        "De plus",
        "En outre",
        "À ce moment-là",
        "Malgré cela"
      ],
      [
        0,
        1
      ],
      "addition"
    ],
    [
      "À ce moment-là, Brahim a reconnu le nom de la famille tandis que le docteur cherchait son dossier.",
      "À ce moment-là",
      [
        "À cet instant",
        "À cette étape",
        "En fin de compte",
        "Car"
      ],
      [
        0
      ],
      "sequence"
    ]
  ],
  "blanks": [
    {
      "sentence": "__________, les enfants ont couru vers les animaux pendant que leurs parents parlaient avec le fromager.",
      "answers": [
        "Ensuite",
        "Puis",
        "Peu après"
      ],
      "hint": "The story moves to the next event.",
      "why": "These expressions introduce the next event in a sequence."
    },
    {
      "sentence": "Le médecin allait fermer la clinique. __________, un jeune homme a frappé à la porte.",
      "answers": [
        "Soudain",
        "Tout à coup"
      ],
      "hint": "An unexpected event interrupts the scene.",
      "why": "Soudain / Tout à coup introduce an unexpected event."
    },
    {
      "sentence": "La famille a accepté l'invitation. __________, elle était ravie de découvrir la fabrication du fromage.",
      "answers": [
        "En effet"
      ],
      "hint": "You are explaining why the family accepted.",
      "why": "En effet introduces an explanation or confirmation."
    },
    {
      "sentence": "Le bus était en retard. __________, plusieurs passagers ont décidé de prendre un taxi.",
      "answers": [
        "Par conséquent",
        "C'est pourquoi",
        "Ainsi"
      ],
      "hint": "The second sentence is the result of the first.",
      "why": "These expressions introduce a consequence."
    },
    {
      "sentence": "Les parents discutaient avec le commerçant. __________, les enfants visitaient la ferme.",
      "answers": [
        "Pendant ce temps"
      ],
      "hint": "Two actions were happening at the same time.",
      "why": "Pendant ce temps marks simultaneous events."
    },
    {
      "sentence": "Le trajet était long. __________, les enfants ne se sont pas ennuyés.",
      "answers": [
        "Cependant",
        "Pourtant",
        "Toutefois"
      ],
      "hint": "The second idea contrasts with the first.",
      "why": "These connectors introduce contrast."
    },
    {
      "sentence": "__________, le docteur a reconnu le nom de son ancienne amie et a souri.",
      "answers": [
        "Finalement",
        "En fin de compte"
      ],
      "hint": "You are bringing the story to its outcome.",
      "why": "These expressions can introduce the final stage or resolution."
    },
    {
      "sentence": "__________ son aide, les bénévoles ont pu terminer le nettoyage avant la nuit.",
      "answers": [
        "Grâce à"
      ],
      "hint": "The help made the positive result possible. This connector is followed by a noun phrase.",
      "why": "Grâce à + noun expresses a positive cause."
    },
    {
      "sentence": "__________ la forte pluie, la journée portes ouvertes a été reportée.",
      "answers": [
        "À cause de",
        "En raison de"
      ],
      "hint": "The rain caused the postponement. This connector is followed by a noun phrase.",
      "why": "À cause de / En raison de introduce a cause, often negative in this context."
    },
    {
      "sentence": "Le jeune homme connaissait déjà la région, __________ il y avait passé son enfance.",
      "answers": [
        "car"
      ],
      "hint": "The second clause gives the reason. Use a conjunction before a clause.",
      "why": "Car introduces an explanation and is followed by a subject and verb."
    },
    {
      "sentence": "Les voisins ont entendu un bruit étrange. __________, ils ont appelé les secours.",
      "answers": [
        "Aussitôt",
        "Immédiatement"
      ],
      "hint": "The action happened right away.",
      "why": "Aussitôt / immédiatement indicate that something happened without delay."
    },
    {
      "sentence": "La clinique était presque vide. __________, le docteur a décidé de fermer plus tôt.",
      "answers": [
        "C'est pourquoi",
        "Par conséquent"
      ],
      "hint": "The second sentence is a logical result.",
      "why": "Both expressions introduce a consequence."
    }
  ],
  "groupQuestions": [
    {
      "group": "sequence",
      "given": [
        "Ensuite",
        "Soudain",
        "Pendant ce temps"
      ],
      "missing": [
        "Puis",
        "Peu après",
        "Quelques instants plus tard",
        "À ce moment-là",
        "Aussitôt"
      ],
      "pool": [
        "Cependant",
        "En outre",
        "Puis",
        "Peu après",
        "Grâce à",
        "Quelques instants plus tard",
        "À ce moment-là",
        "Aussitôt"
      ],
      "why": "All of these expressions help locate events in time or move a story forward."
    },
    {
      "group": "addition",
      "given": [
        "De plus",
        "Également"
      ],
      "missing": [
        "Par ailleurs",
        "En outre"
      ],
      "pool": [
        "Par ailleurs",
        "En outre",
        "Pourtant",
        "Finalement",
        "À cause de"
      ],
      "why": "These expressions add another piece of information."
    },
    {
      "group": "explanation",
      "given": [
        "En effet",
        "Grâce à",
        "À cause de"
      ],
      "missing": [
        "Car",
        "Puisque",
        "Étant donné que"
      ],
      "pool": [
        "Car",
        "Puisque",
        "Étant donné que",
        "Soudain",
        "En revanche",
        "Enfin"
      ],
      "why": "These expressions introduce reasons or causes. Note that grâce à and à cause de are followed by a noun phrase; car, puisque and étant donné que introduce clauses."
    },
    {
      "group": "contrast",
      "given": [
        "Cependant",
        "Pourtant"
      ],
      "missing": [
        "Toutefois",
        "Malgré cela",
        "En revanche"
      ],
      "pool": [
        "Toutefois",
        "Malgré cela",
        "En revanche",
        "Par conséquent",
        "Aussitôt",
        "En outre"
      ],
      "why": "These expressions signal opposition or a contrast between two ideas."
    },
    {
      "group": "consequence",
      "given": [
        "Par conséquent",
        "Alors",
        "C'est pourquoi"
      ],
      "missing": [
        "Ainsi",
        "Grâce à cela",
        "À la suite de cet événement"
      ],
      "pool": [
        "Ainsi",
        "Grâce à cela",
        "À la suite de cet événement",
        "Cependant",
        "Puisque",
        "De plus"
      ],
      "why": "These expressions show what resulted from an earlier event. Some are followed by a clause, others by a noun phrase."
    },
    {
      "group": "conclusion",
      "given": [
        "Finalement",
        "Heureusement"
      ],
      "missing": [
        "Enfin",
        "En fin de compte"
      ],
      "pool": [
        "Enfin",
        "En fin de compte",
        "Soudain",
        "Par ailleurs",
        "À cause de"
      ],
      "why": "These can help close a narrative or present its final outcome. Heureusement specifically adds a positive evaluation."
    }
  ]
};
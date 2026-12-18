/* Données des leçons — A1 (Jours 1 à 7). Contenu en français, exemples en allemand. */
window.COURSE = {
  levels: [
    { id: "A1", name: "Débutant", days: "1-30", goal: "Te présenter et gérer des situations simples (Goethe A1)." },
    { id: "A2", name: "Élémentaire", days: "31-75", goal: "Vie quotidienne, passé, rendez-vous (Goethe A2)." },
    { id: "B1", name: "Autonome", days: "76-135", goal: "Opinions, expériences, vie en Allemagne (Goethe B1)." },
    { id: "B2", name: "Avancé", days: "136-200", goal: "Argumenter, textes complexes, travail/études (Goethe B2)." }
  ],
  lessons: [
    /* ===================== JOUR 1 ===================== */
    {
      day: 1, level: "A1", week: 1,
      title: "Saluer et dire bonjour",
      goal: "Saluer quelqu'un, dire ton prénom et dire au revoir.",
      grammar: {
        title: "Saluer en allemand (c'est facile !)",
        points: [
          { heading: "Deux façons de saluer", text: "En allemand, on choisit la salutation selon la personne : <strong>formel</strong> (une personne qu'on ne connaît pas, un adulte, un client) et <strong>informel</strong> (un ami, la famille, un jeune). C'est comme « vous » et « tu » en français.",
            examples: [
              { de: "Guten Tag!", fr: "Bonjour ! (formel, la journée)" },
              { de: "Guten Morgen!", fr: "Bonjour ! (le matin)" },
              { de: "Guten Abend!", fr: "Bonsoir !" },
              { de: "Hallo!", fr: "Salut ! (informel, très courant)" },
              { de: "Hi!", fr: "Salut ! (très informel, entre jeunes)" }
            ],
            warn: "Erreur fréquente des francophones : dire <em>Guten Nacht</em> pour saluer le soir. Non ! <strong>Gute Nacht</strong> (avec un -e) se dit seulement pour aller dormir, comme « bonne nuit ».",
            tip: "Astuce : <strong>Tag</strong> = jour, <strong>Morgen</strong> = matin, <strong>Abend</strong> = soir. Facile à retenir."
          },
          { heading: "Dire son prénom : « Ich heiße… »", text: "Pour te présenter, la phrase la plus simple est <strong>Ich heiße…</strong> (Je m'appelle…). Le mot <strong>ich</strong> veut dire « je ».",
            examples: [
              { de: "Ich heiße Amina.", fr: "Je m'appelle Amina." },
              { de: "Ich heiße Paul.", fr: "Je m'appelle Paul." },
              { de: "Ich bin Amina.", fr: "Je suis Amina. (aussi correct)" },
              { de: "Wie heißt du?", fr: "Comment tu t'appelles ? (informel)" },
              { de: "Wie heißen Sie?", fr: "Comment vous appelez-vous ? (formel)" }
            ],
            warn: "Attention : <strong>ich</strong> s'écrit sans majuscule au milieu d'une phrase (sauf au début). Et la prononciation de « ch » dans <em>ich</em> est douce, comme un petit souffle (pas « k »).",
            tip: "Astuce : pense à « ich » = « i » (je, en anglais) mais prononce le « ch » doucement."
          }
        ]
      },
      vocab: [
        { de: "Hallo", fr: "salut", note: "informel", phon: "ha-lo" },
        { de: "Guten Morgen", fr: "bonjour (le matin)", note: "formel", phon: "gou-ten mor-guen" },
        { de: "Guten Tag", fr: "bonjour (la journée)", note: "formel", phon: "gou-ten tâk" },
        { de: "Guten Abend", fr: "bonsoir", note: "formel", phon: "gou-ten â-bent" },
        { de: "Gute Nacht", fr: "bonne nuit (pour dormir)", note: "formel", phon: "gou-te nakht" },
        { de: "Tschüss", fr: "au revoir / salut", note: "informel", phon: "tchuss" },
        { de: "Auf Wiedersehen", fr: "au revoir", note: "formel", phon: "aof vi-der-zé-en" },
        { de: "Ich heiße…", fr: "je m'appelle…", note: "phrase utile", phon: "ich haï-se" },
        { de: "ich", fr: "je / moi", note: "pronom", phon: "ich (ch doux)" },
        { de: "Danke", fr: "merci", note: "mot utile", phon: "dan-ke" }
      ],
      dialogue: {
        title: "Dialogue : première rencontre",
        audioIntro: "Écoute le dialogue. Deux personnes se rencontrent pour la première fois.",
        lines: [
          { who: "Amina", de: "Guten Tag!", fr: "Bonjour !" },
          { who: "Ben", de: "Guten Tag! Ich heiße Ben. Wie heißt du?", fr: "Bonjour ! Je m'appelle Ben. Comment tu t'appelles ?" },
          { who: "Amina", de: "Ich heiße Amina.", fr: "Je m'appelle Amina." },
          { who: "Ben", de: "Hallo Amina!", fr: "Salut Amina !" },
          { who: "Amina", de: "Tschüss, Ben!", fr: "Au revoir, Ben !" },
          { who: "Ben", de: "Auf Wiedersehen!", fr: "Au revoir !" }
        ]
      },
      listen: {
        title: "Écoute et répète (le prof parle)",
        items: [
          { sayDe: "Guten Tag!", sayFr: "Ça veut dire : Bonjour.", repeat: true },
          { sayDe: "Hallo!", sayFr: "Ça veut dire : Salut.", repeat: true },
          { sayDe: "Ich heiße Amina.", sayFr: "Ça veut dire : Je m'appelle Amina. Remplace Amina par TON prénom.", repeat: true },
          { sayDe: "Wie heißt du?", sayFr: "Ça veut dire : Comment tu t'appelles ?", repeat: true },
          { sayDe: "Tschüss!", sayFr: "Ça veut dire : Au revoir (informel).", repeat: true }
        ]
      },
      exercises: [
        { type: "mcq", prompt: "Comment dit-on « Bonjour » (la journée) en allemand ?", choices: ["Gute Nacht", "Guten Tag", "Tschüss", "Danke"], answer: 1, explain: "Guten Tag = bonjour (la journée). Gute Nacht = bonne nuit (pour dormir)." },
        { type: "mcq", prompt: "Comment tu dis « Je m'appelle… » ?", choices: ["Wie heißt du?", "Ich heiße…", "Guten Morgen", "Auf Wiedersehen"], answer: 1, explain: "Ich heiße… = Je m'appelle… (ich = je)." },
        { type: "mcq", prompt: "Tu quittes un ami. Tu dis :", choices: ["Guten Morgen", "Hallo", "Tschüss", "Guten Abend"], answer: 2, explain: "Tschüss = salut / au revoir (informel, avec un ami)." },
        { type: "fill", prompt: "Complète : Guten ___ ! (le matin)", answer: "Morgen", explain: "Guten Morgen = bonjour le matin." },
        { type: "translate", prompt: "Traduis en allemand : « Bonjour ! » (formel, journée)", answer: "Guten Tag", explain: "Guten Tag ! = Bonjour ! (formel)." },
        { type: "order", prompt: "Remets en ordre :", words: ["heiße", "Ich", "Amina."], answer: "Ich heiße Amina.", explain: "En allemand : Ich (je) + heiße (m'appelle) + prénom." }
      ],
      test: [
        { type: "mcq", prompt: "« Salut ! » en allemand (informel) :", choices: ["Auf Wiedersehen", "Hallo", "Gute Nacht", "Morgen"], answer: 1, explain: "Hallo = salut." },
        { type: "mcq", prompt: "Que veut dire « Ich heiße Paul » ?", choices: ["Je suis fatigué", "Comment tu t'appelles ?", "Je m'appelle Paul", "Bonjour Paul"], answer: 2, explain: "Ich heiße Paul = Je m'appelle Paul." },
        { type: "fill", prompt: "Complète : ___ heiße Amina. (je)", answer: "Ich", explain: "Ich = je." },
        { type: "translate", prompt: "Traduis en allemand : « Au revoir ! » (formel)", answer: "Auf Wiedersehen", explain: "Auf Wiedersehen = au revoir (formel)." },
        { type: "mcq", prompt: "On dit « Gute Nacht » quand…", choices: ["on arrive le matin", "on va dormir", "on dit bonjour", "on remercie"], answer: 1, explain: "Gute Nacht = bonne nuit, seulement pour aller dormir." }
      ]
    },

    /* ===================== JOUR 2 ===================== */
    {
      day: 2, level: "A1", week: 1,
      title: "Se présenter (nom, pays)",
      goal: "Dire ton nom, d'où tu viens et où tu habites.",
      review: { prompt: "Rappel du Jour 1 : comment dit-on « Bonjour » et « Je m'appelle… » en allemand ?", answer: "Guten Tag ! / Ich heiße…" },
      grammar: {
        title: "Le verbe « sein » (être) et « kommen » (venir)",
        points: [
          { heading: "Le verbe être : sein", text: "En allemand, le verbe <strong>sein</strong> (être) change selon la personne. Pour commencer, retiens 3 formes : <strong>ich bin</strong> (je suis), <strong>du bist</strong> (tu es), <strong>Sie sind</strong> (vous êtes, formel).",
            examples: [
              { de: "Ich bin Amina.", fr: "Je suis Amina." },
              { de: "Ich bin aus Kamerun.", fr: "Je viens du Cameroun. (origine)" },
              { de: "Du bist müde.", fr: "Tu es fatigué." },
              { de: "Wer bist du?", fr: "Qui es-tu ?" },
              { de: "Ich bin in Deutschland.", fr: "Je suis en Allemagne." }
            ],
            warn: "Erreur fréquente : oublier le verbe. En allemand, on dit toujours le verbe : <strong>Ich bin…</strong> (pas juste « Ich müde »).",
            tip: "Astuce : retiens la petite chanson : « ich BIN, du BIST, Sie SIND »."
          },
          { heading: "D'où tu viens : kommen aus / wohnen in", text: "Pour dire ton pays ou ta ville, on utilise <strong>aus</strong> (de / venant de) et <strong>in</strong> (à / en).",
            examples: [
              { de: "Ich komme aus Kamerun.", fr: "Je viens du Cameroun." },
              { de: "Ich wohne in Douala.", fr: "J'habite à Douala." },
              { de: "Ich wohne in Deutschland.", fr: "J'habite en Allemagne." },
              { de: "Woher kommst du?", fr: "D'où viens-tu ?" },
              { de: "Wo wohnst du?", fr: "Où habites-tu ?" }
            ],
            warn: "Erreur fréquente : confondre <strong>wo</strong> (où, lieu fixe), <strong>woher</strong> (d'où, origine). Pour l'origine on utilise <strong>woher</strong>.",
            tip: "Astuce : <strong>Woher</strong> = d'où (origine). <strong>Kommen aus</strong> = venir de."
          }
        ]
      },
      vocab: [
        { de: "ich bin", fr: "je suis", note: "verbe sein", phon: "ich bin" },
        { de: "du bist", fr: "tu es", note: "verbe sein", phon: "dou bist" },
        { de: "aus", fr: "de / venant de", note: "origine", phon: "aouss" },
        { de: "Kamerun", fr: "le Cameroun", note: "pays", phon: "ka-me-roun" },
        { de: "Deutschland", fr: "l'Allemagne", note: "pays", phon: "doïtch-lant" },
        { de: "Ich komme aus…", fr: "Je viens de…", note: "phrase utile", phon: "ich ko-me aouss" },
        { de: "Ich wohne in…", fr: "J'habite à…", note: "phrase utile", phon: "ich vo-ne in" },
        { de: "die Stadt", fr: "la ville", note: "nom (féminin: die)", phon: "di chtat" },
        { de: "Woher kommst du?", fr: "D'où viens-tu ?", note: "question", phon: "vo-hèr komst dou" },
        { de: "Wo wohnst du?", fr: "Où habites-tu ?", note: "question", phon: "vo vônst dou" }
      ],
      dialogue: {
        title: "Dialogue : d'où viens-tu ?",
        audioIntro: "Écoute. Amina et Ben parlent de leur pays et de leur ville.",
        lines: [
          { who: "Ben", de: "Hallo! Ich bin Ben. Woher kommst du?", fr: "Salut ! Je suis Ben. D'où viens-tu ?" },
          { who: "Amina", de: "Ich komme aus Kamerun. Und du?", fr: "Je viens du Cameroun. Et toi ?" },
          { who: "Ben", de: "Ich komme aus Deutschland. Ich wohne in Berlin.", fr: "Je viens d'Allemagne. J'habite à Berlin." },
          { who: "Amina", de: "Ich wohne in Douala.", fr: "J'habite à Douala." },
          { who: "Ben", de: "Schön! Willkommen!", fr: "Super ! Bienvenue !" }
        ]
      },
      listen: {
        title: "Écoute et répète",
        items: [
          { sayDe: "Ich bin Amina.", sayFr: "Je suis Amina.", repeat: true },
          { sayDe: "Ich komme aus Kamerun.", sayFr: "Je viens du Cameroun. Remplace par ton pays.", repeat: true },
          { sayDe: "Ich wohne in Douala.", sayFr: "J'habite à Douala. Remplace par ta ville.", repeat: true },
          { sayDe: "Woher kommst du?", sayFr: "D'où viens-tu ?", repeat: true },
          { sayDe: "Wo wohnst du?", sayFr: "Où habites-tu ?", repeat: true }
        ]
      },
      exercises: [
        { type: "mcq", prompt: "« Je suis » en allemand :", choices: ["Ich heiße", "Ich bin", "Ich komme", "Du bist"], answer: 1, explain: "Ich bin = je suis (verbe sein)." },
        { type: "mcq", prompt: "Comment dire « Je viens du Cameroun » ?", choices: ["Ich wohne in Kamerun.", "Ich bin Kamerun.", "Ich komme aus Kamerun.", "Ich heiße Kamerun."], answer: 2, explain: "kommen aus = venir de (origine)." },
        { type: "fill", prompt: "Complète : Ich ___ in Douala. (j'habite)", answer: "wohne", explain: "wohnen = habiter. Ich wohne = j'habite." },
        { type: "translate", prompt: "Traduis en allemand : « J'habite en Allemagne. »", answer: "Ich wohne in Deutschland", explain: "wohnen in = habiter à/en." },
        { type: "order", prompt: "Remets en ordre :", words: ["aus", "komme", "Ich", "Kamerun."], answer: "Ich komme aus Kamerun.", explain: "Sujet + verbe + aus + pays." },
        { type: "mcq", prompt: "« Woher kommst du? » veut dire :", choices: ["Où habites-tu ?", "Comment tu t'appelles ?", "D'où viens-tu ?", "Qui es-tu ?"], answer: 2, explain: "Woher = d'où (origine). kommst du = viens-tu." }
      ],
      test: [
        { type: "mcq", prompt: "« Je viens d'Allemagne » :", choices: ["Ich wohne in Deutschland.", "Ich komme aus Deutschland.", "Ich bin Deutschland.", "Ich heiße Deutschland."], answer: 1, explain: "kommen aus = venir de." },
        { type: "fill", prompt: "Complète : Ich ___ Amina. (je suis)", answer: "bin", explain: "ich bin = je suis." },
        { type: "translate", prompt: "Traduis : « D'où viens-tu ? »", answer: "Woher kommst du", explain: "Woher kommst du? = D'où viens-tu ?" },
        { type: "mcq", prompt: "« Ich wohne in Douala » veut dire :", choices: ["Je viens de Douala", "J'habite à Douala", "Je suis Douala", "J'aime Douala"], answer: 1, explain: "wohnen in = habiter à." },
        { type: "order", prompt: "Remets en ordre :", words: ["bin", "Ich", "Amina."], answer: "Ich bin Amina.", explain: "Ich bin = je suis." }
      ]
    },

    /* ===================== JOUR 3 ===================== */
    {
      day: 3, level: "A1", week: 1,
      title: "Les nombres 0-20 et l'âge",
      goal: "Compter de 0 à 20 et dire ton âge.",
      review: { prompt: "Rappel du Jour 2 : dis « Je viens du Cameroun » en allemand.", answer: "Ich komme aus Kamerun." },
      grammar: {
        title: "Les nombres et la question de l'âge",
        points: [
          { heading: "Les nombres de 0 à 20", text: "Les nombres sont essentiels (prix, âge, téléphone). Écoute-les et répète. Attention : 11 et 12 sont irréguliers, et à partir de 13 on ajoute <strong>-zehn</strong> (comme « -teen » en anglais, mais en allemand).",
            examples: [
              { de: "null, eins, zwei, drei, vier, fünf", fr: "0, 1, 2, 3, 4, 5" },
              { de: "sechs, sieben, acht, neun, zehn", fr: "6, 7, 8, 9, 10" },
              { de: "elf, zwölf", fr: "11, 12 (irréguliers, à apprendre par cœur)" },
              { de: "dreizehn, vierzehn, fünfzehn, sechzehn", fr: "13, 14, 15, 16 (note : sechzehn, sans « s »)" },
              { de: "siebzehn, achtzehn, neunzehn, zwanzig", fr: "17, 18, 19, 20 (note : siebzehn, sans « en »)" }
            ],
            warn: "Erreurs fréquentes : <strong>sechzehn</strong> (16) perd le « s » de sechs, et <strong>siebzehn</strong> (17) perd le « en » de sieben. Prononce <strong>z</strong> comme « ts » (zwei = « tsvaï »).",
            tip: "Astuce : pour 13-19, pense « unité + zehn ». Drei + zehn = dreizehn."
          },
          { heading: "Dire son âge : « Ich bin … Jahre alt »", text: "En allemand, pour l'âge on utilise le verbe <strong>sein</strong> (être), pas « avoir » comme en français. On dit « Je suis 20 ans vieux ».",
            examples: [
              { de: "Ich bin 20 Jahre alt.", fr: "J'ai 20 ans. (mot à mot : je suis 20 ans vieux)" },
              { de: "Wie alt bist du?", fr: "Quel âge as-tu ?" },
              { de: "Ich bin 18 Jahre alt.", fr: "J'ai 18 ans." },
              { de: "Wie alt sind Sie?", fr: "Quel âge avez-vous ? (formel)" },
              { de: "Er ist 30 Jahre alt.", fr: "Il a 30 ans." }
            ],
            warn: "Erreur très fréquente des francophones : dire « Ich habe 20 Jahre ». NON ! En allemand c'est <strong>Ich bin 20 Jahre alt</strong> (être, pas avoir).",
            tip: "Astuce : retiens la formule fixe : <strong>Ich bin + nombre + Jahre alt.</strong>"
          }
        ]
      },
      vocab: [
        { de: "null", fr: "0", note: "nombre", phon: "noul" },
        { de: "eins", fr: "1", note: "nombre", phon: "aïns" },
        { de: "zwei", fr: "2", note: "nombre", phon: "tsvaï" },
        { de: "drei", fr: "3", note: "nombre", phon: "draï" },
        { de: "zehn", fr: "10", note: "nombre", phon: "tsé-n" },
        { de: "zwanzig", fr: "20", note: "nombre", phon: "tsvan-tsich" },
        { de: "Wie alt bist du?", fr: "Quel âge as-tu ?", note: "question", phon: "vi alt bist dou" },
        { de: "Ich bin … Jahre alt.", fr: "J'ai … ans.", note: "phrase utile", phon: "ich bin ... yâ-re alt" },
        { de: "das Jahr", fr: "l'année", note: "nom (neutre: das)", phon: "das yâr" },
        { de: "die Zahl", fr: "le nombre / le chiffre", note: "nom (féminin: die)", phon: "di tsâl" }
      ],
      dialogue: {
        title: "Dialogue : quel âge as-tu ?",
        audioIntro: "Écoute. Ben demande l'âge d'Amina.",
        lines: [
          { who: "Ben", de: "Wie alt bist du, Amina?", fr: "Quel âge as-tu, Amina ?" },
          { who: "Amina", de: "Ich bin zweiundzwanzig Jahre alt. Und du?", fr: "J'ai vingt-deux ans. Et toi ? (on apprend 22 bientôt !)" },
          { who: "Ben", de: "Ich bin zwanzig Jahre alt.", fr: "J'ai vingt ans." },
          { who: "Amina", de: "Okay! Das ist gut.", fr: "D'accord ! C'est bien." }
        ]
      },
      listen: {
        title: "Écoute et répète les nombres",
        items: [
          { sayDe: "eins, zwei, drei, vier, fünf", sayFr: "un, deux, trois, quatre, cinq.", repeat: true },
          { sayDe: "sechs, sieben, acht, neun, zehn", sayFr: "six, sept, huit, neuf, dix.", repeat: true },
          { sayDe: "elf, zwölf, dreizehn, vierzehn, fünfzehn", sayFr: "onze, douze, treize, quatorze, quinze.", repeat: true },
          { sayDe: "Wie alt bist du?", sayFr: "Quel âge as-tu ?", repeat: true },
          { sayDe: "Ich bin zwanzig Jahre alt.", sayFr: "J'ai vingt ans. Remplace par ton âge.", repeat: true }
        ]
      },
      exercises: [
        { type: "mcq", prompt: "Comment dit-on 12 en allemand ?", choices: ["zehn", "elf", "zwölf", "zwei"], answer: 2, explain: "12 = zwölf (irrégulier)." },
        { type: "mcq", prompt: "« Ich bin 18 Jahre alt » veut dire :", choices: ["J'ai 8 ans", "J'habite à 18", "J'ai 18 ans", "Je suis le numéro 18"], answer: 2, explain: "Ich bin ... Jahre alt = J'ai ... ans." },
        { type: "fill", prompt: "Complète : eins, zwei, ___, vier (3)", answer: "drei", explain: "3 = drei." },
        { type: "match", prompt: "Associe le nombre et le mot allemand :", pairs: [{a:"1",b:"eins"},{a:"3",b:"drei"},{a:"10",b:"zehn"},{a:"20",b:"zwanzig"}], explain: "Bien ! Répète-les à voix haute." },
        { type: "translate", prompt: "Traduis en allemand : « J'ai 20 ans. »", answer: "Ich bin 20 Jahre alt", explain: "En allemand on utilise ÊTRE pour l'âge : Ich bin ... Jahre alt." },
        { type: "fill", prompt: "Complète : Wie ___ bist du? (âge)", answer: "alt", explain: "Wie alt bist du? = Quel âge as-tu ?" }
      ],
      test: [
        { type: "mcq", prompt: "16 en allemand :", choices: ["sechszehn", "sechzehn", "siebzehn", "sechszig"], answer: 1, explain: "16 = sechzehn (on enlève le « s » de sechs)." },
        { type: "fill", prompt: "Complète : Ich bin 15 ___ alt.", answer: "Jahre", explain: "Ich bin 15 Jahre alt = J'ai 15 ans." },
        { type: "mcq", prompt: "Pour dire son âge en allemand, on utilise :", choices: ["avoir (haben)", "être (sein)", "aller (gehen)", "s'appeler (heißen)"], answer: 1, explain: "En allemand : Ich BIN 20 Jahre alt (être)." },
        { type: "translate", prompt: "Traduis : « Quel âge as-tu ? »", answer: "Wie alt bist du", explain: "Wie alt bist du? " },
        { type: "mcq", prompt: "« zwanzig » =", choices: ["2", "12", "20", "10"], answer: 2, explain: "zwanzig = 20." }
      ]
    },
    /* ===================== JOUR 4 ===================== */
    {
      day: 4, level: "A1", week: 1,
      title: "Les pays, les langues et la politesse",
      goal: "Dire quel pays tu viens, quelle langue tu parles, et utiliser les formules de politesse.",
      review: { prompt: "Rappel du Jour 3 : comment dit-on « J'ai 25 ans » en allemand ?", answer: "Ich bin 25 Jahre alt." },
      grammar: {
        title: "Parler des langues et être poli",
        points: [
          { heading: "Les langues : sprechen", text: "Le verbe <strong>sprechen</strong> (parler) change un peu : <strong>ich spreche</strong> (je parle), <strong>du sprichst</strong> (tu parles). Pour la langue, on dit souvent « Ich spreche Deutsch » (sans article).",
            examples: [
              { de: "Ich spreche Französisch.", fr: "Je parle français." },
              { de: "Ich spreche ein bisschen Deutsch.", fr: "Je parle un peu allemand." },
              { de: "Ich spreche Englisch und Französisch.", fr: "Je parle anglais et français." },
              { de: "Sprichst du Deutsch?", fr: "Tu parles allemand ?" },
              { de: "Welche Sprachen sprichst du?", fr: "Quelles langues parles-tu ?" }
            ],
            warn: "Erreur fréquente : en allemand on dit « Ich spreche Deutsch » (nom de langue) — on ne met pas « le ». Et attention : <strong>du sprichst</strong> (le e devient i).",
            tip: "Astuce : pour être honnête et poli, dis « Ich spreche ein bisschen Deutsch » (je parle un peu allemand). Les gens apprécient !"
          },
          { heading: "Les mots de politesse", text: "La politesse ouvre des portes en Allemagne. Ces mots sont indispensables.",
            examples: [
              { de: "Bitte.", fr: "S'il te plaît / S'il vous plaît. (aussi : de rien)" },
              { de: "Danke! / Danke schön!", fr: "Merci ! / Merci beaucoup !" },
              { de: "Entschuldigung.", fr: "Excusez-moi / Pardon." },
              { de: "Ja / Nein.", fr: "Oui / Non." },
              { de: "Gern geschehen.", fr: "De rien / Avec plaisir." }
            ],
            warn: "Erreur fréquente : <strong>Bitte</strong> a deux sens ! Ça peut vouloir dire « s'il vous plaît » ET « de rien / voilà ». Le contexte aide.",
            tip: "Astuce : « Danke schön » = merci beaucoup. « Bitte schön » = je vous en prie / voilà."
          }
        ]
      },
      vocab: [
        { de: "sprechen", fr: "parler", note: "verbe", phon: "chpré-chen" },
        { de: "Ich spreche…", fr: "Je parle…", note: "phrase utile", phon: "ich chpré-che" },
        { de: "Deutsch", fr: "l'allemand (langue)", note: "langue", phon: "doïtch" },
        { de: "Französisch", fr: "le français (langue)", note: "langue", phon: "fran-tsö-zich" },
        { de: "Englisch", fr: "l'anglais (langue)", note: "langue", phon: "eng-lich" },
        { de: "ein bisschen", fr: "un peu", note: "expression", phon: "aïn bis-chen" },
        { de: "Bitte", fr: "s'il vous plaît / de rien", note: "politesse", phon: "bi-te" },
        { de: "Danke schön", fr: "merci beaucoup", note: "politesse", phon: "dan-ke chön" },
        { de: "Entschuldigung", fr: "excusez-moi / pardon", note: "politesse", phon: "ent-choul-di-goung" },
        { de: "Ja / Nein", fr: "Oui / Non", note: "mots clés", phon: "ya / naïn" }
      ],
      dialogue: {
        title: "Dialogue : tu parles allemand ?",
        audioIntro: "Écoute. À l'accueil d'un cours d'allemand.",
        lines: [
          { who: "Prof", de: "Guten Tag! Wie heißen Sie?", fr: "Bonjour ! Comment vous appelez-vous ?" },
          { who: "Amina", de: "Guten Tag! Ich heiße Amina.", fr: "Bonjour ! Je m'appelle Amina." },
          { who: "Prof", de: "Woher kommen Sie?", fr: "D'où venez-vous ?" },
          { who: "Amina", de: "Ich komme aus Kamerun. Ich spreche Französisch und ein bisschen Deutsch.", fr: "Je viens du Cameroun. Je parle français et un peu allemand." },
          { who: "Prof", de: "Sehr gut! Willkommen!", fr: "Très bien ! Bienvenue !" },
          { who: "Amina", de: "Danke schön!", fr: "Merci beaucoup !" }
        ]
      },
      listen: {
        title: "Écoute et répète",
        items: [
          { sayDe: "Ich spreche Französisch.", sayFr: "Je parle français.", repeat: true },
          { sayDe: "Ich spreche ein bisschen Deutsch.", sayFr: "Je parle un peu allemand. Très utile !", repeat: true },
          { sayDe: "Entschuldigung, sprechen Sie Englisch?", sayFr: "Excusez-moi, parlez-vous anglais ?", repeat: true },
          { sayDe: "Danke schön!", sayFr: "Merci beaucoup !", repeat: true },
          { sayDe: "Bitte. Gern geschehen.", sayFr: "De rien. Avec plaisir.", repeat: true }
        ]
      },
      exercises: [
        { type: "mcq", prompt: "« Je parle un peu allemand » =", choices: ["Ich spreche Deutsch.", "Ich spreche ein bisschen Deutsch.", "Ich bin Deutsch.", "Ich komme aus Deutsch."], answer: 1, explain: "ein bisschen = un peu." },
        { type: "mcq", prompt: "Pour dire « Excusez-moi » :", choices: ["Bitte", "Danke", "Entschuldigung", "Tschüss"], answer: 2, explain: "Entschuldigung = excusez-moi / pardon." },
        { type: "fill", prompt: "Complète : Ich ___ Französisch. (parler)", answer: "spreche", explain: "ich spreche = je parle." },
        { type: "translate", prompt: "Traduis en allemand : « Merci beaucoup ! »", answer: "Danke schön", explain: "Danke schön = merci beaucoup." },
        { type: "order", prompt: "Remets en ordre :", words: ["bisschen", "ein", "Deutsch.", "spreche", "Ich"], answer: "Ich spreche ein bisschen Deutsch.", explain: "Sujet + verbe + ein bisschen + langue." },
        { type: "mcq", prompt: "« Bitte » peut vouloir dire :", choices: ["Bonjour seulement", "S'il vous plaît / de rien", "Au revoir", "Je ne sais pas"], answer: 1, explain: "Bitte = s'il vous plaît, mais aussi « de rien / voilà » selon le contexte." }
      ],
      test: [
        { type: "mcq", prompt: "« Je parle français » :", choices: ["Ich spreche Französisch.", "Ich bin Französisch.", "Ich komme Französisch.", "Ich heiße Französisch."], answer: 0, explain: "sprechen = parler." },
        { type: "fill", prompt: "Complète : ___, sprechen Sie Englisch? (excusez-moi)", answer: "Entschuldigung", explain: "Entschuldigung = excusez-moi." },
        { type: "translate", prompt: "Traduis : « Oui, un peu. » (Ja, ...)", answer: "Ja ein bisschen", altAnswers: ["Ja, ein bisschen", "Ja, ein bisschen."], explain: "Ja, ein bisschen = Oui, un peu." },
        { type: "mcq", prompt: "Le mot allemand pour « merci » :", choices: ["Bitte", "Hallo", "Danke", "Nein"], answer: 2, explain: "Danke = merci." },
        { type: "order", prompt: "Remets en ordre :", words: ["Sie", "sprechen", "Deutsch?"], answer: "Sprechen Sie Deutsch?", altAnswers: ["Sprechen Sie Deutsch ?"], explain: "Question formelle : verbe + Sie + ... ?" }
      ]
    },

    /* ===================== JOUR 5 ===================== */
    {
      day: 5, level: "A1", week: 1,
      title: "L'alphabet et la prononciation",
      goal: "Épeler ton nom et prononcer les sons difficiles de l'allemand.",
      review: { prompt: "Rappel du Jour 4 : comment dire « Merci beaucoup » et « Excusez-moi » ?", answer: "Danke schön ! / Entschuldigung !" },
      grammar: {
        title: "Prononciation allemande : les sons importants",
        points: [
          { heading: "Les lettres spéciales : ä, ö, ü, ß", text: "L'allemand a 4 lettres en plus du français. Écoute-les bien : elles changent le sens des mots.",
            examples: [
              { de: "ä — wie spät? (è)", fr: "ä se prononce comme « è » (ex : spät = tard)" },
              { de: "ö — schön (eu)", fr: "ö se prononce comme « eu » (ex : schön = beau/joli)" },
              { de: "ü — fünf (u serré)", fr: "ü se prononce comme « u » français mais lèvres arrondies" },
              { de: "ß — Straße (ss)", fr: "ß = « ss » (double s). Straße = rue" },
              { de: "Übung macht den Meister.", fr: "L'entraînement fait le maître. (proverbe)" }
            ],
            warn: "Erreur fréquente : prononcer <strong>ü</strong> comme « ou » ou comme « i ». Non : c'est le « u » français (comme dans « tu ») mais bien marqué. <strong>schön</strong> ≠ <strong>schon</strong> (déjà).",
            tip: "Astuce : pour <strong>ü</strong>, dis « i » avec les lèvres en rond (comme pour siffler). Pour <strong>ö</strong>, dis « é » avec les lèvres en rond."
          },
          { heading: "Les sons ch, sch, sp, st, w, v, z", text: "Certains groupes de lettres se prononcent différemment du français.",
            examples: [
              { de: "ich (ch doux) / Bach (ch dur)", fr: "ch doux après e,i : 'ich'. ch dur après a,o,u : 'Bach'." },
              { de: "sch — Schule (ch)", fr: "sch se prononce « ch » comme dans « chat » (Schule = école)" },
              { de: "sp/st — sprechen, Straße (chp/cht)", fr: "En début de mot : sp = « chp », st = « cht »" },
              { de: "w — wohnen (v) / v — viel (f)", fr: "w se prononce « v ». v se prononce souvent « f »." },
              { de: "z — zwei (ts)", fr: "z se prononce « ts » (zwei = « tsvaï »)" }
            ],
            warn: "Erreur fréquente des francophones : lire <strong>w</strong> comme en français. Non ! En allemand <strong>w = v</strong>. « Willkommen » se prononce « vil-ko-men ».",
            tip: "Astuce : <strong>W</strong>ie = « vi » (comme) — le W allemand est ton V français."
          }
        ]
      },
      vocab: [
        { de: "buchstabieren", fr: "épeler", note: "verbe", phon: "boukh-chta-bi-ren" },
        { de: "der Buchstabe", fr: "la lettre (de l'alphabet)", note: "nom (masculin: der)", phon: "dèr boukh-chta-be" },
        { de: "Wie schreibt man das?", fr: "Comment ça s'écrit ?", note: "question utile", phon: "vi chraïbt man das" },
        { de: "die Straße", fr: "la rue", note: "ß = ss", phon: "di chtra-se" },
        { de: "schön", fr: "beau / joli / bien", note: "avec ö", phon: "chön" },
        { de: "die Übung", fr: "l'exercice", note: "avec ü", phon: "di u-boung" },
        { de: "der Name", fr: "le nom", note: "nom (masculin: der)", phon: "dèr nâ-me" },
        { de: "Bitte buchstabieren Sie.", fr: "Épelez, s'il vous plaît. (formel)", note: "phrase utile", phon: "bi-te boukh-chta-bi-ren zi" },
        { de: "Langsam, bitte.", fr: "Lentement, s'il vous plaît.", note: "phrase utile", phon: "lang-zam bi-te" },
        { de: "Wie bitte?", fr: "Pardon ? / Comment ?", note: "politesse", phon: "vi bi-te" }
      ],
      dialogue: {
        title: "Dialogue : épeler son nom",
        audioIntro: "Écoute. Amina s'inscrit à un cours et on lui demande d'épeler son nom.",
        lines: [
          { who: "Secrétaire", de: "Wie heißen Sie?", fr: "Comment vous appelez-vous ?" },
          { who: "Amina", de: "Ich heiße Amina Nguemo.", fr: "Je m'appelle Amina Nguemo." },
          { who: "Secrétaire", de: "Wie schreibt man das? Bitte buchstabieren Sie.", fr: "Comment ça s'écrit ? Épelez, s'il vous plaît." },
          { who: "Amina", de: "N — G — U — E — M — O.", fr: "N — G — U — E — M — O." },
          { who: "Secrétaire", de: "Danke schön.", fr: "Merci beaucoup." },
          { who: "Amina", de: "Bitte.", fr: "Je vous en prie." }
        ]
      },
      listen: {
        title: "Écoute et répète les sons",
        items: [
          { sayDe: "ä, ö, ü, ß", sayFr: "Les lettres spéciales : ä, ö, ü, eszett.", repeat: true },
          { sayDe: "schön, Straße, Übung", sayFr: "beau, rue, exercice. Écoute ö, ß, ü.", repeat: true },
          { sayDe: "Ich heiße Amina.", sayFr: "Répète et épelle ton prénom à voix haute.", repeat: true },
          { sayDe: "Wie schreibt man das?", sayFr: "Comment ça s'écrit ?", repeat: true },
          { sayDe: "Langsam, bitte.", sayFr: "Lentement, s'il vous plaît. Très utile !", repeat: true }
        ]
      },
      exercises: [
        { type: "mcq", prompt: "Comment se prononce le « w » allemand dans « wohnen » ?", choices: ["comme le w français", "comme « v »", "comme « f »", "on ne le prononce pas"], answer: 1, explain: "En allemand, w = son « v ». wohnen = « vo-nen »." },
        { type: "mcq", prompt: "Le « ß » dans « Straße » se prononce comme :", choices: ["b", "z", "ss", "ch"], answer: 2, explain: "ß = ss (double s). Straße = Strasse." },
        { type: "fill", prompt: "Complète : Wie ___ man das? (écrit)", answer: "schreibt", explain: "Wie schreibt man das? = Comment ça s'écrit ?" },
        { type: "mcq", prompt: "« Langsam, bitte » veut dire :", choices: ["Plus vite, s'il vous plaît", "Lentement, s'il vous plaît", "Répétez, merci", "Au revoir"], answer: 1, explain: "langsam = lentement. Très utile quand on débute !" },
        { type: "translate", prompt: "Traduis en allemand : « Pardon ? / Comment ? »", answer: "Wie bitte", explain: "Wie bitte? = Pardon ? (poli, pour faire répéter)." },
        { type: "match", prompt: "Associe le son allemand à sa prononciation :", pairs: [{a:"w (wohnen)",b:"son v"},{a:"z (zwei)",b:"son ts"},{a:"sch (Schule)",b:"son ch"},{a:"ß (Straße)",b:"son ss"}], explain: "Ces sons reviennent tout le temps. Écoute-les souvent." }
      ],
      test: [
        { type: "mcq", prompt: "« z » en allemand se prononce :", choices: ["z comme en français", "ts", "s", "j"], answer: 1, explain: "z = ts. zwei = « tsvaï »." },
        { type: "fill", prompt: "Complète : Bitte ___ Sie. (épelez)", answer: "buchstabieren", explain: "buchstabieren = épeler." },
        { type: "mcq", prompt: "Quelle phrase utilises-tu pour demander d'écrire lentement ?", choices: ["Guten Tag!", "Langsam, bitte.", "Ich heiße...", "Woher kommst du?"], answer: 1, explain: "Langsam, bitte = lentement, s'il vous plaît." },
        { type: "translate", prompt: "Traduis : « Comment ça s'écrit ? »", answer: "Wie schreibt man das", explain: "Wie schreibt man das?" },
        { type: "mcq", prompt: "Le mot « schön » contient le son :", choices: ["a", "o", "ö (eu)", "u"], answer: 2, explain: "ö se prononce comme « eu » en français." }
      ]
    },

    /* ===================== JOUR 6 ===================== */
    {
      day: 6, level: "A1", week: 1,
      title: "Au café : commander poliment",
      goal: "Commander une boisson/nourriture simplement et poliment (situation réelle en Allemagne).",
      review: { prompt: "Rappel du Jour 5 : comment demande-t-on « Lentement, s'il vous plaît » ?", answer: "Langsam, bitte." },
      grammar: {
        title: "Demander quelque chose poliment : « Ich möchte… »",
        points: [
          { heading: "Ich möchte… (je voudrais…)", text: "Pour commander ou demander poliment, utilise <strong>Ich möchte…</strong> (je voudrais…). C'est la formule la plus utile au café, au restaurant, à la gare.",
            examples: [
              { de: "Ich möchte einen Kaffee, bitte.", fr: "Je voudrais un café, s'il vous plaît." },
              { de: "Ich möchte ein Wasser, bitte.", fr: "Je voudrais une eau, s'il vous plaît." },
              { de: "Ich möchte ein Brot, bitte.", fr: "Je voudrais un pain, s'il vous plaît." },
              { de: "Was möchten Sie?", fr: "Que désirez-vous ? (formel)" },
              { de: "Ich möchte zahlen, bitte.", fr: "Je voudrais payer, s'il vous plaît." }
            ],
            warn: "Erreur fréquente : oublier « bitte » (politesse) ou utiliser « Ich will » (je veux) qui sonne trop direct/impoli. Préfère <strong>Ich möchte</strong>.",
            tip: "Astuce : formule magique = <strong>Ich möchte + … + bitte.</strong> Ça marche partout."
          },
          { heading: "Mots utiles au café / magasin", text: "Quelques noms courants. En allemand, tous les noms commencent par une majuscule.",
            examples: [
              { de: "der Kaffee / der Tee", fr: "le café / le thé" },
              { de: "das Wasser / die Milch", fr: "l'eau / le lait" },
              { de: "das Brot", fr: "le pain" },
              { de: "die Rechnung", fr: "l'addition / la facture" },
              { de: "Das ist lecker.", fr: "C'est bon / délicieux." }
            ],
            warn: "Erreur fréquente : oublier la majuscule aux noms en allemand. En allemand, <strong>tous les noms</strong> prennent une majuscule : Kaffee, Wasser, Brot.",
            tip: "Astuce : vois un nom = mets une majuscule. C'est une règle qui aide aussi à lire."
          }
        ]
      },
      vocab: [
        { de: "Ich möchte…", fr: "Je voudrais…", note: "formule polie", phon: "ich möch-te" },
        { de: "der Kaffee", fr: "le café", note: "masculin (der)", phon: "dèr ka-fé" },
        { de: "der Tee", fr: "le thé", note: "masculin (der)", phon: "dèr té" },
        { de: "das Wasser", fr: "l'eau", note: "neutre (das)", phon: "das va-ser" },
        { de: "die Milch", fr: "le lait", note: "féminin (die)", phon: "di milch" },
        { de: "das Brot", fr: "le pain", note: "neutre (das)", phon: "das brôte" },
        { de: "zahlen", fr: "payer", note: "verbe", phon: "tsâ-len" },
        { de: "die Rechnung", fr: "l'addition / la facture", note: "féminin (die)", phon: "di réch-noung" },
        { de: "Was möchten Sie?", fr: "Que désirez-vous ?", note: "question polie", phon: "vas möch-ten zi" },
        { de: "lecker", fr: "délicieux / bon", note: "adjectif", phon: "lè-ker" }
      ],
      dialogue: {
        title: "Dialogue : au café",
        audioIntro: "Écoute. Amina commande au café en Allemagne.",
        lines: [
          { who: "Serveur", de: "Guten Tag! Was möchten Sie?", fr: "Bonjour ! Que désirez-vous ?" },
          { who: "Amina", de: "Ich möchte einen Kaffee, bitte.", fr: "Je voudrais un café, s'il vous plaît." },
          { who: "Serveur", de: "Ja. Sonst noch etwas?", fr: "Oui. Autre chose ?" },
          { who: "Amina", de: "Nein, danke. Ich möchte zahlen, bitte.", fr: "Non, merci. Je voudrais payer, s'il vous plaît." },
          { who: "Serveur", de: "Das macht drei Euro.", fr: "Ça fait trois euros." },
          { who: "Amina", de: "Bitte schön. Danke!", fr: "Voilà. Merci !" }
        ]
      },
      listen: {
        title: "Écoute et répète",
        items: [
          { sayDe: "Ich möchte einen Kaffee, bitte.", sayFr: "Je voudrais un café, s'il vous plaît.", repeat: true },
          { sayDe: "Ich möchte ein Wasser, bitte.", sayFr: "Je voudrais une eau, s'il vous plaît.", repeat: true },
          { sayDe: "Was möchten Sie?", sayFr: "Que désirez-vous ?", repeat: true },
          { sayDe: "Ich möchte zahlen, bitte.", sayFr: "Je voudrais payer, s'il vous plaît.", repeat: true },
          { sayDe: "Danke schön. Tschüss!", sayFr: "Merci beaucoup. Au revoir !", repeat: true }
        ]
      },
      exercises: [
        { type: "mcq", prompt: "Tu veux commander poliment. Tu dis :", choices: ["Ich will Kaffee.", "Ich möchte einen Kaffee, bitte.", "Kaffee!", "Ich bin Kaffee."], answer: 1, explain: "Ich möchte… bitte = je voudrais… s'il vous plaît (poli)." },
        { type: "mcq", prompt: "« die Rechnung » veut dire :", choices: ["le café", "la rue", "l'addition / la facture", "le merci"], answer: 2, explain: "die Rechnung = l'addition / la facture." },
        { type: "fill", prompt: "Complète : Ich möchte ___, bitte. (payer)", answer: "zahlen", explain: "zahlen = payer." },
        { type: "translate", prompt: "Traduis en allemand : « Je voudrais une eau, s'il vous plaît. »", answer: "Ich möchte ein Wasser bitte", altAnswers:["Ich möchte ein Wasser, bitte.","Ich moechte ein Wasser, bitte."], explain: "Ich möchte ein Wasser, bitte." },
        { type: "order", prompt: "Remets en ordre :", words: ["Kaffee,", "einen", "möchte", "Ich", "bitte."], answer: "Ich möchte einen Kaffee, bitte.", explain: "Ich möchte + chose + bitte." },
        { type: "mcq", prompt: "En allemand, les noms (Kaffee, Wasser, Brot) commencent par :", choices: ["une minuscule", "une majuscule", "un chiffre", "ça dépend"], answer: 1, explain: "Règle importante : TOUS les noms ont une majuscule en allemand." }
      ],
      test: [
        { type: "mcq", prompt: "« Je voudrais un thé, s'il vous plaît » :", choices: ["Ich möchte einen Tee, bitte.", "Ich bin ein Tee.", "Ich spreche Tee.", "Tee, danke."], answer: 0, explain: "Ich möchte einen Tee, bitte." },
        { type: "fill", prompt: "Complète : Ich ___ ein Wasser, bitte. (voudrais)", answer: "möchte", altAnswers:["moechte"], explain: "Ich möchte = je voudrais." },
        { type: "translate", prompt: "Traduis : « L'addition, s'il vous plaît. » (utilise Ich möchte)", answer: "Ich möchte die Rechnung bitte", altAnswers:["Ich möchte die Rechnung, bitte.","Ich moechte die Rechnung, bitte."], explain: "Ich möchte die Rechnung, bitte." },
        { type: "mcq", prompt: "« lecker » veut dire :", choices: ["lentement", "délicieux", "cher", "fatigué"], answer: 1, explain: "lecker = délicieux / bon." },
        { type: "mcq", prompt: "Quelle phrase est la plus polie ?", choices: ["Ich will Wasser.", "Wasser!", "Ich möchte ein Wasser, bitte.", "Gib Wasser."], answer: 2, explain: "Ich möchte… bitte est poli. « Ich will » est trop direct." }
      ]
    },
    /* ===================== JOUR 7 : REVISION + TEST ===================== */
    {
      day: 7, level: "A1", week: 1,
      title: "Révision de la semaine + test",
      isReview: true,
      goal: "Réviser les jours 1 à 6 et vérifier ce que tu as retenu.",
      review: { prompt: "Rappel : dis-moi 3 phrases que tu sais déjà dire (saluer, ton origine, commander).", answer: "Guten Tag ! / Ich komme aus Kamerun. / Ich möchte einen Kaffee, bitte." },
      grammar: {
        title: "Révision express de la semaine",
        points: [
          { heading: "Les phrases que tu connais maintenant", text: "En 6 jours, tu as déjà de quoi tenir une conversation simple. Relis ces phrases à voix haute.",
            examples: [
              { de: "Guten Tag! Ich heiße Amina.", fr: "Bonjour ! Je m'appelle Amina." },
              { de: "Ich bin aus Kamerun. Ich wohne in Douala.", fr: "Je viens du Cameroun. J'habite à Douala." },
              { de: "Ich bin 22 Jahre alt.", fr: "J'ai 22 ans." },
              { de: "Ich spreche Französisch und ein bisschen Deutsch.", fr: "Je parle français et un peu allemand." },
              { de: "Ich möchte einen Kaffee, bitte.", fr: "Je voudrais un café, s'il vous plaît." }
            ],
            warn: "Erreurs à surveiller : « Gute Nacht » = bonne nuit (pas bonjour), « Ich bin 20 Jahre alt » (pas « ich habe »), et la majuscule aux noms (Kaffee, Deutschland).",
            tip: "Astuce : choisis 3 phrases et dis-les à voix haute 5 fois aujourd'hui. C'est comme ça qu'on les garde."
          },
          { heading: "Prononciation à retenir", text: "Les sons vus au Jour 5 : ä (è), ö (eu), ü (u arrondi), ß (ss), w (v), z (ts), ch (doux/dur).",
            examples: [
              { de: "schön", fr: "joli (ö = eu)" },
              { de: "Straße", fr: "rue (ß = ss)" },
              { de: "fünf", fr: "cinq (ü = u arrondi)" },
              { de: "wohnen", fr: "habiter (w = v)" },
              { de: "zwei", fr: "deux (z = ts)" }
            ],
            warn: "Erreur fréquente : lire « w » comme en français. En allemand : <strong>w = v</strong>.",
            tip: "Astuce : écoute le prof et répète après lui, même si ça sonne bizarre au début."
          }
        ]
      },
      vocab: [
        { de: "Guten Tag", fr: "bonjour", note: "salutation", phon: "gou-ten tâk" },
        { de: "Ich heiße…", fr: "je m'appelle…", note: "présentation", phon: "ich haï-se" },
        { de: "ich bin / du bist / Sie sind", fr: "je suis / tu es / vous êtes", note: "sein", phon: "ich bin / dou bist / zi zint" },
        { de: "aus / in", fr: "de (origine) / à, en (lieu)", note: "prépositions", phon: "aouss / in" },
        { de: "Wie alt bist du?", fr: "Quel âge as-tu ?", note: "question", phon: "vi alt bist dou" },
        { de: "Ich bin … Jahre alt.", fr: "J'ai … ans.", note: "âge", phon: "ich bin ... yâ-re alt" },
        { de: "ein bisschen", fr: "un peu", note: "expression", phon: "aïn bis-chen" },
        { de: "Bitte / Danke schön", fr: "S'il vous plaît / Merci beaucoup", note: "politesse", phon: "bi-te / dan-ke chön" },
        { de: "Entschuldigung", fr: "Excusez-moi / Pardon", note: "politesse", phon: "ent-choul-di-goung" },
        { de: "Ich möchte…, bitte.", fr: "Je voudrais…, s'il vous plaît.", note: "commande", phon: "ich möch-te ... bi-te" },
        { de: "die Straße", fr: "la rue", note: "prononciation", phon: "di chtra-se" },
        { de: "schön", fr: "joli / bien", note: "prononciation", phon: "chön" }
      ],
      dialogue: {
        title: "Dialogue de révision : une petite conversation complète",
        audioIntro: "Écoute tout le dialogue. Tu connais maintenant toutes ces phrases. Répète après le prof.",
        lines: [
          { who: "Amina", de: "Guten Tag! Ich heiße Amina.", fr: "Bonjour ! Je m'appelle Amina." },
          { who: "Ben", de: "Hallo Amina! Woher kommst du?", fr: "Salut Amina ! D'où viens-tu ?" },
          { who: "Amina", de: "Ich komme aus Kamerun. Ich wohne in Douala. Und du?", fr: "Je viens du Cameroun. J'habite à Douala. Et toi ?" },
          { who: "Ben", de: "Ich bin aus Deutschland. Wie alt bist du?", fr: "Je suis d'Allemagne. Quel âge as-tu ?" },
          { who: "Amina", de: "Ich bin 22 Jahre alt. Ich spreche ein bisschen Deutsch.", fr: "J'ai 22 ans. Je parle un peu allemand." },
          { who: "Ben", de: "Sehr gut! Möchtest du einen Kaffee?", fr: "Très bien ! Tu veux un café ?" },
          { who: "Amina", de: "Ja, ich möchte einen Kaffee, bitte. Danke schön!", fr: "Oui, je voudrais un café, s'il vous plaît. Merci beaucoup !" }
        ]
      },
      listen: {
        title: "Écoute et répète : les phrases de la semaine",
        items: [
          { sayDe: "Guten Tag! Ich heiße Amina.", sayFr: "Bonjour ! Je m'appelle Amina.", repeat: true },
          { sayDe: "Ich komme aus Kamerun.", sayFr: "Je viens du Cameroun.", repeat: true },
          { sayDe: "Ich bin 22 Jahre alt.", sayFr: "J'ai 22 ans. Dis ton âge.", repeat: true },
          { sayDe: "Ich spreche ein bisschen Deutsch.", sayFr: "Je parle un peu allemand.", repeat: true },
          { sayDe: "Ich möchte einen Kaffee, bitte.", sayFr: "Je voudrais un café, s'il vous plaît.", repeat: true }
        ]
      },
      exercises: [
        { type: "mcq", prompt: "Révision : « Je suis » =", choices: ["Ich heiße", "Ich bin", "Ich möchte", "Ich wohne"], answer: 1, explain: "Ich bin = je suis." },
        { type: "mcq", prompt: "« J'ai 22 ans » en allemand :", choices: ["Ich habe 22 Jahre.", "Ich bin 22 Jahre alt.", "Ich bin 22 alt Jahre.", "Ich heiße 22."], answer: 1, explain: "En allemand : Ich bin … Jahre alt (être, pas avoir)." },
        { type: "fill", prompt: "Complète : Ich ___ aus Kamerun. (viens)", answer: "komme", explain: "Ich komme aus… = Je viens de…" },
        { type: "translate", prompt: "Traduis en allemand : « Je parle un peu allemand. »", answer: "Ich spreche ein bisschen Deutsch", explain: "Ich spreche ein bisschen Deutsch." },
        { type: "order", prompt: "Remets en ordre :", words: ["bitte.", "Kaffee,", "Ich", "einen", "möchte"], answer: "Ich möchte einen Kaffee, bitte.", explain: "Formule polie complète." },
        { type: "mcq", prompt: "« Danke schön » veut dire :", choices: ["Au revoir", "Merci beaucoup", "Bonjour", "S'il vous plaît"], answer: 1, explain: "Danke schön = merci beaucoup." }
      ],
      test: [
        { type: "mcq", prompt: "Saluer le matin :", choices: ["Gute Nacht", "Guten Morgen", "Tschüss", "Bitte"], answer: 1, explain: "Guten Morgen = bonjour le matin." },
        { type: "fill", prompt: "Ich ___ in Douala. (j'habite)", answer: "wohne", explain: "wohnen = habiter." },
        { type: "mcq", prompt: "« wohnen » veut dire :", choices: ["venir", "habiter", "parler", "payer"], answer: 1, explain: "wohnen = habiter." },
        { type: "translate", prompt: "Traduis : « Excusez-moi, s'il vous plaît. » (poli)", answer: "Entschuldigung bitte", altAnswers:["Entschuldigung, bitte.","Entschuldigung, bitte"], explain: "Entschuldigung, bitte." },
        { type: "mcq", prompt: "Pour dire « Au revoir » (informel), tu dis :", choices: ["Guten Abend", "Tschüss", "Guten Tag", "Hallo"], answer: 1, explain: "Tschüss = au revoir / salut (informel)." },
        { type: "order", prompt: "Remets en ordre :", words: ["Deutsch.", " ein", "bisschen", "spreche", "Ich"], answer: "Ich spreche ein bisschen Deutsch.", explain: "Phrase très utile pour être poli avec un germanophone." },
        { type: "mcq", prompt: "« die Rechnung, bitte » =", choices: ["l'addition, s'il vous plaît", "le café, merci", "la rue, pardon", "l'eau, s'il vous plaît"], answer: 0, explain: "die Rechnung = l'addition / la facture." },
        { type: "mcq", prompt: "Le « w » de « wohnen » se prononce :", choices: ["v", "w", "f", "b"], answer: 0, explain: "w = v en allemand." },
        { type: "fill", prompt: "Complète : Wie ___ bist du? (comment t'appelles-tu ?)", answer: "heißt", altAnswers:["heisst"], explain: "Wie heißt du? = Comment tu t'appelles ?" },
        { type: "translate", prompt: "Traduis : « Je voudrais un café, s'il vous plaît. »", answer: "Ich möchte einen Kaffee bitte", altAnswers:["Ich möchte einen Kaffee, bitte.","Ich moechte einen Kaffee, bitte."], explain: "Bravo ! Tu as fini la première semaine." }
      ]
    }
  ]
}

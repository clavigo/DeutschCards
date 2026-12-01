import { Deck } from "../types";

export const INITIAL_DECKS: Deck[] = [
  {
    id: "public_verbs_prep",
    title: "Verben mit Präpositionen",
    description:
      "Die wichtigsten deutschen Verben mit den dazugehörigen Präpositionen und Fällen (A2–B1)",
    icon: "⚡",
    type: "grammar",
    category: "Grammatik",
    isPublic: true,
    isPinned: false,
    createdAt: Date.now() - 1000000,
    updatedAt: Date.now() - 1000000,
    cards: [
      {
        id: "vp_1",
        german: "warten",
        translation: {
          uk: "чекати",
          en: "to wait",
        },
        preposition: "auf (+Akk)",
        exampleGerman: "Ich warte auf den Bus.",
        exampleTranslation: {
          uk: "Я чекаю на автобус.",
          en: "I am waiting for the bus.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (auf wen/was?)",
        },
      },
      {
        id: "vp_2",
        german: "denken",
        translation: {
          uk: "думати",
          en: "to think",
        },
        preposition: "an (+Akk)",
        exampleGerman: "Denkst du an die Zukunft?",
        exampleTranslation: {
          uk: "Ти думаєш про майбутнє?",
          en: "Are you thinking about the future?",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (an wen/was?)",
        },
      },
      {
        id: "vp_3",
        german: "sich interessieren",
        translation: {
          uk: "цікавитися",
          en: "to be interested (in)",
        },
        preposition: "für (+Akk)",
        exampleGerman: "Er interessiert sich für deutsche Kultur.",
        exampleTranslation: {
          uk: "Він цікавиться німецькою культурою.",
          en: "He is interested in German culture.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (für wen/was?)",
        },
      },
      {
        id: "vp_4",
        german: "träumen",
        translation: {
          uk: "мріяти",
          en: "to dream",
        },
        preposition: "von (+Dat)",
        exampleGerman: "Sie träumt von einer großen Reise.",
        exampleTranslation: {
          uk: "Вона мріє про велику подорож.",
          en: "She dreams of a big trip.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (von wem/was?)",
        },
      },
      {
        id: "vp_5",
        german: "sprechen",
        translation: {
          uk: "говорити",
          en: "to speak / talk",
        },
        preposition: "mit (+Dat) / über (+Akk)",
        exampleGerman: "Wir sprechen mit dem Lehrer über die Aufgaben.",
        exampleTranslation: {
          uk: "Ми говоримо з учителем про завдання.",
          en: "We are talking with the teacher about the tasks.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "mit + Dativ (з ким), über + Akkusativ (про що)",
          en: "mit + Dative (with whom), über + Accusative (about what)",
          de: "mit + Dativ (Person), über + Akkusativ (Thema)",
        },
      },
      {
        id: "vp_6",
        german: "sich freuen",
        translation: {
          uk: "радіти (майбутньому)",
          en: "to look forward to",
        },
        preposition: "auf (+Akk)",
        exampleGerman: "Wir freuen uns auf die Ferien.",
        exampleTranslation: {
          uk: "Ми радіємо майбутнім канікулам.",
          en: "We are looking forward to the holidays.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "auf = радіти тому, що має статися в майбутньому",
          en: "auf = looking forward to something in the future",
          de: "auf = für etwas in der Zukunft",
        },
      },
      {
        id: "vp_7",
        german: "sich freuen",
        translation: {
          uk: "радіти (теперішньому / подарунку)",
          en: "to be happy about (present/past)",
        },
        preposition: "über (+Akk)",
        exampleGerman: "Ich freue mich über dein Geschenk.",
        exampleTranslation: {
          uk: "Я радію твоєму подарунку.",
          en: "I am happy about your gift.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "über = радіти тому, що вже є або відбулося",
          en: "über = happy about something present or already received",
          de: "über = für etwas in der Gegenwart oder Vergangenheit",
        },
      },
      {
        id: "vp_8",
        german: "abhängen",
        translation: {
          uk: "залежати",
          en: "to depend",
        },
        preposition: "von (+Dat)",
        exampleGerman: "Das hängt vom Wetter ab.",
        exampleTranslation: {
          uk: "Це залежить від погоди.",
          en: "That depends on the weather.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (von wem/was?)",
        },
      },
      {
        id: "vp_9",
        german: "bitten",
        translation: {
          uk: "просити",
          en: "to ask / request",
        },
        preposition: "um (+Akk)",
        exampleGerman: "Er bittet um Verzeihung.",
        exampleTranslation: {
          uk: "Він просить вибачення.",
          en: "He is asking for forgiveness.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (um wen/was?)",
        },
      },
      {
        id: "vp_10",
        german: "sich kümmern",
        translation: {
          uk: "піклуватися / дбати",
          en: "to take care of",
        },
        preposition: "um (+Akk)",
        exampleGerman: "Sie kümmert sich um ihre kleine Schwester.",
        exampleTranslation: {
          uk: "Вона піклується про свою молодшу сестру.",
          en: "She takes care of her little sister.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (um wen/was?)",
        },
      },
      {
        id: "vp_11",
        german: "teilnehmen",
        translation: {
          uk: "брати участь",
          en: "to participate / take part",
        },
        preposition: "an (+Dat)",
        exampleGerman: "Möchtest du an dem Sprachkurs teilnehmen?",
        exampleTranslation: {
          uk: "Ти хочеш взяти участь у мовному курсі?",
          en: "Would you like to participate in the language course?",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (an wem/was?)",
        },
      },
      {
        id: "vp_12",
        german: "gratulieren",
        translation: {
          uk: "вітати",
          en: "to congratulate",
        },
        preposition: "zu (+Dat)",
        exampleGerman: "Ich gratuliere dir zum Geburtstag!",
        exampleTranslation: {
          uk: "Вітаю тебе з днем народження!",
          en: "I congratulate you on your birthday!",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "jemandem (Dativ) zu etwas (Dativ)",
        },
      },
      {
        id: "vp_13",
        german: "sich verlieben",
        translation: {
          uk: "закохуватися",
          en: "to fall in love",
        },
        preposition: "in (+Akk)",
        exampleGerman: "Er hat sich in sie verliebt.",
        exampleTranslation: {
          uk: "Він закохався в неї.",
          en: "He fell in love with her.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (in wen/was?)",
        },
      },
      {
        id: "vp_14",
        german: "beginnen",
        translation: {
          uk: "починати",
          en: "to begin / start",
        },
        preposition: "mit (+Dat)",
        exampleGerman: "Wir beginnen mit der Übung.",
        exampleTranslation: {
          uk: "Ми починаємо з вправи.",
          en: "We start with the exercise.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (mit wem/was?)",
        },
      },
      {
        id: "vp_15",
        german: "arbeiten",
        translation: {
          uk: "працювати",
          en: "to work",
        },
        preposition: "als (+Nom) / bei (+Dat) / für (+Akk)",
        exampleGerman: "Er arbeitet bei Siemens als Ingenieur.",
        exampleTranslation: {
          uk: "Він працює в Siemens інженером.",
          en: "He works at Siemens as an engineer.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "bei + Dativ (у компанії), als + Nominativ (ким), für + Akkusativ (на кого)",
          en: "bei + Dative (company), als + Nominative (role), für + Accusative (for whom)",
          de: "bei + Dativ (Firma), als + Nominativ (Beruf), für + Akkusativ",
        },
      },
      {
        id: "vp_16",
        german: "sich bewerben",
        translation: {
          uk: "подавати заявку (на посаду / у компанію)",
          en: "to apply for",
        },
        preposition: "um (+Akk) / bei (+Dat)",
        exampleGerman: "Sie bewirbt sich bei der Firma um die Stelle.",
        exampleTranslation: {
          uk: "Вона подає заяву в компанію на цю посаду.",
          en: "She is applying to the company for the position.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "um + Akkusativ (на що), bei + Dativ (у яку компанію)",
          en: "um + Accusative (for what), bei + Dative (at/to company)",
          de: "um + Akkusativ (Stelle), bei + Dativ (Firma)",
        },
      },
      {
        id: "vp_17",
        german: "sich vorbereiten",
        translation: {
          uk: "готуватися",
          en: "to prepare for",
        },
        preposition: "auf (+Akk)",
        exampleGerman: "Wir bereiten uns auf die Prüfung vor.",
        exampleTranslation: {
          uk: "Ми готуємося до іспиту.",
          en: "We are preparing for the exam.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (auf wen/was?)",
        },
      },
      {
        id: "vp_18",
        german: "sich erholen",
        translation: {
          uk: "відпочивати / відновлюватися",
          en: "to recover / rest from",
        },
        preposition: "von (+Dat)",
        exampleGerman: "Er erholt sich vom Stress.",
        exampleTranslation: {
          uk: "Він відновлюється після стресу.",
          en: "He is recovering from stress.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (von wem/was?)",
        },
      },
      {
        id: "vp_19",
        german: "lachen",
        translation: {
          uk: "сміятися",
          en: "to laugh at / about",
        },
        preposition: "über (+Akk)",
        exampleGerman: "Alle lachen über den Witz.",
        exampleTranslation: {
          uk: "Усі сміються з жарту.",
          en: "Everyone is laughing at the joke.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (über wen/was?)",
        },
      },
      {
        id: "vp_20",
        german: "zufrieden sein",
        translation: {
          uk: "бути задоволеним",
          en: "to be satisfied / happy with",
        },
        preposition: "mit (+Dat)",
        exampleGerman: "Ich bin mit dem Ergebnis zufrieden.",
        exampleTranslation: {
          uk: "Я задоволений результатом.",
          en: "I am satisfied with the result.",
        },
        partOfSpeech: "phrase",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (mit wem/was?)",
        },
      },
      {
        id: "vp_21",
        german: "wütend sein",
        translation: {
          uk: "бути розлюченим",
          en: "to be angry at / about",
        },
        preposition: "auf (+Akk) / über (+Akk)",
        exampleGerman: "Er ist wütend auf seinen Bruder.",
        exampleTranslation: {
          uk: "Він розлючений на свого брата.",
          en: "He is angry at his brother.",
        },
        partOfSpeech: "phrase",
        notes: {
          uk: "auf + Akkusativ (на когось), über + Akkusativ (через щось)",
          en: "auf + Accusative (at someone), über + Accusative (about something)",
          de: "auf + Akkusativ (Person), über + Akkusativ (Situation)",
        },
      },
      {
        id: "vp_22",
        german: "beneiden",
        translation: {
          uk: "заздрити",
          en: "to envy for",
        },
        preposition: "um (+Akk)",
        exampleGerman: "Ich beneide dich um deinen Erfolg.",
        exampleTranslation: {
          uk: "Я заздрю твоєму успіху.",
          en: "I envy you for your success.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (um wen/was?)",
        },
      },
      {
        id: "vp_23",
        german: "sich amüsieren",
        translation: {
          uk: "розважатися / веселитися",
          en: "to have fun / be amused by",
        },
        preposition: "über (+Akk)",
        exampleGerman: "Wir amüsieren uns über den Film.",
        exampleTranslation: {
          uk: "Ми веселимося від фільму.",
          en: "We are amused by the movie.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (über wen/was?)",
        },
      },
      {
        id: "vp_24",
        german: "sich streiten",
        translation: {
          uk: "сваритися",
          en: "to argue / fight about / with",
        },
        preposition: "über (+Akk) / mit (+Dat)",
        exampleGerman: "Sie streiten sich über Kleinigkeiten.",
        exampleTranslation: {
          uk: "Вони сваряться через дрібниці.",
          en: "They argue about little things.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "über + Akkusativ (через що), mit + Dativ (з ким)",
          en: "über + Accusative (about what), mit + Dative (with whom)",
          de: "über + Akkusativ (Thema), mit + Dativ (Person)",
        },
      },
      {
        id: "vp_25",
        german: "sich aufregen",
        translation: {
          uk: "хвилюватися / дратуватися",
          en: "to get upset / agitated about",
        },
        preposition: "über (+Akk)",
        exampleGerman: "Reg dich nicht über ihn auf!",
        exampleTranslation: {
          uk: "Не нервуй через нього!",
          en: "Don't get upset about him!",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (über wen/was?)",
        },
      },
      {
        id: "vp_26",
        german: "Spaß haben",
        translation: {
          uk: "отримувати задоволення",
          en: "to have fun with / enjoy",
        },
        preposition: "an (+Dat)",
        exampleGerman: "Die Kinder haben Spaß am Lernen.",
        exampleTranslation: {
          uk: "Діти отримують задоволення від навчання.",
          en: "The kids are having fun learning.",
        },
        partOfSpeech: "phrase",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (an wem/was?)",
        },
      },
      {
        id: "vp_27",
        german: "Mitleid haben",
        translation: {
          uk: "жаліти / мати співчуття",
          en: "to feel pity / sympathy for",
        },
        preposition: "mit (+Dat)",
        exampleGerman: "Er hat Mitleid mit dem armen Hund.",
        exampleTranslation: {
          uk: "Він співчуває бідному собаці.",
          en: "He feels pity for the poor dog.",
        },
        partOfSpeech: "phrase",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (mit wem/was?)",
        },
      },
      {
        id: "vp_28",
        german: "glücklich sein",
        translation: {
          uk: "бути щасливим",
          en: "to be happy about / with",
        },
        preposition: "über (+Akk) / mit (+Dat)",
        exampleGerman: "Sie ist glücklich über die gute Note.",
        exampleTranslation: {
          uk: "Вона щаслива через гарну оцінку.",
          en: "She is happy about the good grade.",
        },
        partOfSpeech: "phrase",
        notes: {
          uk: "über + Akkusativ (через щось), mit + Dativ (із чимось)",
          en: "über + Accusative (about what), mit + Dative (with what)",
          de: "über + Akkusativ / mit + Dativ",
        },
      },
      {
        id: "vp_29",
        german: "sich ärgern",
        translation: {
          uk: "злитися / дратуватися",
          en: "to get angry about",
        },
        preposition: "über (+Akk)",
        exampleGerman: "Ich ärgere mich über den Stau.",
        exampleTranslation: {
          uk: "Я злюся через затор.",
          en: "I am annoyed about the traffic jam.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (über wen/was?)",
        },
      },
      {
        id: "vp_30",
        german: "sich ekeln",
        translation: {
          uk: "відчувати огиду / гидувати",
          en: "to be disgusted by",
        },
        preposition: "vor (+Dat)",
        exampleGerman: "Sie ekelt sich vor Spinnen.",
        exampleTranslation: {
          uk: "Вона гидує павуками.",
          en: "She is disgusted by spiders.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (vor wem/was?)",
        },
      },
      {
        id: "vp_31",
        german: "überrascht sein",
        translation: {
          uk: "бути здивованим",
          en: "to be surprised by / about",
        },
        preposition: "über (+Akk)",
        exampleGerman: "Wir waren überrascht über seinen Besuch.",
        exampleTranslation: {
          uk: "Ми були здивовані його візитом.",
          en: "We were surprised by his visit.",
        },
        partOfSpeech: "phrase",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (über wen/was?)",
        },
      },
      {
        id: "vp_32",
        german: "staunen",
        translation: {
          uk: "дивуватися / захоплюватися",
          en: "to be astonished / amazed at",
        },
        preposition: "über (+Akk)",
        exampleGerman: "Alle staunen über seine Leistung.",
        exampleTranslation: {
          uk: "Усі дивуються його досягненню.",
          en: "Everyone is amazed at his achievement.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (über wen/was?)",
        },
      },
      {
        id: "vp_33",
        german: "stolz sein",
        translation: {
          uk: "пишатися",
          en: "to be proud of",
        },
        preposition: "auf (+Akk)",
        exampleGerman: "Die Eltern sind stolz auf ihr Kind.",
        exampleTranslation: {
          uk: "Батьки пишаються своєю дитиною.",
          en: "The parents are proud of their child.",
        },
        partOfSpeech: "phrase",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (auf wen/was?)",
        },
      },
      {
        id: "vp_34",
        german: "sich begeistern",
        translation: {
          uk: "захоплюватися",
          en: "to be enthusiastic about",
        },
        preposition: "für (+Akk)",
        exampleGerman: "Er begeistert sich für Fotografie.",
        exampleTranslation: {
          uk: "Він захоплюється фотографією.",
          en: "He is passionate about photography.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (für wen/was?)",
        },
      },
      {
        id: "vp_35",
        german: "hoffen",
        translation: {
          uk: "сподіватися",
          en: "to hope for",
        },
        preposition: "auf (+Akk)",
        exampleGerman: "Wir hoffen auf besseres Wetter.",
        exampleTranslation: {
          uk: "Ми сподіваємося на кращу погоду.",
          en: "We hope for better weather.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (auf wen/was?)",
        },
      },
      {
        id: "vp_36",
        german: "sich fürchten",
        translation: {
          uk: "боятися",
          en: "to be afraid of",
        },
        preposition: "vor (+Dat)",
        exampleGerman: "Er fürchtet sich vor der Dunkelheit.",
        exampleTranslation: {
          uk: "Він боїться темряви.",
          en: "He is afraid of the dark.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (vor wem/was?)",
        },
      },
      {
        id: "vp_37",
        german: "enttäuscht sein",
        translation: {
          uk: "бути розчарованим",
          en: "to be disappointed with / by",
        },
        preposition: "von (+Dat)",
        exampleGerman: "Ich bin enttäuscht von diesem Film.",
        exampleTranslation: {
          uk: "Я розчарований цим фільмом.",
          en: "I am disappointed with this movie.",
        },
        partOfSpeech: "phrase",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (von wem/was?)",
        },
      },
      {
        id: "vp_38",
        german: "sich sehnen",
        translation: {
          uk: "сумувати / тужити за",
          en: "to long for / yearn for",
        },
        preposition: "nach (+Dat)",
        exampleGerman: "Sie sehnt sich nach Ruhe.",
        exampleTranslation: {
          uk: "Вона прагне спокою.",
          en: "She longs for peace and quiet.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (nach wem/was?)",
        },
      },
      {
        id: "vp_39",
        german: "schwärmen",
        translation: {
          uk: "захоплюватися / марити чимось",
          en: "to rave about / adore",
        },
        preposition: "für (+Akk)",
        exampleGerman: "Sie schwärmt für klassische Musik.",
        exampleTranslation: {
          uk: "Вона в захваті від класичної музики.",
          en: "She raves about classical music.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (für wen/was?)",
        },
      },
      {
        id: "vp_40",
        german: "sich Sorgen machen",
        translation: {
          uk: "хвилюватися / турбуватися",
          en: "to worry about",
        },
        preposition: "um (+Akk)",
        exampleGerman: "Die Mutter macht sich Sorgen um ihre Kinder.",
        exampleTranslation: {
          uk: "Мати хвилюється за своїх дітей.",
          en: "The mother worries about her children.",
        },
        partOfSpeech: "phrase",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (um wen/was?)",
        },
      },
      {
        id: "vp_41",
        german: "traurig sein",
        translation: {
          uk: "бути сумним",
          en: "to be sad about",
        },
        preposition: "über (+Akk)",
        exampleGerman: "Er ist traurig über den Abschied.",
        exampleTranslation: {
          uk: "Він засмучений через прощання.",
          en: "He is sad about the farewell.",
        },
        partOfSpeech: "phrase",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (über wen/was?)",
        },
      },
      {
        id: "vp_42",
        german: "anfangen",
        translation: {
          uk: "починати",
          en: "to start / begin",
        },
        preposition: "mit (+Dat)",
        exampleGerman: "Ich fange gleich mit der Arbeit an.",
        exampleTranslation: {
          uk: "Я зараз почну з роботи.",
          en: "I'll start with the work right away.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Відокремлюваний префікс; вимагає Давального відмінка (Dativ)",
          en: "Separable prefix; requires Dative case (Dativ)",
          de: "Trennbares Verb; immer mit Dativ (mit wem/was?)",
        },
      },
      {
        id: "vp_43",
        german: "anrufen",
        translation: {
          uk: "телефонувати (комусь / кудись)",
          en: "to call / phone",
        },
        preposition: "bei (+Dat)",
        exampleGerman: "Frau Meiser ruft bei der Autofirma an.",
        exampleTranslation: {
          uk: "Пані Майзер телефонує в автомобільну фірму.",
          en: "Mrs. Meiser is calling the car company.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Відокремлюваний префікс; bei + Dativ (дзвонити до установи/компанії)",
          en: "Separable prefix; bei + Dative (calling a place or institution)",
          de: "Trennbares Verb; bei + Dativ (Institution/Firma)",
        },
      },
      {
        id: "vp_44",
        german: "aufhören",
        translation: {
          uk: "припиняти / кидати",
          en: "to stop / quit",
        },
        preposition: "mit (+Dat)",
        exampleGerman: "Hör doch mit dem Rauchen auf!",
        exampleTranslation: {
          uk: "Припини нарешті курити!",
          en: "Stop smoking!",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Відокремлюваний префікс; вимагає Давального відмінка (Dativ)",
          en: "Separable prefix; requires Dative case (Dativ)",
          de: "Trennbares Verb; immer mit Dativ (mit wem/was?)",
        },
      },
      {
        id: "vp_45",
        german: "aufpassen",
        translation: {
          uk: "наглядати / стежити за",
          en: "to watch / look after",
        },
        preposition: "auf (+Akk)",
        exampleGerman: "Sie passt auf ihr Kind auf.",
        exampleTranslation: {
          uk: "Вона наглядає за своєю дитиною.",
          en: "She is looking after her child.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Відокремлюваний префікс; вимагає Знахідного відмінка (Akkusativ)",
          en: "Separable prefix; requires Accusative case (Akkusativ)",
          de: "Trennbares Verb; immer mit Akkusativ (auf wen/was?)",
        },
      },
      {
        id: "vp_46",
        german: "aussteigen",
        translation: {
          uk: "виходити (з транспорту)",
          en: "to get off / exit (a vehicle)",
        },
        preposition: "aus (+Dat)",
        exampleGerman: "Am Bahnhof steigen wir aus dem Bus aus.",
        exampleTranslation: {
          uk: "На вокзалі ми виходимо з автобуса.",
          en: "At the station, we get off the bus.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Відокремлюваний префікс; вимагає Давального відмінка (Dativ)",
          en: "Separable prefix; requires Dative case (Dativ)",
          de: "Trennbares Verb; immer mit Dativ (aus wem/was?)",
        },
      },
      {
        id: "vp_47",
        german: "sich beeilen",
        translation: {
          uk: "поспішати з",
          en: "to hurry with",
        },
        preposition: "mit (+Dat)",
        exampleGerman: "Sie beeilt sich mit der Arbeit.",
        exampleTranslation: {
          uk: "Вона поспішає з роботою.",
          en: "She hurries with the work.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (mit wem/was?)",
        },
      },
      {
        id: "vp_48",
        german: "sich beschweren",
        translation: {
          uk: "скаржитися",
          en: "to complain",
        },
        preposition: "bei (+Dat) / über (+Akk)",
        exampleGerman: "Sie beschwert sich bei dem Direktor über den Kurs.",
        exampleTranslation: {
          uk: "Вона скаржиться директору на курс.",
          en: "She complains to the director about the course.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "bei + Dativ (кому), über + Akkusativ (на що)",
          en: "bei + Dative (to whom), über + Accusative (about what)",
          de: "bei + Dativ (Person/Instanz), über + Akkusativ (Grund/Thema)",
        },
      },
      {
        id: "vp_49",
        german: "danken",
        translation: {
          uk: "дякувати за",
          en: "to thank for",
        },
        preposition: "für (+Akk)",
        exampleGerman: "Ich danke Ihnen für Ihre Hilfe.",
        exampleTranslation: {
          uk: "Я дякую вам за вашу допомогу.",
          en: "I thank you for your help.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "jemandem (Dativ) für etwas (Akkusativ) danken",
          en: "someone (Dative) for something (Accusative)",
          de: "jemandem (Dativ) für etwas (Akkusativ)",
        },
      },
      {
        id: "vp_50",
        german: "diskutieren",
        translation: {
          uk: "дискутувати / обговорювати",
          en: "to discuss / debate",
        },
        preposition: "mit (+Dat) / über (+Akk)",
        exampleGerman: "Sie diskutieren über den Kinofilm.",
        exampleTranslation: {
          uk: "Вони обговорюють фільм у кіно.",
          en: "They are discussing the movie.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "mit + Dativ (з ким), über + Akkusativ (про що)",
          en: "mit + Dative (with whom), über + Accusative (about what)",
          de: "mit + Dativ (Person), über + Akkusativ (Thema)",
        },
      },
      {
        id: "vp_51",
        german: "einsteigen",
        translation: {
          uk: "сідати (у транспорт)",
          en: "to board / get in (a vehicle)",
        },
        preposition: "in (+Akk)",
        exampleGerman: "Herr Langer steigt in den Bus ein.",
        exampleTranslation: {
          uk: "Пан Лангер сідає в автобус.",
          en: "Mr. Langer gets on the bus.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Відокремлюваний префікс; вимагає Знахідного відмінка (Akkusativ)",
          en: "Separable prefix; requires Accusative case (Akkusativ)",
          de: "Trennbares Verb; in + Akkusativ (Richtung/Einsteigen)",
        },
      },
      {
        id: "vp_52",
        german: "einziehen",
        translation: {
          uk: "заселятися / в'їжджати",
          en: "to move into",
        },
        preposition: "in (+Akk)",
        exampleGerman: "Wir ziehen am 1. Juni in die Wohnung ein.",
        exampleTranslation: {
          uk: "Ми переїжджаємо у квартиру 1 червня.",
          en: "We are moving into the apartment on June 1st.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Відокремлюваний префікс; вимагає Знахідного відмінка (Akkusativ)",
          en: "Separable prefix; requires Accusative case (Akkusativ)",
          de: "Trennbares Verb; in + Akkusativ (Wohin?)",
        },
      },
      {
        id: "vp_53",
        german: "sich entschuldigen",
        translation: {
          uk: "вибачатися перед",
          en: "to apologize to",
        },
        preposition: "bei (+Dat) / für (+Akk)",
        exampleGerman: "Ich möchte mich bei Ihnen entschuldigen.",
        exampleTranslation: {
          uk: "Я хотів би вибачитися перед вами.",
          en: "I would like to apologize to you.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "bei + Dativ (перед ким), für + Akkusativ (за що)",
          en: "bei + Dative (to whom), für + Accusative (for what)",
          de: "bei + Dativ (Person), für + Akkusativ (Grund)",
        },
      },
      {
        id: "vp_54",
        german: "sich erinnern",
        translation: {
          uk: "згадувати / пам'ятати про",
          en: "to remember",
        },
        preposition: "an (+Akk)",
        exampleGerman: "Wir erinnern uns an den Urlaub.",
        exampleTranslation: {
          uk: "Ми згадуємо відпустку.",
          en: "We remember the vacation.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (an wen/was?)",
        },
      },
      {
        id: "vp_55",
        german: "glauben",
        translation: {
          uk: "вірити в",
          en: "to believe in",
        },
        preposition: "an (+Akk)",
        exampleGerman: "Sie glauben an Gott.",
        exampleTranslation: {
          uk: "Вони вірять у Бога.",
          en: "They believe in God.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Знахідного відмінка (Akkusativ)",
          en: "Requires Accusative case (Akkusativ)",
          de: "Immer mit Akkusativ (an wen/was?)",
        },
      },
      {
        id: "vp_56",
        german: "mitmachen",
        translation: {
          uk: "брати участь у",
          en: "to participate in / join in",
        },
        preposition: "bei (+Dat)",
        exampleGerman: "Sie macht beim Tennisspiel mit.",
        exampleTranslation: {
          uk: "Вона бере участь у грі в теніс.",
          en: "She takes part in the tennis match.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Відокремлюваний префікс; вимагає Давального відмінка (Dativ)",
          en: "Separable prefix; requires Dative case (Dativ)",
          de: "Trennbares Verb; bei + Dativ",
        },
      },
      {
        id: "vp_57",
        german: "telefonieren",
        translation: {
          uk: "розмовляти по телефону з",
          en: "to talk on the phone with",
        },
        preposition: "mit (+Dat)",
        exampleGerman: "Er telefoniert mit seiner Frau.",
        exampleTranslation: {
          uk: "Він розмовляє телефоном зі своєю дружиною.",
          en: "He is talking on the phone with his wife.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (mit wem?)",
        },
      },
      {
        id: "vp_58",
        german: "sich treffen",
        translation: {
          uk: "зустрічатися з",
          en: "to meet with",
        },
        preposition: "mit (+Dat)",
        exampleGerman: "Claudia trifft sich mit einer Freundin im Café.",
        exampleTranslation: {
          uk: "Клаудія зустрічається з подругою в кафе.",
          en: "Claudia meets up with a friend in a café.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Вимагає Давального відмінка (Dativ)",
          en: "Requires Dative case (Dativ)",
          de: "Immer mit Dativ (mit wem?)",
        },
      },
      {
        id: "vp_59",
        german: "sich unterhalten",
        translation: {
          uk: "спілкуватися / бесідувати з",
          en: "to converse / chat with",
        },
        preposition: "mit (+Dat)",
        exampleGerman: "Er unterhält sich mit dem Freund.",
        exampleTranslation: {
          uk: "Він спілкується з другом.",
          en: "He is chatting with his friend.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Невіддільний префікс; mit + Dativ (з ким), über + Akkusativ (про що)",
          en: "Inseparable prefix; mit + Dative (with whom), über + Accusative (about what)",
          de: "mit + Dativ (Person), über + Akkusativ (Thema)",
        },
      },
      {
        id: "vp_60",
        german: "zurechtkommen",
        translation: {
          uk: "ладнати / справлятися з",
          en: "to manage / cope / get by with",
        },
        preposition: "mit (+Dat)",
        exampleGerman: "Kommen Sie mit der neuen Maschine zurecht?",
        exampleTranslation: {
          uk: "Ви справляєтеся з новою машиною?",
          en: "Are you managing with the new machine?",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "Відокремлюваний префікс; вимагає Давального відмінка (Dativ)",
          en: "Separable prefix; requires Dative case (Dativ)",
          de: "Trennbares Verb; immer mit Dativ (mit wem/was?)",
        },
      },
    ],
  },

  {
    id: "public_nouns_articles",
    title: "Nomen mit Artikeln und im Plural",
    description:
      "Die wichtigsten Grund Nomen mit den Artikeln „der“, „die“, „das“ und der Pluralform (A1–A2)",
    icon: "📚",
    type: "nouns",
    category: "Das Wichtigste",
    isPublic: true,
    isPinned: false,
    createdAt: Date.now() - 900000,
    updatedAt: Date.now() - 900000,
    cards: [
      {
        id: "na_1",
        german: "Tisch",
        article: "der",
        plural: "-e",
        translation: {
          uk: "стіл",
          en: "table",
        },
        exampleGerman: "Der Tisch steht in der Küche.",
        exampleTranslation: {
          uk: "Стіл стоїть на кухні.",
          en: "The table is in the kitchen.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "na_2",
        german: "Haus",
        article: "das",
        plural: '"-er (Häuser)',
        translation: {
          uk: "будинок",
          en: "house",
        },
        exampleGerman: "Das Haus ist sehr groß und schön.",
        exampleTranslation: {
          uk: "Будинок дуже великий і красивий.",
          en: "The house is very big and beautiful.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "na_3",
        german: "Stadt",
        article: "die",
        plural: '"-e (Städte)',
        translation: {
          uk: "місто",
          en: "city / town",
        },
        exampleGerman: "Berlin ist eine berühmte Stadt.",
        exampleTranslation: {
          uk: "Берлін — відоме місто.",
          en: "Berlin is a famous city.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "na_4",
        german: "Buch",
        article: "das",
        plural: '"-er (Bücher)',
        translation: {
          uk: "книга",
          en: "book",
        },
        exampleGerman: "Ich lese ein spannendes Buch.",
        exampleTranslation: {
          uk: "Я читаю захоплюючу книгу.",
          en: "I am reading an exciting book.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "na_5",
        german: "Zeit",
        article: "die",
        plural: "-en",
        translation: {
          uk: "час",
          en: "time",
        },
        exampleGerman: "Ich habe leider keine Zeit.",
        exampleTranslation: {
          uk: "На жаль, у мене немає часу.",
          en: "Unfortunately, I have no time.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "na_6",
        german: "Mensch",
        article: "der",
        plural: "-en",
        translation: {
          uk: "людина",
          en: "human / person",
        },
        exampleGerman: "Jeder Mensch braucht Freunde.",
        exampleTranslation: {
          uk: "Кожній людині потрібні друзі.",
          en: "Every human needs friends.",
        },
        partOfSpeech: "noun",
        notes: {
          uk: "N-Deklination (der Mensch, den Menschen)",
          en: "N-Declension (der Mensch, den Menschen)",
        },
      },
      {
        id: "na_7",
        german: "Frage",
        article: "die",
        plural: "-n",
        translation: {
          uk: "запитання / питання",
          en: "question",
        },
        exampleGerman: "Haben Sie noch Fragen?",
        exampleTranslation: {
          uk: "У вас ще є запитання?",
          en: "Do you have any more questions?",
        },
        partOfSpeech: "noun",
      },
      {
        id: "na_8",
        german: "Antwort",
        article: "die",
        plural: "-en",
        translation: {
          uk: "відповідь",
          en: "answer",
        },
        exampleGerman: "Die Antwort war richtig.",
        exampleTranslation: {
          uk: "Відповідь була правильною.",
          en: "The answer was correct.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "na_9",
        german: "Arbeit",
        article: "die",
        plural: "-en",
        translation: {
          uk: "робота",
          en: "work / job",
        },
        exampleGerman: "Ich fahre jeden Tag zur Arbeit.",
        exampleTranslation: {
          uk: "Я щодня їжджу на роботу.",
          en: "I drive to work every day.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "na_10",
        german: "Kind",
        article: "das",
        plural: "-er",
        translation: {
          uk: "дитина",
          en: "child",
        },
        exampleGerman: "Das Kind spielt im Garten.",
        exampleTranslation: {
          uk: "Дитина грається в саду.",
          en: "The child is playing in the garden.",
        },
        partOfSpeech: "noun",
      },
    ],
  },

  {
    id: "public_everyday_phrases",
    title: "Alltägliche Ausdrücke und Redewendungen",
    description:
      "Umgangssprachliche deutsche Redewendungen für eine natürliche Kommunikation",
    icon: "💬",
    type: "phrases",
    category: "Umgangssprache",
    isPublic: true,
    isPinned: false,
    createdAt: Date.now() - 800000,
    updatedAt: Date.now() - 800000,
    cards: [
      {
        id: "ep_1",
        german: "Ich habe die Nase voll!",
        translation: {
          uk: "З мене вистачить! / Надокучило!",
          en: "I'm fed up! / I've had enough!",
        },
        exampleGerman: "Ich habe die Nase voll von diesem Lärm!",
        exampleTranslation: {
          uk: "З мене вистачить цього шуму!",
          en: "I'm fed up with this noise!",
        },
        partOfSpeech: "phrase",
        notes: {
          uk: 'Буквально: "У мене повний ніс"',
          en: 'Literally: "I have a full nose"',
        },
      },
      {
        id: "ep_2",
        german: "Daumen drücken!",
        translation: {
          uk: "Тримати кулачки! / Бажати успіху!",
          en: "Keep fingers crossed! / Good luck!",
        },
        exampleGerman:
          "Morgen habe ich eine Prüfung. – Ich drücke dir die Daumen!",
        exampleTranslation: {
          uk: "Завтра в мене іспит. – Тримаю за тебе кулачки!",
          en: "Tomorrow I have an exam. – I'll keep my fingers crossed for you!",
        },
        partOfSpeech: "phrase",
      },
      {
        id: "ep_3",
        german: "Ich verstehe nur Bahnhof.",
        translation: {
          uk: "Я абсолютно нічого не розумію.",
          en: "It's all Greek to me. / I don't understand a single thing.",
        },
        exampleGerman: "Kannst du das wiederholen? Ich verstehe nur Bahnhof.",
        exampleTranslation: {
          uk: "Можеш повторити? Я взагалі нічого не розумію.",
          en: "Could you repeat that? It's all Greek to me.",
        },
        partOfSpeech: "phrase",
        notes: {
          uk: 'Популярний вираз, буквально: "Я розумію тільки вокзал"',
          en: 'Popular idiom, literally: "I understand only train station"',
        },
      },
      {
        id: "ep_4",
        german: "Alles in Butter!",
        translation: {
          uk: "Все чудово! / Все під контролем!",
          en: "Everything's fine! / All good!",
        },
        exampleGerman: "Keine Sorge, alles ist in Butter!",
        exampleTranslation: {
          uk: "Не хвилюйся, все в повному порядку!",
          en: "Don't worry, everything is in order!",
        },
        partOfSpeech: "phrase",
      },
      {
        id: "ep_5",
        german: "Ein Auge zudrücken",
        translation: {
          uk: "Закрити очі на щось / пробачити помилку",
          en: "Turn a blind eye / let something slide",
        },
        exampleGerman: "Der Lehrer hat ein Auge zugedrückt.",
        exampleTranslation: {
          uk: "Учитель закрив очі на це.",
          en: "The teacher turned a blind eye to it.",
        },
        partOfSpeech: "phrase",
      },
      {
        id: "ep_6",
        german: "Das ist nicht mein Ding.",
        translation: {
          uk: "Це не моє / мені це не до душі.",
          en: "That's not my cup of tea / not my thing.",
        },
        exampleGerman: "Tanzen ist wirklich nicht mein Ding.",
        exampleTranslation: {
          uk: "Танці — це дійсно не моє.",
          en: "Dancing is really not my thing.",
        },
        partOfSpeech: "phrase",
      },
    ],
  },

  {
    id: "public_travel_A1",
    title: "Reisen und Orientierung",
    description:
      "Wörter für Bahnhöfe, Hotels, den Flughafen und die Orientierung in der Stadt",
    icon: "✈️",
    type: "nouns",
    category: "Reisen",
    isPublic: true,
    isPinned: false,
    createdAt: Date.now() - 700000,
    updatedAt: Date.now() - 700000,
    cards: [
      {
        id: "tr_1",
        german: "Fahrkarte",
        article: "die",
        plural: "-n",
        translation: {
          uk: "квиток на проїзд",
          en: "ticket (for travel)",
        },
        exampleGerman: "Wo kann ich eine Fahrkarte kaufen?",
        exampleTranslation: {
          uk: "Де я можу купити квиток?",
          en: "Where can I buy a ticket?",
        },
        partOfSpeech: "noun",
      },
      {
        id: "tr_2",
        german: "Bahnhof",
        article: "der",
        plural: '"-e (Bahnhöfe)',
        translation: {
          uk: "залізничний вокзал",
          en: "train station",
        },
        exampleGerman: "Der Zug kommt am Hauptbahnhof an.",
        exampleTranslation: {
          uk: "Потяг прибуває на головний вокзал.",
          en: "The train arrives at the central station.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "tr_3",
        german: "Flughafen",
        article: "der",
        plural: '"- (Flughäfen)',
        translation: {
          uk: "аеропорт",
          en: "airport",
        },
        exampleGerman: "Wir müssen pünktlich am Flughafen sein.",
        exampleTranslation: {
          uk: "Ми повинні бути в аеропорту вчасно.",
          en: "We have to be at the airport on time.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "tr_4",
        german: "Verspätung",
        article: "die",
        plural: "-en",
        translation: {
          uk: "запізнення / затримка",
          en: "delay",
        },
        exampleGerman: "Der Zug hat 15 Minuten Verspätung.",
        exampleTranslation: {
          uk: "Потяг запізнюється на 15 хвилин.",
          en: "The train is 15 minutes late.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "tr_5",
        german: "Gleis",
        article: "das",
        plural: "-e",
        translation: {
          uk: "колія / платформа",
          en: "platform / track",
        },
        exampleGerman: "Der Zug fährt von Gleis 4 ab.",
        exampleTranslation: {
          uk: "Потяг відправляється з 4-ї колії.",
          en: "The train departs from platform 4.",
        },
        partOfSpeech: "noun",
      },
    ],
  },

  {
    id: "leben_in_deutschland_politik_geschichte",
    title: "Politik, Recht und Geschichte (Leben in Deutschland)",
    description:
      "Wichtige Begriffe aus dem Orientierungskurs zu den Themen Politik, Verfassung, Gewaltenteilung und deutsche Geschichte (B1)",
    icon: "🇩🇪",
    type: "grammar",
    category: "Leben in Deutschland",
    isPublic: true,
    isPinned: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    cards: [
      // --- З фотографій: Держава, право та конституція ---
      {
        id: "lid_1",
        german: "Gewaltenteilung",
        article: "die",
        plural: "-en",
        translation: {
          uk: "поділ влади",
          en: "separation of powers",
        },
        exampleGerman:
          "Die Gewaltenteilung verhindert den Missbrauch von politischer Macht.",
        exampleTranslation: {
          uk: "Поділ влади запобігає зловживанню політичною владою.",
          en: "The separation of powers prevents the abuse of political power.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_2",
        german: "Verfassung",
        article: "die",
        plural: "-en",
        translation: {
          uk: "конституція",
          en: "constitution",
        },
        exampleGerman: "Die deutsche Verfassung heißt Grundgesetz.",
        exampleTranslation: {
          uk: "Німецька конституція називається Основним законом.",
          en: "The German constitution is called the Basic Law.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_3",
        german: "Grundsatz",
        article: "der",
        plural: '"-e (Grundsätze)',
        translation: {
          uk: "принцип / засада",
          en: "principle",
        },
        exampleGerman:
          "Die Demokratie ist ein wichtiger Grundsatz in Deutschland.",
        exampleTranslation: {
          uk: "Демократія є важливим принципом у Німеччині.",
          en: "Democracy is an important principle in Germany.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_4",
        german: "Recht",
        article: "das",
        plural: "-e",
        translation: {
          uk: "право / закон",
          en: "right / law",
        },
        exampleGerman: "Jeder Bürger hat das Recht auf freie Meinungsäußerung.",
        exampleTranslation: {
          uk: "Кожен громадянин має право на вільне вираження думок.",
          en: "Every citizen has the right to freedom of expression.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_5",
        german: "Pflicht",
        article: "die",
        plural: "-en",
        translation: {
          uk: "обов'язок",
          en: "duty / obligation",
        },
        exampleGerman: "In Deutschland gibt es eine allgemeine Schulpflicht.",
        exampleTranslation: {
          uk: "У Німеччині існує загальний шкільний обов'язок.",
          en: "In Germany, there is compulsory school attendance.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_6",
        german: "gleichberechtigt",
        article: "",
        plural: "",
        translation: {
          uk: "рівноправний / на рівних правах",
          en: "having equal rights",
        },
        exampleGerman:
          "Männer und Frauen sind vor dem Gesetz gleichberechtigt.",
        exampleTranslation: {
          uk: "Чоловіки та жінки рівноправні перед законом.",
          en: "Men and women have equal rights before the law.",
        },
        partOfSpeech: "adjective",
      },
      {
        id: "lid_7",
        german: "unantastbar",
        article: "",
        plural: "",
        translation: {
          uk: "недоторканний",
          en: "inviolable",
        },
        exampleGerman: "Die Würde des Menschen ist unantastbar.",
        exampleTranslation: {
          uk: "Людська гідність є недоторканною.",
          en: "Human dignity is inviolable.",
        },
        partOfSpeech: "adjective",
        notes: {
          uk: "Artikel 1 des Grundgesetzes",
          en: "Article 1 of the Basic Law",
        },
      },
      {
        id: "lid_8",
        german: "einschränken",
        article: "",
        plural: "",
        translation: {
          uk: "обмежувати",
          en: "to restrict / limit",
        },
        exampleGerman:
          "Grundrechte dürfen nur durch ein Gesetz eingeschränkt werden.",
        exampleTranslation: {
          uk: "Основні права можуть бути обмежені лише законом.",
          en: "Fundamental rights may only be restricted by law.",
        },
        partOfSpeech: "verb",
      },
      {
        id: "lid_9",
        german: "abschaffen",
        article: "",
        plural: "",
        translation: {
          uk: "скасовувати / ліквідовувати",
          en: "to abolish",
        },
        exampleGerman: "Die Todesstrafe wurde in Deutschland abgeschafft.",
        exampleTranslation: {
          uk: "Смертну кару в Німеччині було скасовано.",
          en: "The death penalty was abolished in Germany.",
        },
        partOfSpeech: "verb",
      },
      {
        id: "lid_10",
        german: "sich äußern zu",
        article: "",
        plural: "",
        translation: {
          uk: "висловлювати думку щодо чогось",
          en: "to express an opinion on",
        },
        exampleGerman: "Jeder darf sich frei zur Politik äußern.",
        exampleTranslation: {
          uk: "Кожен може вільно висловлюватися щодо політики.",
          en: "Everyone may express their opinion freely on politics.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "sich äußern zu + Dativ",
          en: "sich äußern zu + Dative",
        },
      },
      {
        id: "lid_11",
        german: "Bundestag",
        article: "der",
        plural: "-e",
        translation: {
          uk: "Бундестаг (федеральний парламент)",
          en: "Bundestag (federal parliament)",
        },
        exampleGerman: "Der Bundestag tagt im Reichstagsgebäude in Berlin.",
        exampleTranslation: {
          uk: "Бундестаг засідає в будівлі Рейхстагу в Берліні.",
          en: "The Bundestag meets in the Reichstag building in Berlin.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_12",
        german: "Reichstagsgebäude",
        article: "das",
        plural: "-",
        translation: {
          uk: "будівля Рейхстагу",
          en: "Reichstag building",
        },
        exampleGerman:
          "Das Reichstagsgebäude ist der Sitz des Deutschen Bundestages.",
        exampleTranslation: {
          uk: "Будівля Рейхстагу є місцем засідань німецького Бундестагу.",
          en: "The Reichstag building is the seat of the German Bundestag.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_13",
        german: "Legislative",
        article: "die",
        plural: "",
        translation: {
          uk: "законодавча влада",
          en: "legislative branch",
        },
        exampleGerman: "Die Legislative ist die gesetzgebende Gewalt.",
        exampleTranslation: {
          uk: "Легіслатива — це законодавча влада.",
          en: "The legislature is the law-making power.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_14",
        german: "Exekutive",
        article: "die",
        plural: "",
        translation: {
          uk: "виконавча влада",
          en: "executive branch",
        },
        exampleGerman: "Zur Exekutive gehören die Regierung und die Polizei.",
        exampleTranslation: {
          uk: "До виконавчої влади належать уряд і поліція.",
          en: "The government and the police belong to the executive branch.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_15",
        german: "Judikative",
        article: "die",
        plural: "",
        translation: {
          uk: "судова влада",
          en: "judicial branch",
        },
        exampleGerman:
          "Gerichte bilden die Judikative und kontrollieren die Gesetze.",
        exampleTranslation: {
          uk: "Суди утворюють судову владу та контролюють дотримання законів.",
          en: "Courts form the judiciary and monitor compliance with laws.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_16",
        german: "Abstimmung",
        article: "die",
        plural: "-en",
        translation: {
          uk: "голосування",
          en: "vote / ballot",
        },
        exampleGerman:
          "Nach der Diskussion fand eine Abstimmung im Parlament statt.",
        exampleTranslation: {
          uk: "Після обговорення в парламенті відбулося голосування.",
          en: "After the discussion, a vote took place in parliament.",
        },
        partOfSpeech: "noun",
        notes: {
          uk: "Ідіома з фото: 'Abstimmung mit den Füßen' (голосування ногами — масова втеча з країни, напр. з НДР)",
          en: "Idiom from notes: 'voting with one's feet' (mass emigration, e.g. from the GDR)",
        },
      },

      // --- З фотографій: Військова справа, опір та безпека ---
      {
        id: "lid_17",
        german: "Widerstand",
        article: "der",
        plural: '"-e (Widerstände)',
        translation: {
          uk: "опір / спротив",
          en: "resistance",
        },
        exampleGerman: "Es gab mutigen Widerstand gegen die NS-Diktatur.",
        exampleTranslation: {
          uk: "Існував мужній опір проти нацистської диктатури.",
          en: "There was courageous resistance against the Nazi dictatorship.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_18",
        german: "sich wehren gegen",
        article: "",
        plural: "",
        translation: {
          uk: "захищатися від / чинити опір",
          en: "to defend oneself against / resist",
        },
        exampleGerman: "Die Bürger wehrten sich gegen die Ungerechtigkeit.",
        exampleTranslation: {
          uk: "Громадяни чинили опір несправедливості.",
          en: "The citizens defended themselves against the injustice.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "sich wehren gegen + Akkusativ",
          en: "sich wehren gegen + Accusative",
        },
      },
      {
        id: "lid_19",
        german: "Abwehr",
        article: "die",
        plural: "-en",
        translation: {
          uk: "оборона / захист",
          en: "defense",
        },
        exampleGerman: "Die Armee ist für die Abwehr von Angriffen zuständig.",
        exampleTranslation: {
          uk: "Армія відповідає за оборону від нападів.",
          en: "The army is responsible for defending against attacks.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_20",
        german: "Angriff",
        article: "der",
        plural: "-e",
        translation: {
          uk: "напад / атака",
          en: "attack",
        },
        exampleGerman:
          "Der Angriff auf das Nachbarland begann am frühen Morgen.",
        exampleTranslation: {
          uk: "Напад на сусідню країну розпочався рано-вранці.",
          en: "The attack on the neighboring country began early in the morning.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_21",
        german: "Bundeswehr",
        article: "die",
        plural: "",
        translation: {
          uk: "Бундесвер (збройні сили сучасної ФРН)",
          en: "Bundeswehr (German armed forces)",
        },
        exampleGerman: "Die Bundeswehr wurde im Jahr 1955 gegründet.",
        exampleTranslation: {
          uk: "Бундесвер був заснований у 1955 році.",
          en: "The Bundeswehr was founded in 1955.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_22",
        german: "Wehrmacht",
        article: "die",
        plural: "",
        translation: {
          uk: "Вермахт (збройні сили нацистської Німеччини 1935–1945)",
          en: "Wehrmacht (armed forces of Nazi Germany)",
        },
        exampleGerman:
          "Die Wehrmacht war die Armee Deutschlands während des Zweiten Weltkriegs.",
        exampleTranslation: {
          uk: "Вермахт був армією Німеччини під час Другої світової війни.",
          en: "The Wehrmacht was Germany's army during World War II.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_23",
        german: "Luftwaffe",
        article: "die",
        plural: "-n",
        translation: {
          uk: "військово-повітряні сили (ВПС)",
          en: "air force",
        },
        exampleGerman: "Die Luftwaffe schützt den Luftraum des Landes.",
        exampleTranslation: {
          uk: "Військово-повітряні сили захищають повітряний простір країни.",
          en: "The air force protects the country's airspace.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_24",
        german: "Heer",
        article: "das",
        plural: "-e",
        translation: {
          uk: "сухопутні війська / військо",
          en: "army / ground forces",
        },
        exampleGerman: "Das Heer ist der größte Teil der Streitkräfte.",
        exampleTranslation: {
          uk: "Сухопутні війська є найбільшою частиною збройних сил.",
          en: "The army is the largest part of the armed forces.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_25",
        german: "Marine",
        article: "die",
        plural: "-n",
        translation: {
          uk: "військово-морський флот (ВМС)",
          en: "navy",
        },
        exampleGerman:
          "Die Marine hat viele Stützpunkte an der Nord- und Ostsee.",
        exampleTranslation: {
          uk: "Військово-морський флот має багато баз на Північному та Балтійському морях.",
          en: "The navy has many bases on the North and Baltic Seas.",
        },
        partOfSpeech: "noun",
      },

      // --- З фотографій: Історія та валюти Німеччини ---
      {
        id: "lid_26",
        german: "Volksaufstand",
        article: "der",
        plural: '"-e (Volksaufstände)',
        translation: {
          uk: "народне повстання",
          en: "popular uprising",
        },
        exampleGerman:
          "Am 17. Juni 1953 gab es einen Volksaufstand in der DDR.",
        exampleTranslation: {
          uk: "17 червня 1953 року в НДР відбулося народне повстання.",
          en: "On June 17, 1953, there was a popular uprising in the GDR.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_27",
        german: "Befreiungskrieg",
        article: "der",
        plural: "-e",
        translation: {
          uk: "визвольна війна",
          en: "war of liberation",
        },
        exampleGerman:
          "Die Befreiungskriege gegen Napoleon fanden von 1813 bis 1815 statt.",
        exampleTranslation: {
          uk: "Визвольні війни проти Наполеона тривали з 1813 по 1815 рік.",
          en: "The Wars of Liberation against Napoleon took place from 1813 to 1815.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_28",
        german: "Zwangsarbeit",
        article: "die",
        plural: "-en",
        translation: {
          uk: "примусова праця",
          en: "forced labor",
        },
        exampleGerman: "Zwangsarbeit ist laut dem Grundgesetz streng verboten.",
        exampleTranslation: {
          uk: "Примусова праця суворо заборонена згідно з Основним законом.",
          en: "Forced labor is strictly prohibited under the Basic Law.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_29",
        german: "Prügelstrafe",
        article: "die",
        plural: "-n",
        translation: {
          uk: "тілесне покарання (побиття)",
          en: "corporal punishment",
        },
        exampleGerman:
          "Die Prügelstrafe an Schulen wurde in Deutschland abgeschafft.",
        exampleTranslation: {
          uk: "Тілесні покарання в школах Німеччини були скасовані.",
          en: "Corporal punishment in schools was abolished in Germany.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_30",
        german: "Währung",
        article: "die",
        plural: "-en",
        translation: {
          uk: "валюта",
          en: "currency",
        },
        exampleGerman:
          "Seit 2002 ist der Euro die offizielle Währung in Deutschland.",
        exampleTranslation: {
          uk: "З 2002 року євро є офіційною валютою в Німеччині.",
          en: "Since 2002, the euro has been the official currency in Germany.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_31",
        german: "Reichsmark",
        article: "die",
        plural: "-",
        translation: {
          uk: "рейхсмарка (валюта Німеччини 1924–1948)",
          en: "Reichsmark (German currency 1924–1948)",
        },
        exampleGerman:
          "Vor der Währungsreform 1948 bezahlte man mit der Reichsmark.",
        exampleTranslation: {
          uk: "До грошової реформи 1948 року розраховувалися рейхсмаркою.",
          en: "Before the 1948 currency reform, people paid with the Reichsmark.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_32",
        german: "D-Mark",
        article: "die",
        plural: "-",
        translation: {
          uk: "німецька марка (1948–2001)",
          en: "Deutsche Mark (1948–2001)",
        },
        exampleGerman:
          "Die D-Mark war ein Symbol für das deutsche Wirtschaftswunder.",
        exampleTranslation: {
          uk: "Німецька марка була символом німецького економічного дива.",
          en: "The Deutsche Mark was a symbol of the German economic miracle.",
        },
        partOfSpeech: "noun",
      },

      // --- Базові обов'язкові слова для Leben in Deutschland ---
      {
        id: "lid_33",
        german: "Grundgesetz",
        article: "das",
        plural: "-e",
        translation: {
          uk: "Основний закон (Конституція ФРН)",
          en: "Basic Law (German Constitution)",
        },
        exampleGerman: "Das Grundgesetz trat am 23. Mai 1949 in Kraft.",
        exampleTranslation: {
          uk: "Основний закон набув чинності 23 травня 1949 року.",
          en: "The Basic Law came into force on May 23, 1949.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_34",
        german: "Demokratie",
        article: "die",
        plural: "-n",
        translation: {
          uk: "демократія",
          en: "democracy",
        },
        exampleGerman:
          "In einer Demokratie geht alle Staatsgewalt vom Volke aus.",
        exampleTranslation: {
          uk: "У демократії вся державна влада походить від народу.",
          en: "In a democracy, all state authority emanates from the people.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_35",
        german: "Rechtsstaat",
        article: "der",
        plural: "-en",
        translation: {
          uk: "правова держава",
          en: "constitutional state / rule of law",
        },
        exampleGerman:
          "Deutschland ist ein demokratischer und sozialer Rechtsstaat.",
        exampleTranslation: {
          uk: "Німеччина є демократичною та соціальною правовою державою.",
          en: "Germany is a democratic and social constitutional state.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_36",
        german: "Bundesland",
        article: "das",
        plural: '"-er (Bundesländer)',
        translation: {
          uk: "федеральна земля",
          en: "federal state",
        },
        exampleGerman:
          "Die Bundesrepublik Deutschland besteht aus 16 Bundesländern.",
        exampleTranslation: {
          uk: "Федеративна Республіка Німеччина складається з 16 федеральних земель.",
          en: "The Federal Republic of Germany consists of 16 federal states.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_37",
        german: "Wahl",
        article: "die",
        plural: "-en",
        translation: {
          uk: "вибори",
          en: "election",
        },
        exampleGerman:
          "Wahlen in Deutschland sind allgemein, unmittelbar, frei, gleich und geheim.",
        exampleTranslation: {
          uk: "Вибори в Німеччині є загальними, прямими, вільними, рівними та таємними.",
          en: "Elections in Germany are general, direct, free, equal, and secret.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_38",
        german: "Bundeskanzler",
        article: "der",
        plural: "-",
        translation: {
          uk: "федеральний канцлер (голова уряду)",
          en: "Federal Chancellor",
        },
        exampleGerman:
          "Der Bundeskanzler bestimmt die Richtlinien der Politik.",
        exampleTranslation: {
          uk: "Федеральний канцлер визначає основні напрямки політики.",
          en: "The Federal Chancellor determines the general guidelines of policy.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_39",
        german: "Bundespräsident",
        article: "der",
        plural: "-en",
        translation: {
          uk: "федеральний президент (глава держави)",
          en: "Federal President",
        },
        exampleGerman:
          "Der Bundespräsident repräsentiert Deutschland nach außen.",
        exampleTranslation: {
          uk: "Федеральний президент представляє Німеччину на міжнародній арені.",
          en: "The Federal President represents Germany abroad.",
        },
        partOfSpeech: "noun",
        notes: {
          uk: "N-Deklination (der Bundespräsident, den Bundespräsidenten)",
          en: "N-Declension (der Bundespräsident, den Bundespräsidenten)",
        },
      },
      {
        id: "lid_40",
        german: "Bundesrat",
        article: "der",
        plural: '"-e (Bundesräte)',
        translation: {
          uk: "Бундесрат (представництво федеральних земель)",
          en: "Bundesrat (Federal Council)",
        },
        exampleGerman:
          "Im Bundesrat vertreten die Landesregierungen ihre Bundesländer.",
        exampleTranslation: {
          uk: "У Бундесраті земельні уряди представляють свої федеральні землі.",
          en: "In the Bundesrat, the state governments represent their federal states.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_41",
        german: "Wiedervereinigung",
        article: "die",
        plural: "-en",
        translation: {
          uk: "возз'єднання (Німеччини 3 жовтня 1990 року)",
          en: "reunification",
        },
        exampleGerman:
          "Am 3. Oktober feiert Deutschland den Tag der Deutschen Einheit nach der Wiedervereinigung.",
        exampleTranslation: {
          uk: "3 жовтня Німеччина святкує День німецької єдності після возз'єднання.",
          en: "On October 3, Germany celebrates German Unity Day following reunification.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_42",
        german: "Mauerfall",
        article: "der",
        plural: '"-e (Mauerfälle)',
        translation: {
          uk: "падіння Берлінського муру (9 листопада 1989 року)",
          en: "fall of the Berlin Wall",
        },
        exampleGerman:
          "Der Mauerfall am 9. November 1989 beendete die Teilung Berlins.",
        exampleTranslation: {
          uk: "Падіння муру 9 листопада 1989 року поклало край поділу Берліна.",
          en: "The fall of the Wall on November 9, 1989, ended the division of Berlin.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_43",
        german: "Besatzungszone",
        article: "die",
        plural: "-n",
        translation: {
          uk: "окупаційна зона (після 1945 року)",
          en: "occupation zone",
        },
        exampleGerman:
          "Nach 1945 wurde Deutschland in vier Besatzungszonen aufgeteilt.",
        exampleTranslation: {
          uk: "Після 1945 року Німеччину поділили на чотири окупаційні зони.",
          en: "After 1945, Germany was divided into four occupation zones.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_44",
        german: "Wirtschaftswunder",
        article: "das",
        plural: "-",
        translation: {
          uk: "економічне диво (1950-ті роки у ФРН)",
          en: "economic miracle",
        },
        exampleGerman:
          "Das Wirtschaftswunder führte in den 1950er Jahren zu großem Wohlstand in Westdeutschland.",
        exampleTranslation: {
          uk: "Економічне диво призвело до значного добробуту в Західній Німеччині у 1950-х роках.",
          en: "The economic miracle led to great prosperity in West Germany in the 1950s.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_45",
        german: "Meinungsfreiheit",
        article: "die",
        plural: "-en",
        translation: {
          uk: "свобода слова / свобода вираження поглядів",
          en: "freedom of speech / opinion",
        },
        exampleGerman:
          "Die Meinungsfreiheit und die Pressefreiheit sind wichtige Grundrechte.",
        exampleTranslation: {
          uk: "Свобода слова та свобода преси є важливими основними правами.",
          en: "Freedom of speech and freedom of the press are important fundamental rights.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_46",
        german: "Gesetz",
        article: "das",
        plural: "-e",
        translation: {
          uk: "закон",
          en: "law",
        },
        exampleGerman:
          "Der Bundestag berät über neue Gesetze und verabschiedet sie.",
        exampleTranslation: {
          uk: "Бундестаг обговорює нові закони та ухвалює їх.",
          en: "The Bundestag deliberates on new laws and passes them.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_47",
        german: "verabschieden",
        article: "",
        plural: "",
        translation: {
          uk: "ухвалювати / приймати (закон)",
          en: "to pass / enact (a law)",
        },
        exampleGerman: "Das Parlament hat das Gesetz gestern verabschiedet.",
        exampleTranslation: {
          uk: "Парламент ухвалив цей закон учора.",
          en: "Parliament passed the law yesterday.",
        },
        partOfSpeech: "verb",
      },
      {
        id: "lid_48",
        german: "verstoßen gegen",
        article: "",
        plural: "",
        translation: {
          uk: "порушувати (закон / правила)",
          en: "to violate / infringe (a law)",
        },
        exampleGerman:
          "Wer gegen das Gesetz verstößt, wird vom Gericht bestraft.",
        exampleTranslation: {
          uk: "Хто порушує закон, того карає суд.",
          en: "Whoever violates the law is punished by the court.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "verstoßen gegen + Akkusativ",
          en: "verstoßen gegen + Accusative",
        },
      },
      {
        id: "lid_49",
        german: "einhalten",
        article: "",
        plural: "",
        translation: {
          uk: "дотримуватися (законів / правил)",
          en: "to comply with / observe",
        },
        exampleGerman: "Alle Bürger müssen die geltenden Gesetze einhalten.",
        exampleTranslation: {
          uk: "Усі громадяни повинні дотримуватися чинних законів.",
          en: "All citizens must comply with the applicable laws.",
        },
        partOfSpeech: "verb",
      },
      {
        id: "lid_50",
        german: "verfassungswidrig",
        article: "",
        plural: "",
        translation: {
          uk: "антиконституційний / такий, що суперечить конституції",
          en: "unconstitutional",
        },
        exampleGerman:
          "Das Bundesverfassungsgericht kann verfassungswidrige Parteien verbieten.",
        exampleTranslation: {
          uk: "Федеральний конституційний суд може заборонити антиконституційні партії.",
          en: "The Federal Constitutional Court can ban unconstitutional parties.",
        },
        partOfSpeech: "adjective",
      },
      {
        id: "lid_51",
        german: "Gericht",
        article: "das",
        plural: "-e",
        translation: {
          uk: "суд",
          en: "court",
        },
        exampleGerman:
          "In Deutschland sind die Gerichte unabhängig von der Regierung.",
        exampleTranslation: {
          uk: "У Німеччині суди незалежні від уряду.",
          en: "In Germany, the courts are independent of the government.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_52",
        german: "Staat",
        article: "der",
        plural: "-en",
        translation: {
          uk: "держава",
          en: "state",
        },
        exampleGerman: "Deutschland ist ein föderalistischer Staat.",
        exampleTranslation: {
          uk: "Німеччина — федеративна держава.",
          en: "Germany is a federal state.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_53",
        german: "föderalistisch",
        article: "",
        plural: "",
        translation: {
          uk: "федеративний",
          en: "federal / federalist",
        },
        exampleGerman:
          "Durch den föderalistischen Aufbau haben die Bundesländer eigene Aufgaben.",
        exampleTranslation: {
          uk: "Завдяки федеративному устрою федеральні землі мають власні завдання.",
          en: "Due to the federal structure, the federal states have their own responsibilities.",
        },
        partOfSpeech: "adjective",
      },
      {
        id: "lid_54",
        german: "Bund",
        article: "der",
        plural: "",
        translation: {
          uk: "Федерація (федеральний рівень влади у ФРН)",
          en: "Federation (federal level of government)",
        },
        exampleGerman:
          "Der Bund ist unter anderem für die Außenpolitik zuständig.",
        exampleTranslation: {
          uk: "Федеральний уряд (Федерація) відповідає, серед іншого, за зовнішню політику.",
          en: "The Federation is responsible, among other things, for foreign policy.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_55",
        german: "Kommune",
        article: "die",
        plural: "-n",
        translation: {
          uk: "комуна / орган місцевого самоврядування",
          en: "municipality / local authority",
        },
        exampleGerman:
          "Städte und Gemeinden bilden die Kommunen in Deutschland.",
        exampleTranslation: {
          uk: "Міста та громади утворюють комуни в Німеччині.",
          en: "Cities and municipalities form the local authorities in Germany.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_56",
        german: "Gemeinde",
        article: "die",
        plural: "-n",
        translation: {
          uk: "громада / муніципалітет",
          en: "municipality / community",
        },
        exampleGerman:
          "Die Gemeinde verwaltet lokale Aufgaben wie Kindergärten oder Straßen.",
        exampleTranslation: {
          uk: "Громада керує місцевими справами, такими як дитячі садки чи дороги.",
          en: "The municipality manages local tasks such as kindergartens or roads.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_57",
        german: "zuständig sein für",
        article: "",
        plural: "",
        translation: {
          uk: "відповідати за / бути компетентним у",
          en: "to be responsible for",
        },
        exampleGerman:
          "Für die Schulpolitik sind in Deutschland die Bundesländer zuständig.",
        exampleTranslation: {
          uk: "За шкільну політику в Німеччині відповідають федеральні землі.",
          en: "In Germany, the federal states are responsible for school policy.",
        },
        partOfSpeech: "verb",
        notes: {
          uk: "zuständig sein für + Akkusativ",
          en: "zuständig sein für + Accusative",
        },
      },
      {
        id: "lid_58",
        german: "Außenpolitik",
        article: "die",
        plural: "",
        translation: {
          uk: "зовнішня політика",
          en: "foreign policy",
        },
        exampleGerman:
          "Die Außenpolitik wird von der Bundesregierung gestaltet.",
        exampleTranslation: {
          uk: "Зовнішню політику формує федеральний уряд.",
          en: "Foreign policy is shaped by the federal government.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_59",
        german: "Schulpolitik",
        article: "die",
        plural: "",
        translation: {
          uk: "шкільна / освітня політика",
          en: "school / education policy",
        },
        exampleGerman:
          "Die Schulpolitik gehört zur Kulturhoheit der Bundesländer.",
        exampleTranslation: {
          uk: "Шкільна політика належить до культурного суверенітету федеральних земель.",
          en: "School policy belongs to the cultural sovereignty of the federal states.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_60",
        german: "Einwanderungspolitik",
        article: "die",
        plural: "",
        translation: {
          uk: "імміграційна політика",
          en: "immigration policy",
        },
        exampleGerman:
          "Die Einwanderungspolitik regelt den Zuzug von Menschen aus dem Ausland.",
        exampleTranslation: {
          uk: "Імміграційна політика регулює переїзд людей з-за кордону.",
          en: "Immigration policy regulates the influx of people from abroad.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_61",
        german: "Gesundheitspolitik",
        article: "die",
        plural: "",
        translation: {
          uk: "політика у сфері охорони здоров'я",
          en: "health policy",
        },
        exampleGerman:
          "Krankenhäuser und Krankenkassen sind wichtige Themen der Gesundheitspolitik.",
        exampleTranslation: {
          uk: "Лікарні та лікарняні каси є важливими темами політики охорони здоров'я.",
          en: "Hospitals and health insurance funds are important topics in health policy.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_62",
        german: "Sparmaßnahme",
        article: "die",
        plural: "-n",
        translation: {
          uk: "захід економії / скорочення бюджетних витрат",
          en: "austerity measure / cost-saving measure",
        },
        exampleGerman:
          "Die Regierung beschloss Sparmaßnahmen, um den Haushalt zu entlasten.",
        exampleTranslation: {
          uk: "Уряд ухвалив заходи економії, щоб розвантажити бюджет.",
          en: "The government decided on austerity measures to relieve the budget.",
        },
        partOfSpeech: "noun",
      },

      {
        id: "lid_63",
        german: "Soziale Marktwirtschaft",
        article: "die",
        plural: "",
        translation: {
          uk: "соціальна ринкова економіка",
          en: "social market economy",
        },
        exampleGerman:
          "Die Wirtschaftsform in Deutschland heißt Soziale Marktwirtschaft.",
        exampleTranslation: {
          uk: "Економічна система в Німеччині називається соціальною ринковою економікою.",
          en: "The economic system in Germany is called the social market economy.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_64",
        german: "Angebot und Nachfrage",
        article: "das",
        plural: "",
        translation: {
          uk: "попит і пропозиція",
          en: "supply and demand",
        },
        exampleGerman:
          "In der Marktwirtschaft regeln Angebot und Nachfrage die Preise.",
        exampleTranslation: {
          uk: "У ринковій економіці попит і пропозиція регулюють ціни.",
          en: "In a market economy, supply and demand regulate prices.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_65",
        german: "Sozialversicherung",
        article: "die",
        plural: "-en",
        translation: {
          uk: "соціальне страхування",
          en: "social security / social insurance",
        },
        exampleGerman:
          "Die Sozialversicherung schützt die Menschen bei Krankheit, Arbeitslosigkeit und im Alter.",
        exampleTranslation: {
          uk: "Соціальне страхування захищає людей у разі хвороби, безробіття та в старості.",
          en: "Social insurance protects people in the event of illness, unemployment, and old age.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_66",
        german: "Steuer",
        article: "die",
        plural: "-n",
        translation: {
          uk: "податок",
          en: "tax",
        },
        exampleGerman:
          "Mit den Steuern finanziert der Staat Schulen, Straßen und Sozialleistungen.",
        exampleTranslation: {
          uk: "За рахунок податків держава фінансує школи, дороги та соціальні виплати.",
          en: "With taxes, the state finances schools, roads, and social benefits.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_67",
        german: "Gewerkschaft",
        article: "die",
        plural: "-en",
        translation: {
          uk: "профспілка",
          en: "trade union / labor union",
        },
        exampleGerman:
          "Gewerkschaften vertreten die Interessen der Arbeitnehmer.",
        exampleTranslation: {
          uk: "Профспілки представляють інтереси найманих працівників.",
          en: "Trade unions represent the interests of employees.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_68",
        german: "Arbeitgeberverband",
        article: "der",
        plural: '"-e (Arbeitgeberverbände)',
        translation: {
          uk: "об'єднання роботодавців",
          en: "employers' association",
        },
        exampleGerman:
          "Arbeitgeberverbände verhandeln mit den Gewerkschaften über Löhne und Arbeitszeiten.",
        exampleTranslation: {
          uk: "Об'єднання роботодавців ведуть переговори з профспілками щодо зарплат і робочого часу.",
          en: "Employers' associations negotiate with trade unions over wages and working hours.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_69",
        german: "Mutterschutzgesetz",
        article: "das",
        plural: "-e",
        translation: {
          uk: "закон про охорону материнства",
          en: "Maternity Protection Act",
        },
        exampleGerman:
          "Das Mutterschutzgesetz schützt schwangere Frauen am Arbeitsplatz.",
        exampleTranslation: {
          uk: "Закон про охорону материнства захищає вагітних жінок на робочому місці.",
          en: "The Maternity Protection Act protects pregnant women in the workplace.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_70",
        german: "Kündigungsschutz",
        article: "der",
        plural: "",
        translation: {
          uk: "захист від необґрунтованого звільнення",
          en: "protection against dismissal",
        },
        exampleGerman:
          "Der Kündigungsschutz erschwert es Arbeitgebern, Mitarbeiter ohne Grund zu entlassen.",
        exampleTranslation: {
          uk: "Захист від звільнення ускладнює роботодавцям звільнення працівників без причини.",
          en: "Protection against dismissal makes it difficult for employers to fire employees without reason.",
        },
        partOfSpeech: "noun",
      },
      {
        id: "lid_71",
        german: "Klage erheben",
        article: "",
        plural: "",
        translation: {
          uk: "подавати позов до суду",
          en: "to file a lawsuit / bring an action",
        },
        exampleGerman:
          "Bei einer unfairen Kündigung kann man vor dem Arbeitsgericht Klage erheben.",
        exampleTranslation: {
          uk: "У разі несправедливого звільнення можна подати позов до суду з трудових спорів.",
          en: "In the event of an unfair dismissal, one can file a lawsuit before the labor court.",
        },
        partOfSpeech: "verb",
      },
    ],
  },
];

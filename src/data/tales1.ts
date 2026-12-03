import type { Chapter } from '../types';

/**
 * Original chapter guides for Beelzebub's Tales to His Grandson, chapters 1–7.
 * Every "idea" is a single sentence written for this reader; "plain" is its
 * paraphrase. Nothing here is quoted from any edition.
 */
export const tales1: Chapter[] = [
  {
    id: 'tales-1',
    book: 'tales',
    n: 1,
    label: 'Chapter 1',
    part: 'First Book',
    title: 'The Arousing of Thought',
    gist: 'The author speaks in his own voice before the story starts: a warning rather than a preface, two kinds of mentation, two consciousnesses, and three sayings that between them explain how the whole book is built.',
    themes: [
      {
        title: 'A warning instead of a preface',
        summary: 'He opens as a novice author would, then immediately tells the reader what the book is going to do to them.',
      },
      {
        title: 'Two kinds of mentation',
        summary: 'Thinking in words versus thinking in form, and why the saying about the two ends of a stick decides which language he writes in.',
      },
      {
        title: 'The Transcaucasian Kurd',
        summary: 'A short story about a man who eats what is burning him, offered as the model for the method of the whole book.',
      },
      {
        title: 'Two consciousnesses',
        summary: 'The waking consciousness he considers fictitious, and the subconscious he considers the real one that ought to be running a man.',
      },
      {
        title: 'Three data from the preparatory age',
        summary: 'A grandmother’s injunction, a lost tooth, and a Moscow merchant’s complaint about postage — the three sayings that shaped his personality.',
      },
      {
        title: 'The scale, the hero, and the signature',
        summary: 'He sets the stage of the tale at the scale of the Universe, names Beelzebub as his chief hero, and signs with the names he has been called.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea: 'He begins by putting his hand on his heart and pronouncing the old invocation aloud, as people do before starting anything new.',
        plain: 'A small joke about ritual. Even a man setting out on a venture as strange as authorship says the words first, and expects them to make everything run “like a pianola”.',
      },
      {
        theme: 0,
        idea: 'Instead of a preface he gives a warning: his writings will make all the “treasures” of the reader’s “quieting notions” disappear.',
        plain: 'He is telling you in advance that the comfortable ideas you inherited — from your family or from your own work — will not survive this book. Not softened, not gradually: gone.',
      },
      {
        theme: 0,
        idea: 'He confesses that he has never written a book, or even a letter, in which it was necessary to observe what is called “grammaticality”.',
        plain: 'He is not pretending to be a man of letters. He says the rules of polite literary language simply do not apply to him, and he will write in plain everyday language instead.',
      },
      {
        theme: 0,
        idea: 'He treats the sudden urge to write “instructive article” as a new disease of contemporary people.',
        plain: 'His joke is that whole populations have come down with a compulsion to publish, and that he has caught it too — which is his excuse for being an amateur.',
      },
      {
        theme: 1,
        idea: 'Unable to choose between Russian, Armenian, English or Greek, he settles the question with the old saying that “every stick has two ends”.',
        plain: 'Every situation has a good side and a bad side. What serves one person serves the opposite of what serves another.',
      },
      {
        theme: 1,
        idea: 'He draws the conclusion that whatever is convenient for the author will be its exact opposite for the reader.',
        plain: 'His ease is your difficulty, and that is deliberate. He is not going to smooth the path for you.',
      },
      {
        theme: 1,
        idea: 'He states an axiom: man has two kinds of mentation — one by thought, expressed in words that always carry only a relative meaning.',
        plain: 'Words point at things; they are not things. Any definition you are given is relative to the language and the moment in which it was given.',
      },
      {
        theme: 1,
        idea: 'The other kind he calls “mentation by form”, and says it belongs to all animals as well as to man.',
        plain: 'It is a direct, wordless way of knowing. It is the kind of thinking that actually grasps an object instead of describing it.',
      },
      {
        theme: 1,
        idea: 'Mentation by form is shaped by geographical locality, climate, time and the whole environment a person grew up in.',
        plain: 'This is why the same word means different things in different places, and why two people can hear the same sentence and receive entirely different information.',
      },
      {
        theme: 2,
        idea: 'He tells the story of a Transcaucasian Kurd who buys a beautifully arranged fruit in the market and carries it home.',
        plain: 'On the road, sitting in the sun, he eats it — and discovers it is red pepper pods. Everything inside him begins to burn.',
      },
      {
        theme: 2,
        idea: 'A fellow villager, reputed very clever, urges him to stop; the Kurd answers that for nothing on Earth will he stop.',
        plain: 'The lesson is the stubbornness. Once a man has decided something is good, he will swallow it even while it is destroying him — and call it duty.',
      },
      {
        theme: 2,
        idea: 'He announces that the “tzimmes”, or salt, of this story will be one of the basic principles of the new literary form he is inventing.',
        plain: 'The book is built so that the sting arrives after the pain. You will recognize the method by feeling it, long before you can explain it.',
      },
      {
        theme: 3,
        idea: 'He says that in the presence of every man, whatever his heredity or education, two independent consciousnesses are formed.',
        plain: 'They have almost nothing in common. The one you call “I” is not the whole of you, and there is a second one you never consult.',
      },
      {
        theme: 3,
        idea: 'He calls the waking consciousness — which most people mistake for the real one — the fictitious consciousness.',
        plain: 'The awareness you trust is the false one. The part people call the subconscious is, in his opinion, the real human consciousness.',
      },
      {
        theme: 3,
        idea: 'He says he will therefore arrange his ideas in a deliberate sequence so that they pass from the first consciousness into the second.',
        plain: 'He is not trying to win your arguments. He is trying to get the ideas past your arguments and into you, where they can actually do something.',
      },
      {
        theme: 4,
        idea: 'The first datum came from his grandmother, who told him: in life, never do as others do.',
        plain: '“Either do nothing — just go to school — or do something nobody else does.” He says this became the chief directing lever of his entire life.',
      },
      {
        theme: 4,
        idea: 'The second datum came from a tooth knocked out by some ragamuffin, and left him with an unaccountable striving to learn the real causes of every “actual fact”.',
        plain: 'A childhood injury turned into a lifelong refusal to accept an explanation just because it was given.',
      },
      {
        theme: 4,
        idea: 'The third came from a Russian merchant in Moscow who was charged sixty kopecks for a book marked at forty-five, the extra being postage.',
        plain: '“If you go on a spree, then go the whole hog, including the postage.” He took the drunkard’s remark to be an all-universal principle of living.',
      },
      {
        theme: 4,
        idea: 'He says that putting this third principle into practice is the reason the book has the form it has.',
        plain: 'Once he had the principle, he applied it completely — including the parts that are inconvenient, expensive and unreadable.',
      },
      {
        theme: 5,
        idea: 'He announces that he will not take as his theme the events which have occurred, or are occurring, on Earth.',
        plain: 'Instead he takes the whole Universe as his scale of events, so that human affairs can be seen from a distance they are never seen from at home.',
      },
      {
        theme: 5,
        idea: 'His chief hero is an individual presented before our inner eyes by this same Mr. Beelzebub.',
        plain: 'The narrator is not the author. It is a being from another planet, and everything that follows is filtered through his particular way of seeing.',
      },
      {
        theme: 5,
        idea: 'He predicts the hostility his own introduction will provoke, and describes the sensations it produced in him while writing.',
        plain: 'An intense itching along the spine and colic in the solar plexus — he can feel the resistance before the reader has even started.',
      },
      {
        theme: 5,
        idea: 'He relieves the anticipation by telling of Karapet of Tiflis, and then signs with the list of names he has been called.',
        plain: '“Tatakh” in childhood, “Darky” in early youth, the “Black Greek”, the “Tiger of Turkestan”, and now simply a teacher of dancing.',
      },
    ],
  },
  {
    id: 'tales-2',
    book: 'tales',
    n: 2,
    label: 'Chapter 2',
    part: 'First Book',
    title: 'Prologue: Why Beelzebub Was in Our Solar System',
    gist:
      'The prologue, and it is dense with facts the rest of the book depends on. The year is 223 by objective time calculation — 1921 after the birth of Christ. The ship Karnak has left the “Assooparatsata”, the Milky Way, and is flying from the planet Karatas to the solar system Pandetznokh, whose sun is called the Pole Star, bound for a conference on the planet Revozvradendr. And Beelzebub explains why he was in our solar system at all: he was banished there. This chapter also contains the only account in the whole book of what Beelzebub did when he was young, and of exactly how the pardon came about.',
    themes: [
      {
        title: 'The ship and the date',
        summary:
          'Year 223 by objective time calculation, or 1921 after the birth of Christ. The Karnak, the Milky Way, Karatas, Pandetznokh, the Pole Star, and a conference on Revozvradendr.',
      },
      {
        title: 'An old age he did not choose',
        summary:
          'He had come home to Karatas just before this voyage, after many years spent in conditions alien to his nature — and the years had aged him.',
      },
      {
        title: 'The intervention',
        summary:
          'What he did when he was young, in his own summary: he saw something “illogical”, found support among unformed comrades, and interfered in what was none of his business.',
      },
      {
        title: 'The banishment',
        summary:
          'To the solar system Ors, whose inhabitants call it simply “the solar system”. Mars, a colony of three-centered beings, and an observatory that became famous everywhere in the Universe.',
      },
      {
        title: 'How the pardon came',
        summary:
          'Not by appeal. A Messenger sent to Earth — Ashiata Shiemash — besought Endlessness to pardon him, because Beelzebub had fulfilled a special task indispensable to that Messenger’s mission.',
      },
      {
        title: 'Back in the Center',
        summary:
          'His authority had not declined during the exile; on the contrary it had greatly increased. And that is why his old friends invited him to this conference.',
      },
      {
        title: 'Hassein, and the glass bell',
        summary:
          'The son of Tooloof, taken on because his Reason needed developing, kept with his grandfather wherever he went — and Ahoon, the devoted old servant.',
      },
      {
        title: 'Where the tale picks up',
        summary:
          'The highest deck, under a sort of glass bell, talking about Venus — and then word is brought that the captain wishes to speak with him.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea:
          '“It was in the year 223 after the creation of the world by objective time calculation, or, as would be said here on the Earth, in the year 1921 after the birth of Christ.”',
        plain:
          'Both reckonings are given in the first sentence of the book. The tale therefore begins in 1921 — which is worth noticing, because the conversation that follows is presented as having taken place on a ship in space.',
      },
      {
        theme: 0,
        idea:
          'Through the Universe flew the trans-space communication ship Karnak.',
        plain:
          'Having left the spaces of the “Assooparatsata”, that is, the “Milky Way”, it was flying from the planet “Karatas” to the solar system “Pandetznokh”, the sun of which is called the “Pole Star”.',
      },
      {
        theme: 0,
        idea:
          'On this trans-space ship was Beelzebub with his kinsmen and close companions.',
        plain:
          'He was on his way to the planet “Revozvradendr”, to a conference in which he had consented to take part, at the request of friends of long standing.',
      },
      {
        theme: 0,
        idea:
          'Only the remembrance of these old friendships had induced him to accept the invitation, for he was no longer young, and so lengthy a voyage with its inevitable hardships was by no means an easy task for one of his years.',
        plain:
          'He is going because people he has known a long time asked him to. Not because he wants to.',
      },
      {
        theme: 1,
        idea:
          'A short time before this voyage Beelzebub had returned home to the planet Karatas, the place of his arising — and far from which, due to circumstances not depending on his essence, he had passed many years of his existence in conditions alien to his nature.',
        plain:
          'These long years of an existence unsuited to him, with all the perceptions and experiences foreign to his essence, had not failed to leave a noticeable mark on his common presence.',
      },
      {
        theme: 1,
        idea:
          'Time itself had by now inevitably aged him, and these unaccustomed conditions of existence had brought Beelzebub — “that same Beelzebub who had had so exceptionally strong, fiery, and splendid a youth” — to a no less exceptional old age.',
        plain:
          'The book’s first hero is introduced as an old man who was once brilliant. Both halves of that sentence matter.',
      },
      {
        theme: 2,
        idea:
          'Long, long before, when Beelzebub was still existing at home on the planet Karatas, he had been taken, owing to his extraordinarily resourceful intelligence, into service on the “Sun Absolute”, where our Lord Sovereign Endlessness has the fundamental place of His dwelling.',
        plain:
          'And there Beelzebub, with a number of others like himself, had become an attendant upon His Endlessness.',
      },
      {
        theme: 2,
        idea:
          'But then, owing to his youthful and still unformed Reason, as well as to his callow and impetuous mentation with its unequally flowing associations — that is, a mentation based on a limited understanding, which is natural for beings who have not yet become fully responsible —',
        plain:
          'Beelzebub “once saw something in the government of the world that seemed to him ‘illogical’ and, having found support among his comrades, unformed beings like himself, interfered in what was none of his business.”',
      },
      {
        theme: 2,
        idea:
          'Thanks to the force and impetuosity of Beelzebub’s nature, his intervention, supported by his comrades, soon captured all minds and brought the central kingdom of the Megalocosmos to the brink of revolution.',
        plain:
          'That is the whole of the crime, stated once in the book and never repeated in such plain terms. Not a sin. An intervention, in what was none of his business, that very nearly overthrew the Center.',
      },
      {
        theme: 2,
        idea:
          'Having learned of this, His Endlessness, notwithstanding His all-lovingness and all-forgivingness, was constrained to banish Beelzebub and his comrades to one of the remote corners of the Universe.',
        plain:
          'To the solar system “Ors”, whose inhabitants call it simply “the solar system”. And He assigned as the place of their existence one of the planets of that solar system, namely the planet “Mars”, with the privilege of existing on other planets also, but only of that solar system.',
      },
      {
        theme: 3,
        idea:
          'Among these exiles, besides Beelzebub’s comrades, were many who had merely sympathised with him, as well as the attendants and subordinates of Beelzebub and his friends.',
        plain:
          'They all arrived with their entire households, and in a short time there was formed on the planet Mars a whole colony of “three-centered beings” from various planets of the central part of our Great Universe.',
      },
      {
        theme: 3,
        idea:
          'As the years rolled by, many of these exiles, either on their own initiative or in response to needs of a general character, gradually migrated from Mars to other planets.',
        plain:
          '“But Beelzebub himself with his close attendants remained on the planet Mars, where he organized his existence more or less tolerably.” He did not relocate to Earth. He stayed on Mars.',
      },
      {
        theme: 3,
        idea:
          'One of his chief occupations was the setting up of an “observatory” on the planet Mars for the observation of remote points of the Universe as well as of the conditions of existence of beings on neighboring planets.',
        plain:
          '“And this observatory of his, by the way, later became well known and even famous everywhere in the Universe.” The same instrument that lets him describe the conditions of existence of beings on neighbouring planets is what he will use, in the later chapters, to research the beings of Earth.',
      },
      {
        theme: 3,
        idea:
          'Although the solar system Ors had been neglected because of its remoteness from the Center and for many other reasons, the Most Holy Cosmic Individuals surrounding our Common Father Endlessness had sent Messengers from time to time to the planets of this solar system.',
        plain:
          'To regulate more or less the process of existence of the three-brained beings arising there, and to bring it into accord with the general world harmony.',
      },
      {
        theme: 4,
        idea:
          'And thus to one of the planets of this solar system, the planet called “Earth”, a Messenger was once sent from our Endlessness — a certain Ashiata Shiemash.',
        plain:
          'The Messenger who is the subject of chapter 25, and whose entire work was destroyed, is introduced here in one clause.',
      },
      {
        theme: 4,
        idea:
          'And as Beelzebub had fulfilled a special task indispensable to his mission, this Messenger, upon his return to the Sun Absolute, earnestly besought His Endlessness to pardon the once young and fiery but now aged Beelzebub.',
        plain:
          'This is the only account the book gives of how the pardon came. Beelzebub did not ask. Ashiata Shiemash asked for him — because Beelzebub had done something the Messenger could not have done without.',
      },
      {
        theme: 4,
        idea:
          'In view of this request of Ashiata Shiemash, and also of the modest and conscious existence of Beelzebub himself, our Maker Creator pardoned him and gave him permission to return to the place of his arising.',
        plain:
          'Two grounds are given: another being’s request, and Beelzebub’s own modest and conscious existence during the exile. The second is the one that matters.',
      },
      {
        theme: 5,
        idea:
          'His influence and authority, far from having declined during his exile, had on the contrary greatly increased.',
        plain:
          'Since all those around him clearly recognized that, thanks to the long years he had spent in unaccustomed conditions, his knowledge and experience had inevitably been broadened and deepened.',
      },
      {
        theme: 5,
        idea:
          'And so, when events of great importance occurred on one of the planets of the solar system Pandetznokh, Beelzebub’s old friends decided to intrude upon him and invite him to the conference concerning these events.',
        plain:
          'That is the reason for the whole journey. The exile, which he experienced as a punishment, is what made him worth asking.',
      },
      {
        theme: 6,
        idea:
          'At the time to which our tale refers, all those aboard the big space ship Karnak were occupied either with their duties, or simply with actualizing what is called “active being-mentation”.',
        plain:
          'Among the passengers one very handsome boy stood out; he was always near Beelzebub himself. This was Hassein, the son of Beelzebub’s favorite son, Tooloof.',
      },
      {
        theme: 6,
        idea:
          'After his return home from exile, Beelzebub had seen his grandson Hassein for the first time and, appreciating his good heart — and also owing to what is called “family attraction” — had taken an instant liking to him.',
        plain:
          'He had never met the boy before. The first time he did, he liked him at once.',
      },
      {
        theme: 6,
        idea:
          'And as the moment happened to coincide with the time when the Reason of young Hassein needed to be developed, Beelzebub, now having a good deal of free time, took charge of the education of his grandson himself, and from then on kept Hassein with him wherever he went.',
        plain:
          'For his part, Hassein so loved his grandfather that he would not stir a step without him, and eagerly absorbed everything he said or taught.',
      },
      {
        theme: 6,
        idea:
          'As this narrative begins, Beelzebub, Hassein, and Ahoon, the devoted old servant who always accompanied Beelzebub everywhere, were sitting on the highest “kasnik”, or upper deck, of the Karnak.',
        plain:
          'They were sitting under the “kalnokranonis”, a sort of glass bell, talking among themselves while observing the boundless space.',
      },
      {
        theme: 7,
        idea:
          'Beelzebub was speaking about the solar system where he had spent many years. He was describing the peculiarities of the nature of a planet called “Venus”.',
        plain:
          'The first thing the reader hears Beelzebub say is about Venus — and then the chapter stops.',
      },
      {
        theme: 7,
        idea:
          'During the conversation, word was brought to Beelzebub that the captain of the ship wished to speak with him, and Beelzebub gave his consent.',
        plain:
          'Which is the hinge of the whole book: the grandfather leaves the boy, the captain takes over, and the next chapter begins with the captain explaining the cylinder.',
      },
    ],
  },
  {
    id: 'tales-3',
    book: 'tales',
    n: 3,
    label: 'Chapter 3',
    part: 'First Book',
    title: 'The Cause of the Delay in the Falling of the Ship Karnak',
    gist: 'The captain asks Beelzebub’s advice about the comet Sakoor and the zilnotrago lying on their route; Beelzebub answers with a saying of Mullah Nasr Eddin, chooses the delay, and fills it with an account of the beings of Mars, of the cold planet, of the Moon and of the Earth — and then with the captain’s own history.',
    themes: [
      {
        title: 'The captain enters, and asks for advice',
        summary: 'A greeting of ceremony, and a difficulty put to a superior.',
      },
      {
        title: 'Two kilprenos, and the solar system Vuanik',
        summary: 'A measure of time, and the place it leads to.',
      },
      {
        title: 'The comet Sakoor, or the Madcap',
        summary: 'A named body, and a second name that tells you how it is regarded.',
      },
      {
        title: 'The zilnotrago left in the track',
        summary: 'A gas, and what it does to a being that takes it in.',
      },
      {
        title: 'The two alternatives, and why neither is good',
        summary: 'A detour and a wait, costed against each other.',
      },
      {
        title: 'Beelzebub does not know how to advise',
        summary: 'An admission, and then a diversion into another world’s wisdom.',
      },
      {
        title: 'The saying that settles it',
        summary: 'A pithy terrestrial sentence, applied to a cosmic problem.',
      },
      {
        title: 'Contemporary ships, and bliss-stokirno',
        summary: 'Beelzebub proposes a subject, and tells the captain what he wants to hear about.',
      },
      {
        title: 'Hassein dances, and Ahoon calls him an egoist',
        summary: 'A boy’s joy, and an old servant’s reproach.',
      },
      {
        title: 'Hassein’s defence: it is not egoism',
        summary: 'A boy argues that his joy is reasonable, and cites his grandfather’s own words.',
      },
      {
        title: 'Beings on almost all the planets',
        summary: 'A direct answer, and then the qualification that makes it precise.',
      },
      {
        title: 'The beings of Mars, and the karoona form',
        summary: 'An exile’s neighbours, described by what their bodies are for.',
      },
      {
        title: 'The cold planet, and the toosook form',
        summary: 'A second world, and a body shaped by cold and by digestion.',
      },
      {
        title: 'The small planet called Moon',
        summary: 'A neighbour observed at close range, and the beings on it.',
      },
      {
        title: 'A mad climate, and two glorious periods',
        summary: 'Weather that cannot be predicted, and two intervals that can.',
      },
      {
        title: 'Earth, and the Moon as its fragment',
        summary: 'A larger neighbour, and an origin that explains the small one.',
      },
      {
        title: 'The captain’s own history',
        summary: 'A career, a father, and a service that began at the same moment as Beelzebub’s exile.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea: 'The opening: “SOON AFTERWARD the captain entered and, having greeted Beelzebub with all the ceremony appropriate to one of his rank, said”',
        plain: 'The ceremony is appropriate to one of his rank. Beelzebub notes the formality without commenting on it.',
      },
      {
        theme: 0,
        idea: 'The difficulty is named at once: “An ’inevitability’ lies directly in the line of our course and will hinder our ’falling’ by the shortest route.”',
        plain: 'An inevitability lying in the line of the course. The word is Beelzebub’s own, and it is the whole of the problem.',
      },
      {
        theme: 0,
        idea: 'And the consequence: the ship’s “falling” would be hindered “by the shortest route.”',
        plain: 'Falling is the beings’ word for the journey through space. Beelzebub uses their term throughout.',
      },
      {
        theme: 1,
        idea: 'The measure given: “if we follow our intended course, in two ’kilprenos’ our ship will be passing through the solar system ’Vuanik.’”',
        plain: 'Two kilprenos, and a solar system named. The captain states the timetable exactly.',
      },
      {
        theme: 1,
        idea: 'The footnote defines the unit: “’Kilpreno’ in the language of Beelzebub means a certain period of time of approximately the same duration as what is called an ’hour’ on the Earth”',
        plain: 'An hour, approximately. Beelzebub supplies the equivalent for Hassein rather than leaving the term bare.',
      },
      {
        theme: 1,
        idea: 'So the point of the trouble is fixed in advance, and before any advice is given.',
        plain: 'The difficulty is arithmetical before it is moral. Beelzebub’s answer will turn on that order.',
      },
      {
        theme: 2,
        idea: 'The comet: “there will also pass, about one kilpreno before, the great comet belonging to that solar system and named ’Sakoor’ or, as it is sometimes called, ’the Madcap.’”',
        plain: 'Two names, and the second is the one that matters. A comet called a madcap is not feared for its size.',
      },
      {
        theme: 2,
        idea: 'And the timing: it passes “about one kilpreno before” the ship.',
        plain: 'One kilpreno before, so the two passages do not coincide. The danger is a residue, not a collision.',
      },
      {
        theme: 2,
        idea: 'So if we keep to our proposed course, we must inevitably cross the space through which this comet will have passed.',
        plain: 'Inevitably cross. The captain’s conclusion follows from the timetable and is not in doubt.',
      },
      {
        theme: 3,
        idea: 'What the comet leaves: “this mad comet always leaves a great deal of ’zilnotrago’ in its track”',
        plain: 'A great deal, always. The residue is regular, not exceptional.',
      },
      {
        theme: 3,
        idea: 'And its effect: “which on entering the planetary body of a being disorganizes most of its functions until all the zilnotrago has been volatilized.”',
        plain: 'Most of its functions, and until it has been volatilized. The disorganisation is temporary and total.',
      },
      {
        theme: 3,
        idea: 'The footnote explains it: “’Zilnotrago’ is the name of a gas similar to what is called on the Earth ’cyanic acid.’”',
        plain: 'Cyanic acid, approximately. Again Beelzebub translates rather than assumes.',
      },
      {
        theme: 3,
        idea: 'Note what is disorganised: the planetary body of a being, not the ship.',
        plain: 'The danger is to bodies, not to machinery. That fact decides the captain’s choice.',
      },
      {
        theme: 4,
        idea: 'The first idea, rejected: “I thought at first,” continued the captain, “of avoiding the zilnotrago by steering the ship around this zone, but this would mean a long detour and would greatly prolong our” — a footnote on the kilpreno falls in mid-sentence — “voyage”',
        plain: 'Steering around, and the cost of it. The captain considered the obvious solution first.',
      },
      {
        theme: 4,
        idea: 'The second, worse: “to wait somewhere until the zilnotrago is dispersed would take still longer.”',
        plain: 'Still longer. Waiting is the lesser evil on time and the greater on wear.',
      },
      {
        theme: 4,
        idea: 'So the captain puts the decision up: “Faced with these alternatives, I cannot decide on my own what to do”',
        plain: 'Cannot decide on my own. The captain does not pretend to an authority he has not got.',
      },
      {
        theme: 4,
        idea: 'And the reason he comes: “so I am venturing to trouble Your Right Reverence for the benefit of your wise advice.”',
        plain: 'Venturing to trouble. The deference is complete, and Beelzebub will answer it in kind.',
      },
      {
        theme: 5,
        idea: 'The admission: “Really, I do not know how to advise you, my dear Captain.”',
        plain: 'He does not know. Beelzebub says so plainly, and the sentence that follows is the surprise of the chapter.',
      },
      {
        theme: 5,
        idea: 'And the turn: “Ah yes, in that solar system where I existed for a long time, there is a planet named ’Earth’”',
        plain: 'Ah yes. The recollection is immediate, and the planet named is the one the whole book is about.',
      },
      {
        theme: 5,
        idea: 'And the beings on it: “on which there arose, and still continue to arise, very strange three-centered beings”',
        plain: 'Arose, and still continue to arise. The tense carries the beings’ permanence.',
      },
      {
        theme: 5,
        idea: 'The particular being named: “on one of the continents of that planet called ’Asia,’ there arose a very wise three-brained being named Mullah Nasr Eddin.”',
        plain: 'Asia, and a wise being named. Beelzebub reaches for a sage rather than a rule.',
      },
      {
        theme: 6,
        idea: 'What the sage had for everything: “For each and every peculiar situation, great and small, in the existence of the beings there,” Beelzebub continued, “this terrestrial sage, Mullah Nasr Eddin, had an apt and pithy saying.”',
        plain: 'Great and small alike. The saying covers every case, which is why it is trusted.',
      },
      {
        theme: 6,
        idea: 'Why Beelzebub used them: “As all his sayings were full of the sense of truth for the beings of that planet, I too always used them as a guide, for the sake of having a comfortable existence there.”',
        plain: 'For the sake of having a comfortable existence. Beelzebub’s motive is practical, and he does not disguise it.',
      },
      {
        theme: 6,
        idea: 'The saying itself: “’You can’t jump over your knees, and it’s absurd to try to kiss your own elbow!’”',
        plain: 'You can’t jump over your knees. The image is exact: the act described is not merely hard but anatomically absurd.',
      },
      {
        theme: 6,
        idea: 'And the application: “I now say the same to you, and add there is nothing to be done.”',
        plain: 'Nothing to be done. The saying is not a consolation; it is a statement of the facts.',
      },
      {
        theme: 6,
        idea: 'The principle drawn from it: “When faced with an event arising from forces immeasurably greater than one’s own, one must submit.”',
        plain: 'Immeasurably greater, and one must submit. This is the chapter’s stated rule, and Hassein will repeat it later.',
      },
      {
        theme: 6,
        idea: 'But submission does not remove the choice: “The only question is, which of the alternatives you mentioned should be chosen—that is, to wait or add to our journey by a detour.”',
        plain: 'The only question left is which alternative. To bow to the inevitable is not to abandon judgement.',
      },
      {
        theme: 6,
        idea: 'And the test proposed: “suppose that by making the detour we should save a little time What do you think? Is the wear and tear on our ship’s machinery worthwhile for the sake of ending our journey a little sooner?”',
        plain: 'A little time, against wear and tear. Beelzebub reframes the question as a cost, not a preference.',
      },
      {
        theme: 6,
        idea: 'The conclusion: “If a detour would involve even the slightest damage to our ship, then in my opinion we ought to give preference to your second suggestion”',
        plain: 'Even the slightest damage. The threshold is set low, and the second suggestion wins.',
      },
      {
        theme: 6,
        idea: 'And the reason: “and stop somewhere until the path is cleared of the noxious zilnotrago That would at least spare our ship useless damage”',
        plain: 'Useless damage. The word useless is the whole argument: the damage would buy nothing.',
      },
      {
        theme: 6,
        idea: 'With a purpose attached: “And we will try to fill the time of this unforeseen delay with something useful for us all.”',
        plain: 'Something useful for us all. The delay is to be spent, not endured.',
      },
      {
        theme: 7,
        idea: 'The proposal: “it would give me personally great pleasure to talk with you about contemporary ships in general and our ship in particular.”',
        plain: 'Personally great pleasure. Beelzebub states his own wish, and the captain will oblige it.',
      },
      {
        theme: 7,
        idea: 'And the reason: “A great many inventions that I still know nothing about have been made in this field during my absence from these parts.”',
        plain: 'Inventions he knows nothing about. Beelzebub admits the gap in his knowledge openly.',
      },
      {
        theme: 7,
        idea: 'The comparison with his own time: “In my time, for instance, these big trans-space ships were so complicated and cumbersome that it took almost half their power to carry the materials needed to elaborate the energy for their locomotion.”',
        plain: 'Almost half their power went to carrying the materials for their own energy. The inefficiency is stated as a proportion.',
      },
      {
        theme: 7,
        idea: 'And the praise of the present: “But contemporary ships, in their simplicity and the freedom they offer for all being-manifestations, are the very model of ’bliss-stokirno.’”',
        plain: 'Bliss-stokirno, a state of being at ease. A ship is praised for the freedom it gives to manifestations.',
      },
      {
        theme: 7,
        idea: 'The test of a good ship: “At times you even forget that you are not on one of the planets”',
        plain: 'You forget you are not on a planet. The highest praise Beelzebub offers a machine.',
      },
      {
        theme: 7,
        idea: 'And the request: “So, I should very much like to know how this marvel was brought about and how the contemporary ships work.”',
        plain: 'How the marvel was brought about. Beelzebub asks to be instructed, and the captain will be.',
      },
      {
        theme: 7,
        idea: 'The dismissal: “Now go, my dear Captain, and make all the arrangements for this necessary stop.”',
        plain: 'A necessary stop, and the arrangements for it. The decision is executed at once.',
      },
      {
        theme: 7,
        idea: 'And the promise: “when you are quite free, come back and we will pass the time of our unavoidable delay in conversation useful for us all.”',
        plain: 'Unavoidable delay, and conversation useful for us all. The chapter’s frame is set.',
      },
      {
        theme: 8,
        idea: 'Hassein’s reaction: “When the captain had gone, Hassein suddenly sprang to his feet and began to dance and clap his hands, shouting ’Oh, I’m glad, I’m glad, I’m glad about this!’”',
        plain: 'I’m glad, three times. The repetition is the boy’s, and Beelzebub lets it stand.',
      },
      {
        theme: 8,
        idea: 'Beelzebub’s look: “Beelzebub looked with affection on these joyful manifestations of his favorite”',
        plain: 'With affection. Beelzebub watches the joy without interrupting it.',
      },
      {
        theme: 8,
        idea: 'And Ahoon’s: “but old Ahoon could not restrain himself and, shaking his head reproachfully muttered half to himself that the boy was a growing ’egoist.’”',
        plain: 'Half to himself, and reproachfully. Ahoon objects without addressing the boy.',
      },
      {
        theme: 8,
        idea: 'The word used: a growing “egoist.”',
        plain: 'A growing egoist. Ahoon’s charge is that the boy’s joy is self-regarding.',
      },
      {
        theme: 8,
        idea: 'Hassein hears it anyway: “Hearing what Ahoon had called him, Hassein stopped in front of him and with a mischievous glance said”',
        plain: 'With a mischievous glance. Hassein does not pretend not to have heard.',
      },
      {
        theme: 8,
        idea: 'And the opening of his answer: “Don’t be angry with me, dear Ahoon.”',
        plain: 'Don’t be angry with me. The address is gentle, and the correction that follows is direct.',
      },
      {
        theme: 9,
        idea: 'The distinction drawn: “The reason for my joy is not egoism but only this happy coincidence.”',
        plain: 'Not egoism but a happy coincidence. Hassein separates the feeling from its object.',
      },
      {
        theme: 9,
        idea: 'What he points to: “You heard him, didn’t you? My beloved grandfather didn’t only decide to make a stop but also promised the captain to talk with him.”',
        plain: 'Two things happened, not one: a stop, and a promise. The promise is what Hassein is glad of.',
      },
      {
        theme: 9,
        idea: 'And the inference: “And you know very well that my grandfather’s talks always lead to stories of places where he has been”',
        plain: 'Always lead to stories. The talks are a reliable channel to the tales.',
      },
      {
        theme: 9,
        idea: 'And what the stories do: “and you know how wonderfully he tells his stories, and how much new and interesting information is ’crystallized’ in our presences through these tales.”',
        plain: 'Crystallized in our presences. Hassein uses Beelzebub’s own technical term, correctly.',
      },
      {
        theme: 9,
        idea: 'The question he puts: “Where is the egoism?”',
        plain: 'Where is the egoism? The challenge is left open rather than answered for him.',
      },
      {
        theme: 9,
        idea: 'His first argument: “Hasn’t he, of his own free will, after weighing with his wise Reason all the circumstances of this unforeseen event, decided to make a stop, which evidently doesn’t upset his plans too much?”',
        plain: 'Of his own free will, and after weighing with his wise Reason. Hassein cites the proper faculties.',
      },
      {
        theme: 9,
        idea: 'The second: “It seems to me that my dear grandfather has no reason to hurry.”',
        plain: 'No reason to hurry. The grandfather is not in fact pressed for time.',
      },
      {
        theme: 9,
        idea: 'And the reason: “Everything he needs for his rest and comfort is here on the Karnak, and here also are many who love him and whom he loves.”',
        plain: 'Everything he needs is here, and so are people who love him. The complaint would be about deprivation that does not exist.',
      },
      {
        theme: 9,
        idea: 'The third, and the strongest: “Didn’t he just say that we must not oppose forces higher than our own”',
        plain: 'Hassein quotes his grandfather back at Ahoon, and quotes him accurately.',
      },
      {
        theme: 9,
        idea: 'And he goes on: “adding that not only should we not oppose them but should even submit to them and accept all their results with reverence”',
        plain: 'Submit, and accept with reverence. The duty Hassein names is the one Beelzebub had just stated.',
      },
      {
        theme: 9,
        idea: 'And the closing of the quotation: “at the same time praising and glorifying the marvelous and providential works of our Lord Creator?”',
        plain: 'Praising and glorifying at the same time. It is not sullenness that Beelzebub asks for.',
      },
      {
        theme: 9,
        idea: 'Hassein’s real reason: “I’m glad, not because of the mishap, but because this unforeseen event from Above enables us to listen once more to the tales of my dear grandfather.”',
        plain: 'Not because of the mishap. Hassein distinguishes the event from its consequence, exactly as Ahoon asked him to.',
      },
      {
        theme: 9,
        idea: 'And the challenge: “Is it my fault that the circumstances have turned out to be so desirable and happy for me?”',
        plain: 'Is it my fault? The circumstances are not of his making.',
      },
      {
        theme: 9,
        idea: 'The conclusion he draws: “No, dear Ahoon, you shouldn’t scold me, but should even join me in expressing gratitude to the Source of all beneficent results.”',
        plain: 'Should even join me in expressing gratitude. Hassein’s answer to a reproach is an invitation to thankfulness.',
      },
      {
        theme: 9,
        idea: 'And Beelzebub’s verdict: “All this time Beelzebub had been listening attentively and with a smile to the chatter of his favorite”',
        plain: 'Attentively and with a smile. He heard the whole argument, and approved of it.',
      },
      {
        theme: 9,
        idea: 'The reward: “You are right, dear Hassein, and for being right, even before the captain returns I shall tell you anything you like.”',
        plain: 'For being right. Beelzebub pays for correct reasoning, not for merit.',
      },
      {
        theme: 9,
        idea: 'And what the boy does: “Upon hearing this, the boy at once ran and sat at Beelzebub’s feet and, after thinking a little, said”',
        plain: 'Ran and sat at his feet. The gesture is the whole of the relationship in one image.',
      },
      {
        theme: 9,
        idea: 'Hassein’s first remark: “Dear Grandfather, you have already told me so much about the solar system where you spent so many years that by now I could probably go on, by my own logic, to describe in detail the nature of that peculiar corner of our Universe.”',
        plain: 'By my own logic he could describe it. Hassein claims what he has absorbed, and does not claim more.',
      },
      {
        theme: 9,
        idea: 'And the question he actually wants answered: “But I am curious to know whether three-brained beings dwell on the planets of that solar system, and whether ’higher being-bodies’ are coated in them”',
        plain: 'Two questions: are there beings there, and are they coated. The second is the technical one.',
      },
      {
        theme: 9,
        idea: 'How he asks it: “This is what I should like you to tell me about, said Hassein, looking up affectionately at his grandfather.”',
        plain: 'Looking up affectionately. The manner is the same as Ahoon’s observation of Beelzebub earlier.',
      },
      {
        theme: 10,
        idea: 'The answer: “’Yes,’ replied Beelzebub, ’three-brained beings dwell on almost all planets of that solar system also, and higher being-bodies can be coated in almost all of them.’”',
        plain: 'Almost all, twice. Beelzebub answers the question exactly and does not generalise beyond it.',
      },
      {
        theme: 10,
        idea: 'And the term for it: “Higher being-bodies or, as they are called on some planets of that solar system, ’souls,’”',
        plain: 'Souls, on some planets. The word is local, not universal, and Beelzebub says so.',
      },
      {
        theme: 10,
        idea: 'The exception is stated at once: “are coated in three-brained beings inhabiting all the planets except those before reaching which the emanations of our Most Holy Sun Absolute, through repeated deflections, have gradually lost the fullness of their strength”',
        plain: 'Repeated deflections, and a loss of fullness. Coating fails where the emanations have thinned.',
      },
      {
        theme: 10,
        idea: 'And the consequence: “and no longer contain the vivifying power needed for coating higher being-bodies.”',
        plain: 'The vivifying power is what is missing. Without it the body is coated but not enlivened.',
      },
      {
        theme: 10,
        idea: 'So the limit is physical, not moral: “those before reaching which the emanations of our Most Holy Sun Absolute, through repeated deflections, have gradually lost the fullness of their strength”',
        plain: 'A limit of distance and deflection. Beelzebub gives no ethical reason for it.',
      },
      {
        theme: 10,
        idea: 'And the adaptation: “on each planet of that solar system the planetary bodies of the three-brained beings are coated and take on an exterior form corresponding to the nature of that planet, adapting to it in every detail”',
        plain: 'Corresponding to the nature of that planet. Form follows environment, in every detail.',
      },
      {
        theme: 10,
        idea: 'And the qualifier: “adapting to it in every detail.”',
        plain: 'In every detail. Beelzebub allows no residual mismatch between form and world.',
      },
      {
        theme: 11,
        idea: 'The introduction: “On the planet Mars, for instance, where we were exiled, the three-brained beings are coated with a planetary body having a form— how shall I tell you?—like a ’karoona’”',
        plain: 'Where we were exiled. Beelzebub notes his own exile in passing, and then searches for the word.',
      },
      {
        theme: 11,
        idea: 'The form described: “that is to say, they have a long broad trunk, amply provided with fat, and a head with enormous protruding and shining eyes.”',
        plain: 'A trunk, and enormous shining eyes. The description is anatomical, and unflattering only by our standards.',
      },
      {
        theme: 11,
        idea: 'And the rest of it: “On the back of this huge planetary body of theirs are two large wings, and on the underside two comparatively small feet with very strong claws.”',
        plain: 'Two large wings, and two comparatively small feet. Beelzebub gives the proportions as well as the parts.',
      },
      {
        theme: 11,
        idea: 'What the body is for: “Almost the entire strength of this huge planetary body is adapted by nature to generate energy for their eyes and their wings”',
        plain: 'Almost the entire strength, for eyes and wings. The body is an engine for two functions.',
      },
      {
        theme: 11,
        idea: 'The result for sight: “the three-brained beings breeding on that planet can see freely everywhere, however great the ’kldatsakhti’”',
        plain: 'However great the kldatsakhti. Darkness is not an obstacle on Mars.',
      },
      {
        theme: 11,
        idea: 'And the footnote: “’Kldatsakhti’ means ’darkness’”',
        plain: 'Darkness. Beelzebub translates the term when the meaning would otherwise be lost.',
      },
      {
        theme: 11,
        idea: 'The result for movement: “and can move about not only on the planet but also in its atmosphere, and occasionally some of them even manage to travel beyond its limits.”',
        plain: 'Beyond its limits, occasionally. Even the Mars beings do not all leave.',
      },
      {
        theme: 11,
        idea: 'Note the order of the praise: sight first, then movement, then a marginal escape.',
        plain: 'Three capacities, ranked. Beelzebub’s list is a statement of what the body was built for.',
      },
      {
        theme: 12,
        idea: 'The setting: “On another planet not far from the planet Mars, owing to the intense cold there, the three-brained beings are covered with thick soft wool”',
        plain: 'Thick soft wool, owing to the intense cold. The adaptation is stated as cause and effect.',
      },
      {
        theme: 12,
        idea: 'The form: “The outer form of these three-centered beings is like that of a ’toosook,’ that is, it resembles a kind of double sphere”',
        plain: 'A double sphere. Beelzebub reaches for a familiar Earth object again.',
      },
      {
        theme: 12,
        idea: 'And the division of labour: “the upper sphere serving to contain the principal organs of the planetary body, and the lower one the organs for the transformation of the ’first and second being-foods.’”',
        plain: 'Upper for the principal organs, lower for the transformation of being-foods. The body is sorted by function.',
      },
      {
        theme: 12,
        idea: 'The upper sphere: “In the upper sphere there are three apertures opening outward; two serve for sight and the third for hearing.”',
        plain: 'Three apertures, two for sight and one for hearing. Sight is given twice the share.',
      },
      {
        theme: 12,
        idea: 'The lower sphere: “The lower sphere has only two apertures: one in front for the taking in of the first and second being-foods, and the other at the back for the elimination of residues from the organism”',
        plain: 'Only two apertures. The lower sphere takes in and sends out, and nothing else.',
      },
      {
        theme: 12,
        idea: 'And the feet: “To the lower sphere are attached two strong sinewy feet, and on each of these is a protuberance that serves the same purpose as our fingers.”',
        plain: 'A protuberance serving as our fingers. Beelzebub compares to himself, which he rarely does.',
      },
      {
        theme: 12,
        idea: 'So the two worlds differ in what their bodies are for: eyes and wings on Mars, sight and digestion on the cold planet.',
        plain: 'Two adaptations, and neither is preferred. Beelzebub reports both without ranking them.',
      },
      {
        theme: 13,
        idea: 'The introduction: “There is still another planet in that solar system, my dear boy, quite a small one, bearing the name ’Moon.’”',
        plain: 'Quite a small one. Beelzebub’s tone softens when he reaches the Moon.',
      },
      {
        theme: 13,
        idea: 'Its nearness: “During its movement this peculiar little planet often came very near our planet Mars”',
        plain: 'Often came very near. The proximity is what made observation possible.',
      },
      {
        theme: 13,
        idea: 'And the watching: “sometimes for whole kilprenos I took great pleasure in observing, through the ’teskooano,’ in my observatory, the process of existence of the three-brained beings who inhabit it.”',
        plain: 'For whole kilprenos, and with great pleasure. Beelzebub spent his exile watching these beings.',
      },
      {
        theme: 13,
        idea: 'The footnote: “’Teskooano’ means ’telescope’”',
        plain: 'Telescope. The instrument is named, and with it the Beelzebub’s own method.',
      },
      {
        theme: 13,
        idea: 'What he admired: “Though the beings of this planet have very frail planetary bodies, they have an indomitable spirit, which gives them an extraordinary perseverance and capacity for work.”',
        plain: 'Frail bodies, indomitable spirit. The contrast is the whole of Beelzebub’s admiration.',
      },
      {
        theme: 13,
        idea: 'And the capacity: “an extraordinary perseverance and capacity for work.”',
        plain: 'Perseverance and capacity for work. Two qualities, and they belong together.',
      },
      {
        theme: 13,
        idea: 'Their form: “Their external form is like that of large ants, and like them they are always bustling about, working both on and within their planet.”',
        plain: 'Like large ants, and bustling. Work on and within the planet covers everything they do.',
      },
      {
        theme: 13,
        idea: 'And the result: “The results of their ceaseless activity are already plainly visible.”',
        plain: 'Already plainly visible. Beelzebub points to evidence rather than assertion.',
      },
      {
        theme: 13,
        idea: 'The evidence: “I once happened to notice that in two of our years they had ’tunneled’ the whole of their planet.”',
        plain: 'The whole of their planet, in two of our years. The scale is stated as a measurement.',
      },
      {
        theme: 13,
        idea: 'And the reason they had to: “They were obliged to undertake this task on account of the abnormal ’climatic conditions’ there”',
        plain: 'Obliged, on account of the climate. The tunneling is survival, not ambition.',
      },
      {
        theme: 13,
        idea: 'The cause of the abnormality: “caused by the fact that this planet arose unexpectedly, and therefore the regulation of its climatic harmony had not been prearranged by the Higher Powers.”',
        plain: 'Arose unexpectedly, and so climatic harmony was not prearranged. The defect is administrative, in a cosmic sense.',
      },
      {
        theme: 13,
        idea: 'So the beings’ virtue is a response to a defect: “they have an indomitable spirit” in a world whose harmony was never set.',
        plain: 'The indomitable spirit answers an unprearranged climate. Beelzebub’s admiration has a cause.',
      },
      {
        theme: 14,
        idea: 'The judgement: “The climate of this planet is truly ’mad,’”',
        plain: 'Truly mad. Beelzebub uses the same word family as he used for the comet.',
      },
      {
        theme: 14,
        idea: 'And the comparison: “and in its variability could give points to the most high-strung, hysterical women existing on another planet of that solar system, which I shall also tell you about.”',
        plain: 'Could give points to, and the comparison is to the women of another planet. Beelzebub defers the subject.',
      },
      {
        theme: 14,
        idea: 'The cold: “Sometimes the cold is so intense on this Moon that everything is frozen through and through, and it becomes impossible for beings to breathe in the open atmosphere”',
        plain: 'Impossible to breathe in the open atmosphere. The cold is not merely severe but unbreathable.',
      },
      {
        theme: 14,
        idea: 'The heat: “and then suddenly it gets so hot that you could fry an egg in a Jiffy.”',
        plain: 'Fry an egg in a Jiffy. Beelzebub uses an Earth idiom, and the abruptness is the point.',
      },
      {
        theme: 14,
        idea: 'So the two extremes are named in one sentence, with no middle.',
        plain: 'Frozen through, and suddenly frying. The variability is the description.',
      },
      {
        theme: 14,
        idea: 'The exceptions: “There are only two short periods on that peculiar little planet, namely, before and after it completes its orbit around a neighboring planet”',
        plain: 'Only two short periods, and both tied to an orbit around a neighbouring planet. The good weather has a cause.',
      },
      {
        theme: 14,
        idea: 'And what they are like: “when the weather is so glorious that” — a footnote on the telescope falls in mid-sentence — “for several rotations the whole planet is in bloom”',
        plain: 'So glorious that the whole planet is in bloom. Beelzebub’s praise is unreserved.',
      },
      {
        theme: 14,
        idea: 'And the yield: “and yields the various products for the first being-food of its inhabitants—even greatly in excess of what they need for existence”',
        plain: 'Greatly in excess of what they need. More than requirement, and stated as excess.',
      },
      {
        theme: 14,
        idea: 'And where they live: “in that strange intraplanetary kingdom they have devised, where they are sheltered from the vagaries of this mad climate”',
        plain: 'An intraplanetary kingdom they have devised. The tunneling made a shelter inside the planet.',
      },
      {
        theme: 14,
        idea: 'And the shelter’s purpose: “and all the inharmonious changes in the state of the atmosphere.”',
        plain: 'Inharmonious changes, sheltered against. The work was for harmony that was never prearranged.',
      },
      {
        theme: 15,
        idea: 'The introduction: “Not far from that small planet is another, larger planet, which occasionally comes quite close to Mars, and is called ’Earth.’”',
        plain: 'Larger, and called Earth. Beelzebub names the reader’s own planet as a neighbour.',
      },
      {
        theme: 15,
        idea: 'And the origin: “The Moon is actually a fragment of this Earth, which must now constantly maintain the Moon’s existence.”',
        plain: 'A fragment of this Earth. The Moon’s existence is a debt the Earth pays constantly.',
      },
      {
        theme: 15,
        idea: 'On Earth too: “On the planet Earth also, three-brained beings are formed, and they too contain all the data for higher being-bodies to be coated in them.”',
        plain: 'All the data for higher being-bodies. Earth beings are complete in the technical sense.',
      },
      {
        theme: 15,
        idea: 'But the comparison is unflattering: “But in ’strength of spirit’ they do not begin to compare with the beings breeding on the little planet I just mentioned”',
        plain: 'Do not begin to compare. The Moon beings, with frail bodies, are set above the Earth beings.',
      },
      {
        theme: 15,
        idea: 'So the ranking is by spirit, not by body or by coating.',
        plain: 'Strength of spirit is the criterion. Beelzebub has ranked worlds by a quality, not by advancement.',
      },
      {
        theme: 15,
        idea: 'The external form: “The external coating of the three-brained beings of that planet Earth closely resembles our own”',
        plain: 'Closely resembles our own. Beelzebub includes himself among “our.”',
      },
      {
        theme: 15,
        idea: 'With one difference: “except that their skin is a little slimier than ours”',
        plain: 'A little slimier. The difference is minor, and stated as minor.',
      },
      {
        theme: 15,
        idea: 'And two absences: “Moreover, they have no tails, and their heads are without horns”',
        plain: 'No tails, and no horns. Beelzebub lists what Earth beings lack against his own kind.',
      },
      {
        theme: 15,
        idea: 'Then the worst: “But the worst thing about them is their feet, for they have no hoofs”',
        plain: 'The worst thing about them. Beelzebub reserves a superlative, and spends it on feet.',
      },
      {
        theme: 15,
        idea: 'The remedy they invented: “It is true that for protection against external influences they have invented what they call ’boots’”',
        plain: 'Boots, invented for protection. The beings remedy a defect of form by apparatus.',
      },
      {
        theme: 15,
        idea: 'And the verdict: “but this invention does not do them much good.”',
        plain: 'Does not do them much good. The invention is acknowledged and dismissed in one clause.',
      },
      {
        theme: 15,
        idea: 'So the chapter’s account of Earth ends on the body, and not yet on the mind.',
        plain: 'Form first, and the mind next. Beelzebub keeps the two subjects separate.',
      },
      {
        theme: 15,
        idea: 'The mind: “Aside from the imperfection of their external form, their Reason is uniquely and utterly bizarre.”',
        plain: 'Uniquely and utterly bizarre. The phrase is stronger than anything said of the body.',
      },
      {
        theme: 15,
        idea: 'And the diagnosis: “Their ’being-Reason,’ owing to many causes that I may tell you about sometime, has gradually degenerated and at present is very, very strange, and peculiar in the highest degree.”',
        plain: 'Gradually degenerated, and very, very strange. Beelzebub postpones the causes, and repeats the intensifier.',
      },
      {
        theme: 15,
        idea: 'Which is as far as he gets: “Beelzebub was about to say more, but just then the captain of the ship entered.”',
        plain: 'About to say more. The account of Earth is cut off, and will not be resumed in this chapter.',
      },
      {
        theme: 15,
        idea: 'And the promise deferred: “So, promising the boy to tell him about the beings of the planet Earth some other time, he began to talk with the captain.”',
        plain: 'Some other time. The promise is to Hassein, and the interruption was not of his choosing.',
      },
      {
        theme: 15,
        idea: 'Beelzebub’s questions for the captain: “He asked the captain first to tell him who he was, how long he had been a captain, and how he liked his work”',
        plain: 'Three questions: who, how long, and whether he likes it. Beelzebub asks about the man before the ship.',
      },
      {
        theme: 15,
        idea: 'And the fourth: “and then to give him some information about contemporary cosmic ships.”',
        plain: 'The subject Beelzebub had asked for. The conversation returns to where it was left.',
      },
      {
        theme: 16,
        idea: 'The beginning: “’Your Right Reverence,’ the captain began, ’when I approached the age of a responsible being, I was destined by my father for this career in the service of our Endless Creator”',
        plain: 'Destined by his father, at the age of a responsible being. The career was chosen for him, and then accepted.',
      },
      {
        theme: 16,
        idea: 'And the service: “Starting in the lowest ranks on the trans-space ships, I ultimately became worthy to perform the duties of captain”',
        plain: 'From the lowest ranks, and became worthy. Beelzebub notes the ascent without comment.',
      },
      {
        theme: 16,
        idea: 'The present post: “and for eight years now I have been a captain on long-distance ships.”',
        plain: 'Eight years. The captain gives his own seniority exactly.',
      },
      {
        theme: 16,
        idea: 'His predecessor: “In this latest post of mine on the Karnak I succeeded my father”',
        plain: 'He succeeded his father on the Karnak. The post passed within one family.',
      },
      {
        theme: 16,
        idea: 'And the father’s record: “who had performed the duties of captain almost from the very beginning of world creation”',
        plain: 'Almost from the very beginning of world creation. The father’s service is measured against creation itself.',
      },
      {
        theme: 16,
        idea: 'His reward: “and who, after his long years of blameless service to His Endlessness, was held worthy of promotion to the post of governor of the solar system ’Kalman.’”',
        plain: 'Blameless service, and promotion to governor. The reward is a post, not a rest.',
      },
      {
        theme: 16,
        idea: 'The connection to Beelzebub: “I began my service just when Your Right Reverence was leaving for the place of your exile”',
        plain: 'The same moment as Beelzebub’s exile. Two lives begin together, and neither man mentions it.',
      },
      {
        theme: 16,
        idea: 'And his rank then: “I was then only a ’sweeper’ on the long-distance ships of that period.”',
        plain: 'Only a sweeper. The captain understates his own starting point, and Beelzebub lets him.',
      },
      {
        theme: 16,
        idea: 'The reflection: “Yes a long, long time has passed by”',
        plain: 'A long, long time. Beelzebub agrees, in the same words the captain used.',
      },
      {
        theme: 16,
        idea: 'And the theology of it: “Everything has changed and has been changed since then only our Lord and Sovereign remains unchanged”',
        plain: 'Everything has changed, and the Sovereign has not. The distinction is between what is made and what is not.',
      },
      {
        theme: 16,
        idea: 'The benediction: “May the blessings of ’Amenzano’ be on His Changelessness throughout eternity!”',
        plain: 'Amenzano, on His Changelessness. The captain’s piety is genuine and he offers it freely.',
      },
      {
        theme: 16,
        idea: 'So the chapter ends where it began, with a service measured in blamelessness and a Changelessness that does not change.',
        plain: 'Changelessness against change. The captain’s last word is the chapter’s, and Beelzebub does not correct it.',
      },
      {
        theme: 16,
        idea: 'Back to the ships: “Your Right Reverence has seen fit to remark, very justly, that the earlier ships were most inconvenient and cumbersome.”',
        plain: 'Seen fit to remark, very justly. The captain credits Beelzebub’s earlier judgement, which Beelzebub had volunteered.',
      },
      {
        theme: 16,
        idea: 'And the confirmation: “They were indeed very complicated and unwieldy I remember them well myself There is a vast difference between the ships of that time and now.”',
        plain: 'A vast difference. Both men agree, and the agreement is the captain’s evidence.',
      },
      {
        theme: 16,
        idea: 'The old fuel: “In our youth all the ships, both for intersystem and interplanetary communication, were still run on the cosmic substance ’elekilpomagtistzen,’ which is composed of two distinct parts of the omnipresent ’Okidanokh.’”',
        plain: 'Two distinct parts of the omnipresent Okidanokh. The substance is cosmic in origin and divided in composition.',
      },
      {
        theme: 16,
        idea: 'And the consequence: “And it was to produce this substance that the earlier ships had to carry such a quantity of materials.”',
        plain: 'They had to carry such a quantity of materials. This is the inefficiency Beelzebub had described from memory.',
      },
      {
        theme: 16,
        idea: 'The replacement: “But these ships did not remain in use very long after your departure; they were replaced by ships of the system of Saint Venoma.”',
        plain: 'Replaced by ships of the system of Saint Venoma. The chapter closes on a name, and on progress.',
      },
      {
        theme: 16,
        idea: 'So the delay that opened the chapter produces, by the end, a conversation about ships and a description of four planets.',
        plain: 'A delay that buys conversation. The chapter’s structure is the argument: nothing was lost by stopping.',
      },
    ],
  },
  {
    id: 'tales-4',
    book: 'tales',
    n: 4,
    label: 'Chapter 4',
    part: 'First Book',
    title: 'The Law of Falling',
    gist:
      'The captain’s account of Saint Venoma, who discovered the law of falling and then spent three looniases trying to make it usable — because an atmosphere gets in the way of a fall. The chapter is a complete engineering story: the law stated in full, the vacuum chamber with its sliding shutters, the substance elekilpomagtistzen, the Commission of Inspection under the Archangel Adossia, and the twenty-three years during which this system ran every line of trans-space communication before something better was rumored.',
    themes: [
      {
        title: 'Saint Venoma’s discovery',
        summary:
          'A saint taken from the planet Soort to Holy Planet Purgatory, whose favourite work was to find what new phenomena could come from combining laws that already existed.',
      },
      {
        title: 'The law itself',
        summary:
          'Stated in full, in his own words — and it is a statement about every part of the Universe, not about weight.',
      },
      {
        title: 'The atmosphere in the way',
        summary:
          'The law works in principle, but air, gases and fog prevent anything from actually falling. That problem took three looniases.',
      },
      {
        title: 'The chamber and the shutters',
        summary:
          'The construction itself, and the one secret that made it move “as lightly as a feather”.',
      },
      {
        title: 'Twenty-three years of use',
        summary:
          'Approved, blessed, commissioned — ideal in empty space, and real torture near a sun or planet.',
      },
      {
        title: 'What replaced it',
        summary:
          'The chapter ends on a rumour, and the rumour is the point.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea: 'The captain dates everything: “This happened in the year 185 by objective time calculation.”',
        plain:
          'Not a date on our calendar. “Objective time calculation” is the tale’s own term for reckoning by cosmic process rather than by any planet’s year.',
      },
      {
        theme: 0,
        idea:
          'Saint Venoma had been taken for his merits from the planet “Soort” to the “Holy Planet Purgatory”, and there devoted all his free time to his favourite work.',
        plain:
          'His favourite work was “to try to discover what new phenomena could be obtained from various combinations of lawful phenomena already existing”. That is the whole method of this chapter in one sentence.',
      },
      {
        theme: 0,
        idea:
          'In the course of his observations of cosmic laws he made a discovery which afterward became famous, and which he was the first to call the “law of falling”.',
        plain:
          'He gave it the name. Everything after this in the tale — every ship, every descent — runs on it.',
      },
      {
        theme: 1,
        idea:
          'He formulated it thus: “Everything existing in the world ‘falls to the bottom.’ The ‘bottom’ for any part of the Universe is its nearest ‘stability,’ and this stability is the point toward which all the lines of force from all directions converge.”',
        plain:
          'Note what “bottom” means here. It is not down. It is the nearest point of stability, and for any given part of the Universe that point is different.',
      },
      {
        theme: 1,
        idea:
          '“The centers of all the suns and planets of our Universe are precisely such points of stability … Each of these points is also a center of gravity that enables suns and planets to maintain their proper places.”',
        plain:
          'They are the lowest points of that region of space toward which forces from all directions inexorably tend, and where they concentrate. The same point that makes a ship fall is what holds a planet in place.',
      },
      {
        theme: 1,
        idea:
          'So when an object, wherever it may be, is dropped into space, it tends to fall on one or another sun or planet, depending on which this part of space belongs to.',
        plain:
          'That sun or planet is, for the given region, the stability — the bottom. There is no absolute down anywhere in the Universe; there is only the nearest stability.',
      },
      {
        theme: 1,
        idea:
          'From this Saint Venoma reasoned: “If this is so, could not this cosmic property be utilized for the locomotion we need between the spaces in the Universe?”',
        plain:
          'And from then on he worked along that line. A fall, deliberately chosen, becomes travel.',
      },
      {
        theme: 2,
        idea:
          'His further labours showed that although in principle this was possible, in fact the law of falling alone could not be employed fully — for the simple reason that the atmospheres surrounding most of the cosmic concentrations would hinder the direct falling of the object dropped in space.',
        plain:
          'The law is perfect and useless at the same time. Air gets in the way of falling. So he turned his whole attention to finding some means of overcoming the atmospheric resistance to ships constructed on the principle of falling.',
      },
      {
        theme: 2,
        idea: 'Three “looniases” later Saint Venoma did find such a means, and as soon as a suitable vessel had been completed under his direction he went to practical trials.',
        plain:
          'A loonias is a unit of cosmic time. Three of them is the cost of solving one problem — which is rather the point of the chapter.',
      },
      {
        theme: 3,
        idea:
          'The construction had the appearance of a large chamber, the walls of which were made of a special material somewhat like glass.',
        plain:
          'On every wall were fitted, so to say, “shutters” made of material impervious to the rays of the cosmic substance “elekilpomagtistzen”, and these shutters, although set close to the walls, could slide freely in any required direction.',
      },
      {
        theme: 3,
        idea: 'Within the chamber was placed a special “battery” which generated and supplied this substance elekilpomagtistzen.',
        plain:
          'Beelzebub adds, addressing Hassein’s father: “I was present myself, Your Right Reverence, at the first experiments in which Saint Venoma tested the principle he had discovered.”',
      },
      {
        theme: 3,
        idea:
          'The whole secret lay in this: when rays of elekilpomagtistzen were made to pass through this special glass, they destroyed everything in their path that the atmosphere of planets is usually composed of — “air”, “gases” of all kinds, “fog”, and so on.',
        plain:
          'This part of space became absolutely empty, without resistance to pressure, so that “if even an infant-being gave this enormous structure a push, it would move as lightly as a feather”.',
      },
      {
        theme: 3,
        idea:
          'On the outer side of this peculiar structure were appendages like wings, which were set in motion by this same substance and gave the impetus to move the immense structure in the required direction.',
        plain:
          'One substance does both jobs: it empties the chamber, and it drives the wings.',
      },
      {
        theme: 4,
        idea:
          'When the results of these experiments had been approved and blessed by the Commission of Inspection, under the presidency of the Archangel Adossia, the construction of a big ship on these principles was begun.',
        plain:
          'The ship was soon ready and commissioned for service, and this type of ship gradually displaced all the systems that had existed before.',
      },
      {
        theme: 4,
        idea:
          'Later the inconvenience of this system became more and more apparent; nevertheless it continued to be used exclusively on all the lines of trans-space communication.',
        plain:
          'That is a very particular kind of institution: known to be inconvenient, and still the only thing running.',
      },
      {
        theme: 4,
        idea:
          'It cannot be gainsaid that the ships constructed on this principle were ideal in atmosphereless spaces, and moved there with almost the speed of the “etzikolnianakhnian” rays issuing from planets.',
        plain:
          'In empty space they were close to perfect. The trouble began the moment there was something to fall toward.',
      },
      {
        theme: 4,
        idea:
          'Yet when they approached some sun or planet it became real torture for the beings directing them, as much complicated maneuvering was necessary because of this same law of falling.',
        plain:
          'As soon as a ship came into the atmospheric medium of some sun or planet that it had to pass, it immediately began to fall toward it, and great care and considerable knowledge were needed to keep the ship from falling off its course.',
      },
      {
        theme: 4,
        idea: 'While the ships were passing near any sun or planet, their speed often had to be reduced hundreds of times below their usual rate.',
        plain:
          'It was particularly difficult to steer them in any sphere where there was a large aggregation of “comets”.',
      },
      {
        theme: 4,
        idea:
          'Great demands were therefore made upon the beings who had to direct these ships, and they were prepared for their duties by beings of very high Reason.',
        plain:
          'The system worked. It worked because the beings running it were trained hard enough to compensate for a law that fights them the instant there is anything to fall toward.',
      },
      {
        theme: 5,
        idea:
          'In spite of these drawbacks, the system of Saint Venoma gradually replaced all the previous ones.',
        plain:
          'Which is how such systems usually persist: not because they are good, but because everything else was worse.',
      },
      {
        theme: 5,
        idea:
          'The ships of this system had been in existence for twenty-three years when it was first rumored that the Great Angel Hariton had invented a new type of ship for intersystem and interplanetary communication.',
        plain:
          'The chapter ends on that rumour, and the next chapter is Hariton’s answer to it. The lesson the book keeps returning to: even a solution that displaced every previous system is still only the current one.',
      },
    ],
  },

  {
    id: 'tales-5',
    book: 'tales',
    n: 5,
    label: 'Chapter 5',
    part: 'First Book',
    title: 'The System of Archangel Hariton',
    gist: 'The captain explains how the ships of the present day work: one cylinder that breathes in and out the matter of space and turns that into motion.',
    themes: [
      {
        title: 'One cylinder, no engine',
        summary: 'The whole mechanism is a single barrel that opens and closes by itself.',
      },
      {
        title: 'It works better where space is dense',
        summary: 'The thicker the medium, the more powerfully the system runs.',
      },
      {
        title: 'Falling freely in the void',
        summary: 'Where there is almost nothing to breathe, the Law of Falling takes over.',
      },
      {
        title: 'The elegance of a lawful machine',
        summary: 'The best solution is the simplest, because it agrees with how the universe works.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea: 'The whole mechanism of the ship is a single barrel-shaped cylinder with a lid that opens and closes.',
        plain: 'There is no furnace or engine in our sense. The cylinder takes in whatever medium it is passing through and lets it out again.',
      },
      {
        theme: 0,
        idea: 'The materials of the cylinder’s inner walls are isolated from each other by means of “amber”, and they force any cosmic substance inside to expand.',
        plain: 'Whether it is atmosphere, air or ether, the walls make it expand until the interior is too small to hold it. The expansion pushes the hinged lid open, the substance escapes, “Nature abhors a vacuum” and a fresh portion is drawn in — and the cycle repeats by itself.',
      },
      {
        theme: 0,
        idea: 'The movement of the lid is turned into motion by levers, wheels and fans.',
        plain: 'The breathing of the cylinder is converted into the thrust and steering of the ship. It is a machine that amplifies a natural rhythm.',
      },
      {
        theme: 1,
        idea: 'The denser the surrounding medium, the more powerfully the system works.',
        plain: 'In thick atmosphere the cylinder has more to breathe, so the ship moves more easily. This is the opposite of an ordinary engine, which struggles in a dense medium.',
      },
      {
        theme: 2,
        idea: 'In atmosphereless space, containing only “world ethernokrilno”, the ship simply falls toward the nearest stability.',
        plain: 'There the cylinder has no work to do at all, because the Law of Falling can be employed to the full without it. That is why an empty region is the best of all for a contemporary ship.',
      },
      {
        theme: 2,
        idea: 'This means the ship can be given an impetus in any direction and fall wherever intended — without the complicated manipulations needed by the ships of the system of Saint Venoma.',
        plain: 'The earlier design could fall but not easily steer. Hariton’s system gives the pilot control as well as motion, and saves him a great deal of machinery.',
      },
      {
        theme: 3,
        idea: 'The chapter ends with the captain’s comparison: in convenience and simplicity, contemporary ships are beyond comparison with the earlier ones.',
        plain: 'The older ships were “often exceedingly complicated” and had none of the possibilities of the ships in use now. Progress here is not more machinery but less.',
      },
      {
        theme: 3,
        idea: 'He adds that the best solution is the one most in agreement with how the universe actually works.',
        plain: 'A machine that cooperates with the Law of Falling needs almost nothing. A machine that fights it needs everything, and still loses.',
      },
    ],
  },
  {
    id: 'tales-6',
    book: 'tales',
    n: 6,
    label: 'Chapter 6',
    part: 'First Book',
    title: 'Perpetual Motion',
    gist:
      'The captain has just explained the cylinder. Beelzebub interrupts with “WAIT! WAIT!” and identifies it at once as the thing the beings of Earth once went mad over — perpetual motion — and tells what happened to them. Then he asks the captain the one question that matters: what is the cylinder made of, and how long will it last. The answer is the most concrete piece of engineering in the whole book.',
    themes: [
      {
        title: 'The rage',
        summary:
          'Somebody got the crazy notion into his head that a mechanism could run forever without requiring any material from the outside. Everybody then felt obliged to be interested.',
      },
      {
        title: 'The models',
        summary:
          'Beelzebub was once in a town where models and descriptions of proposed mechanisms had been collected. He says any single one of them contained more ideas than all the laws of world-creation and world-existence.',
      },
      {
        title: 'What it cost',
        summary:
          'Thousands in lunatic asylums; thousands more neglecting the being-duties that had been established there over many centuries.',
      },
      {
        title: 'How it ended',
        summary:
          'Not by argument. By a quite demented old dotard with one foot already in the grave, who proved by calculations known only to himself that it was impossible.',
      },
      {
        title: 'The cylinder is the real thing',
        summary:
          'Beelzebub’s point: the machine the unfortunates dreamed of actually exists, and runs on atmosphere alone.',
      },
      {
        title: 'What it is made of',
        summary:
          'Amber, platinum, anthracite, copper, ivory and a very strong mastic — and the captain will not guarantee the hull.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea: '“WAIT! WAIT!” Beelzebub interrupts: what the captain has just described must surely be that ephemeral idea the beings of Earth called “perpetual motion”.',
        plain:
          'An idea “for the sake of which at one time great numbers of them went quite ‘mad’ or even perished.” He does not let the captain finish before naming what he is looking at.',
      },
      {
        theme: 0,
        idea:
          'It once happened on that ill-fated planet that somebody got the “crazy notion” into his head that he could invent a “mechanism” that would run forever without requiring any material from the outside.',
        plain:
          'That is the whole idea, stated in one clause: motion with no input. Everything after follows from taking it seriously.',
      },
      {
        theme: 0,
        idea:
          'This notion so took everybody’s fancy that most of the crackpots of that peculiar planet began thinking about it and trying to produce this “miracle”.',
        plain:
          'For one reason or another they were all quite determined to invent what they imagined would be a “simple matter”.',
      },
      {
        theme: 0,
        idea:
          'Whenever external conditions permitted, many gave themselves up to the search, without any inner data for such work — some relying upon their “knowledge”, others upon “luck”, but most of them driven by an already full-blown psychopathy.',
        plain:
          'Beelzebub’s diagnosis is precise: to invent perpetual motion became the “rage” there, and every crank felt obliged to be interested in this question.',
      },
      {
        theme: 1,
        idea:
          'He was once in a town where a large number of “models” and all kinds of “descriptions” of proposed mechanisms for this perpetual motion had been collected.',
        plain:
          '“What could not be found there? What ingenious and complicated machines did I not see? In any single one of these mechanisms there were more ideas and ‘wiseacrings’ than in all the laws of world-creation and world-existence.”',
      },
      {
        theme: 1,
        idea:
          'In these innumerable models and plans, the idea of using what is called the “force of weight” predominated.',
        plain:
          'The design was this: a complicated mechanism was meant to lift a “certain weight”, which was then supposed to fall, and by its fall to set the whole mechanism in motion — and this motion would again lift the weight, and so on without end.',
      },
      {
        theme: 2,
        idea:
          'The result of all this was that thousands of these unfortunates were shut up in “lunatic asylums”.',
        plain:
          'And thousands more, lost in this dream, completely neglected to fulfil even those being-duties that had somehow been established there in the course of many centuries — or else fulfilled them in the worst possible way.',
      },
      {
        theme: 2,
        idea:
          'Beelzebub asks how many of them had to pay for this ephemeral idea “with all the material and spiritual welfare that they had previously acquired at great cost”.',
        plain:
          'The cost was not only the years spent. It was everything they already had, spent on nothing.',
      },
      {
        theme: 3,
        idea:
          'The craze ended when some quite demented being with one foot already in the grave — an “old dotard”, as they say, who had somehow acquired a certain authority — proved by “calculations” known only to himself that it was absolutely impossible to invent perpetual motion.',
        plain:
          '“I don’t know how it would all have ended” had this not happened. Beelzebub tells it with the detail intact: the definitive proof came from a madman, by arithmetic nobody else could check.',
      },
      {
        theme: 4,
        idea:
          '“Now, my dear Captain, after your explanation, I can understand very well how the cylinder invented by the Archangel Hariton works. It is the very thing those unfortunates dreamed of.”',
        plain:
          'This is the turn of the chapter. The machine the Earthly cranks could not build exists — and it is the ship they are standing in.',
      },
      {
        theme: 4,
        idea:
          'Indeed it can safely be said that, given atmosphere alone, this cylinder will work perpetually and without requiring any other outside materials.',
        plain:
          'Not “forever” in the abstract. Given atmosphere. Which is a condition the world happens to satisfy.',
      },
      {
        theme: 4,
        idea:
          'And since the world cannot exist without planets and hence without atmospheres, it follows that as long as the world does exist, and in consequence atmospheres, the cylinder-barrel invented by the Great Archangel Hariton will always work.',
        plain:
          'A perpetual motion machine, in the exact sense the Earthly inventors wanted — conditional on the world continuing to exist. Beelzebub does not claim more than that.',
      },
      {
        theme: 5,
        idea:
          'Then the question that matters: “Now just one question occurs to me — about the materials this cylinder-barrel is made of. Could you tell me, my dear Captain, what these materials are and how long they can last?”',
        plain:
          'The captain’s answer opens with a concession: “Although the cylinder-barrel does not last forever, it can certainly last a very long time.”',
      },
      {
        theme: 5,
        idea:
          'Its principal part is made of “amber” with “platinum” hoops, and the inner surfaces of the staves are composed of “anthracite”, “copper”, “ivory”, and a very strong “mastic”.',
        plain:
          'A mastic unaffected by “paischakir”, “tainolair”, “saliakooriap”, or even by the radiations of cosmic concentrations. The book’s own footnote glosses them: paischakir means heat, tainolair means cold, saliakooriap means water.',
      },
      {
        theme: 5,
        idea:
          'But the other parts — both the exterior levers and the cogwheels — must certainly be renewed from time to time, for though they are made of the strongest “metal”, long use will wear them out.',
        plain:
          'The working parts wear out. Only the cylinder itself is durable.',
      },
      {
        theme: 5,
        idea: '“And as for the body of the ship, its long existence can certainly not be guaranteed.”',
        plain:
          'He would have said more, but at that moment a sound like the vibrations of a long minor chord from a far-off orchestra of wind instruments resounded through the ship.',
      },
      {
        theme: 5,
        idea:
          'With an apology the captain rose, explaining that he must be needed on urgent business — since everybody knew he was with His Right Reverence, and no one would venture to trouble the ears of His Right Reverence for anything trifling.',
        plain:
          'A small comic observation about rank, and the reason the next chapter can begin with a boy left alone with his grandfather.',
      },
    ],
  },

  {
    id: 'tales-7',
    book: 'tales',
    n: 7,
    label: 'Chapter 7',
    part: 'First Book',
    title: 'Becoming Aware of Genuine Being-Duty',
    gist:
      'The captain leaves and Hassein, left alone with his grandfather, says he does not know what is the matter with him. Then he says exactly what it is: everything he has and uses did not always exist, and certain beings laboured and suffered for it — for beings quite unknown and entirely indifferent to them. Beelzebub’s answer is the most practical instruction in the book, and it is not “pay the debt”. It is “wait”, plus one thing to do every morning at sunrise.',
    themes: [
      {
        title: 'Hassein’s melancholy',
        summary:
          '“Things I never thought of before are now a-thinking in me.” A conversation he overheard has done something to him.',
      },
      {
        title: 'What he has come to see',
        summary:
          'That the ship, and every comfort, did not always exist — and that beings suffered for all of it, for people who do not even know their names.',
      },
      {
        title: 'The process of remorse',
        summary:
          'He names it himself, bows his head, and goes silent.',
      },
      {
        title: 'Beelzebub’s answer: not yet',
        summary:
          'Youth is not given for paying for your existence. It is given for preparing yourself for the obligations becoming to a responsible three-brained being.',
      },
      {
        title: 'The one thing to do',
        summary:
          'Every day when the sun rises, bring consciousness into contact with the unconscious parts of your common presence — and convince them, as if they were conscious.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea:
          'When the captain had gone, Beelzebub glanced at his grandson and, noticing his unusual state, asked with concern and a shade of anxiety: “What is the matter, my dear boy? What are you thinking about so deeply?”',
        plain:
          'Looking up with eyes full of sorrow, Hassein answers: “I don’t know what is the matter with me, dear Grandfather, but your talk with the captain has brought me to some exceedingly melancholy thoughts. Things I never thought of before are now a-thinking in me.”',
      },
      {
        theme: 0,
        idea:
          '“Thanks to your talk, it has gradually become clear to my consciousness that in the Universe of our Endlessness things have not always been as I now see and understand them.”',
        plain:
          '“Formerly I should never have allowed myself to imagine, even if the thought had come to me by association, that this ship we are flying on, for instance, has not always been just as it is now.”',
      },
      {
        theme: 1,
        idea:
          '“Only now have I come to understand clearly that everything we have and use today, all the contemporary amenities and everything necessary for our comfort and welfare, did not always exist, nor did they make their appearance so easily.”',
        plain:
          '“It seems that in the past certain beings must have labored hard and suffered very much for all this, and endured a great deal that perhaps they could have spared themselves. They labored and suffered solely that we might have these advantages today.”',
      },
      {
        theme: 1,
        idea:
          '“And all this, consciously or unconsciously, they did for us — beings quite unknown and entirely indifferent to them.”',
        plain:
          'This is the sharpest sentence in the chapter. The beings who suffered did not know who they were suffering for, and the ones benefiting are entirely indifferent. It happens constantly and nowhere is it acknowledged.',
      },
      {
        theme: 1,
        idea:
          '“And now not only do we not thank them, but we do not even know anything about them, and take it all as a matter of course, and neither ponder this question nor trouble ourselves in the slightest about it.”',
        plain:
          'Not gratitude that is missing. Knowledge. You cannot be grateful to people you do not know exist.',
      },
      {
        theme: 1,
        idea:
          '“I, for instance, have already existed so many years in the Universe, yet the thought has never entered my head that perhaps there was a time when everything I see and have did not exist, and that everything was not born with me like my nose.”',
        plain:
          'That last comparison is the whole chapter in miniature. A nose you never think about. Everything else you were also never taught to think about.',
      },
      {
        theme: 2,
        idea:
          '“The need has arisen in me to make clear to my Reason why I personally have these advantages, and what obligations I am under on their account. It is just because of this that there now arises in me a ‘process of remorse.’”',
        plain:
          'Having said this, Hassein bowed his head and became silent. He has named the feeling himself, in the book’s own term.',
      },
      {
        theme: 3,
        idea:
          'Looking at him affectionately, Beelzebub advises him not to put such questions to himself yet. “Be patient. Only when you reach the corresponding period of your existence for becoming aware of such essence-questions, and reflect actively upon them, will you understand what you must do in return.”',
        plain:
          '“At your age, you are not yet obliged to pay for your existence.” The debt is real; the timing is not.',
      },
      {
        theme: 3,
        idea:
          '“This present period of your life is not given you for paying for your existence, but for preparing yourself for the future — for the obligations becoming to a responsible three-brained being.”',
        plain:
          '“So in the meantime, exist as you exist.” Preparation is not evasion. It is the only way the debt could ever be paid.',
      },
      {
        theme: 4,
        idea:
          '“Only do not forget one thing: at your age, it is indispensable that every day when the sun rises, while watching the reflection of its splendor, you bring about a contact between your consciousness and the various unconscious parts of your common presence.”',
        plain:
          'This is the practice, and it is given precisely because he is too young for the question. A fixed time, a fixed object, and a contact to be made.',
      },
      {
        theme: 4,
        idea:
          '“Trying to make this state last, think and convince the unconscious parts — as if they were conscious — that if they hinder your general functioning in the process of ordinary existence, then in the period of your responsible age they will not only be unable to enjoy the good that is proper to them…”',
        plain:
          '“…but also your whole presence, of which they are a part, will not be capable of becoming a good servant of our Common Endless Creator, and will thus be unable to pay honorably for your arising and existence.”',
      },
      {
        theme: 4,
        idea:
          'Note the phrase “as if they were conscious”. The unconscious parts are addressed as though they could understand — because the point is to make them capable of it.',
        plain:
          'And note what is at stake in the argument he is given: not virtue, but capacity. A part of you that hinders the whole cannot serve, and therefore cannot pay.',
      },
      {
        theme: 4,
        idea: '“I repeat once more, dear boy, try in the meantime not to think of these questions: at your age it is still too early to think about them. Everything in its proper time!”',
        plain:
          'Then, because the captain is not coming back for quite a while: “Now ask me whatever you wish, and I will tell you.” The chapter ends with an open invitation — and the next chapters are what Hassein asks.',
      },
    ],
  },

];

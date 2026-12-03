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
        idea: 'He treats the sudden urge to write “instructive articles” as a new disease of contemporary people.',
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
    title: 'Introduction: Why Beelzebub Was in Our Solar System',
    gist: 'The story proper begins. Beelzebub, an old being who has already been pardoned and has returned home from his exile, is sailing with his grandson Hassein aboard the ship Karnak to a conference on a distant planet, and he explains why he once lived in our solar system.',
    themes: [
      {
        title: 'The frame of the tale',
        summary: 'Who is speaking, to whom, and where: an old being, his grandson, and a ship crossing space to a conference.',
      },
      {
        title: 'The crime and the exile',
        summary: 'What Beelzebub did when he was young, and why he was sent to our solar system.',
      },
      {
        title: 'What exile taught him',
        summary: 'How the punishment became a school, and how he came to be pardoned.',
      },
      {
        title: 'Why he tells these tales',
        summary: 'The purpose of the conversations that make up the book.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea: 'An unnamed narrator reports a conversation aboard the ship Karnak: the old Beelzebub talking, and a handsome boy always near him — his grandson Hassein.',
        plain: 'The book presents itself as a reported conversation. Beelzebub talks, Hassein listens and asks, and the narrator sets it all down; that report is the frame of the whole book.',
      },
      {
        theme: 0,
        idea: 'Beelzebub, his kinsmen and his attendants are sailing aboard the Karnak from his home planet Karatas to the planet Revozvradendr, for a conference he had agreed to attend.',
        plain: 'This is not the voyage home from exile: the pardon and the return happened before the story begins. The long trip to the conference gives him time to educate Hassein and to tell his stories.',
      },
      {
        theme: 0,
        idea: 'Hassein asks questions the way a child does, and Beelzebub answers them seriously.',
        plain: 'The grandson stands in for the reader. His naive questions allow the author to raise things a conventional adult would never think to ask.',
      },
      {
        theme: 1,
        idea: 'Beelzebub was once a young and impatient being who served near the highest centre of the universe.',
        plain: 'He was brilliant but not wise. He acted before he understood what his actions would set in motion.',
      },
      {
        theme: 1,
        idea: 'His rashness nearly caused a disaster in the cosmic order, and he was held responsible for it.',
        plain: 'The crisis was not a small one. It threatened the harmony of the whole system, and the authorities decided he had to be removed.',
      },
      {
        theme: 1,
        idea: 'He was sent away, together with those who had followed him, to a remote solar system.',
        plain: 'Our solar system is the place of his exile. It is described as a distant and neglected corner of the universe.',
      },
      {
        theme: 2,
        idea: 'The exiles settled on Mars, and Beelzebub later moved on to the Earth.',
        plain: 'He lived among the beings of both planets for a very long time, so he knows their habits and their history at first hand.',
      },
      {
        theme: 2,
        idea: 'He says that the suffering of exile slowly made him wiser.',
        plain: 'The punishment was not only a penalty. It became the school in which his understanding matured.',
      },
      {
        theme: 2,
        idea: 'On Earth he helped a messenger from above, Ashiata Shiemash, in a mission to assist human beings.',
        plain: 'This service counted in his favour. It is the reason the exile was eventually lifted and he was allowed to go home.',
      },
      {
        theme: 3,
        idea: 'Beelzebub decides to use the journey to tell Hassein the truth about life on Earth.',
        plain: 'The tales are presented as a grandfather’s lessons to a boy, but they are plainly meant for us.',
      },
      {
        theme: 3,
        idea: 'He says the beings of Earth have lost any real understanding of themselves and of their place in the universe.',
        plain: 'Their sciences and religions have grown up without the knowledge that would give them meaning. This is what the tales will try to correct.',
      },
      {
        theme: 3,
        idea: 'He warns that much of what he is going to say will sound strange, and even unbelievable.',
        plain: 'He is not surprised by that. Truth always looks absurd to people whose thinking has been formed in error.',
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
    gist: 'The captain asks Beelzebub’s advice about a comet that lies on their route, and the delay gives Beelzebub time to talk about the beings who live on Mars, the Moon and the Earth.',
    themes: [
      {
        title: 'The comet and the delay',
        summary: 'A predicted obstacle in space, and the decision to wait rather than to fight.',
      },
      {
        title: 'The wisdom of Mullah Nasr Eddin',
        summary: 'An earthly folk sage provides the practical rule for meeting a greater force.',
      },
      {
        title: 'The beings of the three worlds',
        summary: 'Mars, the Moon and the Earth are each inhabited, and their inhabitants are not what we would expect.',
      },
      {
        title: 'What the beings of Earth lost',
        summary: 'They had the possibility of developing higher bodies, but their reason degenerated.',
      },
      {
        title: 'How the ships of space evolved',
        summary: 'From heavy, cumbersome engines to a design that works with cosmic law instead of against it.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea: 'The captain warns that on their intended course the ship will meet the great comet Sakoor, called the “Madcap”.',
        plain: 'The comet leaves a track of a noxious substance called Zilnotrago, which disorganizes a being’s functions until it has burnt away.',
      },
      {
        theme: 0,
        idea: 'The captain cannot decide between a long detour and waiting, and comes to Beelzebub for advice.',
        plain: 'Even the most capable being on the ship respects Beelzebub’s judgement, which shows how highly he is regarded.',
      },
      {
        theme: 1,
        idea: 'Beelzebub answers with a saying of Mullah Nasr Eddin, a wise man of the Earth.',
        plain: 'Mullah Nasr Eddin is a folk sage, half joker and half philosopher. His earthy proverbs run through the book and cut through pretension.',
      },
      {
        theme: 1,
        idea: 'The saying is that you cannot jump over your own knees, and it is absurd to try to kiss your own elbow.',
        plain: 'Beelzebub’s gloss is the practical rule: when an event arises from forces immeasurably greater than our own, one must submit.',
      },
      {
        theme: 1,
        idea: 'He chooses to stop and wait rather than detour, to spare the ship’s machinery.',
        plain: 'The practical lesson is to yield to what is stronger, and to use the delay for something useful instead.',
      },
      {
        theme: 1,
        idea: 'Hassein is openly delighted, because a delay means more stories.',
        plain: 'He dances and claps, and defends himself to the old Ahoon: he is glad not at the misadventure but at the chance to hear the tales again.',
      },
      {
        theme: 2,
        idea: 'Beelzebub describes the beings who live on the planets of that solar system, and their bodies are not what we would expect.',
        plain: 'Each world has beings suited to it. The descriptions are strange on purpose: they are meant to loosen our fixed ideas about what a being must look like.',
      },
      {
        theme: 2,
        idea: 'The beings of Mars have bodies like a “karoona”: a long trunk, enormous shining eyes, two large wings and strong-clawed feet.',
        plain: 'Beelzebub lived among them first. The point is that the Earth is not the centre of the picture.',
      },
      {
        theme: 2,
        idea: 'The beings of the Moon are described as ant-like: frail in body but with extraordinary perseverance and capacity for work.',
        plain: 'They resemble large ants and have tunnelled their whole planet, driven by a climate so unstable that its regulation was never arranged in advance.',
      },
      {
        theme: 2,
        idea: 'The beings of Earth outwardly resemble Beelzebub’s own kind, but their skin is slimier, they have no tail, no horns and no hoofs.',
        plain: 'This is the background to Hassein’s later insult that Earth beings are “slugs”: the comparison is with something heavy and without horns.',
      },
      {
        theme: 3,
        idea: 'Beelzebub says the beings of Earth once had the possibility of developing higher bodies, but they lost it.',
        plain: 'A human being is meant to be able to become more than a physical body. According to the tale, that possibility was damaged long ago.',
      },
      {
        theme: 3,
        idea: 'He says their reason has degenerated, so it is now “uniquely strange” and exceedingly peculiar.',
        plain: 'The problem is not that they are stupid. Their thinking has been deformed, so that they are convinced by whatever fits their habits.',
      },
      {
        theme: 4,
        idea: 'Beelzebub recalls that in his time the big transspace ships were so complicated that nearly half their power went into carrying the machinery for moving them.',
        plain: 'The contemporary ships are described as simple and roomy, almost like a planet. Technology and cosmology turn out to be two views of one subject.',
      },
      {
        theme: 4,
        idea: 'He asks the captain to explain how the modern ships work, which sets up the next chapters.',
        plain: 'The account of the ship’s machinery is also a lesson about the universe. The laws that move a ship through space also organize the cosmos.',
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
          'Beelzebub’s diagnosis is precise: to invent perpetual motion became the “rage” there, and **every crank felt obliged to be interested in this question**.',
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
          'A mastic unaffected by “paischakir”, “tainolair”, “saliakooriap”, or even by the radiations of cosmic concentrations. The book’s own footnote glosses them: paischakir means **heat**, tainolair means **cold**, saliakooriap means **water**.',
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

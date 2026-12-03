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
        plain: 'The book is built so that the sting arrives after the pain. You will recognise the method by feeling it, long before you can explain it.',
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
        title: 'The wisdom of Mullah Nassr Eddin',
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
        idea: 'Beelzebub answers with a saying of Mullah Nassr Eddin, a wise man of the Earth.',
        plain: 'Mullah Nassr Eddin is a folk sage, half joker and half philosopher. His earthy proverbs run through the book and cut through pretension.',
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
        plain: 'The account of the ship’s machinery is also a lesson about the universe. The laws that move a ship through space also organise the cosmos.',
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
    gist: 'The tale of Saint Venoma, who invented the Law of Falling: everything in space falls towards its nearest centre, and a ship can cross space by choosing where to fall.',
    themes: [
      {
        title: 'The law itself',
        summary: 'Falling is not a local accident of weight but the basic direction of everything in the universe.',
      },
      {
        title: 'Saint Venoma’s insight',
        summary: 'A ship can cross space simply by choosing where to fall.',
      },
      {
        title: 'The practical difficulties',
        summary: 'Atmospheres, friction and the dangers of passing close to large bodies.',
      },
      {
        title: 'The limit of every technique',
        summary: 'Even a good solution eventually gives way to a better one.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea: 'The idea arose through Saint Venoma, a holy being of the solar system Soort.',
        plain: 'He was taken for his merits from Soort to the world called Purgatory and became, in the tale, the first being to see the law clearly.',
      },
      {
        theme: 0,
        idea: 'Everything in the universe falls towards the nearest point of stability.',
        plain: 'A point of stability is where the lines of force of a world converge, in practice the centre of a sun or a planet. Falling is the basic direction of things.',
      },
      {
        theme: 0,
        idea: 'This falling is not a law of the Earth only; it holds everywhere in space.',
        plain: 'What we call gravity is one local case of a universal tendency. The same law that drops a stone guides a ship between worlds.',
      },
      {
        theme: 1,
        idea: 'Saint Venoma realised that a ship could travel simply by letting itself fall.',
        plain: 'Instead of pushing against space, the ship would choose a direction and fall towards a chosen centre. The journey becomes a controlled fall.',
      },
      {
        theme: 1,
        idea: 'The idea was honoured by the cosmic authorities, who blessed the building of such ships.',
        plain: 'It was approved by a commission of archangels and great angels, with the Great Archangel Adossia in charge of the practical experiments.',
      },
      {
        theme: 2,
        idea: 'The first ships ran into trouble because atmospheres got in the way of the falling.',
        plain: 'Air and other gases create friction and disturbance, so the ship could not simply fall. The engineers had to create a kind of vacuum around the vessel.',
      },
      {
        theme: 2,
        idea: 'In an atmosphereless space of world Etherokrilno the ships work best of all.',
        plain: 'There is no resistance at all, so the Law of Falling can be used in full without any assistance. In a dense substance the movement is slower and harder.',
      },
      {
        theme: 3,
        idea: 'The ships of the Law of Falling were the best system for a long time, and then a better one appeared.',
        plain: 'The tale says a new system of ships was announced twenty-three years before, on which Hassein asks Beelzebub straight away whether they will be using it on this journey.',
      },
      {
        theme: 3,
        idea: 'The captain confirms that it is: this ship was built on the system of the new system.',
        plain: 'Even a good solution gives way to a better one. It is the same lesson the book applies to human beings.',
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
    gist: 'The ship’s engine reminds Beelzebub of the idea of perpetual motion on Earth, and he tells what happened when that idea took hold of people.',
    themes: [
      {
        title: 'The obsession',
        summary: 'An idea that promises something for nothing is almost irresistible.',
      },
      {
        title: 'The damage it did',
        summary: 'The pursuit ruined individuals and disturbed whole communities.',
      },
      {
        title: 'How the craze ended',
        summary: 'Not by argument, but by the word of an authority.',
      },
      {
        title: 'The irony',
        summary: 'What people were chasing blindly was a shadow of a real possibility.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea: 'The people of Earth once became obsessed with the idea of a machine that would run forever without being fed.',
        plain: 'Perpetual motion became a fever. It promised endless work for nothing, which is exactly the kind of promise people want to believe.',
      },
      {
        theme: 0,
        idea: 'Most of the attempts used weights and wheels arranged to keep turning by themselves.',
        plain: 'They were clever and complicated, and they all failed for the same reason: they tried to get something from nothing.',
      },
      {
        theme: 1,
        idea: 'Thousands of people ruined their lives trying to build such a machine.',
        plain: 'The pursuit took their money, their health and their families. An idea that flatters desire can be more destructive than any vice.',
      },
      {
        theme: 1,
        idea: 'The obsession spread through whole communities and disturbed their ordinary life.',
        plain: 'When enough people share a fantasy, the social fabric itself starts to break. The damage was not only to individuals.',
      },
      {
        theme: 2,
        idea: 'The craze ended when a “quite demented” being — an “old dotard” who had somehow acquired a certain authority — proved by “calculations” known only to himself that it was absolutely impossible to invent perpetual motion.',
        plain: 'Beelzebub tells it as a story, and the detail is the point: the greatest authority on the impossibility of perpetual motion was, by the beings’ own description, quite demented. Beelzebub adds that he does not know how it would all have ended otherwise.',
      },
      {
        theme: 3,
        idea: 'Beelzebub points out that the ship’s cylinder really does run for as long as there is something for it to breathe.',
        plain: 'The beings of Earth were chasing a shadow of a real possibility. What they lacked was not cleverness but an understanding of the law that makes such a machine possible.',
      },
      {
        theme: 3,
        idea: 'The story suggests that a truth without the being to hold it turns into a madness.',
        plain: 'It is not enough to hear an idea. A person needs the inner development to understand it and to use it rightly.',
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
    gist: 'Hassein is struck by the thought that everything he enjoys was made by the labour and suffering of others, and Beelzebub tells him what a young being should do about it.',
    themes: [
      {
        title: 'Hassein’s sadness',
        summary: 'A chance conversation has started something in the boy.',
      },
      {
        title: 'The debt to those before us',
        summary: 'Nothing we enjoy exists by itself; behind every comfort there are unknown beings who worked for it.',
      },
      {
        title: 'Too early to pay',
        summary: 'Youth is for preparation, not for settling the account.',
      },
      {
        title: 'The morning practice',
        summary: 'A simple daily exercise for bringing awareness to the parts of oneself that normally run unseen.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea: 'After the captain leaves, Beelzebub notices that Hassein has become unusually quiet and sad.',
        plain: 'The talk about the ship has started something in the boy. He is not upset about a trifle; he has begun to see his own life differently.',
      },
      {
        theme: 0,
        idea: 'Hassein says that for the first time he realises that nothing he enjoys simply exists by itself.',
        plain: 'The ship, the food, the comfort and the safety were all made by someone. Behind every convenience stand beings who worked and suffered for it.',
      },
      {
        theme: 1,
        idea: 'He feels a kind of remorse about how much he has received and how little he has given.',
        plain: 'This is not passing guilt. It is the beginning of conscience: the sense that being alive carries an obligation.',
      },
      {
        theme: 1,
        idea: 'He asks what he owes to all those unknown beings.',
        plain: 'This is the heart of the chapter. What is a person for, if everything they have comes from others?',
      },
      {
        theme: 2,
        idea: 'Beelzebub tells him not to take the whole weight of the question on himself yet.',
        plain: 'A boy cannot pay the debt of the world. What he can do is prepare himself so that later he is able to pay something.',
      },
      {
        theme: 2,
        idea: 'He says the years of youth are for building the foundations of a responsible being.',
        plain: 'Preparation comes before service. Without the right inner foundation, even good intentions turn into noise.',
      },
      {
        theme: 3,
        idea: 'Beelzebub gives Hassein a practice: every morning at sunrise, bring his consciousness into contact with the unconscious parts of himself.',
        plain: 'In modern words: each morning, deliberately notice the automatic thoughts, feelings and movements that normally go unseen, and hold them in awareness.',
      },
      {
        theme: 3,
        idea: 'The purpose of the practice is to prepare every part of himself to serve the common purpose worthily.',
        plain: 'The aim is not relaxation or self-improvement in the usual sense. It is to make the whole of oneself available to something larger than oneself.',
      },
    ],
  },
];

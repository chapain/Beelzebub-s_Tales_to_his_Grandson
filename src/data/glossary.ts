export interface GlossaryEntry {
  term: string;
  /** Other names or spellings used in the books that should link to this entry. */
  aliases?: string[];
  def: string;
}

/**
 * Plain-language definitions, written for this reader. They describe how a term
 * is used in the books rather than quoting any translation.
 */
export const GLOSSARY: GlossaryEntry[] = [
  {
    term: 'Being',
    def: 'What a person actually is, as distinct from what they know or how they appear. In these books knowledge without being is useless, and being without knowledge is helpless.',
  },
  {
    term: 'Essence',
    def: 'The part of a person that is genuinely their own: what is born with them and grows through real experience. It is usually buried under personality.',
  },
  {
    term: 'Personality',
    def: 'Everything a person has acquired from outside: education, manners, opinions, habits and social roles. It is necessary, but it can hide the essence completely.',
  },
  {
    term: 'Self-remembering',
    def: 'The practice of being aware of oneself and of what one is doing in the same moment, instead of being lost in the activity.',
  },
  {
    term: 'Conscience',
    def: 'An inner sense of right and wrong that is not borrowed from society. It can be buried under layers of false personality and has to be reawakened.',
  },
  {
    term: 'Law of Three',
    aliases: ['Triamazikamno'],
    def: 'One of the two fundamental cosmic laws: every phenomenon results from three forces, usually called active, passive and neutralizing. The third force is the one people forget.',
  },
  {
    term: 'Law of Seven',
    aliases: ['Heptaparaparshinokh'],
    def: 'The second fundamental law: every process unfolds in seven steps and will veer off course by itself. It needs a deliberate shock at the right points to go where it should.',
  },
  {
    term: 'Trogoautoegocrat',
    def: 'The universe seen as one self-feeding, self-creating and self-destroying system. The “Most Great and Most Holy Trogoautoegocrat” is the whole cosmic order.',
  },
  {
    term: 'Sun Absolute',
    def: 'The highest world in the scale of the universe and the source from which everything else is created. Every other sun, planet and being is lower on the scale.',
  },
  {
    term: 'Okidanokh',
    def: 'The “omnipresent” cosmic substance that is the basis of everything. It is described as having three independent properties that can be separated and recombined.',
  },
  {
    term: 'Etherokrilno',
    def: 'The prime-source substance with which the whole Universe is filled, and from which all crystallizations arise. It is the basis for the arising and maintenance of everything that exists.',
  },
  {
    term: 'Theomertmalogos',
    aliases: ['Word-God'],
    def: 'The prime emanation of the Most Holy Sun Absolute. Only the omnipresent Okidanokh takes its first arising from it, which is why so much depends on this one substance.',
  },
  {
    term: '[Ll]egomonism',
    def: 'A story, saying or text handed down on purpose to carry real knowledge to later generations, usually in a form that only the prepared can read.',
  },
  {
    term: 'Mullah Nasr Eddin',
    def: 'A folk sage of the East, half joker and half philosopher, whose proverbs are quoted throughout the Tales as a voice of plain common sense.',
  },
  {
    term: 'Ashiata Shiemash',
    def: 'A messenger “sent from above” to help the beings of Earth. He tried to organize human life around conscience, and his work was destroyed.',
  },
  {
    term: 'Ors',
    def: 'The solar system to which Beelzebub was banished during his exile, and to which the Earth belongs. Its inhabitants call it simply “the Solar System”.',
  },
  {
    term: 'Karnak',
    def: 'The great “transspace” ship on which Beelzebub travels with his kinsmen, his servants and his grandson Hassein. All the conversations of the book take place aboard it.',
  },
  {
    term: 'Karatas',
    def: 'Beelzebub’s home planet, “the place of his arising,” near the centre of the Universe. He returned there after his exile, and the voyage of the book begins from it.',
  },
  {
    term: 'Revozvradendr',
    def: 'The distant planet to which the Karnak carries Beelzebub and Hassein; the seat of the conference that gives the journey its purpose.',
  },
  {
    term: 'Pandetznokh',
    def: 'The solar system whose sun is also called the Pole Star. Important events on one of its planets are what the conference at Revozvradendr concerns.',
  },
  {
    term: 'Kundabuffer',
    aliases: ['Organ Kundabuffer'],
    def: 'A hypothetical organ implanted in human beings that made them see reality upside down and seek only pleasure. Its removal left lasting effects behind.',
  },
  {
    term: 'Higher being-bodies',
    aliases: ['Kesdjan', 'Kesdjan body'],
    def: 'Bodies of a finer substance that a human being can develop in addition to the physical body. Developing them is presented as the real aim of the work.',
  },
  {
    term: 'Three-brained beings',
    def: 'Beings with three centres, thinking, feeling and moving, which should be developed equally. Human beings are described as having this possibility while using mostly one centre.',
  },
  {
    term: 'Definite centre',
    def: 'The place in the body where a person’s attention naturally collects. It is a practical handle for self-observation and for working with attention.',
  },
  {
    term: 'Magnetic centre',
    def: 'A small centre that forms in a person who is genuinely searching. It draws them towards the ideas and people that can lead to real development.',
  },
  {
    term: 'Objective reason',
    def: 'A quality of thinking that sees what is, independent of personal interest or mood. It is contrasted with the automatic, associative thinking most people use.',
  },
  {
    term: 'Being-Partkdolg-duty',
    def: 'A person’s real obligation: conscious labour and intentional suffering undertaken deliberately for the sake of something larger than oneself.',
  },
  {
    term: 'Reciprocal destruction',
    def: 'The tendency of people to destroy one another periodically, on every scale from gossip to war. It is presented as a consequence of abnormal human life.',
  },
  {
    term: 'Heropass',
    def: 'The flow of time, pictured as a river that carries everything along. Time is relative: it moves differently for different beings and worlds.',
  },
  {
    term: 'Enneagram',
    def: 'A nine-pointed diagram used as a symbol of the laws of three and seven working together, and as a map of the stages of any process.',
  },
  {
    term: 'Stopinder',
    def: 'A “stop” given by a teacher to interrupt an automatic train of thought, feeling or movement, so that something new can begin.',
  },
  {
    term: 'Gnosis',
    def: 'Real knowledge, as opposed to mere information. It is always connected with being.',
  },
  {
    term: 'Purgatory',
    aliases: ['Holy Planet Purgatory'],
    def: 'In the Tales, a place where the higher being-bodies of people who have lived rightly are purified before going on.',
  },
  {
    term: 'Soul',
    def: 'The highest being-body a person can form during life. It is not given by nature; it has to be made.',
  },
  {
    term: 'Spirit',
    def: 'A word used in the traditional religions of the Earth, but not a technical term of the Tales. In the tale’s own vocabulary the active principle is the kesdjan body and the soul is the passive one; the higher being-bodies are formed through the transformation of Exioëhary and the fulfilment of being-duty.',
  },
  {
    term: 'Attention',
    def: 'The most practical tool in the work. Attention can be directed, divided or left to wander, and learning to control it is the beginning of self-remembering.',
  },
  {
    term: 'Mechanicalness',
    def: 'The state in which a person reacts automatically to every impression, without awareness. The books are an attempt to make this visible.',
  },
  {
    term: 'Buffers',
    def: 'Inner cushions that stop a person from seeing their own contradictions. They keep the false personality comfortable.',
  },
  {
    term: 'Imagination',
    def: 'The uncontrolled play of pictures in the mind. It is treated as a main source of self-deception, because its products are taken for reality.',
  },
  {
    term: 'Negative emotions',
    def: 'Emotions that arise mechanically and have no real cause in the present, such as anger, self-pity and irritation. They waste energy and block development.',
  },
  {
    term: 'Will',
    def: 'The capacity to do what one has decided, independent of moods and circumstances. It is described as something ordinary people do not yet have.',
  },
  {
    term: 'Instincto-terebelnian',
    aliases: ['instincto-titillarian'],
    def: 'Beelzebub’s name for the Reason of the beings of Earth as it stands at present: “a Reason which functions only from corresponding shocks from without”. It is the diagnosis Saint Buddha set out to work against. The 1992 revised edition prints the same term as “instincto-titillarian”.',
  },
  {
    term: 'Conscious labour',
    def: 'Work done deliberately, with awareness of its purpose, in contrast to the automatic labour that keeps most people busy.',
  },
  {
    term: 'Intentional suffering',
    aliases: ['intentional-suffering'],
    def: 'The voluntary acceptance of difficulty in order to grow. Together with conscious labour it makes up a person’s real duty.',
  },
  {
    term: 'Sincerity',
    def: 'Seeing and admitting what is actually true about oneself. Without it, all inner work turns into self-deception.',
  },
  {
    term: 'Sleep',
    def: 'The ordinary state of waking life, in which a person is not really present. The work aims at a second state, sometimes called waking up.',
  },
  {
    term: 'Djartklom',
    def: 'What happens when the omnipresent Active-Element enters a new cosmic unit: it is dispersed into the three fundamental sources it came from, so that the law of Three can then manifest within that unit.',
  },
  {
    term: 'Mirozinoo',
    def: 'A degree of Reason of the higher being-body. A being whose Reason has reached the sacred being-Mirozinoo can take part in the sacred process called Almznoshinoo.',
  },
  {
    term: 'Almznoshinoo',
    def: 'A sacred process by which beings whose own Reason has reached a high degree can re-materialize the body Kesdjan of a being that is already entirely destroyed.',
  },
  {
    term: 'Loonderperzo',
    def: 'The larger of the two fragments broken off the planet Earth when the comet Kondoor struck it. Beings of later times came to call it simply the Moon.',
  },
  {
    term: 'Karoona',
    def: 'Not a world but a comparison: in the Tales the planetary bodies of the three-brained beings of Mars are said to have the form of a “karoona”, with a long broad trunk, enormous protruding eyes, two large wings and two strong-clawed feet.',
  },
  {
    term: 'Anulios',
    def: 'The smaller of the two fragments broken off the planet Earth by the collision with the comet Kondoor. The Atlanteans knew it; beings of their last period called it Kimespai, “never-allowing-one-to-sleep-in-peace”, and its name was gradually forgotten.',
  },
  {
    term: 'Kimespai',
    def: 'The name late Atlanteans gave to the small second fragment Anulios, meaning “never-allowing-one-to-sleep-in-peace”.',
  },
  {
    term: 'Sakoor',
    aliases: ['the Madcap'],
    def: 'The great comet of the solar system Vuanik, whose track is left full of the noxious substance Zilnotrago and which forces the Karnak to stop.',
  },
  {
    term: 'Atlantis',
    def: 'A legendary advanced civilization that, in the Tales, destroyed itself. The story shows that technical progress without conscience ends in catastrophe.',
  },
  {
    term: 'Gornahoor Harharkh',
    def: 'A learned being on the planet Saturn, half genius and half mad, whose experiments show the danger of knowledge without being.',
  },
  {
    term: 'Hadji-Asvatz-Troov',
    def: 'A Bokharian dervish and scientist, a great authority on the ancient-Chinese-science Shat-Chai-Mernis, whom Beelzebub meets in a cave in Upper Bokhara. He tuned a grand piano according to the laws of vibrations and showed the same conformity to law in the octave of sound.',
  },
  {
    term: 'Sarmoung',
    def: 'The name of the “sacred” school that Gurdjieff says he joined in his youth, as he reports in Meetings. Accounts place it in Mesopotamia, “founded in Babylon” about 2500 B.C. and existing there until the sixth century A.D. No independent evidence of its existence has ever been produced.',
  },
  {
    term: 'Institute for the Harmonious Development of Man',
    def: 'The name of the school Gurdjieff founded and led. It is best documented from 1922, when it was established at the Prieuré near Fontainebleau in France; claims about earlier foundations are less certain.',
  },
  {
    term: 'Prieuré',
    def: 'The property near Fontainebleau that housed the Institute from 1922. Beelzebub’s Tales was dictated there between 1924 and 1927, after the car accident of 1924.',
  },
  {
    term: 'Seeker after Truth',
    def: 'One of the small band of companions with whom the author travelled in search of the sources of real knowledge.',
  },
  {
    term: 'Dervish',
    def: 'A member of a Sufi order. In these books dervishes appear as travelling teachers and healers who preserve practical knowledge.',
  },
  {
    term: 'Ray of Creation',
    def: 'The scale of worlds from the Absolute down to the Earth, each level more limited and denser than the one above.',
  },
  {
    term: 'Emanation',
    def: 'The way higher worlds produce lower ones: each level passes on what it has, and what is received must be transformed and returned.',
  },
  {
    term: 'Venoma',
    def: 'The saint of the solar system Soort, after whom the first system of space-ships was named. His ships required complicated manipulations and were later superseded by the system of the Archangel Hariton.',
  },
  {
    term: 'Hariton',
    def: 'The Great Angel, now Archangel, whose system of ships — a single cylinder-barrel that works with the atmospheres of space — is in use everywhere at the present day, including on the Karnak.',
  },
  {
    term: 'Adossia',
    def: 'The Great Archangel under whose superintendence the practical experiments with the new system of Archangel Hariton were made.',
  },
  {
    term: 'Soort',
    def: 'A solar system mentioned in the Tales. Saint Venoma, the inventor of the Law of Falling, was taken from it for his merits to the Holy Planet Purgatory.',
  },
  {
    term: 'Sakaki',
    def: 'The Great Archangel who headed the commission sent from the Sun Absolute after the collision of the comet Kondoor with the young planet Earth.',
  },
  {
    term: 'Konuzion',
    def: 'The king of the city of Gob in Maralpleicie who, according to the Tales, ended the practice of sacrificial offerings by inventing a new religious doctrine — and with it the figure of “Mr. God”.',
  },
  {
    term: 'Abdil',
    def: 'The priest of the Kaltaani at Koorkalai who spoke against the custom of sacrificial offerings and was murdered by rival priests; his body was buried on Mars.',
  },
  {
    term: 'Kaltaani',
    def: 'The group of beings at Koorkalai to which the priest Abdil belonged, in the tale of Beelzebub’s second descent.',
  },
  {
    term: 'Pearl-land',
    def: 'The name the Tales use for India, the country of Beelzebub’s first visit.',
  },
  {
    term: 'Heeshtvori',
    aliases: ['Heeshtvori Brotherhood'],
    def: 'The brotherhood founded by the Very Saintly Ashiata Shiemash in the city of Djoolfapal. The name signifies: \u201cOnly he will be called and become the son of God who acquires in himself Conscience.\u201d',
  },
  {
    term: 'Tchaftantoori',
    aliases: ['Tchaftantoori Brotherhood'],
    def: 'A brotherhood existing not far from Djoolfapal before Ashiata Shiemash arrived. Its name signifies \u201cTo be\u2014or not to be at all\u201d. It was founded five of their years earlier by two genuine initiates, Poundoliro and Sensiminiriko, from among the monks of the neighbourhood.',
  },
  {
    term: 'Djoolfapal',
    def: 'The capital of a country then called Kurlandtech, in the middle of the continent of Asia, and the city where Ashiata Shiemash founded the Heeshtvori Brotherhood.',
  },
  {
    term: 'Lentrohamsanin',
    aliases: ['Lentrohamsanin'],
    def: 'A learned being of new formation born in the city of Kronbookhon, capital of Nievia, whose “invention” inscribed on a kashireitleer of a hundred buffalo hides destroyed the remaining results of Ashiata Shiemash’s labours. He became one of the 313 Eternal Hasnamuss Individuals.',
  },
  {
    term: 'Kronbookhon',
    def: 'The capital of Nievia, and the city where Lentrohamsanin arose and where the first civil war broke out.',
  },
  {
    term: 'Nievia',
    def: 'A country on the continent of Asia, of which Kronbookhon was the capital. The first community to adopt a “republic” after Lentrohamsanin’s invention.',
  },
  {
    term: 'kashireitleer',
    aliases: ['kashireitleer'],
    def: 'A written document. In Lentrohamsanin’s day these were usually made from the hide of a quadruped called “buffalo”; his was made of a hundred joined together. They were later replaced by what is called “parchment”.',
  },
  {
    term: 'hasnamuss',
    aliases: ['Hasnamuss'],
    def: 'In its widest sense, any three-brained being in whose common presence a certain “something” arises which participates in the completed formation of his independent individuality. There are four kinds; the fourth, whose chance of cleansing is lost forever, is the Eternal Hasnamuss Individual.',
  },
  {
    term: 'naloo-ossnian impulses',
    aliases: ['naloo-onosnian impulses', 'naloo-ossnian spectrum'],
    def: 'A spectrum of seven heterogeneous layers of impulse. Expressed in the language of our favorites: every kind of depravity; self-satisfaction from leading others astray; the irresistible urge to destroy other breathing creatures; the inclination to avoid the being-efforts required by Nature; every artifice to conceal one’s defects; serene enjoyment in what is not deserved; and the striving to be not what one is.',
  },
  {
    term: 'toorinoorino',
    def: '“Nondecomposition” — the property acquired by a kesdjan body, or a highest being-body, coated with the hasnamuss “something”.',
  },
  {
    term: 'Eternal Retribution',
    aliases: ['Retribution'],
    def: 'One of four small disharmonized planets allotted for the suffering existence of high orders of hasnamuss individuals, and specially prepared for the Eternal Hasnamuss Individuals. The other three are called Remorse of Conscience, Repentance and Self-Reproach.',
  },
  {
    term: 'hanbledzoin',
    def: 'The substance a being expends in order to act upon the psyche of others. Beelzebub used his own to produce the hypnotic state until he found a way to do it without that expenditure.',
  },
  {
    term: 'mummies',
    def: 'The name contemporary beings give to the planetary bodies preserved by the beings of Egypt in a nondecaying state, by keeping the body about half a month in “castor oil” and then introducing the sacred “substance-force”.',
  },
  {
    term: 'alnepoossian earthquake',
    def: 'The planetary tremor by which the beings of Egypt named the sinking of the island Siapoora, north of Cyprus, over five terrestrial years — and the sands it raised.',
  },
  {
    term: 'Siapoora',
    def: 'An island north of the still existing island of Cyprus, which sank into the planet over a period of five terrestrial years during the tremor the beings of Egypt called the alnepoossian earthquake.',
  },
  {
    term: 'Arguenia',
    def: 'A place reached by Beelzebub sailing up the river Naria-Chi; the small town where, in a \u201cchaikhana\u201d, he overheard the caravan plan to Pearl-land that began his first visit to India.',
  },
  {
    term: 'Sincratorza',
    def: 'The settlement in Tibet where Beelzebub found the Self-tamers who had come from Pearl-land, on his first visit to that country.',
  },
  {
    term: 'Self-tamers',
    def: 'Beings who try to tame themselves by their own efforts, without a genuine Messenger. A settlement of them from Pearl-land is described in the tale of Beelzebub’s first time in Tibet.',
  },
  {
    term: 'Orthodoxhydooraki',
    def: 'One of the two sections into which the settlement of Self-tamers at Sincratorza split after the revolt of the wives.',
  },
  {
    term: 'Katoshkihydooraki',
    def: 'The other section into which the settlement of Self-tamers at Sincratorza split after the revolt of the wives.',
  },
  {
    term: 'Menitkel',
    def: 'The “learned being” of Tikliamish who, according to the Tales, first stirred up the “Ape question” with his erudite theory of the origin of the apes.',
  },
  {
    term: 'Teskooano',
    def: 'An apparatus constructed by Gornahoor Harharkh that increases the visibility of remote cosmic concentrations up to 7,000,285 times — what your favorites on the planet Earth call a telescope.',
  },
  {
    term: 'Exioëhary',
    def: 'The sacred substance that arises in the presence of every being as the final result of the evolving transformations of every kind of being-food. Your favorites on the planet Earth call it “sperm”. In three-brained beings it can be consciously transformed for coating their highest being-bodies.',
  },
  {
    term: 'Choot-God-Litanical',
    def: 'The period in the life of a being after which the higher being-parts can no longer be formed in the old way; in the Tales, after this period the higher being-parts lost their direct access to the Most Most Holy Sun Absolute.',
  },
  {
    term: 'Choon-Kil-Tez',
    aliases: ['Choon-Kill-Tez'],
    def: 'A learned being of the ancient world who, with Choon-Tro-Pel, rediscovered the fundamental cosmic law of Heptaparaparshinokh and preserved it in a legend. In the Tales he is also called the only scientist of the Earth to notice the difference between emanation and radiation.',
  },
  {
    term: 'Choon-Tro-Pel',
    def: 'The learned being of the ancient world who, with Choon-Kil-Tez, rediscovered the law of Heptaparaparshinokh and preserved its fragments in a legend and in music.',
  },
  {
    term: 'Geneotriamazikamnian',
    def: 'The “contact” established by the perfected higher being-parts after the Choot-God-Litanical period. Its vibrations mixed with the sacred Theomertmalogos, and the arisings ceased to correspond in the sphere of the Most Most Holy Protocosmos.',
  },
  {
    term: 'Megalocosmos',
    def: 'The “Great Cosmos”, the whole of the created universes. The Holy Planet Purgatory was arranged by Divine Decree as the best planet in the Megalocosmos.',
  },
  {
    term: 'Aieioiuoa',
    def: 'The second-order fundamental sacred law called “Remorse”.',
  },
  {
    term: 'Hadji-Zephir-Bogga-Eddin',
    def: 'The Bokharian dervish whom Beelzebub meets first, and who takes him three days to the cave in Upper Bokhara where his friend Hadji-Asvatz-Troov lives.',
  },
  {
    term: 'Shat-Chai-Mernis',
    def: 'The “ancient-Chinese-science” studied by the Bokharian dervishes — “the totality of true information about the law of ninefoldness”. Hadji-Asvatz-Troov became interested in it through the laws of vibrations of sound and devoted his whole life to it.',
  },
];

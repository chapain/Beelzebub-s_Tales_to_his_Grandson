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
    def: 'One of the two fundamental cosmic laws: every phenomenon results from three forces, usually called active, passive and neutralising. The third force is the one people forget.',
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
    def: 'The finest “world ether” that fills space and serves as the medium of the cosmic processes.',
  },
  {
    term: 'Legominism',
    def: 'A story, saying or text handed down on purpose to carry real knowledge to later generations, usually in a form that only the prepared can read.',
  },
  {
    term: 'Mullah Nassr Eddin',
    def: 'A folk sage of the East, half joker and half philosopher, whose proverbs are quoted throughout the Tales as a voice of plain common sense.',
  },
  {
    term: 'Ashiata Shiemash',
    def: 'A messenger “sent from above” to help the beings of Earth. He tried to organise human life around conscience, and his work was destroyed.',
  },
  {
    term: 'Ors',
    def: 'The solar system to which Beelzebub was banished during his exile; its inhabitants call it simply “the Solar System.” In the Tales it is our solar system.',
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
    def: 'The active principle in a person, as opposed to the passive principle, the soul. Both have to be developed and kept in balance.',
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
    term: 'Conscious labour',
    def: 'Work done deliberately, with awareness of its purpose, in contrast to the automatic labour that keeps most people busy.',
  },
  {
    term: 'Intentional suffering',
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
    def: 'The “prime source” of the cosmic substances: the place where the materials of the universe originate.',
  },
  {
    term: 'Mirozinoo',
    def: 'A cosmic substance described as a prime source of everything that exists, with three independent properties.',
  },
  {
    term: 'Ischmali',
    def: 'The passive cosmic substance used in the “feeding” process of the universe.',
  },
  {
    term: 'Selbeano',
    def: 'The beings said to live on the Moon: learned, but not sane.',
  },
  {
    term: 'Karoona',
    def: 'A small planet that, in the Tales, was destroyed when comets struck it. Its fragments became the Moon.',
  },
  {
    term: 'Anulios',
    def: 'The small moon of the planet Karoona, whose loss begins the story of how the Moon came to exist.',
  },
  {
    term: 'Atlantis',
    def: 'A legendary advanced civilisation that, in the Tales, destroyed itself. The story shows that technical progress without conscience ends in catastrophe.',
  },
  {
    term: 'Gornahoor Harharkh',
    def: 'A learned being on the planet Saturn, half genius and half mad, whose experiments show the danger of knowledge without being.',
  },
  {
    term: 'Hadji-Asvatz-Troov',
    def: 'A Bokharian dervish and scientist who, in the Tales, carried out experiments on the Law of Seven and on vibrations.',
  },
  {
    term: 'Sarmoung',
    def: 'The legendary monastery or school in Central Asia that Gurdjieff says he found, where the teaching was kept in a living form.',
  },
  {
    term: 'Institute for the Harmonious Development of Man',
    def: 'The school Gurdjieff founded in Russia in 1914 and re-established at the Prieuré near Fontainebleau in 1922.',
  },
  {
    term: 'Prieuré',
    def: 'The property near Fontainebleau that housed the Institute from 1922. Beelzebub’s Tales was written there.',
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
];

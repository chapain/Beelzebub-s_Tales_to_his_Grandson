import type { Chapter } from '../types';

/** Chapter guides for Beelzebub's Tales to His Grandson, chapters 1–7.
 * Chapters 1–5 quote their "idea" text verbatim from the source; the rest are
 * paraphrased, with "plain" unpacking the idea in ordinary words. */
export const tales1: Chapter[] = [
  {
    id: 'tales-1',
    book: 'tales',
    n: 1,
    label: 'Chapter 1',
    part: 'First Book',
    title: 'The Arousing of Thought',
    gist: 'The author introduces himself, warns the reader about the two kinds of mentation and the two consciousnesses, and tells three childhood stories — a dead grandmother’s injunction, a knocked-out tooth, and a Russian merchant’s toast — that between them explain why he writes this way.',
    themes: [
      {
        title: 'The invocation, and drowning in his own thoughts',
        summary: 'Beelzebub begins with a formula, and then confesses what he feels.',
      },
      {
        title: 'The address to the reader, and a claimed honesty',
        summary: 'A warning that is also a confession, and a promise about the reader’s treasures.',
      },
      {
        title: 'A new human disease, and the birth that caused it',
        summary: 'An epidemic among writers, and an absurd cause assigned to Beelzebub’s own ignorance.',
      },
      {
        title: 'Which language to write in',
        summary: 'Four languages considered, and three rejected on grounds that are not literary.',
      },
      {
        title: 'Every stick has two ends',
        summary: 'A proverb arrives uninvited, and it decides the question of language.',
      },
      {
        title: 'Greek, and the reason it cannot be used',
        summary: 'The native language, and a purely practical obstacle to writing in it.',
      },
      {
        title: 'The law of associations, and two kinds of mentation',
        summary: 'The chapter’s one piece of doctrine, and it arrives as an aside.',
      },
      {
        title: 'The warning about the reader’s organs',
        summary: 'Beelzebub tells the reader what his writings may do to him, and then excuses himself.',
      },
      {
        title: 'The Transcaucasian Kurd, and the red pepper',
        summary: 'A story that states the principle the whole book will run on.',
      },
      {
        title: 'The six coppers, and the bookseller’s principle',
        summary: 'The principle is named at last, and applied to the reader who has paid.',
      },
      {
        title: 'Swearing by the English soul',
        summary: 'A philological joke that carries a serious complaint about language.',
      },
      {
        title: 'The two consciousnesses',
        summary: 'The chapter’s second doctrine: what most people call consciousness is not it.',
      },
      {
        title: 'The grandmother’s injunction',
        summary: 'The first of the three data, given at a deathbed.',
      },
      {
        title: 'The pig pit, the requiem, and the braying of the donkey',
        summary: 'What the injunction produced in a child, and what the child could not explain.',
      },
      {
        title: 'The ball, the hill, and the pastry',
        summary: 'Three childhood games, and the same refusal in each.',
      },
      {
        title: 'The slobbering boy, and the fight on the roof',
        summary: 'A long speech about brains, delivered with a shower of saliva.',
      },
      {
        title: 'The seven-pronged tooth',
        summary: 'A lost tooth, a barber’s diagnosis, and a consequence that lasts a lifetime.',
      },
      {
        title: 'The Russian merchant, and the postage',
        summary: 'The third datum: a drunken sentence in a Moscow bookshop.',
      },
      {
        title: 'The proverb is born, and Beelzebub is changed',
        summary: 'A sentence spoken in a bookshop becomes a principle, and a principle becomes a man.',
      },
      {
        title: 'The change, and the scale Beelzebub chooses',
        summary: 'What the principle now compels, and why the subject must be the Universe.',
      },
      {
        title: 'The heroes Beelzebub intends, and the choice of Beelzebub',
        summary: 'What kind of character the book will have, and who the chief hero is.',
      },
      {
        title: 'Greasing the palm',
        summary: 'Beelzebub’s cunning, and three proverbs in support of it.',
      },
      {
        title: 'The hornets’ nest, and the two souls',
        summary: 'Beelzebub reads his own chapter aloud, and does not like what he finds.',
      },
      {
        title: 'Karapet of Tiflis, and the steam whistle',
        summary: 'A man who cursed the town every morning, and the reason he gave.',
      },
      {
        title: 'The barber-surgeon, and the exclamation that solved it',
        summary: 'Karapet’s six months of uneasiness, and the morning that solved it.',
      },
      {
        title: 'Karapet’s solution, and the signature',
        summary: 'The lesson of the whistle, and the last line of the book.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea: 'The first sentence: “AMONG ALL the convictions formed in my ’common presence’ during my responsible, peculiarly composed life, there is one unshakable conviction that people—whatever the degree of development of their understanding and whatever the form taken by the factors present in their individuality for engendering all kinds of ideals—always and everywhere on the Earth feel the imperative need, on beginning anything new, to pronounce aloud, or if not aloud at least mentally, that particular invocation understandable to even the most ignorant person”',
        plain: 'An unshakable conviction, and an imperative need. The book opens on a habit common to everyone, and Beelzebub names it before he breaks it.',
      },
      {
        theme: 0,
        idea: 'And the words: “’In the name of the Father and of the Son and of the Holy Ghost Amen.’”',
        plain: 'The formula is quoted in full. Beelzebub opens a cosmological work with a Christian invocation, and does not explain it.',
      },
      {
        theme: 0,
        idea: 'And his own use: “That is why I now also, in setting forth on this venture quite new for me, namely authorship, begin by pronouncing this invocation”',
        plain: 'Quite new for me, namely authorship. Beelzebub is beginning something he has never done, and he says so in the second paragraph.',
      },
      {
        theme: 0,
        idea: 'And the manner: “and pronounce it not only aloud but even very distinctly and, as the ancient Toulousites used to say, with a ’fully manifested intonation’”',
        plain: 'The ancient Toulousites. Beelzebub cites an obscure local custom for a commonplace act, which is the book’s tone in miniature.',
      },
      {
        theme: 0,
        idea: 'And the limit: “of course only to the extent permitted by data already formed in my whole presence and thoroughly rooted in it for such a manifestation”',
        plain: 'Only to the extent permitted. Even a joke is bounded by what has been formed in him, and Beelzebub says so.',
      },
      {
        theme: 0,
        idea: 'And the expectation: “I can now be quite at ease and should even, according to contemporary notions of ’religious morality,’ be completely assured that from now on everything in this new venture of mine will proceed, as is said, ’like a pianola.’”',
        plain: 'Like a pianola. The irony is explicit: he has said the words, so everything should now run by itself.',
      },
      {
        theme: 0,
        idea: 'And the correction: “In any case, this is the way I have begun, and how the rest will go I can only say, as the blind man put it, ’we shall see.’”',
        plain: 'We shall see. The formula does not work, and Beelzebub admits it in the same paragraph.',
      },
      {
        theme: 0,
        idea: 'And the hand on the heart: “First and foremost, I shall place my hand, moreover the right one, which—although at the moment it is slightly injured due to an accident that recently befell me—is nevertheless really my own”',
        plain: 'Slightly injured by an accident. The accident is referenced from the first page, and the book will not explain it for many chapters.',
      },
      {
        theme: 0,
        idea: 'And the confession: “and frankly confess that I myself have not the slightest wish to write, but am constrained to do so by circumstances quite independent of me”',
        plain: 'Not the slightest wish. The author of the book does not want to write it, and he says so at the outset.',
      },
      {
        theme: 0,
        idea: 'And the uncertainty: “though whether these circumstances arose accidentally or were created intentionally by extraneous forces I do not yet know”',
        plain: 'Accidentally, or created intentionally. The question of intention is raised on page one, and it governs the whole work.',
      },
      {
        theme: 0,
        idea: 'And the command: “I only know that these circumstances bid me write not just some trifle for reading oneself to sleep, but thick and weighty tomes.”',
        plain: 'Thick and weighty tomes, and not for reading oneself to sleep. Beelzebub announces the opposite of comfort, and announces it early.',
      },
      {
        theme: 0,
        idea: 'And the panic: “Oh, the devil! Will there indeed be repeated that strange and extremely unpleasant sensation it befell me to experience about three weeks ago”',
        plain: 'Oh, the devil! Beelzebub’s narration breaks into exclamation, and the breaks are frequent in this chapter.',
      },
      {
        theme: 0,
        idea: 'And the name he gives it: “’the fear of drowning in the overflow of my own thoughts.’”',
        plain: 'The fear of drowning in the overflow of my own thoughts. Beelzebub’s own diagnosis, and it is the subject of the book.',
      },
      {
        theme: 0,
        idea: 'And the escape he had: “To stop this disagreeable sensation I might still have had recourse to that maleficent property inherent in me, as in all contemporary people, which enables us, without experiencing any remorse of conscience whatever, to put off anything we wish to do ’till tomorrow’”',
        plain: 'Till tomorrow. Beelzebub names the disease by its name in the first chapter, and gives it no explanation.',
      },
      {
        theme: 0,
        idea: 'And the reason it is no longer available: “I could have done this very easily because before beginning the actual writing there seemed to be plenty of time, but today this is no longer so and, cost what it may, ’even though I burst,’ I must begin.”',
        plain: 'Cost what it may, and even though I burst. The postponement is over, and Beelzebub states the cost.',
      },
      {
        theme: 0,
        idea: 'And the discovery: “But begin with what? Hurrah!… Eureka! Almost all the books I have happened to read in my life have begun with a preface.”',
        plain: 'Hurrah, Eureka. The solution is that every book begins with a preface, and Beelzebub announces it as a revelation.',
      },
      {
        theme: 0,
        idea: 'And the objection: “in my entire life, from the moment I began to distinguish a boy from a girl, I have always done everything, absolutely everything, not as it is done by other, like myself, biped destroyers of Nature’s good.”',
        plain: 'Biped destroyers of Nature’s good. Beelzebub’s definition of the human species appears in his first chapter, and it is unflattering.',
      },
      {
        theme: 0,
        idea: 'And the conclusion: “Therefore I ought now, and am perhaps even bound on principle, to begin not as any other writer would. In any case, instead of the conventional preface I shall begin quite simply with a warning.”',
        plain: 'Instead of a preface, a warning. The form of the book is decided in its first pages, and the decision is negative.',
      },
      {
        theme: 0,
        idea: 'And the justification: “Beginning with a warning will be most judicious on my part, if only because it will not contradict any of my principles, whether organic, psychic, or even ’willful’”',
        plain: 'Organic, psychic, or willful. The three principles are named, and the warning contradicts none of them.',
      },
      {
        theme: 1,
        idea: 'And the honesty: “At the same time it will be quite honest—honest, of course, in the objective sense”',
        plain: 'In the objective sense. Beelzebub distinguishes his honesty from the ordinary kind, and the distinction is the book’s.',
      },
      {
        theme: 1,
        idea: 'And the expectation: “since I expect without the least doubt, as do all those who know me well, that owing to my writings there will entirely disappear in the majority of readers—immediately and not gradually, as sooner or later must occur to everyone—all the ’treasures’ they have acquired”',
        plain: 'Entirely disappear, and immediately. Beelzebub expects the reader to lose everything at once, and he says immediately.',
      },
      {
        theme: 1,
        idea: 'And the treasures: “either by inheritance or by their own labor, in the form of ’quieting notions’ that evoke only romantic images of their present lives or naive dreams about the future”',
        plain: 'Quieting notions. The name Beelzebub gives to what the reader will lose, and it is the most economical phrase in the chapter.',
      },
      {
        theme: 1,
        idea: 'And the convention: “Professional writers usually begin such introductions with an address to the reader full of all kinds of bombastic, magniloquent, and so to say ’honeyed’ and inflated phrases.”',
        plain: 'Honeyed and inflated. Beelzebub describes the genre he is about to imitate badly.',
      },
      {
        theme: 1,
        idea: 'And the intention: “In this alone I shall follow their example and also begin with an ’address to the reader,’ but I shall try not to make it as sugary as they usually do”',
        plain: 'In this alone. Beelzebub states exactly how far he will conform, and the limit is one sentence long.',
      },
      {
        theme: 1,
        idea: 'And the purpose of the sugary version: “by which they titillate the sensibilities of the more or less normal reader.”',
        plain: 'Titillate the sensibilities. The professional writer’s aim is stated, and Beelzebub’s opposite aim is implicit.',
      },
      {
        theme: 1,
        idea: 'And the address: “My dear, highly honored, strong-willed, and of course very patient Sirs, and my very dear, charming, and impartial Ladies”',
        plain: 'Strong-willed, and very patient. Beelzebub’s flattery carries a diagnosis: the reader will need patience.',
      },
      {
        theme: 1,
        idea: 'And the correction: “forgive me, I have omitted the most important—my in no wise hysterical Ladies!”',
        plain: 'In no wise hysterical. Beelzebub breaks off to correct himself, and the correction is the joke.',
      },
      {
        theme: 1,
        idea: 'And the first admission: “although, due to circumstances that have arisen in one of the later stages of my life, I am now going to write books, during my whole life I have never written a single book or ’instructive article,’ or even a letter in which it was necessary to observe what is called ’grammaticality’”',
        plain: 'Never written a single book, or even a letter. Beelzebub’s inexperience is total, and he states it before the reader can notice it.',
      },
      {
        theme: 1,
        idea: 'And the consequence: “so that although I am about to become a ’professional writer’ I have no practice at all in the established rules and procedures or in what is called ’bon ton literary language’”',
        plain: 'Bon ton literary language. The phrase will be repeated at every opportunity, and Beelzebub knows it.',
      },
      {
        theme: 1,
        idea: 'And the comparison: “to whose form of writing you are in all probability as much accustomed as to your own smell.”',
        plain: 'As much accustomed as to your own smell. Beelzebub’s simile is coarse, and it is precise.',
      },
      {
        theme: 1,
        idea: 'And the comfort he offers: “what will be troublesome for you in all this is chiefly that in childhood there was implanted in you—and has now become perfectly harmonized with your general psyche—an excellently working automatism for perceiving all kinds of new impressions”',
        plain: 'An excellently working automatism. Beelzebub compliments the reader’s perception, and the compliment is a trap.',
      },
      {
        theme: 1,
        idea: 'And the result of the automatism: “thanks to which ’blessing’ you have now, during your responsible life, no need to make any individual effort whatsoever.”',
        plain: 'No need to make any individual effort. The blessing is the absence of effort, and Beelzebub calls it a blessing sarcastically.',
      },
      {
        theme: 1,
        idea: 'And the real centre: “I personally see the central point of my confession not in my lack of experience in the rules and procedures of writers, but in my ignorance of what I have called ’bon ton literary language,’ required in contemporary life not only of authors but even of all ordinary mortals.”',
        plain: 'Required of all ordinary mortals. Beelzebub’s confession is about the reader’s language, not the writer’s craft.',
      },
      {
        theme: 2,
        idea: 'And the diagnosis: “And I am not disturbed, because in the life of contemporary people this lack of experience is in the order of things.”',
        plain: 'In the order of things. Beelzebub’s inexperience is normal, and the normality is the complaint.',
      },
      {
        theme: 2,
        idea: 'And the cause: “This new ’blessing’ arose and is flourishing everywhere on Earth thanks to an extraordinary disease”',
        plain: 'An extraordinary disease. Beelzebub’s medical vocabulary is sarcastic throughout.',
      },
      {
        theme: 2,
        idea: 'And its duration: “which, for the last twenty or thirty years, for some reason or other, has afflicted all those persons”',
        plain: 'Twenty or thirty years. Beelzebub dates the epidemic, and the date places the book.',
      },
      {
        theme: 2,
        idea: 'And its victims: “from among the three sexes who sleep with half-open eyes, and whose faces are fertile soil for the growth of every kind of pimple.”',
        plain: 'The three sexes, and faces of fertile soil. Beelzebub’s caricature is deliberate, and it is not affectionate.',
      },
      {
        theme: 2,
        idea: 'And its symptom: “if the invalid is somewhat literate and his rent is paid for three months in advance, he, she, or it inevitably starts writing some ’instructive article,’ if not a whole book.”',
        plain: 'His rent is paid for three months in advance. Beelzebub gives a criterion, and the criterion is financial security.',
      },
      {
        theme: 2,
        idea: 'And the pronoun: “he, she, or it”',
        plain: 'He, she, or it. Beelzebub’s pronoun choice is the joke, and it is consistent with the three sexes.',
      },
      {
        theme: 2,
        idea: 'And the immunity: “Knowing all about this new human disease and its epidemic spread on Earth, I naturally have the right to assume that you have acquired ’immunity’ to it”',
        plain: 'Immunity. Beelzebub assumes the reader is already infected, and calls the assumption immunity.',
      },
      {
        theme: 2,
        idea: 'And the concession: “and that you will therefore not be too indignant at my lack of experience in the rules and procedures of writers”',
        plain: 'Not too indignant. Beelzebub asks for patience on the ground that the reader is also a victim.',
      },
      {
        theme: 2,
        idea: 'And the choice: “That is why I make the center of gravity of my warning my ignorance of ’bon ton literary language.’”',
        plain: 'The centre of gravity of my warning. Beelzebub chooses which fault to confess, and the choice is rhetorical.',
      },
      {
        theme: 2,
        idea: 'And the shame: “I consider it necessary to say, with humble heart and cheeks flushed with shame”',
        plain: 'Cheeks flushed with shame. Beelzebub performs shame, and the performance is visible.',
      },
      {
        theme: 2,
        idea: 'And the instruction: “although I too was taught this language in my childhood, and although some of my elders who prepared me for responsible life constantly forced me, without sparing any means of intimidation, to learn by rote the host of nuances”',
        plain: 'Without sparing any means of intimidation. Beelzebub was taught, and the teaching failed.',
      },
      {
        theme: 2,
        idea: 'And the result: “yet unfortunately, of course for you, of all that I learned by rote nothing stuck, and nothing whatever has survived for my present activities as a writer.”',
        plain: 'Of course for you. Beelzebub’s sympathy is inverted: the failure is the reader’s loss.',
      },
      {
        theme: 2,
        idea: 'And the exoneration: “And if nothing stuck, it was not through any fault of mine or of my former ’respected’ and ’nonrespected’ teachers”',
        plain: 'Respected and nonrespected. Both adjectives in scare-quotes, and Beelzebub declines to choose between them.',
      },
      {
        theme: 2,
        idea: 'And the event: “This human labor was spent in vain owing to an unexpected and quite exceptional event that occurred at the moment of my appearance on God’s Earth”',
        plain: 'At the moment of my appearance. Beelzebub’s excuse is dated to his birth, which is both funny and unfalsifiable.',
      },
      {
        theme: 2,
        idea: 'And the authority: “at which moment—as a certain well-known European occultist explained to me after very minute what are called ’psycho-physico-astrological’ investigations”',
        plain: 'Psycho-physico-astrological. Beelzebub cites a pseudo-science by a hyphenated name, and the hyphens are his.',
      },
      {
        theme: 2,
        idea: 'And the first cause: “through the hole in the window pane made by our crazy lame goat, there poured vibrations of sound from an Edison phonograph in the neighbor’s house”',
        plain: 'A crazy lame goat, and an Edison phonograph. Two irreconcilable details, offered as an explanation of a literary style.',
      },
      {
        theme: 2,
        idea: 'And the second: “while the midwife who delivered me had in her mouth a lozenge saturated with cocaine of German make, moreover not ersatz”',
        plain: 'Not ersatz. Beelzebub insists on the quality of the cocaine, and the insistence is the joke.',
      },
      {
        theme: 2,
        idea: 'And the third: “which she was sucking to the sound of the music without the proper enjoyment.”',
        plain: 'Without the proper enjoyment. The midwife’s distraction completes a threefold accident, and Beelzebub presents it seriously.',
      },
      {
        theme: 2,
        idea: 'And the second cause: “my present situation also came about because later on in my preparatory and adult life— as, I must confess, I myself surmised after long reflection based on the method of the German professor Herr Stumpfsinnschmausen—I always, both instinctively and automatically, and sometimes even consciously, that is, on principle, avoided using this language”',
        plain: 'Instinctively, automatically, and on principle. Three modes of avoidance, and the third is the one that matters.',
      },
      {
        theme: 2,
        idea: 'And the method: “as, I must confess, I myself surmised after long reflection based on the method of the German professor Herr Stumpfsinnschmausen”',
        plain: 'Herr Stumpfsinnschmausen. Beelzebub invents a German scholar’s name to discredit a method of reflection.',
      },
      {
        theme: 2,
        idea: 'And the promise: “And I manifested myself thus in regard to this trifle, perhaps not such a trifle, thanks to three data formed in my entirety during my preparatory age”',
        plain: 'Three data. Beelzebub announces the chapter’s structure: three formative data, to be told later.',
      },
      {
        theme: 3,
        idea: 'And the fact: “I, who have in recent years been considered by many people a rather good teacher of temple dances, have today become a professional writer”',
        plain: 'A teacher of temple dances. Beelzebub’s profession is stated in the middle of his first chapter, as an aside.',
      },
      {
        theme: 3,
        idea: 'And the resolve: “and will of course write a great deal—as it has been proper to me since childhood whenever I do anything to do a great deal of it”',
        plain: 'Proper to me since childhood. Beelzebub explains his excess by a habit, not by a purpose.',
      },
      {
        theme: 3,
        idea: 'And the consequence: “I shall be obliged to write all I have thought out in the plain, simple everyday language established by life, without any ’literary manipulations’ or ’grammatical wiseacrings.’”',
        plain: 'The plain, simple everyday language established by life. Beelzebub’s programme, stated once and then tested.',
      },
      {
        theme: 3,
        idea: 'And the new problem: “But the pot is not yet full!… I have still not decided the most important question of all— in which language to write.”',
        plain: 'The pot is not yet full. Beelzebub’s own idiom signals that another difficulty is coming.',
      },
      {
        theme: 3,
        idea: 'And the verdict on Russian: “Although I have begun to write in Russian, nevertheless in that language, as the wisest of the wise, Mullah Nasr Eddin, would say, ’you cannot go far.’”',
        plain: 'You cannot go far. Mullah Nasr Eddin is quoted against Russian, and Beelzebub uses him as a court of appeal.',
      },
      {
        theme: 3,
        idea: 'And the concession: “The Russian language is very good—it cannot be denied. I even like it, but only for swapping anecdotes and for referring to someone’s parentage.”',
        plain: 'Referring to someone’s parentage. Beelzebub likes the language and limits its use to abuse.',
      },
      {
        theme: 3,
        idea: 'And the comparison: “The Russian language is like the English, which is also very good, but only for discussing in ’smoking rooms,’ while settled in an easy chair with legs stretched out on another one”',
        plain: 'Legs stretched out on another one. The English language is confined to the posture of comfort.',
      },
      {
        theme: 3,
        idea: 'And the topics: “the topic of ’Australian frozen meat’ or, perhaps, the ’Indian question.’”',
        plain: 'Australian frozen meat, and the Indian question. Two imperial subjects, and Beelzebub names them as small talk.',
      },
      {
        theme: 3,
        idea: 'And the image: “Both these languages are like the dish known in Moscow as ’solianka,’ into which goes anything and everything except you and me—in fact, everything you wish, even the after-dinner ’cheshma’ of Scheherazade.”',
        plain: 'Solianka. A soup with everything in it except the two of us, and Beelzebub excludes himself from his own metaphor.',
      },
      {
        theme: 3,
        idea: 'And the fluency: “owing to all kinds of conditions accidentally, or perhaps not accidentally, formed in my youth, I have had to learn, very seriously and of course always with self-compulsion, to speak, read, and write a great many languages”',
        plain: 'Accidentally, or perhaps not accidentally. The hedge returns, and with it the question of intention.',
      },
      {
        theme: 3,
        idea: 'And the claim: “if in following this profession unexpectedly forced on me by fate I decided not to take advantage of the ’automatism’ acquired by practice, I could perhaps write in any one of them.”',
        plain: 'Perhaps. Beelzebub’s confidence is qualified even about his own fluency.',
      },
      {
        theme: 3,
        idea: 'And the choice: “I would have to write either in” — the sentence is interrupted in the source by a footnote on Mullah Nasr Eddin — “Russian or in Armenian, because during the last two or three decades the circumstances of my life have been such that I have had to use just these two languages”',
        plain: 'Russian or Armenian. The choice is reduced to the two languages he has practised.',
      },
      {
        theme: 3,
        idea: 'And the reason: “and consequently have had more practice in them.”',
        plain: 'More practice. Practice, not suitability, decides the language of the book.',
      },
      {
        theme: 3,
        idea: 'And the torment: “Even in a case like this, one of the aspects of my peculiar psyche, unusual for a normal man, has already begun to torment the whole of me.”',
        plain: 'Torment the whole of me. Beelzebub’s peculiarity is that he cannot make a trivial choice trivially.',
      },
      {
        theme: 3,
        idea: 'And its source: “derived from a property implanted in childhood in my peculiar psyche, with a lot of rubbish unnecessary for contemporary life, that automatically compels the whole of me always and in everything to act only according to popular wisdom.”',
        plain: 'Implanted in childhood, with a lot of rubbish. Beelzebub’s sayings come from a property implanted in him, and he calls the rest rubbish.',
      },
      {
        theme: 4,
        idea: 'And the arrival: “there has just slipped uninvited into my brain, which is constructed unsuccessfully to the point of mockery, that saying of popular wisdom”',
        plain: 'Slipped uninvited. Beelzebub’s brain is badly constructed, and the proverbs arrive whether he wants them or not.',
      },
      {
        theme: 4,
        idea: 'And the saying: “which existed in very ancient times and which has come down to our day in the following words: ’Every stick has two ends.’”',
        plain: 'Every stick has two ends. The proverb that will govern the choice of language.',
      },
      {
        theme: 4,
        idea: 'And the exegesis: “all the ideas contained in this saying are based on the truth, recognized by people for centuries, that every phenomenon in the life of man is due to two causes of opposite character”',
        plain: 'Two causes of opposite character. Beelzebub unpacks the proverb into a law of causation.',
      },
      {
        theme: 4,
        idea: 'And the consequence: “and divides into two exactly opposite results, which in their turn become the cause of new phenomena”',
        plain: 'Become the cause of new phenomena. The two-ended stick generates a chain, and Beelzebub states it as a law.',
      },
      {
        theme: 4,
        idea: 'And the first example: “if ’something’ obtained from two opposing causes produces light, then this ’something’ must also inevitably produce the opposite phenomenon, that is, darkness”',
        plain: 'Light, and inevitably darkness. The example is cosmic, and it is the first appearance of the law of Three in the book.',
      },
      {
        theme: 4,
        idea: 'And the second: “if a factor engenders an impulse of palpable satisfaction in the organism of a living creature, it likewise inevitably engenders dissatisfaction, of course also palpable”',
        plain: 'Palpable satisfaction, and palpable dissatisfaction. The second example is bodily, and Beelzebub insists on palpable twice.',
      },
      {
        theme: 4,
        idea: 'And the scope: “and so on and so forth, always and in everything.”',
        plain: 'Always and in everything. Beelzebub’s universality claim, stated in the first chapter.',
      },
      {
        theme: 4,
        idea: 'And the application: “if I take advantage of the mentioned automatism acquired by me through long practice, it will of course be very good for me personally, but according to this saying, for the reader it will be just the opposite”',
        plain: 'Good for me, opposite for the reader. The proverb converts a literary choice into a moral problem.',
      },
      {
        theme: 4,
        idea: 'And the joke: “and what the opposite of good is, even every nonpossessor of hemorrhoids can easily understand.”',
        plain: 'Every nonpossessor of hemorrhoids. Beelzebub’s humour is bodily, and it is constant.',
      },
      {
        theme: 4,
        idea: 'And the conclusion: “In short, if I exercise my prerogative and take the good end of the stick, the bad end will inevitably fall ’on the reader’s head.’”',
        plain: 'The bad end will fall on the reader’s head. Beelzebub states the dilemma without resolving it.',
      },
      {
        theme: 4,
        idea: 'And the first obstacle: “in Russian it is impossible to express the so to say niceties of philosophical questions, which I intend to touch upon in my writings rather fully”',
        plain: 'The niceties of philosophical questions. Russian is ruled out on grounds of precision.',
      },
      {
        theme: 4,
        idea: 'And the second: “whereas, although it is possible to do so in Armenian, this language, to the misfortune of all contemporary Armenians, has now become quite impractical for expressing contemporary notions.”',
        plain: 'To the misfortune of all contemporary Armenians. Beelzebub blames the language’s users, not the language.',
      },
      {
        theme: 4,
        idea: 'And the consolation: “In order to assuage the bitterness of my inner hurt owing to this, I must say that in my early youth, when I became interested in philological questions and was deeply absorbed in them, I preferred the Armenian language to all the others I then spoke, even including my native tongue”',
        plain: 'Even including my native tongue. Beelzebub preferred Armenian to Greek, and he says so without qualification.',
      },
      {
        theme: 4,
        idea: 'And the reason: “This language was my favorite at that time chiefly because it had its own character and had nothing in common with the neighboring or kindred languages”',
        plain: 'Nothing in common with the neighboring languages. Originality is the criterion, and it is Beelzebub’s criterion everywhere.',
      },
      {
        theme: 4,
        idea: 'And the correspondence: “All its ’tonalities,’ as the learned philologists say, were peculiar to it alone and, as I understood even then, it corresponded perfectly to the psyche of the people of that nation.”',
        plain: 'Corresponded perfectly to the psyche of the people. Language and national psyche matched, in Beelzebub’s early judgement.',
      },
      {
        theme: 4,
        idea: 'And the change: “But during the last thirty or forty years I have witnessed such a change in this language that although it has not completely lost the originality and independence it had possessed since the remote past, it has now become a sort of ’clownish potpourri of languages”',
        plain: 'A clownish potpourri of languages. Beelzebub’s verdict on linguistic mixing, and it is not warm.',
      },
      {
        theme: 4,
        idea: 'And the sound: “whose consonances, falling on the ear of a more or less attentive and conscious listener, sound like a collection of Turkish, Persian, French, Kurdish, and Russian tones, mixed with other ’indigestible’ and inarticulate noises.”',
        plain: 'Five languages and inarticulate noises. Beelzebub lists them, and the list is a complaint about the modern world.',
      },
      {
        theme: 5,
        idea: 'And the native tongue: “Almost the same might be said about my native language, Greek, which I spoke in childhood, and the taste of whose ’automatic associative power’ I still retain.”',
        plain: 'Automatic associative power. Beelzebub retains the taste of Greek, and the phrase is technical.',
      },
      {
        theme: 5,
        idea: 'And the capability: “I could, I dare say, express anything I wish in it even now”',
        plain: 'Express anything I wish. Beelzebub’s command of Greek is intact, and that is what makes the refusal interesting.',
      },
      {
        theme: 5,
        idea: 'And the obstacle: “but it is impossible for me to employ it here for the simple and rather comical reason that someone must transcribe my writings and translate them into other languages.”',
        plain: 'Someone must transcribe. The obstacle is transcription, and Beelzebub calls the reason comical.',
      },
      {
        theme: 5,
        idea: 'And the certainty: “even the best expert in modern Greek would understand simply nothing of what I would write in the tongue I assimilated in childhood”',
        plain: 'Simply nothing. The gap between ancient and modern Greek is total in Beelzebub’s estimate.',
      },
      {
        theme: 5,
        idea: 'And the cause: “because during the last thirty or forty years my dear ’compatriots,’ inflamed with the desire to be at all costs like the representatives of contemporary civilization even in their conversation”',
        plain: 'At all costs. Beelzebub’s contempt is for the effort of imitation, and the phrase is at all costs.',
      },
      {
        theme: 5,
        idea: 'And the parallel: “have treated my dear native language just as the Armenians, anxious to become Russian ’intelligentsia,’ have treated theirs.”',
        plain: 'The Armenians, and the Russian intelligentsia. Two peoples, one behaviour, and Beelzebub pairs them.',
      },
      {
        theme: 5,
        idea: 'And the comparison: “The Greek language whose spirit and essence were transmitted to me by heredity and the language now spoken by contemporary Greeks are as much alike as, according to the expression of Mullah Nasr Eddin, ’a nail is like a requiem.’”',
        plain: 'A nail is like a requiem. Mullah Nasr Eddin’s fourth gloss in the chapter, and the most absurd.',
      },
      {
        theme: 5,
        idea: 'And the question: “So what is now to be done? Ah me! Never mind, esteemed buyer of my wiseacrings.”',
        plain: 'Ah me, and never mind. Beelzebub’s comic resignation, and it recurs at every impasse.',
      },
      {
        theme: 5,
        idea: 'And the resource: “As long as there is plenty of French armagnac and Khaizarian ’bastourma,’ I shall find a way even out of this tight corner. I am an old hand at this.”',
        plain: 'Armagnac and bastourma. Two provisions, and Beelzebub claims experience of tight corners.',
      },
      {
        theme: 5,
        idea: 'And the habit: “In life, I have so often gotten into difficult situations and out of them that this has become almost a matter of habit with me.”',
        plain: 'Almost a matter of habit. Beelzebub’s resourcefulness is itself a habit, which is the book’s central idea in miniature.',
      },
      {
        theme: 5,
        idea: 'And the decision: “Meanwhile, I shall write partly in Russian and partly in Armenian”',
        plain: 'Partly in Russian and partly in Armenian. The solution is a mixture, and Beelzebub arrives at it by exhaustion.',
      },
      {
        theme: 5,
        idea: 'And the reason: “all the more since among those people always hanging around me there are several who know how to get along more or less easily in both these languages”',
        plain: 'More or less easily. Beelzebub’s assistants are competent only approximately, and he says so.',
      },
      {
        theme: 5,
        idea: 'And the hope: “and I somehow entertain the hope that they will be able to transcribe and translate them fairly well for me.”',
        plain: 'Fairly well. Beelzebub’s confidence in his translators is qualified twice.',
      },
      {
        theme: 5,
        idea: 'And the repetition: “In any case I repeat, and repeat so that you may remember it well—not as you are in the habit of ’remembering’ other things”',
        plain: 'Not as you are in the habit of remembering. Beelzebub distrusts the reader’s memory, and says so before repeating himself.',
      },
      {
        theme: 5,
        idea: 'And the pledge: “that no matter what language I use, I shall always and in everything avoid what I have called ’bon ton literary language.’”',
        plain: 'Always and in everything. The pledge is unconditional, and it is the only promise Beelzebub makes in the chapter.',
      },
      {
        theme: 6,
        idea: 'And the introduction: “from my earliest childhood, that is to say, ever since the birth in me of the need to rob birds’ nests and to tease my friends’ sisters”',
        plain: 'Rob birds’ nests, and tease friends’ sisters. Beelzebub dates his doctrine to ordinary boyish mischief.',
      },
      {
        theme: 6,
        idea: 'And the place: “there arose in my ’planetary body,’ as the ancient theosophists called it, and moreover—why I don’t know—chiefly in the right half”',
        plain: 'Chiefly in the right half. Beelzebub locates a sensation in the right half of his body, and does not know why.',
      },
      {
        theme: 6,
        idea: 'And the formation: “an involuntary, instinctive sensation that up to the period of my life when I became a ’teacher of dancing’ was gradually formed into a definite feeling”',
        plain: 'Gradually formed into a definite feeling. The sensation becomes a conviction over a whole career.',
      },
      {
        theme: 6,
        idea: 'And the conviction: “that these languages, or rather their ’grammars,’ are composed by people who with respect to knowledge of language are exactly like those biped animals whom the esteemed Mullah Nasr Eddin characterizes thus”',
        plain: 'Grammars are composed by ignorant people. Beelzebub’s attack on philology is personal, and he says so.',
      },
      {
        theme: 6,
        idea: 'And the saying: “’All they can do is wrangle with pigs about the quality of oranges.’”',
        plain: 'Wrangle with pigs about the quality of oranges. Mullah Nasr Eddin’s fifth gloss, and it is aimed at experts.',
      },
      {
        theme: 6,
        idea: 'And the cause: “People of this kind, who, due to rotten heredity and nauseating upbringing, on reaching a certain age have been turned into ’voracious moths’”',
        plain: 'Rotten heredity and nauseating upbringing. Beelzebub gives two causes, and both are inherited or imposed.',
      },
      {
        theme: 6,
        idea: 'And the destruction: “destroying the good prepared and left for us by our ancestors and by time”',
        plain: 'Prepared and left by our ancestors. Beelzebub’s conservatism is about what has been formed, not about tradition.',
      },
      {
        theme: 6,
        idea: 'And the fact they ignore: “have not the slightest notion and have never even heard of the blatantly obvious fact that during preparatory age there is acquired in the brain functioning of every creature, and thus of man also, a definite property”',
        plain: 'Acquired during preparatory age. The property is formed early, and the earliness is the point.',
      },
      {
        theme: 6,
        idea: 'And the law: “whose automatic manifestations proceed according to a certain law that the ancient Korkolans called the ’law of associations’”',
        plain: 'The law of associations, called by the ancient Korkolans. Beelzebub attributes the law to a people nobody has heard of.',
      },
      {
        theme: 6,
        idea: 'And the scope: “and that the process of mentation of every creature, especially man, flows exclusively in accordance with this law.”',
        plain: 'Exclusively. The word exclusive admits no exception, and Beelzebub uses it for mentation itself.',
      },
      {
        theme: 6,
        idea: 'And the obsession: “Since I have happened to touch upon a question that has recently become almost an ’obsession’ of mine, namely, the process of human mentation”',
        plain: 'Almost an obsession. Beelzebub admits that the subject possesses him, and the admission is rare.',
      },
      {
        theme: 6,
        idea: 'And the permission: “I consider it possible, without waiting for the place in my writings I had designated for the elucidation of this question, to speak at least a little in this first chapter”',
        plain: 'Without waiting for the designated place. Beelzebub breaks his own plan, and admits the breach.',
      },
      {
        theme: 6,
        idea: 'And the two kinds: “man has two kinds of mentation: one kind, mentation by thought, expressed by words always possessing a relative meaning, and another kind, proper to all animals as well as to man, which I would call ’mentation by form.’”',
        plain: 'Mentation by thought, and mentation by form. The distinction is the chapter’s doctrine, and it is stated in one sentence.',
      },
      {
        theme: 6,
        idea: 'And the priority: “’mentation by form’—through which, by the way, the exact meaning of all writing should be perceived and then assimilated after conscious confrontation with information previously acquired”',
        plain: 'The exact meaning of all writing should be perceived by form. Beelzebub’s theory of reading is stated in a parenthesis.',
      },
      {
        theme: 6,
        idea: 'And its determination: “The second kind of mentation, that is, ’mentation by form’—through which, by the way, the exact meaning of all writing should be perceived and then assimilated after conscious confrontation with information previously acquired—is determined in people by the conditions of geographical locality, climate, time, and in general the whole environment in which they have arisen”',
        plain: 'Locality, climate, time, and environment. Four determiners, and none of them is the individual’s choice.',
      },
      {
        theme: 6,
        idea: 'And the consequence: “Thus, in the brains of people of different races living in different geographical localities under different conditions, there arise in regard to one and the same thing or idea quite different independent forms”',
        plain: 'Quite different independent forms. One thing, many forms, and the difference is not errour but formation.',
      },
      {
        theme: 6,
        idea: 'And the mechanism: “which during the flow of associations evoke in their being a definite sensation giving rise to a definite picturing, and this picturing is expressed by some word or other that serves only for its outer subjective expression.”',
        plain: 'The word serves only for outer subjective expression. Beelzebub reduces words to labels on private pictures.',
      },
      {
        theme: 6,
        idea: 'And the result: “That is why each word for the same thing or idea almost always acquires for people of different geographical localities and races a quite specific and entirely different so to say ’inner content.’”',
        plain: 'Entirely different inner content. The chapter’s claim about language, and it is the reason for the warning to come.',
      },
      {
        theme: 7,
        idea: 'And the elaboration: “if in the ’presence’ of a man who has arisen and grown up in a given locality a certain ’form’ has been fixed as a result of specific local influences and impressions, this ’form’ evokes in him by association the sensation of a definite ’inner content’”',
        plain: 'Form, sensation, content. The chain is causal, and Beelzebub gives it in order.',
      },
      {
        theme: 7,
        idea: 'And the hearer: “but the hearer of that word—in whose being, owing to the different conditions of his arising and growth, a form with a different ’inner content’ has been fixed for the given word—will always perceive and infallibly understand that word in quite another sense.”',
        plain: 'Infallibly understand in quite another sense. Misunderstanding is infallible, and Beelzebub’s word choice is the joke.',
      },
      {
        theme: 7,
        idea: 'And the method: “This fact, by the way, can be clearly established by attentive and impartial observation during an exchange of opinions between persons belonging to different races”',
        plain: 'Attentive and impartial observation. Beelzebub appeals to observation, and the appeal is genuine.',
      },
      {
        theme: 7,
        idea: 'And the advice: “I advise you to reflect seriously before you embark on reading my further expositions, and only then to undertake it”',
        plain: 'Reflect seriously, and only then. Beelzebub’s advice is to think before reading, which inverts every other author’s.',
      },
      {
        theme: 7,
        idea: 'And the fear: “Otherwise, I am afraid that your hearing and other perceptive as well as digestive organs may be so thoroughly automatized to the ’literary language of the intelligentsia’ prevailing at the present time on Earth”',
        plain: 'Perceptive as well as digestive organs. Beelzebub includes digestion in reading, and the inclusion is deliberate.',
      },
      {
        theme: 7,
        idea: 'And the consequence: “that these writings of mine might affect you very, very cacophonously”',
        plain: 'Very, very cacophonously. Beelzebub repeats the intensifier, and the repetition is deliberate.',
      },
      {
        theme: 7,
        idea: 'And the loss: “and thereby you might lose… do you know what?… your appetite for your favorite dish, and that special psychic feature of yours which particularly ’titillates your vitals’ on catching sight of your neighbor, the brunette.”',
        plain: 'The brunette. Beelzebub’s warning ends on a coarse note, and the coarseness is intentional.',
      },
      {
        theme: 7,
        idea: 'And the conviction: “That my language, or rather the form of my mentation, can produce such an effect I am, thanks to repeated past experiences, as much convinced with my whole being as a ’thoroughbred donkey’ is convinced of the rightness and justice of his obstinacy”',
        plain: 'A thoroughbred donkey. Beelzebub compares his conviction to obstinacy, and the comparison is exact.',
      },
      {
        theme: 7,
        idea: 'And the relief: “Now that I have warned you of what is most important, I am tranquil about all that will follow.”',
        plain: 'I am tranquil. Beelzebub’s peace of mind consists in having shifted the blame.',
      },
      {
        theme: 7,
        idea: 'And the allocation: “For if any misunderstanding should arise on account of my writings, you alone will be to blame”',
        plain: 'You alone will be to blame. The warning is a transfer of responsibility, and Beelzebub states it plainly.',
      },
      {
        theme: 7,
        idea: 'And the simile: “and my conscience will be as clear as for instance… ex-Kaiser Wilhelm’s.”',
        plain: 'Ex-Kaiser Wilhelm. Beelzebub’s contemporary reference dates the text precisely, and the joke is at the Kaiser’s expense.',
      },
      {
        theme: 7,
        idea: 'And the suspicion: “In all probability you are now thinking that I am a young man with an ’auspicious exterior’ and, as some express it, ’suspicious interior’”',
        plain: 'Auspicious exterior, suspicious interior. Beelzebub anticipates the reader’s judgement of him, and quotes it.',
      },
      {
        theme: 7,
        idea: 'And the denial: “and that, as a novice at writing, I am deliberately trying to be eccentric in the hope of becoming famous and thereby rich. If you really think so, you are very, very mistaken.”',
        plain: 'Very, very mistaken. Beelzebub denies the motive that every eccentric author is assumed to have.',
      },
      {
        theme: 7,
        idea: 'And the first proof: “First of all, I am not young. I have already lived so much that, as is said, I have not only been ’through the mill’ but ’through all the grindstones’”',
        plain: 'Through all the grindstones. Beelzebub’s age is stated in an image of machinery, and the image is wearisome.',
      },
      {
        theme: 7,
        idea: 'And the second: “I am not writing in order to make a career for myself, or to ’plant myself firmly on my own feet’ by means of this profession”',
        plain: 'Not for a career. Beelzebub’s motive is stated negatively, and the negation is the whole of it.',
      },
      {
        theme: 7,
        idea: 'And the opinion of the profession: “which, I must add, in my opinion provides for those who practice it many openings to become candidates direct for Hell”',
        plain: 'Candidates direct for Hell. Beelzebub’s judgement of writers is severe, and it is delivered in the first chapter.',
      },
      {
        theme: 7,
        idea: 'And the reason: “because, knowing nothing whatever themselves, they write all kinds of ’claptrap’ and, thus automatically acquiring authority, they develop year by year one of the chief factors for the weakening of the psyche of people”',
        plain: 'Knowing nothing, and acquiring authority. Beelzebub’s charge against his own profession is that authority follows ignorance automatically.',
      },
      {
        theme: 7,
        idea: 'And the addition: “already sufficiently weakened without this.”',
        plain: 'Sufficiently weakened without this. Beelzebub assumes the reader is already exhausted, and says so.',
      },
      {
        theme: 7,
        idea: 'And the personal note: “thanks to all forces high and low and, if you like, even right and left, I have established it long ago, and have long been standing on ’firm feet’”',
        plain: 'High and low, and right and left. Beelzebub’s politics are a joke about political directions, and the joke is his.',
      },
      {
        theme: 7,
        idea: 'And the boast: “I am certain moreover that their strength will suffice for many more years, to the dismay of all my past, present, and future enemies.”',
        plain: 'Past, present, and future enemies. Beelzebub claims enemies in all three tenses, and the claim is comic and serious at once.',
      },
      {
        theme: 8,
        idea: 'And the proposal: “I think I might as well tell you about an idea that has only just arisen in my madcap brain, which is specially to request the printer to whom I shall entrust my first book to print this initial chapter of my writings in such a way that anybody can read it without cutting the pages of the book itself”',
        plain: 'Without cutting the pages. The proposal is practical, and it reveals Beelzebub’s theory of the reader.',
      },
      {
        theme: 8,
        idea: 'And the reason: “whereupon, on learning that it is not written in the usual manner, that is, to help produce in the mind of the reader, very smoothly and easily, exciting images and lulling reveries, he may if he wishes, without wasting words with the bookseller, return it and get his money back, money perhaps earned by the sweat of his brow”',
        plain: 'Earned by the sweat of his brow. Beelzebub’s respect for the reader’s money is real, and it is the story’s moral.',
      },
      {
        theme: 8,
        idea: 'And the precedent: “because I have just remembered the story of what happened to a certain Trans-caucasian Kurd, a story I heard in my early youth”',
        plain: 'Heard in my early youth. Beelzebub’s authorities are usually memories of ordinary people.',
      },
      {
        theme: 8,
        idea: 'And the tenderness: “which in later years, whenever I recalled it in similar cases, aroused in me an enduring and inextinguishable impulse of tenderness”',
        plain: 'Enduring and inextinguishable tenderness. Beelzebub’s sentiment is about a man eating peppers, and he means it.',
      },
      {
        theme: 8,
        idea: 'And the use: “I have already decided to make the ’salt’ or, as contemporary ’pure-blooded’ Jewish businessmen would say, the ’tzimmes’ of this story one of the basic principles of that new literary form”',
        plain: 'Salt, or tzimmes. Beelzebub gives the point of the story in two words from two languages.',
      },
      {
        theme: 8,
        idea: 'And the setting out: “This Transcaucasian Kurd once set out from his village on some business or other to town, and there in the market he saw in a fruit stall a handsomely arranged display of all kinds of fruit.”',
        plain: 'A handsomely arranged display. The Kurd’s trouble begins with appearance, and Beelzebub says so first.',
      },
      {
        theme: 8,
        idea: 'And the attraction: “In this display he noticed one particular fruit, very beautiful in both color and form, and its appearance so took his fancy and he so longed to try it”',
        plain: 'Beautiful in both color and form. Beelzebub’s phrase anticipates his own doctrine of mentation by form.',
      },
      {
        theme: 8,
        idea: 'And the sacrifice: “in spite of having scarcely any money he decided come what may to buy at least one of these gifts of Great Nature, and taste it.”',
        plain: 'Come what may, and scarcely any money. The purchase is extravagant relative to the means, which is the story’s condition.',
      },
      {
        theme: 8,
        idea: 'And the question: “he entered the shop and, pointing with his horny finger at the fruit that had taken his fancy, asked the shopkeeper its price.”',
        plain: 'A horny finger. Beelzebub’s detail establishes the Kurd’s poverty without stating it.',
      },
      {
        theme: 8,
        idea: 'And the price: “The shopkeeper replied that a pound of the fruit cost six coppers. Finding that the price was not at all high for what in his opinion was such beautiful fruit, our Kurd decided to buy a whole pound.”',
        plain: 'Six coppers, and a whole pound. The price seemed low, so he bought more — which is the whole mechanism.',
      },
      {
        theme: 8,
        idea: 'And the walk: “Walking at sunset over the hills and dales, and willy-nilly perceiving the exterior aspect of those enchanting parts of the bosom of Great Nature, our Common Mother”',
        plain: 'Our Common Mother. Beelzebub’s nature is maternal, and the phrase is affectionate where the rest is satirical.',
      },
      {
        theme: 8,
        idea: 'And the air: “involuntarily inhaling the pure air, uncontaminated by the usual exhalations of industrial towns”',
        plain: 'The usual exhalations of industrial towns. Beelzebub’s contrast is rural air against city air, and it is simple.',
      },
      {
        theme: 8,
        idea: 'And the wish: “our Kurd quite naturally felt a sudden wish to gratify himself with some ordinary food also, so sitting down by the side of the road, he took some bread from his provision bag”',
        plain: 'Ordinary food, and bread from a bag. The combination of the beautiful and the ordinary is what ruins him.',
      },
      {
        theme: 8,
        idea: 'And the horror: “But.… horror of horrors!… very soon everything inside him began to burn. Yet in spite of this he kept on eating.”',
        plain: 'Everything inside him began to burn. Beelzebub’s melodrama is exact, and he does not interrupt it.',
      },
      {
        theme: 8,
        idea: 'And the reason he continued: “And this hapless biped creature of our planet kept on eating, thanks only to that particular human inherency I mentioned… the principle of which I have decided to use as the basis of the new literary form”',
        plain: 'That particular human inherency. Beelzebub names the principle before he names it, which is his method throughout.',
      },
      {
        theme: 8,
        idea: 'And the promise: “You will, I am sure, soon grasp the sense and meaning of this—of course according to the degree of your comprehension—during the reading of any subsequent chapter”',
        plain: 'According to the degree of your comprehension. Beelzebub makes the reader responsible for understanding, and says so.',
      },
      {
        theme: 8,
        idea: 'And the alternative: “or perhaps even at the end of this first chapter you will already ’smell’ something.”',
        plain: 'You will already smell something. Beelzebub’s confidence that the reader will infer the principle is considerable.',
      },
      {
        theme: 8,
        idea: 'And the witness: “there came along the same road a fellow villager of his, reputed by those who knew him to be very clever and experienced”',
        plain: 'Reputed very clever and experienced. The wise man of the village appears, and his advice is useless.',
      },
      {
        theme: 8,
        idea: 'And what he saw: “that the whole face of the Kurd was aflame and that his eyes were streaming with tears, and that in spite of this, as if intent upon the fulfillment of his most important duty, he was eating real ’red pepper pods’”',
        plain: 'As if intent upon the fulfilment of his most important duty. Beelzebub’s description of compulsion, and it is exact.',
      },
      {
        theme: 8,
        idea: 'And the advice: “’What are you doing, you Jericho jackass? You’ll be burnt alive! Stop eating that barbarous stuff, so foreign to your nature.’”',
        plain: 'A Jericho jackass. The clever man’s advice is insult plus warning, and it changes nothing.',
      },
      {
        theme: 9,
        idea: 'And the refusal: “But our Kurd replied: ’No, for nothing on Earth will I stop. Didn’t I pay my last six coppers for them? Even if my soul departs from my body, I will go on eating.’”',
        plain: 'Didn’t I pay my last six coppers? The principle is stated by the man eating peppers, and Beelzebub lets him say it.',
      },
      {
        theme: 9,
        idea: 'And the perseverance: “Whereupon our resolute Kurd—it must of course be assumed that he was such—did not stop, but went on eating the red peppers.”',
        plain: 'It must of course be assumed. Beelzebub’s aside questions the Kurd’s resolve, and the question is gentle.',
      },
      {
        theme: 9,
        idea: 'And the expectation: “After what you have just perceived, I hope there may already be arising in your mentation a corresponding association”',
        plain: 'A corresponding association. Beelzebub invokes his own law of associations, and asks the reader to comply.',
      },
      {
        theme: 9,
        idea: 'And the result: “which should finally lead you, as sometimes happens with certain people, to what you call ’understanding’”',
        plain: 'As sometimes happens with certain people. Beelzebub’s praise is heavily qualified, and the qualification is customary.',
      },
      {
        theme: 9,
        idea: 'And the principle: “if anybody pays money for something he is bound to use it to the end”',
        plain: 'Bound to use it to the end. Beelzebub’s human inherency, stated in one clause, and it governs the book’s form.',
      },
      {
        theme: 9,
        idea: 'And the application: “you, my ’brother in appetite and in spirit,’ as they say—in the event of your being accustomed to reading books written exclusively in the ’language of the intelligentsia’—having already paid money for my writings”',
        plain: 'Brother in appetite and in spirit. Beelzebub addresses the reader as a fellow appetitive being, and the phrase is his flattery.',
      },
      {
        theme: 9,
        idea: 'And the fear: “should not be compelled to read them through to the end at any cost, as our poor Transcaucasian Kurd was compelled to go on eating what he had fancied for its appearance alone”',
        plain: 'Fancied for its appearance alone. Beelzebub compares his own book to a beautiful fruit that burns, and he means the comparison.',
      },
      {
        theme: 9,
        idea: 'And the name: “that not-to-be-joked-with, noble ’red pepper.’”',
        plain: 'Noble red pepper. Beelzebub’s irony at its highest: the thing that ruins the Kurd is called noble.',
      },
      {
        theme: 9,
        idea: 'And the cause of the inherency: “which arises from data formed in the ’presence’ of contemporary man thanks to his frequenting the cinema and never missing an opportunity of looking into the left eye of persons of the other sex”',
        plain: 'The cinema, and the left eye. Beelzebub traces a deep human property to two trivial habits, and the tracing is deliberate.',
      },
      {
        theme: 9,
        idea: 'And the proposal restated: “I wish to have this opening chapter of mine printed in the said manner, so that everyone can read it through without cutting the pages of the book itself.”',
        plain: 'Without cutting the pages. The proposal returns, and Beelzebub repeats it because the repetition is the point.',
      },
      {
        theme: 9,
        idea: 'And the bookseller: “Otherwise the bookseller will, as is said, ’cavil,’ and behave without fail according to the basic principle of all booksellers”',
        plain: 'The basic principle of all booksellers. Beelzebub generalises from one trade, and his generalisation is unkind.',
      },
      {
        theme: 9,
        idea: 'And the principle: “’You are more a fool than a fisherman if you let go the fish that has swallowed the bait’”',
        plain: 'The fish that has swallowed the bait. Beelzebub’s bookseller is a fisherman, and the reader is the fish.',
      },
      {
        theme: 9,
        idea: 'And the consequence: “and will decline to take back a book whose pages have been cut. I have no doubt that this would happen”',
        plain: 'I have no doubt. Beelzebub’s certainty about trade behaviour is absolute, and it is based on experience.',
      },
      {
        theme: 9,
        idea: 'And the experience: “My certainty about this lack of conscience on the part of booksellers comes from data formed in me during the period when I was a professional ’Indian fakir’”',
        plain: 'A professional Indian fakir. Another profession appears, and Beelzebub lists them without ranking them.',
      },
      {
        theme: 9,
        idea: 'And the purpose: “in order to clarify a certain ’ultraphilosophical’ question, I had to become familiar with the associative process of the manifestation of the automatically constructed psyche in contemporary booksellers and their salesmen, when palming off books on their buyers.”',
        plain: 'Palming off books on their buyers. Beelzebub studied booksellers as a subject, and the study was for a philosophical question.',
      },
      {
        theme: 9,
        idea: 'And the advice: “I cannot help repeating, or rather I cannot help warning you again and even insistently advising you, before beginning to cut the pages of this first book of mine, to read very attentively, even more than once, this first chapter”',
        plain: 'Read very attentively, even more than once. The warning is repeated because the warning is the chapter’s function.',
      },
      {
        theme: 9,
        idea: 'And the wish: “there is nothing left for me but to wish you with all my ’genuine soul’ a very, very good ’appetite,’ and that you may ’digest’ everything you read”',
        plain: 'A very, very good appetite. Beelzebub’s blessing on the reader is about digestion, and it is not conventional.',
      },
      {
        theme: 9,
        idea: 'And the health: “not only for your own health but for the health of all those near you.”',
        plain: 'The health of all those near you. Beelzebub extends the benefit outward, and the extension is sincere.',
      },
      {
        theme: 10,
        idea: 'And the reason: “I said ’with my genuine soul’ because recently, living here in Europe, and frequently meeting people who on every appropriate and inappropriate occasion are fond of taking in vain sacred names that belong only to man’s inner life”',
        plain: 'Taking in vain sacred names. Beelzebub’s complaint is about profanity, and it is stated as a observation of manners.',
      },
      {
        theme: 10,
        idea: 'And the practice: “that is to say, of swearing to no purpose”',
        plain: 'Swearing to no purpose. Beelzebub’s objection is to purposelessness, not to swearing.',
      },
      {
        theme: 10,
        idea: 'And the rule he follows: “being, as I have already confessed, a follower—not only in theory, like contemporary people, but also in practice—of the sayings of popular wisdom established throughout the centuries”',
        plain: 'Not only in theory, like contemporary people. Beelzebub’s jab at contemporaries is that they follow proverbs in theory only.',
      },
      {
        theme: 10,
        idea: 'And the proverb: “among which is one that corresponds to the present case and is expressed in the words: ’When you are in Rome do as the Romans do’”',
        plain: 'When you are in Rome do as the Romans do. Beelzebub cites the proverb that licenses his own compromise.',
      },
      {
        theme: 10,
        idea: 'And the compromise: “in order not to be out of harmony with the custom established here in Europe of swearing in ordinary conversation, and at the same time to act according to the commandment enunciated by the holy lips of Saint Moses not to take the sacred names in vain”',
        plain: 'Saint Moses, and the holy lips. Beelzebub resolves a theological difficulty by a pun, and the resolution is the joke.',
      },
      {
        theme: 10,
        idea: 'And the solution: “I decided to make use of one of the oddities of that freshly baked fashionable language called ’English,’ and each time the occasion requires it, to swear by my ’English soul.’”',
        plain: 'Freshly baked fashionable language. Beelzebub’s contempt for English is expressed in an adjective of bread.',
      },
      {
        theme: 10,
        idea: 'And the point: “The point is that in this fashionable language the word for ’soul’ and the word for the bottom of the foot, also ’sole,’ are pronounced and even written almost alike.”',
        plain: 'Soul and sole. Beelzebub’s pun is exact, and it is the reason the anecdote exists.',
      },
      {
        theme: 10,
        idea: 'And the indignation: “as for me, no matter how great my mental desire, my peculiar nature cannot avoid being indignant at this manifestation of people of contemporary civilization”',
        plain: 'Cannot avoid being indignant. Beelzebub’s indignation is involuntary, and he presents it as a property of his nature.',
      },
      {
        theme: 10,
        idea: 'And the complaint: “whereby the very highest in man, particularly beloved by our Common Father Creator, can be named and often understood as that which is lowest and dirtiest in man.”',
        plain: 'The highest named as the lowest. Beelzebub’s real point is about the degradation of language, and the pun is only the example.',
      },
      {
        theme: 10,
        idea: 'And the return: “Well, enough of ’philologizing.’ Let us return to the main task of this initial chapter”',
        plain: 'Enough of philologizing. Beelzebub breaks off his own digression, and marks the break.',
      },
      {
        theme: 10,
        idea: 'And the chapter’s purpose: “intended, among other things, to stir up my drowsy thoughts as well as yours, and also to give the reader a warning.”',
        plain: 'To stir up my drowsy thoughts as well as yours. Beelzebub includes himself in the awakening, and the inclusion matters.',
      },
      {
        theme: 10,
        idea: 'And the plan: “I have already composed in my head the plan and sequence of my intended expositions, but what form they will take on paper, speaking frankly, I do not yet know with my consciousness”',
        plain: 'In my head, not on paper. Beelzebub distinguishes the plan from the writing, and the distinction is the book’s subject.',
      },
      {
        theme: 10,
        idea: 'And the subconscious: “but in my subconscious, I already definitely feel that on the whole they will take the form of something, so to say, ’hot’”',
        plain: 'Something hot. Beelzebub’s forecast of his own book is thermal, and it is consistent with the red pepper.',
      },
      {
        theme: 10,
        idea: 'And the comparison: “and will act on the common presence of every reader just as the red pepper pods did on the poor Transcaucasian Kurd.”',
        plain: 'Just as the red pepper pods did. Beelzebub states the analogy outright, and the story was never merely an anecdote.',
      },
      {
        theme: 11,
        idea: 'And the confession: “Now that you have become familiar with the story of our common countryman, the Transcaucasian Kurd, I consider it my duty to make a confession to you.”',
        plain: 'Our common countryman. Beelzebub claims the Kurd as a compatriot, and the claim is warm.',
      },
      {
        theme: 11,
        idea: 'And the address: “I wish to inform your so-called ’pure waking consciousness’ of the fact”',
        plain: 'So-called pure waking consciousness. Beelzebub’s scare-quotes carry the whole doctrine.',
      },
      {
        theme: 11,
        idea: 'And the method: “in the chapters following this warning, I shall expound my thoughts intentionally in such a sequence and with such logical confrontation”',
        plain: 'Intentionally in such a sequence. The form of the book is a technique, and Beelzebub says intentional.',
      },
      {
        theme: 11,
        idea: 'And the aim: “that the essence of certain real ideas may pass automatically from this ’waking consciousness,’ which most people in their ignorance mistake for the real consciousness”',
        plain: 'Mistake for the real consciousness. Beelzebub’s claim about most people is stated in the first chapter and never withdrawn.',
      },
      {
        theme: 11,
        idea: 'And the correction: “but which I affirm and experimentally prove is the fictitious one”',
        plain: 'Affirm and experimentally prove. Beelzebub claims experiment, and the claim is his warrant.',
      },
      {
        theme: 11,
        idea: 'And the destination: “into what you call the ’subconscious’—which in my opinion ought to be the real human consciousness”',
        plain: 'Ought to be the real human consciousness. Beelzebub inverts the ordinary valuation of the two, and says ought.',
      },
      {
        theme: 11,
        idea: 'And the mechanism: “in order that these concepts may mechanically bring about by themselves that transformation which in general should proceed in the common presence of a man”',
        plain: 'Mechanically bring about by themselves. Beelzebub’s aim is that the reader’s work be done without effort.',
      },
      {
        theme: 11,
        idea: 'And the result: “and give him, by means of his own active mentation, the results proper to him as a man and not merely as a one- or two-brained animal”',
        plain: 'Not merely as a one- or two-brained animal. Beelzebub’s standard for a human being is set in the first chapter.',
      },
      {
        theme: 11,
        idea: 'And the purpose: “so that this introductory chapter, intended as I have already said to awaken your consciousness, may fully justify its purpose”',
        plain: 'To awaken your consciousness. Beelzebub states the chapter’s function, and the function is not information.',
      },
      {
        theme: 11,
        idea: 'And the reach: “reaching not only your, in my opinion, ’fictitious consciousness’ but also your real consciousness, that is to say, what you call your ’subconscious,’ may compel you for the first time to reflect actively”',
        plain: 'Compel you for the first time to reflect actively. Beelzebub’s goal is compulsion to think, and the word is compel.',
      },
      {
        theme: 11,
        idea: 'And the first doctrine: “In the ’presence’ of every man, irrespective of his heredity and education, there are formed two independent consciousnesses, having almost nothing in common either in their functioning or in their manifestations.”',
        plain: 'Two independent consciousnesses. Beelzebub’s central anthropological claim, and it is stated as irrespective of heredity and education.',
      },
      {
        theme: 11,
        idea: 'And the first: “One consciousness is formed from the perception of all kinds of mechanical impressions, arising accidentally or deliberately produced by others”',
        plain: 'Mechanical impressions, accidental or deliberate. The first consciousness is fed from outside, and Beelzebub says so.',
      },
      {
        theme: 11,
        idea: 'And the words: “including almost all words, which are indeed only empty ’sounds’”',
        plain: 'Almost all words are only empty sounds. Beelzebub’s verdict on speech, and it explains the whole book’s difficulty.',
      },
      {
        theme: 11,
        idea: 'And the second: “the other consciousness is formed partly from the ’previously fixed material results’ transmitted to a man by heredity, which have become blended with the corresponding parts of his common presence”',
        plain: 'Material results transmitted by heredity. The second consciousness has inherited substance, not only impressions.',
      },
      {
        theme: 11,
        idea: 'And the addition: “and partly from his intentionally evoked associative confrontations of these ’materialized results’”',
        plain: 'Intentionally evoked associative confrontations. The second consciousness is also built by the person’s own deliberate work.',
      },
      {
        theme: 11,
        idea: 'And the identification: “This second human consciousness, which in itself as well as in its manifestations is none other than what is called the ’subconscious’”',
        plain: 'None other than what is called the subconscious. Beelzebub equates his second consciousness with the ordinary word.',
      },
      {
        theme: 11,
        idea: 'And the judgement: “and which is formed, as I have just said, from the ’materialized results’ of heredity and the confrontations produced by a man’s own intention, is the one that in my opinion—based on many years of experimental investigations carried out under exceptionally favorable conditions—should predominate in his common presence”',
        plain: 'Should predominate. Beelzebub’s prescription is an inversion of the usual hierarchy, and it is his whole programme.',
      },
      {
        theme: 11,
        idea: 'And the warrant: “based on many years of experimental investigations carried out under exceptionally favorable conditions”',
        plain: 'Exceptionally favorable conditions. Beelzebub qualifies his evidence, and the qualification is honest.',
      },
      {
        theme: 11,
        idea: 'And the doubt: “In view of this conviction of mine, which doubtless seems to you the fantasy of an afflicted mind”',
        plain: 'The fantasy of an afflicted mind. Beelzebub anticipates the diagnosis he expects, and names it before the reader can.',
      },
      {
        theme: 11,
        idea: 'And the consequence: “I cannot now, as you yourself see, disregard this second consciousness, and am thus obliged by my essence to construct this first chapter of my writings, which should serve as a preface for all that follows, in such a way that it will reach and, in the manner required for my aim, ’ruffle’ the perceptions accumulated in both these consciousnesses of yours”',
        plain: 'Ruffle the perceptions in both. Beelzebub’s design targets both consciousnesses, and the verb is ruffle.',
      },
      {
        theme: 12,
        idea: 'And the claim: “thanks to three definite and peculiar psychic data crystallized in my common presence during my preparatory age, I am really ’unique’ at so to say ’muddling and befuddling’ all the notions and convictions supposedly firmly fixed”',
        plain: 'Unique at muddling and befuddling. Beelzebub claims uniqueness in the one respect the reader would least expect.',
      },
      {
        theme: 12,
        idea: 'And the observation: “Tut! Tut! Tut! I already sense that in your false—but according to you ’real’—consciousness there are beginning to be agitated, like horseflies, all kinds of data bequeathed to you by heredity”',
        plain: 'Like horseflies. Beelzebub’s image for inherited data is an insect, and the image is exact about their nuisance.',
      },
      {
        theme: 12,
        idea: 'And the source: “from your ’uncle’ and ’mama’”',
        plain: 'Uncle and mama. Beelzebub’s inheritance is domestic, and the domesticity is the point.',
      },
      {
        theme: 12,
        idea: 'And the effect: “the totality of which, always and in everything, engenders in you the really touching impulse of curiosity”',
        plain: 'The really touching impulse of curiosity. Beelzebub’s sympathy for the reader’s curiosity is genuine, and he says touching.',
      },
      {
        theme: 12,
        idea: 'And the object: “in this instance, to find out as quickly as possible why I, a mere novice at writing, whose name has not even once been mentioned in the newspapers, have suddenly become unique.”',
        plain: 'Never mentioned in the newspapers. Beelzebub measures fame by press coverage, and he has none of it.',
      },
      {
        theme: 12,
        idea: 'And the conversion: “I personally am very pleased to see this curiosity arise in you, even though only in your ’false’ consciousness”',
        plain: 'Very pleased. Beelzebub welcomes an unworthy impulse, and his reason follows.',
      },
      {
        theme: 12,
        idea: 'And the reason: “as I know from experience that this impulse unworthy of man can sometimes change its nature and become a worthy impulse called the ’desire for knowledge’”',
        plain: 'Unworthy of man, and can change its nature. Beelzebub’s optimism is about the convertibility of impulses, and it is the book’s hope.',
      },
      {
        theme: 12,
        idea: 'And the benefit: “which in its turn helps a contemporary man to perceive and even to understand more clearly the essence of any object on which his attention happens to be concentrated”',
        plain: 'The essence of any object. The desire for knowledge clarifies perception, and Beelzebub states the mechanism.',
      },
      {
        theme: 12,
        idea: 'And the willingness: “therefore I am willing and even glad to satisfy this curiosity that has arisen in you. So listen, and try to justify and not disappoint my expectations”',
        plain: 'Try to justify and not disappoint. Beelzebub sets the reader an expectation, and the expectation is a demand.',
      },
      {
        theme: 12,
        idea: 'And the introduction: “This original personality of mine, already ’sniffed out’ by certain Individuals from both choirs of the Judgment Seat Above whence Objective Justice proceeds”',
        plain: 'Both choirs of the Judgment Seat. Beelzebub’s cosmology has two choirs, and the phrase is the first hint of it.',
      },
      {
        theme: 12,
        idea: 'And the limitation: “and also here on Earth by an as yet very limited number of people”',
        plain: 'A very limited number. Beelzebub’s reputation on Earth is small, and he says as yet.',
      },
      {
        theme: 12,
        idea: 'And the structure: “is based, as I have already said, on three specific data formed in me at different times during my preparatory age.”',
        plain: 'Formed at different times. Beelzebub dates the three data to different moments, which is why the chapter is a sequence.',
      },
      {
        theme: 12,
        idea: 'And the hierarchy: “The first of these three data, from the moment of its arising, became as it were the chief directing lever of my entire whole, while the other two became the ’vivifying sources’ for the nourishing and perfecting of the first”',
        plain: 'Chief directing lever, and vivifying sources. The three data are ranked, and the ranking is structural.',
      },
      {
        theme: 12,
        idea: 'And the age: “This first datum arose in me when I was still, as is said, a ’chubby mite’”',
        plain: 'A chubby mite. Beelzebub’s self-description as a child is affectionate and ridiculous at once.',
      },
      {
        theme: 12,
        idea: 'And the grandmother: “My dear, now deceased, grandmother was then still alive and was a hundred and some years old.”',
        plain: 'A hundred and some years old. Beelzebub’s grandmother’s age is given, and it licenses the authority of her words.',
      },
      {
        theme: 12,
        idea: 'And the scene: “When my grandmother—may she attain the Kingdom of Heaven—was dying, my mother, as was then the custom, took me to her bedside”',
        plain: 'As was then the custom. Beelzebub notes the custom, and the note is the only sentiment he allows here.',
      },
      {
        theme: 12,
        idea: 'And the gesture: “and, as I kissed her right hand, my dear grandmother placed her dying left hand on my head”',
        plain: 'The right hand kissed, the left hand laid on the head. Beelzebub’s description is precise, and the precision is reverent.',
      },
      {
        theme: 12,
        idea: 'And the words: “’Eldest of my grandsons! Listen and always remember my strict injunction to you: In life never do as others do.’”',
        plain: 'In life never do as others do. The injunction, and it is the principle of the whole book in one sentence.',
      },
      {
        theme: 12,
        idea: 'And the perplexity: “Having said this, she gazed at the bridge of my nose and, evidently noticing my perplexity and my obscure understanding of what she had said”',
        plain: 'The bridge of my nose. Beelzebub remembers exactly where his grandmother looked, and the memory is faithful.',
      },
      {
        theme: 12,
        idea: 'And the correction: “added somewhat angrily and imperiously: ’Either do nothing—just go to school—or do something nobody else does’”',
        plain: 'Either do nothing, or do something nobody else does. The injunction is sharpened, and the sharpening is what makes it usable.',
      },
      {
        theme: 12,
        idea: 'And the death: “Whereupon she immediately, without hesitation and with a perceptible impulse of disdain for all around her, and with commendable self-cognizance, gave up her soul directly into the hands of His Faithfulness, the Archangel Gabriel.”',
        plain: 'Disdain for all around her. Beelzebub’s grandmother dies with contempt for everyone, and he presents it as self-cognizance.',
      },
      {
        theme: 13,
        idea: 'And the impression: “I think it will be interesting and perhaps even instructive for you to know that all this made so powerful an impression on me that I was suddenly unable to endure anyone around me”',
        plain: 'Unable to endure anyone around me. Beelzebub’s earliest memory is of intolerable company, and it follows the injunction.',
      },
      {
        theme: 13,
        idea: 'And the escape: “and as soon as we left the room where the mortal ’planetary body’ of the cause of the cause of my arising lay, I, very quietly, trying not to attract attention, stole away to the pit where, during Lent, the bran and potato peelings were stored for our ’sanitarians,’ that is to say, our pigs”',
        plain: 'The sanitarians, that is to say, our pigs. Beelzebub’s irony about the pigs is exact, and the pit is his first hiding place.',
      },
      {
        theme: 13,
        idea: 'And the state: “And I lay there, without food or drink, in a tempest of whirling and confused thoughts”',
        plain: 'Without food or drink, in a tempest. Beelzebub’s first recorded experience is of thought without direction.',
      },
      {
        theme: 13,
        idea: 'And the limitation: “of which, fortunately for me, I still had only a very limited number in my childish brain”',
        plain: 'Fortunately for me. Beelzebub’s ignorance as a child was a protection, and he says so.',
      },
      {
        theme: 13,
        idea: 'And the interruption: “right until my mother’s return from the cemetery, when the weeping that was shaking her after finding me absent and searching for me in vain ’broke in’ on me.”',
        plain: 'Broke in on me. Beelzebub describes his mother’s grief as an intrusion, and the description is unromantic.',
      },
      {
        theme: 13,
        idea: 'And the gesture: “At once I climbed out of the pit and stood a moment on the edge, for some reason or other with hands outstretched”',
        plain: 'With hands outstretched. Beelzebub remembers a posture he cannot explain, and the memory is exact.',
      },
      {
        theme: 13,
        idea: 'And the behaviour: “then I ran to her and, clinging fast to her skirt, involuntarily began to stamp my feet and—why I don’t know—to imitate the braying of the donkey that belonged to our neighbor, the bailiff.”',
        plain: 'To imitate the braying of the donkey. Beelzebub’s incongruous behaviour is the first evidence of the injunction operating.',
      },
      {
        theme: 13,
        idea: 'And the incomprehension: “Why all this produced such a strong impression on me just then, and why I almost automatically behaved so strangely, I still cannot make out”',
        plain: 'I still cannot make out. Beelzebub admits that he does not understand his own earliest act.',
      },
      {
        theme: 13,
        idea: 'And the later pondering: “though during recent years, particularly on the days known as ’Shrovetide,’ I have pondered over it a great deal, trying to discover the reason.”',
        plain: 'On the days known as Shrovetide. Beelzebub’s calendar is Russian and festive, and the detail localises the childhood.',
      },
      {
        theme: 13,
        idea: 'And the hypothesis: “I have only reached the logical supposition that it was because the room where this sacred scene occurred, which was to have tremendous significance for the whole of my future life, was permeated through and through with the scent of a special incense brought from a monastery of Mount Athos”',
        plain: 'Mount Athos incense. Beelzebub’s only explanation is a smell, and the explanation is absurd and therefore honest.',
      },
      {
        theme: 13,
        idea: 'And the reserve: “Whatever it may have been, those are the facts.”',
        plain: 'Those are the facts. Beelzebub’s method: state the fact, refuse the interpretation.',
      },
      {
        theme: 13,
        idea: 'And the aftermath: “During the days following this event, nothing particular happened in my general state, unless it was that I walked more often than usual with my feet in the air, that is to say, on my hands.”',
        plain: 'With my feet in the air. Beelzebub’s only symptom is hand-walking, and the understatement is characteristic.',
      },
      {
        theme: 13,
        idea: 'And the first act: “My first act that was obviously not in accord with the manifestations of others, though without the participation either of my consciousness or of my subconscious”',
        plain: 'Without the participation of my consciousness or of my subconscious. Beelzebub places the act outside both consciousnesses, which is his doctrine in advance.',
      },
      {
        theme: 13,
        idea: 'And the occasion: “occurred on exactly the fortieth day after my grandmother’s death, when our family, our relatives, and all those who had esteemed my dear grandmother, who was loved by every-body, were gathered in the cemetery”',
        plain: 'Exactly the fortieth day. Beelzebub dates the act precisely, and the precision suggests he counted.',
      },
      {
        theme: 13,
        idea: 'And the convention: “instead of observing what was conventional among people of all degrees of tangible and intangible morality and of every station in life, that is, instead of standing quietly as if overwhelmed, with an expression of grief on one’s face”',
        plain: 'Tangible and intangible morality. Beelzebub’s taxonomy of morality is exhaustive, and it is dismissive.',
      },
      {
        theme: 13,
        idea: 'And the act: “I started skipping and dancing around the grave and sang: Let her with the saints repose, She was a rare one, goodness knows!”',
        plain: 'Skipping and dancing around the grave. Beelzebub’s first deliberate act is a dance at a funeral, and the song is a drinking song.',
      },
      {
        theme: 13,
        idea: 'And the consequence: “And from this moment on, as regards any form of ’aping,’ that is, imitating the habitual automatized manifestations of those around me, a ’something’ always arose in my presence”',
        plain: 'Any form of aping. Beelzebub names imitation as aping, and the word returns throughout the book.',
      },
      {
        theme: 13,
        idea: 'And the result: “engendering what I should now call an ’irresistible urge’ to do things not as others do.”',
        plain: 'An irresistible urge. Beelzebub’s urge is described in the language of compulsion, and the language is deliberate.',
      },
      {
        theme: 14,
        idea: 'And the introduction: “At that age, for example, I did such things as the following”',
        plain: 'Such things as the following. Beelzebub introduces his evidence simply, and the evidence is trivial.',
      },
      {
        theme: 14,
        idea: 'And the ball: “when my brother, sisters, and the neighbors’ children who came to play with us were learning to catch a ball only with the right hand, and threw it in the air, I would first bounce the ball hard on the ground”',
        plain: 'Bounce the ball hard on the ground. Beelzebub changes the method before the difficulty, and the change is the point.',
      },
      {
        theme: 14,
        idea: 'And the somersault: “and when it rebounded, after first doing a somersault, would catch it, but only with the thumb and middle finger of the left hand”',
        plain: 'The thumb and middle finger of the left hand. Beelzebub specifies the fingers, and the specification is the joke.',
      },
      {
        theme: 14,
        idea: 'And the hill: “or if all the other children slid down the hill headfirst, I would try to do it, and moreover better and better each time, ’backside first’”',
        plain: 'Better and better each time. Beelzebub’s contrariness includes excellence: he improves at the wrong end.',
      },
      {
        theme: 14,
        idea: 'And the pastry: “or if we were given various kinds of Abaramian pastries, and the others, before putting them into their mouths, would first of all lick them, evidently to try their flavor and prolong the pleasure”',
        plain: 'Abaramian pastries. Beelzebub names the pastry, and the specificity is local and real.',
      },
      {
        theme: 14,
        idea: 'And his method: “I would first sniff one on all sides and perhaps even put it to my ear and listen intently”',
        plain: 'Put it to my ear and listen. Beelzebub listens to a cake, and the image is of mentation by form.',
      },
      {
        theme: 14,
        idea: 'And the speech: “and then, almost unconsciously, though very seriously, I would mutter to myself, ’enough is enough, you don’t need to stuff!’”',
        plain: 'Almost unconsciously, though very seriously. Beelzebub’s seriousness about an absurdity is the character of the whole book.',
      },
      {
        theme: 14,
        idea: 'And the end: “and humming to an appropriate rhythm, would swallow it whole without savoring it, and so on and so forth.”',
        plain: 'Without savoring it. Beelzebub’s difference costs him the pleasure, and he reports the cost honestly.',
      },
      {
        theme: 14,
        idea: 'And the second datum: “The first event that gave rise to one of the two data I mentioned, which became the ’vivifying sources’ for nourishing and perfecting my deceased grandmother’s injunction”',
        plain: 'Vivifying sources. The second datum will feed the first, and Beelzebub states the relation in advance.',
      },
      {
        theme: 14,
        idea: 'And the age: “occurred just at the age when I changed from a chubby mite into what is called a ’young rascal’”',
        plain: 'A young rascal. Beelzebub’s adolescence is named in the idiom of his country, and the idiom survives the translation.',
      },
      {
        theme: 14,
        idea: 'And the further description: “and had already begun, as is sometimes said, to be a ’candidate for a young man of pleasing appearance and dubious content.’”',
        plain: 'Pleasing appearance and dubious content. Beelzebub’s joke about himself is about his interior, as it was earlier in the chapter.',
      },
      {
        theme: 14,
        idea: 'And the setting: “which were perhaps even specially combined by Fate. One day, with a number of young rascals like myself, I was setting snares for pigeons on the roof of a neighbor’s house”',
        plain: 'Snares for pigeons on a roof. Beelzebub’s boyhood is rural, cruel, and vivid, and he does not soften any of it.',
      },
      {
        theme: 14,
        idea: 'And the first boy: “suddenly one of the boys who was standing over me and watching me closely said: ’I think the horsehair noose ought to be set so that the pigeon’s big toe never gets caught in it’”',
        plain: 'The big toe must not be caught. The first boy’s consideration for the pigeon is tender, and Beelzebub reports it without irony.',
      },
      {
        theme: 14,
        idea: 'And the reason: “because, as our zoology teacher recently explained to us, it is just in that toe that the pigeon’s reserve strength is concentrated”',
        plain: 'Reserve strength concentrated in the toe. Beelzebub quotes a schoolboy’s zoology, and the quotation is exact.',
      },
      {
        theme: 14,
        idea: 'And the consequence: “and of course if this big toe gets caught in the noose, the pigeon might easily break it.”',
        plain: 'Might easily break it. The lesson is mercy, and it is offered by a child to a child.',
      },
      {
        theme: 15,
        idea: 'And the second boy: “Another boy, leaning over just opposite me—from whose mouth, by the way, whenever he spoke saliva always splashed abundantly in all directions”',
        plain: 'Saliva always splashed abundantly. Beelzebub characterises the boy by his slobber, and the characterisation will matter.',
      },
      {
        theme: 15,
        idea: 'And the insult: “snapped at this remark of the first boy and delivered himself, with a copious shower of saliva, of the following words: ’Shut your trap, you hopeless mongrel offshoot of the Hottentots!’”',
        plain: 'A hopeless mongrel offshoot of the Hottentots. Beelzebub quotes the abuse of 1880s Europe without comment, and the comment would be enormous.',
      },
      {
        theme: 15,
        idea: 'And the reversal: “Even if it’s true that the pigeon’s greatest physical force is concentrated in its big toe, then all the more reason for seeing that just that toe gets caught in the noose”',
        plain: 'All the more reason. The second boy turns mercy into cruelty by an argument, and the argument is coherent.',
      },
      {
        theme: 15,
        idea: 'And the only aim: “Only then can there be any importance for our aim—that is, catching these unfortunate pigeon creatures”',
        plain: 'These unfortunate pigeon creatures. Beelzebub’s phrase for the victims is polite, and the politeness is ironic.',
      },
      {
        theme: 15,
        idea: 'And the description of the brain: “in a certain particularity proper to all possessors of that soft and slippery ’something,’ the brain”',
        plain: 'That soft and slippery something. Beelzebub’s definition of the brain, and it is physical throughout.',
      },
      {
        theme: 15,
        idea: 'And the mechanism: “which consists in this, that when, thanks to the action of other influences, on which its insignificant power of manifestation depends, there arises what is called a ’change of presence’”',
        plain: 'A change of presence. Beelzebub’s technical term appears in a boy’s mouth, and the incongruity is the joke.',
      },
      {
        theme: 15,
        idea: 'And the law: “periodically necessary according to law, the slight confusion that should proceed for the intensification of other manifestations of the general functioning”',
        plain: 'Slight confusion, necessary for intensification. Beelzebub’s doctrine that confusion is functional, stated by a child.',
      },
      {
        theme: 15,
        idea: 'And the consequence: “immediately enables the center of gravity of the whole organism, in which this slippery ’something’ plays a very small part, to shift temporarily from its usual place to another place, and this often leads to unexpected results in the general functioning, ridiculous to the point of absurdity”',
        plain: 'Ridiculous to the point of absurdity. The comic effect of a shifted centre of gravity is Beelzebub’s account of humour, in a schoolyard.',
      },
      {
        theme: 15,
        idea: 'And the delivery: “He discharged the last words with such a shower of saliva that it was as if my face had been exposed to one of those ’atomizers’—not of ersatz production—invented by the Germans to spray material with aniline dyes.”',
        plain: 'Aniline dyes, not ersatz. Beelzebub’s German references are consistently about quality of manufacture.',
      },
      {
        theme: 15,
        idea: 'And the reaction: “This was more than I could endure, and without changing my squatting position, I flung myself at him head first, hitting him full force in the pit of the stomach”',
        plain: 'Without changing my squatting position. Beelzebub’s fight is described with the precision of a wrestling report.',
      },
      {
        theme: 15,
        idea: 'And the result: “which instantly laid him out flat and made him, as is said, ’lose consciousness.’”',
        plain: 'Laid him out flat. Beelzebub’s skill is real, and the narrative treats it as fact.',
      },
      {
        theme: 15,
        idea: 'And the reflection: “I do not know or wish to know what results will be formed in your mentation on learning about the strange convergence of life circumstances I will now describe”',
        plain: 'I do not know or wish to know. Beelzebub declines to imagine the reader’s reaction, and the refusal is characteristic.',
      },
      {
        theme: 15,
        idea: 'And the belief: “but for my mentation, this coincidence provided material for reinforcing my belief that all the events that occurred in my youth, far from being simply the results of chance, were created intentionally by certain extraneous forces.”',
        plain: 'Created intentionally by certain extraneous forces. Beelzebub’s reading of his own life, and it returns in the last chapter.',
      },
      {
        theme: 15,
        idea: 'And the coincidence: “The point is that this dexterity had been taught me very thoroughly only a few days before this event by a Greek priest from Turkey”',
        plain: 'Only a few days before. The skill was fresh, and Beelzebub’s timing claim is precise.',
      },
      {
        theme: 15,
        idea: 'And the priest: “who, persecuted by the Turks for his political convictions, had been compelled to flee from there, and on arriving in our town had been engaged by my parents to teach me the modern Greek language.”',
        plain: 'Persecuted for his political convictions. Beelzebub’s tutor is a political refugee, and the detail places the childhood.',
      },
      {
        theme: 15,
        idea: 'And the doubt: “I do not know on what he based his political convictions and ideas”',
        plain: 'I do not know on what he based them. Beelzebub withholds judgement on the priest’s politics, and the withholding is consistent.',
      },
      {
        theme: 15,
        idea: 'And the memory: “in all our conversations, even when he was explaining the difference between ancient and modern Greek exclamations, it was apparent that this Greek priest was always dreaming of getting to the island of Crete”',
        plain: 'Ancient and modern Greek exclamations. Beelzebub’s lesson is remembered by its absurd detail.',
      },
      {
        theme: 15,
        idea: 'And the wish: “and manifesting himself there as befits a true patriot.”',
        plain: 'As befits a true patriot. Beelzebub’s irony about patriotism is quiet, and it is consistent with the book.',
      },
      {
        theme: 15,
        idea: 'And the fear: “on beholding the effect of my skill, I was, I must confess, extremely frightened, because knowing nothing about such a reaction to a blow in that place, I was quite sure I had killed him.”',
        plain: 'Quite sure I had killed him. Beelzebub’s fear is immediate, and it is not theatrical.',
      },
      {
        theme: 15,
        idea: 'And the second attack: “another boy, a cousin of the one who had become the first victim of my so to say ’skill in self-defense,’ seeing what I had done and obviously overcome by a feeling called ’consanguinity,’ without a moment’s pause leaped at me”',
        plain: 'Overcome by a feeling called consanguinity. Beelzebub names the motive in technical language, and the language is the joke.',
      },
      {
        theme: 15,
        idea: 'And the blow: “and with a wide swing punched me in the jaw. From this blow I ’saw stars,’ as is said, and at the same time my mouth felt as full as if it had been stuffed with enough food for the artificial fattening of a thousand chickens.”',
        plain: 'A thousand chickens. Beelzebub’s simile for a full mouth is agricultural, and it is funny.',
      },
      {
        theme: 16,
        idea: 'And the discovery: “after a little while, when both these strange sensations had calmed down within me, I discovered that there actually was some foreign substance in my mouth”',
        plain: 'Some foreign substance. Beelzebub describes his own tooth as a foreign substance, and the detachment is exact.',
      },
      {
        theme: 16,
        idea: 'And the extraction: “and when I pulled it out with my fingers, it turned out to be nothing less than a tooth of large dimensions and strange form.”',
        plain: 'Pulled it out with my fingers. Beelzebub’s self-treatment is immediate, and the narrative does not soften it.',
      },
      {
        theme: 16,
        idea: 'And the crowd: “Seeing me staring at this extraordinary tooth, all the boys swarmed around me, and also began staring at it with great curiosity and in deep silence.”',
        plain: 'In deep silence. Beelzebub notes the silence, and the silence is rare among boys.',
      },
      {
        theme: 16,
        idea: 'And the recovery: “By this time the boy who had been laid out flat recovered and, picking himself up, also began to stare at my tooth with the other boys, just as if nothing had happened to him.”',
        plain: 'Just as if nothing had happened. Beelzebub’s observation about boys is unsentimental, and it is accurate.',
      },
      {
        theme: 16,
        idea: 'And the description: “This strange tooth had seven prongs, and at the end of each of them a drop of blood stood out in relief”',
        plain: 'Seven prongs. Beelzebub counts, and the number is the one his cosmology is built on.',
      },
      {
        theme: 16,
        idea: 'And the rays: “and through each separate drop there shone clearly and distinctly one of the seven aspects of the manifestation of the white ray.”',
        plain: 'One of the seven aspects of the white ray. Beelzebub reads a cosmic law into a boy’s tooth, and he does it without alarm.',
      },
      {
        theme: 16,
        idea: 'And the hubbub: “After this silence, rare among us young rascals, the usual hubbub broke out again, and in noisy chorus we decided to go at once to the barber”',
        plain: 'In noisy chorus. Beelzebub’s collective decision is described as music, and the description is dry.',
      },
      {
        theme: 16,
        idea: 'And the destination: “a specialist in extracting teeth, and to ask him why this tooth was like that. So we all clambered down from the roof and went off to the barber’s.”',
        plain: 'Clambered down from the roof. Beelzebub’s journey to the barber is physical, and the physicality is constant.',
      },
      {
        theme: 16,
        idea: 'And the rank: “And I, as the ’hero of the day,’ stalked at the head of them all.”',
        plain: 'The hero of the day. Beelzebub’s self-description is comic, and the comic register hides a real claim.',
      },
      {
        theme: 16,
        idea: 'And the diagnosis: “The barber, after a casual glance, said it was simply a ’wisdom tooth’ and that all members of the male sex have one like it”',
        plain: 'After a casual glance. The diagnosis takes no time, and Beelzebub reports the casualness.',
      },
      {
        theme: 16,
        idea: 'And the criterion: “that is, all those who up to the time when they can say ’papa’ and ’mama’ are fed exclusively on their own mother’s milk”',
        plain: 'Fed exclusively on their own mother’s milk. Beelzebub quotes a folk criterion, and the criterion is about origin.',
      },
      {
        theme: 16,
        idea: 'And the second: “and who are able at first sight to pick out from many others the face of their own father.”',
        plain: 'Pick out the face of their own father. Beelzebub’s second criterion is about recognition, and it is strange.',
      },
      {
        theme: 16,
        idea: 'And the first effect: “not only did my consciousness begin, from that time onward, to absorb on every occasion the very essence of the essence of my deceased grandmother’s behest”',
        plain: 'The essence of the essence. Beelzebub doubles the superlative, and the doubling is deliberate.',
      },
      {
        theme: 16,
        idea: 'And the obstacle: “because I did not go to a ’qualified dentist’ to have the socket of my former tooth treated, which as a matter of fact I could not do since we lived too far from any contemporary center of culture”',
        plain: 'Too far from any contemporary center of culture. Beelzebub’s rurality has a permanent consequence, and he states the geography.',
      },
      {
        theme: 16,
        idea: 'And the consequence: “a ’something’ began to ooze chronically from this socket”',
        plain: 'It oozed chronically. Beelzebub’s bodily detail is unflinching, and it carries a symbol.',
      },
      {
        theme: 16,
        idea: 'And the property: “which had the property—as was only recently explained to me by a famous meteorologist with whom I chanced to become bosom friends during frequent meetings in the all-night restaurants of Montmartre”',
        plain: 'Bosom friends in Montmartre. Beelzebub’s scientific authority is a friend met in a restaurant, and the incongruity is the point.',
      },
      {
        theme: 16,
        idea: 'And the property stated: “of arousing an interest in and a tendency to seek out the causes of every suspicious ’actual fact’”',
        plain: 'The causes of every suspicious actual fact. Beelzebub’s defining trait, and it is described as an ooze.',
      },
      {
        theme: 16,
        idea: 'And the non-heredity: “and this property, not transmitted by heredity to my common presence, gradually and automatically led to my becoming a specialist in the investigation of every ’suspicious phenomenon’”',
        plain: 'Not transmitted by heredity. Beelzebub’s curiosity is acquired, not inherited, and the denial matters.',
      },
      {
        theme: 16,
        idea: 'And the transformation: “when, of course with the cooperation of our All-Common Master, the Merciless Heropass, that is, the ’flow of time,’ I was transformed into the young man I have already described”',
        plain: 'The Merciless Heropass, that is, the flow of time. Beelzebub translates a cosmic law into a trivial one, and the translation is exact.',
      },
      {
        theme: 16,
        idea: 'And the result: “this new property became a real inextinguishable hearth, always burning, of consciousness.”',
        plain: 'An inextinguishable hearth of consciousness. Beelzebub’s last image of the chapter is fire, and it is the opposite of the cold cosmology.',
      },
      {
        theme: 17,
        idea: 'And the introduction: “The second vivifying factor I mentioned, which brought about the complete fusion of my dear grandmother’s injunction with all the data making up my individuality”',
        plain: 'Complete fusion. Beelzebub describes the third datum as fusing with everything, and the word is fusion.',
      },
      {
        theme: 17,
        idea: 'And the source: “was the totality of impressions received from information I chanced to acquire concerning the origin here on Earth of a principle”',
        plain: 'A principle with an origin on Earth. Beelzebub treats a proverb as a cosmic principle, and he is consistent.',
      },
      {
        theme: 17,
        idea: 'And the authority: “which later became—as was demonstrated by Mr. Allan Kardec during an ’absolutely secret’ spiritualistic séance—one of the chief ’life principles’ among beings arising and existing on all the other planets”',
        plain: 'An absolutely secret séance. Beelzebub cites Kardec and the secrecy in the same clause, and the clause is a joke about spiritualism.',
      },
      {
        theme: 17,
        idea: 'And the principle: “This all-universal principle of living is formulated in the following words: ’If you go on a spree, then go the whole hog, including the postage.’”',
        plain: 'Including the postage. The principle is a drinking toast, and Beelzebub ranks it with cosmic laws.',
      },
      {
        theme: 17,
        idea: 'And the claim: “As this now-universal principle arose on the same planet as you and where, moreover, you spend most of your time lolling about on a bed of roses and frequently dance the fox trot”',
        plain: 'The fox trot. Beelzebub dates the reader by a dance, and the dance dates the book precisely.',
      },
      {
        theme: 17,
        idea: 'And the duty: “I consider that I have no right to withhold from you the information I have that will help you understand certain details of the origin of that universal principle.”',
        plain: 'No right to withhold. Beelzebub’s obligation to the reader is to give the information, not the conclusion.',
      },
      {
        theme: 17,
        idea: 'And the arrival: “Soon after the inculcation in my nature of the new inherency I mentioned, that is, the unaccountable striving to learn the real causes of all sorts of ’actual facts,’ I arrived for the first time in the heart of Russia, in the city of Moscow”',
        plain: 'The heart of Russia. Beelzebub’s travels are stated as facts of geography, and the phrasing is his country’s.',
      },
      {
        theme: 17,
        idea: 'And the occupation: “where, finding nothing else for the satisfaction of my psychic needs, I occupied myself with investigating Russian legends and sayings.”',
        plain: 'Legends and sayings. Beelzebub’s scholarly occupation is folklore, and the occupation is genuine.',
      },
      {
        theme: 17,
        idea: 'And the uncertainty: “whether accidentally or as a result of some objective lawful chain of circumstances, I do not know”',
        plain: 'Accidentally, or an objective lawful chain. The same alternation as at the beginning of the chapter, and it is never resolved.',
      },
      {
        theme: 17,
        idea: 'And the story: “Once upon a time a certain Russian, who to all appearances was just a simple merchant, had to go on some business or other from his provincial town to this second capital of his country”',
        plain: 'To all appearances just a simple merchant. Beelzebub’s merchant is ordinary, and the ordinariness is the setup.',
      },
      {
        theme: 17,
        idea: 'And the son: “and his son—his favorite one, because he resembled only his mother—asked him to bring back a certain book.”',
        plain: 'Because he resembled only his mother. Beelzebub’s joke about paternity is the same one he made about Russian earlier.',
      },
      {
        theme: 17,
        idea: 'And the drinking: “he and a friend of his, as was and still is the custom there, got ’blind drunk’ on genuine Russian vodka.”',
        plain: 'Genuine Russian vodka. Beelzebub insists on genuineness, as he did about the cocaine and the atomizer.',
      },
      {
        theme: 17,
        idea: 'And the topic: “when these two members of one of the large contemporary groupings of biped breathing creatures had drunk the proper number of glasses of this ’Russian blessing,’ and were launched on a discussion about what is called ’public education”',
        plain: 'Biped breathing creatures. Beelzebub’s species definition returns, and the discussion is about public education.',
      },
      {
        theme: 17,
        idea: 'And the customary beginning: “a topic with which it has long been customary to begin a conversation”',
        plain: 'Customary to begin a conversation. Beelzebub notes the convention, and the note is the same as his own opening.',
      },
      {
        theme: 17,
        idea: 'And the memory: “our merchant suddenly remembered by association his dear son’s request, and decided to set off at once with his friend to a bookshop to buy the book.”',
        plain: 'Remembered by association. Beelzebub uses his own technical term inside his own anecdote, and the usage is deliberate.',
      },
      {
        theme: 17,
        idea: 'And the price: “In the shop, after looking through the book that the salesman had handed him, the merchant asked its price. The salesman replied that the book cost sixty kopecks.”',
        plain: 'Sixty kopecks. Beelzebub gives the figures exactly, and the exactness is what makes the story work.',
      },
      {
        theme: 17,
        idea: 'And the discrepancy: “Noticing that the price marked on the cover of the book was only forty-five kopecks, our merchant first began to ponder in an unusual way—especially unusual for Russians”',
        plain: 'Especially unusual for Russians. Beelzebub’s national joke is gentle, and it is about the arithmetic.',
      },
      {
        theme: 17,
        idea: 'And the posture: “then, with a certain movement of his shoulders, he straightened himself up like a ramrod and, throwing out his chest like an officer of the guards”',
        plain: 'Like a ramrod, and like an officer of the guards. Beelzebub’s physical description is theatrical, and the theatre is the point.',
      },
      {
        theme: 17,
        idea: 'And the question: “said after a little pause, very quietly but in a tone of great authority: ’But it is marked here forty-five kopecks. Why do you ask sixty?’”',
        plain: 'Very quietly, but in a tone of great authority. Beelzebub’s contrast is exact, and it describes a particular kind of Russian dignity.',
      },
      {
        theme: 17,
        idea: 'And the reply: “the salesman, putting on the ’oleaginous’ face proper to all salesmen, replied that indeed the book cost only forty-five kopecks, but had to be sold for sixty because fifteen kopecks were added for postage.”',
        plain: 'Oleaginous. Beelzebub’s adjective for the salesman is the same family as his adjective for the bookseller in the other story.',
      },
      {
        theme: 18,
        idea: 'And the perplexity: “At this reply our Russian merchant was greatly perplexed by these two quite contradictory but obviously reconcilable facts”',
        plain: 'Contradictory but obviously reconcilable. Beelzebub’s description of a puzzle, and the reconciliation is the joke.',
      },
      {
        theme: 18,
        idea: 'And the image: “something visibly began to proceed in him, and gazing up at the ceiling he again began to ponder, this time like an English professor who has just invented a capsule for castor oil”',
        plain: 'A capsule for castor oil. Beelzebub’s simile for profound thought is an invention nobody wants.',
      },
      {
        theme: 18,
        idea: 'And the formulation: “then, suddenly turning to his friend, he delivered himself for the first time on Earth of the verbal formulation which, expressing in its essence an indubitable objective truth, has since assumed the character of a proverb.”',
        plain: 'For the first time on Earth. Beelzebub’s exaggeration is the point: a proverb is a cosmic event.',
      },
      {
        theme: 18,
        idea: 'And the words: “’Never mind, old fellow, we’ll take the book. Anyhow we’re on a spree today, and ’if you go on a spree, then go the whole hog, including the postage.’”',
        plain: 'We’ll take the book. The principle is born as a justification for a purchase, and Beelzebub never hides that.',
      },
      {
        theme: 18,
        idea: 'And the effect: “As for me, unfortunately doomed while still living to experience the delights of Hell, as soon as I had become aware of all this, something very strange that I have never experienced before or since began to proceed in me”',
        plain: 'Doomed while still living to experience the delights of Hell. Beelzebub’s self-description is the best in the book.',
      },
      {
        theme: 18,
        idea: 'And the image: “it was as if all the usual associations and experiences from various sources were, as contemporary Hivintzes would say, ’running races’ inside me.”',
        plain: 'Running races. Beelzebub’s description of associations colliding, and the image is his own.',
      },
      {
        theme: 18,
        idea: 'And the body: “At the same time, in the whole region of my spine there began an intense, almost unbearable itching and in the very center of my solar plexus an equally unbearable colic”',
        plain: 'Itching in the spine, colic in the solar plexus. Beelzebub’s transformations are always bodily, and never visionary.',
      },
      {
        theme: 18,
        idea: 'And the peace: “and after a while these two mutually stimulating sensations gave way suddenly to a peaceful inner state such as I experienced in later life only once”',
        plain: 'A peaceful inner state. Beelzebub’s initiation is preceded by discomfort and followed by calm, and the order is the book’s order.',
      },
      {
        theme: 18,
        idea: 'And the comparison: “when the ceremony of the ’great initiation’ into the brotherhood of the ’makers of butter from air’ was performed over me”',
        plain: 'Makers of butter from air. Beelzebub’s brotherhood has an absurd name, and the absurdity is deliberate.',
      },
      {
        theme: 18,
        idea: 'And the definition of the I: “And later, when my ’I,’ that is, this ’something unknown’ which in ancient times a certain eccentric—called by those around him a ’learned man,’ as we still call such persons—defined as a ’relatively mobile arising, depending on the quality of functioning of thought, feeling, and organic automatism,’ and which another renowned scholar of antiquity, the Arabian Mal el-Lel, defined as ’the compound result of consciousness, the subconscious, and instinct’—a definition, by the way, which was later ’borrowed’ and repeated in a different form by the no less renowned and learned Greek, Xenophon— when this same ’I’ turned its dazed attention within”',
        plain: 'This something unknown. Beelzebub’s definition of the I is agnostic, and the agnosticism is consistent.',
      },
      {
        theme: 18,
        idea: 'And the first definition: “which in ancient times a certain eccentric—called by those around him a ’learned man,’ as we still call such persons—defined as a ’relatively mobile arising, depending on the quality of functioning of thought, feeling, and organic automatism’”',
        plain: 'Thought, feeling, and organic automatism. Beelzebub’s first definition of the I is the same threefold as his centres.',
      },
      {
        theme: 18,
        idea: 'And the second: “and which another renowned scholar of antiquity, the Arabian Mal el-Lel, defined as ’the compound result of consciousness, the subconscious, and instinct’”',
        plain: 'Consciousness, the subconscious, and instinct. The second definition matches the two consciousnesses of the chapter.',
      },
      {
        theme: 18,
        idea: 'And the theft: “a definition, by the way, which was later ’borrowed’ and repeated in a different form by the no less renowned and learned Greek, Xenophon”',
        plain: 'Borrowed, and in a different form. Beelzebub’s charge against Xenophon is plagiarism with a change of wording.',
      },
      {
        theme: 18,
        idea: 'And the constatation: “when this same ’I’ turned its dazed attention within, I first constated very clearly that everything, even down to each single word of this saying, recognized as an ’all-universal life principle,’ was transformed in me into a special cosmic substance”',
        plain: 'Even down to each single word. Beelzebub’s transformation is total, and he insists on the totality.',
      },
      {
        theme: 18,
        idea: 'And the merger: “which, merging with the data crystallized long before from my deceased grandmother’s behest, was converted into a ’something’ which, flowing everywhere through my whole presence, settled forever in each atom composing it”',
        plain: 'Settled forever in each atom. Beelzebub’s image of assimilation is physical to the last atom.',
      },
      {
        theme: 18,
        idea: 'And the sad fact: “There and then my ill-fated ’I’ felt distinctly and, with an impulse of submission, became aware of the for me sad fact that, from that moment on, always and in everything, without exception, I would willy-nilly have to manifest myself according to this inherency”',
        plain: 'With an impulse of submission. Beelzebub’s acceptance is active, and the word submission is his own.',
      },
      {
        theme: 18,
        idea: 'And the three causes: “not in accordance with the laws of heredity or even under the influence of surrounding conditions, but arising in my common presence from the action of three external, accidental causes having nothing in common”',
        plain: 'Three external, accidental causes. Beelzebub denies heredity and environment as explanations of himself, and offers three accidents.',
      },
      {
        theme: 18,
        idea: 'And the first: “first, from the injunction of a person who had become, without the slightest desire on my part, the passive cause of the cause of my arising”',
        plain: 'The passive cause of the cause of my arising. Beelzebub’s grandmother is a passive cause of a passive cause, and the regression is exact.',
      },
      {
        theme: 18,
        idea: 'And the second: “second, because a tooth of mine was knocked out by some ragamuffin, chiefly on account of somebody else’s ’slobbering’”',
        plain: 'Chiefly on account of somebody else’s slobbering. Beelzebub’s second cause is a boy’s saliva, and he states it without irony.',
      },
      {
        theme: 18,
        idea: 'And the third: “and third, thanks to the verbal formulation delivered in a drunken state by a person totally unknown to me—a certain ’Russian merchant.’”',
        plain: 'Delivered in a drunken state. Beelzebub’s third cause is a stranger’s sentence, and the three causes are all outside him.',
      },
      {
        theme: 19,
        idea: 'And the before: “If before my acquaintance with this ’all-universal principle of living’ I had manifested myself differently from other biped animals like myself, arising and vegetating on the same planet, I did so automatically and sometimes only half-consciously”',
        plain: 'Vegetating. Beelzebub’s verb for ordinary human life, and it is the same verb he uses of plants elsewhere.',
      },
      {
        theme: 19,
        idea: 'And the after: “but after this event I began to do so consciously and, moreover, with an instinctive sensation of the two blended impulses of self-satisfaction and self-awareness, in correctly and honorably fulfilling my duty to Great Nature.”',
        plain: 'Self-satisfaction and self-awareness. Beelzebub’s two blended impulses, and the duty is to Great Nature.',
      },
      {
        theme: 19,
        idea: 'And the attention: “It must be emphasized that although even before this event I did everything not as others did, my manifestations scarcely attracted the attention of those around me”',
        plain: 'Scarcely attracted the attention. Beelzebub’s earlier difference was private, and the change made it public.',
      },
      {
        theme: 19,
        idea: 'And the first effect: “all my manifestations, whether directed toward an aim or merely to ’pass the time,’ acquired vivifyingness”',
        plain: 'Acquired vivifyingness. Beelzebub’s word for aliveness, and even passing the time now has it.',
      },
      {
        theme: 19,
        idea: 'And the harm: “and began to assist the formation of ’corns’ on the organs of perception of every creature similar to me, without exception, who turned his attention directly or indirectly toward my actions”',
        plain: 'Corns on the organs of perception. Beelzebub’s image for the effect he has on others, and it is unflattering to them and to himself.',
      },
      {
        theme: 19,
        idea: 'And the second effect: “I began to carry out all these actions in accordance with the injunction of my deceased grandmother to the utmost possible limits”',
        plain: 'To the utmost possible limits. Beelzebub’s obedience is total, and the obedience is to a dead woman’s sentence.',
      },
      {
        theme: 19,
        idea: 'And the habit: “moreover, the practice was automatically acquired in me when beginning anything new and also at any change, of course on a large scale, always to utter, silently or aloud”',
        plain: 'Automatically acquired. Beelzebub’s ritual is automatic, and it connects to the invocation at the very start of the book.',
      },
      {
        theme: 19,
        idea: 'And the formula: “’If you go on a spree, then go the whole hog, including the postage.’”',
        plain: 'The formula returns, and it now explains the opening invocation as well as the book.',
      },
      {
        theme: 19,
        idea: 'And the application: “This time I shall put this psycho-organic principle of mine into practice by not following the custom of all writers, established from the remote past down to the present, of taking as the theme of their various writings the events that supposedly have occurred or are now occurring on Earth”',
        plain: 'Supposedly have occurred. Beelzebub’s doubt about the subject matter of other writers is mild, and it is thoroughgoing.',
      },
      {
        theme: 19,
        idea: 'And the choice: “but instead I shall take events on the scale of the whole Universe”',
        plain: 'Events on the scale of the whole Universe. The scale is declared, and everything that follows is measured against it.',
      },
      {
        theme: 19,
        idea: 'And the formula again: “Thus also in the present case, ’If you take, then take!’—that is to say, ’If you go on a spree, then go the whole hog, including the postage.’”',
        plain: 'If you take, then take. Beelzebub shortens his own principle into a battle-cry, and the shortening is the joke.',
      },
      {
        theme: 19,
        idea: 'And the claim: “Any writer can write on the scale of the Earth, but I am not any writer. Can I confine myself merely to this ’paltry Earth’ of ours—paltry, that is, in the objective sense?”',
        plain: 'Paltry in the objective sense. Beelzebub’s qualification protects the word paltry, and the protection is careful.',
      },
      {
        theme: 19,
        idea: 'And the answer: “No, this I cannot do. I cannot take for my writings the same themes that other writers generally take”',
        plain: 'This I cannot do. Beelzebub’s inability is presented as a incapacity, not a choice.',
      },
      {
        theme: 19,
        idea: 'And the reason: “if only because what our learned spiritualists affirm might suddenly come true and my grandmother might hear of this”',
        plain: 'My grandmother might hear of this. Beelzebub’s fear is supernatural and familial at once, and it is comic and real.',
      },
      {
        theme: 19,
        idea: 'And the image: “Would she not turn in her grave, as they say? And not only once, but—as I understand her, especially now that I have become quite skillful at entering into the position of another—she would turn so many times that she might al-most be transformed into an ’Irish weathercock”',
        plain: 'An Irish weathercock. Beelzebub’s hyperbole is precise about direction, and the precision is the joke.',
      },
      {
        theme: 19,
        idea: 'And the reassurance: “Please, reader, do not be alarmed. I shall, of course, also write of the Earth”',
        plain: 'I shall also write of the Earth. Beelzebub concedes the point, and the concession is immediate.',
      },
      {
        theme: 19,
        idea: 'And the proportion: “but with such an impartial attitude that this comparatively small planet and everything on it will correspond to the place it occupies in reality”',
        plain: 'The place it occupies in reality. Beelzebub’s method is proportion, and it is the book’s method.',
      },
      {
        theme: 19,
        idea: 'And the warrant: “and which, even according to your own sane logic—arrived at thanks, of course, to my guidance—it must occupy in our Great Universe.”',
        plain: 'Arrived at thanks to my guidance. Beelzebub claims to have guided the reader’s logic into agreement, and the claim is audacious.',
      },
      {
        theme: 20,
        idea: 'And the standard: “And of course I must make the various what are called ’heroes’ of my writings not such types as in general the writers of all ranks and in all epochs on Earth have described and extolled”',
        plain: 'In all ranks and in all epochs. Beelzebub indicts the whole literary tradition, and he does it in one clause.',
      },
      {
        theme: 20,
        idea: 'And the examples: “that is, types such as those Toms, Dicks, or Harrys who are born through a misunderstanding”',
        plain: 'Toms, Dicks, or Harrys. Beelzebub’s English heroes are named by their common names, and the naming is dismissive.',
      },
      {
        theme: 20,
        idea: 'And the failure: “and, during the process of their formation up to ’responsible life’ fail to acquire anything proper to a creature in the image of God—that is to say, a man”',
        plain: 'In the image of God, that is to say, a man. Beelzebub equates the divine image with the human, and the equation is blunt.',
      },
      {
        theme: 20,
        idea: 'And the cultivation: “and who, until their last breath, progressively cultivate in themselves only such ’charms’ as ’lasciviousness,’ ’mawkishness,’ ’amorousness,’ ’malice,’ ’chicken-heartedness,’ ’envy,’ and similar vices unworthy of a man.”',
        plain: 'Seven vices, and chicken-heartedness among them. Beelzebub’s list is moral, and it is not literary.',
      },
      {
        theme: 20,
        idea: 'And the requirement: “I intend to introduce in my writings heroes of such a kind that everybody must willy-nilly sense them with his whole being as real”',
        plain: 'Sense them with his whole being. Beelzebub’s criterion of reality is perception by the whole being, and it is his doctrine.',
      },
      {
        theme: 20,
        idea: 'And the effect: “and about whom data must inevitably be crystallized in every reader for the notion that each one of them is indeed a ’somebody’ and not just ’anybody.’”',
        plain: 'A somebody and not just anybody. Beelzebub’s aim for his characters, and the aim is the reader’s crystallization.',
      },
      {
        theme: 20,
        idea: 'And the composition: “During these last weeks, while lying in bed, my body completely exhausted, I mentally drafted a summary of my future writings and thought out the form and sequence of their exposition”',
        plain: 'My body completely exhausted. Beelzebub wrote the plan while ill, and the illness is stated.',
      },
      {
        theme: 20,
        idea: 'And the choice: “and I decided to make the chief hero of the first series of my writings… do you know whom?… the great Beelzebub himself.”',
        plain: 'The great Beelzebub himself. Beelzebub names himself as his own hero, and the reveal is the chapter’s climax.',
      },
      {
        theme: 20,
        idea: 'And the risk: “And I did this in spite of the fact that, from the very outset, this choice of mine might evoke in the mentation of most of my readers such associations as would engender in them all kinds of automatic contradictory impulses”',
        plain: 'Automatic contradictory impulses. Beelzebub predicts hostility, and he predicts it in technical language.',
      },
      {
        theme: 20,
        idea: 'And the source: “coming from the data infallibly formed in the psyche of people by all the established abnormal conditions of their external existence”',
        plain: 'The abnormal conditions of their external existence. Beelzebub’s causal formula, applied to the reader’s prejudice.',
      },
      {
        theme: 20,
        idea: 'And the root: “and in general ’crystallized’ in them thanks to the famous ’religious morality’ rooted in their life”',
        plain: 'Religious morality in scare-quotes. Beelzebub’s target is a morality, and he marks it throughout.',
      },
      {
        theme: 20,
        idea: 'And the result: “all of which must inevitably result in an inexplicable hostility toward me personally.”',
        plain: 'Inexplicable hostility. Beelzebub expects to be hated for reasons the reader cannot explain, and the prediction is exact.',
      },
      {
        theme: 20,
        idea: 'And the condition: “In the event that you decide, despite this warning, to risk further acquaintance with my writings, and you try to absorb them always in a spirit of impartiality”',
        plain: 'A spirit of impartiality. Beelzebub’s condition of reading is impartiality, and it is the condition of the whole work.',
      },
      {
        theme: 20,
        idea: 'And the law: “in view of an inherency in the human psyche whereby the good can be perceived without opposition only when a ’contact of mutual frankness and confidence’ is established”',
        plain: 'Mutual frankness and confidence. Beelzebub states a psychological law, and then obeys it himself.',
      },
      {
        theme: 20,
        idea: 'And the confession: “to make a sincere confession to you about the associations that arose in me and precipitated in the corresponding sphere of my consciousness the data that prompted the whole of my individuality to select as the chief hero of my writings just such an individual”',
        plain: 'The whole of my individuality. Beelzebub attributes the choice to his entire being, and the attribution is serious.',
      },
      {
        theme: 21,
        idea: 'And the cunning: “I did this not without cunning. My cunning lies simply in the logical supposition that if I pay him this attention he will infallibly—as up till now I have no reason to doubt— show his gratitude by helping me in my intended writings with all the means at his command”',
        plain: 'Not without cunning. Beelzebub admits strategy, and the strategy is flattery of himself through a book.',
      },
      {
        theme: 21,
        idea: 'And the confidence: “as up till now I have no reason to doubt”',
        plain: 'No reason to doubt. Beelzebub’s expectation of Beelzebub’s assistance is based on experience.',
      },
      {
        theme: 21,
        idea: 'And the description: “Although Mr Beelzebub is, as the saying goes, of ’a different clay,’ yet— as I learned long ago from the treatise of the famous Catholic monk, Brother Foolon—he has a curly tail”',
        plain: 'Of a different clay, and a curly tail. Beelzebub describes himself in the third person, and the description is comic.',
      },
      {
        theme: 21,
        idea: 'And the inference: “so I—being thoroughly convinced from experience that curls are never natural but can be obtained only by various intentional manipulations—have to conclude”',
        plain: 'Curls are never natural. Beelzebub’s premise is a vanity theory, and the conclusion follows from it.',
      },
      {
        theme: 21,
        idea: 'And the conclusion: “according to the ’sane logic’ formed in my consciousness from reading books on chiromancy, that Mr Beelzebub must also have a good share of vanity”',
        plain: 'Books on chiromancy. Beelzebub’s logic is drawn from palmistry, and the source is named with dry precision.',
      },
      {
        theme: 21,
        idea: 'And the consequence: “and will therefore find it extremely awkward not to help someone who is going to advertise his name.”',
        plain: 'Advertise his name. Beelzebub’s argument is that vanity obliges assistance, and the argument is a joke with a real mechanism.',
      },
      {
        theme: 21,
        idea: 'And the first proverb: “It is not for nothing that our incomparable teacher, Mullah Nasr Eddin, frequently says: ’Without greasing the palm, not only is it impossible to live tolerably anywhere but even to breathe.’”',
        plain: 'Without greasing the palm. Mullah Nasr Eddin’s sixth gloss, and it is about corruption.',
      },
      {
        theme: 21,
        idea: 'And the second: “And another terrestrial sage, named Till Eulenspiegel, who also based his wisdom on the crass stupidity of people, has expressed the same idea in the following words: ’If you don’t grease the wheels the cart won’t go.’”',
        plain: 'Till Eulenspiegel. Beelzebub’s second authority is a German trickster, and he pairs him with Nasr Eddin.',
      },
      {
        theme: 21,
        idea: 'And the judgement: “who also based his wisdom on the crass stupidity of people”',
        plain: 'Crass stupidity of people. Beelzebub’s account of folklore wisdom, and the account is unsentimental.',
      },
      {
        theme: 21,
        idea: 'And the resolution: “Knowing these and many other sayings of popular wisdom, formed throughout the centuries in the collective life of people, I have decided to ’grease the palm’ of Mr Beelzebub”',
        plain: 'Formed in the collective life of people. Beelzebub’s sources are collective, and he says collective deliberately.',
      },
      {
        theme: 21,
        idea: 'And the qualification: “who, as everyone realizes, has means and knowledge enough and to spare.”',
        plain: 'Means and knowledge enough and to spare. Beelzebub’s self-assessment of resources is confident, and it is true.',
      },
      {
        theme: 21,
        idea: 'And the break: “Hold on, old fellow! Joking, even philosophical joking, aside”',
        plain: 'Hold on, old fellow. Beelzebub addresses himself, and the self-address marks the change of tone.',
      },
      {
        theme: 21,
        idea: 'And the complaint: “it seems that with all these digressions, you have violated one of the chief principles that you had made the basis of the system you planned”',
        plain: 'You have violated. Beelzebub turns accusatory toward himself, and the shift of person is the book’s signature.',
      },
      {
        theme: 21,
        idea: 'And the principle: “the principle to remember and always take into account the weakening of the function of thinking in the contemporary reader, and not to fatigue him with the perception of numerous ideas over a short period of time.”',
        plain: 'The weakening of the function of thinking. Beelzebub’s diagnosis of the reader, and he states it as a design constraint.',
      },
      {
        theme: 22,
        idea: 'And the test: “when I asked one of those people who are always hanging around me, ’eager to enter Paradise without fail with their boots on,’ to read aloud straight through everything I have written in this introductory chapter”',
        plain: 'Eager to enter Paradise without fail with their boots on. Beelzebub’s description of his assistants is the funniest phrase in the chapter.',
      },
      {
        theme: 22,
        idea: 'And the participation: “of course, with the participation of all the data formed in my peculiar psyche during the course of my life, which have given me, among other things, an understanding of the psyche of creatures like myself but of different types”',
        plain: 'Creatures like myself but of different types. Beelzebub’s self-knowledge includes knowledge of difference, and the phrase is exact.',
      },
      {
        theme: 22,
        idea: 'And the first result: “my ’I’ perceived and cognized with certainty that, thanks to this chapter alone, there must inevitably arise in the common presence of every reader without exception a ’something’ automatically engendering a marked hostility toward me personally.”',
        plain: 'Hostility toward me personally. Beelzebub’s first finding is that the chapter makes enemies, and the finding is certain.',
      },
      {
        theme: 22,
        idea: 'And the indifference: “To tell the truth, it is not this which worries me the most at the moment”',
        plain: 'Not this which worries me. Beelzebub is unmoved by the hostility, and the indifference is stated first.',
      },
      {
        theme: 22,
        idea: 'And the real worry: “what worries me is the fact that at the end of the reading I also perceived that in the sum total of everything expounded in this chapter, my whole presence, in which the aforesaid ’I’ plays a very small part, manifested itself in a way quite contrary to one of the fundamental commandments”',
        plain: 'Quite contrary to a fundamental commandment. Beelzebub’s real concern is his own conduct, not the reader’s opinion.',
      },
      {
        theme: 22,
        idea: 'And the commandment: “of that universal teacher whom I particularly esteem, Mullah Nasr Eddin, which he expressed in the words: ’Never poke your stick into a hornets’ nest.’”',
        plain: 'Never poke your stick into a hornets’ nest. Mullah Nasr Eddin’s seventh gloss, and it is the one Beelzebub has broken.',
      },
      {
        theme: 22,
        idea: 'And the agitation: “But the agitation that had pervaded the whole system animating my feelings when I realized that an animosity toward me must necessarily arise in the reader immediately quieted down”',
        plain: 'Immediately quieted down. Beelzebub’s agitation is short, and the shortness is characteristic.',
      },
      {
        theme: 22,
        idea: 'And the reason: “when I remembered the ancient Russian proverb that states ’There is no offence which with time will not blow over—time grinds every grain into flour’”',
        plain: 'Time grinds every grain into flour. Beelzebub’s Russian proverb, and the image is of a mill.',
      },
      {
        theme: 22,
        idea: 'And the relief: “Since then, the agitation that arose from realizing my failure to obey the commandment of Mullah Nasr Eddin no longer troubles me in the least”',
        plain: 'No longer troubles me. Beelzebub resolves a moral problem with a proverb about time, and the resolution is his method.',
      },
      {
        theme: 22,
        idea: 'And the new symptom: “nevertheless, a very strange process has begun in both of my recently acquired ’souls,’ taking the form of an unusual itching”',
        plain: 'Both of my recently acquired souls. Beelzebub now has two souls, and the phrase is the joke that carries the doctrine.',
      },
      {
        theme: 22,
        idea: 'And the increase: “which has increased progressively until it now produces an almost intolerable pain in the region a little below the right half of my already over-exercised ’solar plexus.’”',
        plain: 'A little below the right half of my solar plexus. Beelzebub locates the pain exactly, and the exactness is comic and real.',
      },
      {
        theme: 22,
        idea: 'And the recovery: “Wait! Wait!… This process, it seems, is also quieting down”',
        plain: 'Wait! Wait! Beelzebub interrupts himself again, and the interruptions are a feature of the narration.',
      },
      {
        theme: 22,
        idea: 'And the confidence: “in the depths of my consciousness—let us say meanwhile even of my ’subconscious’—there is beginning to arise everything required to assure me that it will cease entirely”',
        plain: 'Let us say meanwhile even of my subconscious. Beelzebub’s slip reveals the two consciousnesses in the act of speaking.',
      },
      {
        theme: 22,
        idea: 'And the reason: “for I have just remembered another fragment of life wisdom, which leads me to understand that if indeed I acted against the advice of the highly esteemed Mullah Nasr Eddin, I nevertheless did so without premeditation”',
        plain: 'Without premeditation. Beelzebub’s defence is that the offence was unpremeditated, and the defence is a proverb.',
      },
      {
        theme: 22,
        idea: 'And the principle: “according to the principle of that extremely engaging—not widely known on Earth, yet unforgettable by anyone who once met him—that precious nugget, Karapet of Tiflis.”',
        plain: 'Karapet of Tiflis. Beelzebub introduces a man by praising him as a precious nugget, and the introduction is affectionate.',
      },
      {
        theme: 23,
        idea: 'And the delay: “Well, it can’t be helped… now that my introductory chapter has turned out to be so long, it will not matter if I spin it out a little more”',
        plain: 'Spin it out a little more. Beelzebub admits the chapter has grown, and the admission is honest.',
      },
      {
        theme: 23,
        idea: 'And the setting: “First of all I must state that twenty or twenty-five years ago the Tiflis railway station had a ’steam whistle’”',
        plain: 'Twenty or twenty-five years ago. Beelzebub dates his anecdote, and the date places the book in the 1890s or before.',
      },
      {
        theme: 23,
        idea: 'And its purpose: “It was blown every morning to wake up the railway workers and station hands”',
        plain: 'Blown every morning. The whistle had a function, and the function is the trouble.',
      },
      {
        theme: 23,
        idea: 'And the geography: “and, as the Tiflis station stood on a hill, this whistle was heard almost all over the town, and woke up not only the railway workers but all the other inhabitants as well.”',
        plain: 'The station stood on a hill. Beelzebub’s explanation is topographical, and it is sufficient.',
      },
      {
        theme: 23,
        idea: 'And the complaint: “The Tiflis local government, as I recall it, even entered into a lengthy correspondence with the railway authorities about the disturbance of the morning sleep of the peaceful citizens.”',
        plain: 'A lengthy correspondence. Beelzebub’s image of bureaucracy answering a steam whistle is exact, and it is funny.',
      },
      {
        theme: 23,
        idea: 'And the man: “To release the steam into the whistle every morning was the job of this same Karapet, who was employed in the station.”',
        plain: 'The job of this same Karapet. Beelzebub returns to the man he announced, and the return is prompt.',
      },
      {
        theme: 23,
        idea: 'And the ritual: “When he would come in the morning to the rope by which he released the steam into the whistle, before taking hold of the rope and pulling it, he would wave his arms in all directions, and solemnly, like a Muslim mullah from a minaret, cry in a loud voice”',
        plain: 'Like a Muslim mullah from a minaret. Beelzebub’s simile is vivid, and it is not mocking of the mullah.',
      },
      {
        theme: 23,
        idea: 'And the curses: “’Your mother is a —! Your father is a —! Your grandfather is more than a —! May your eyes, ears, nose, spleen, liver, corns,…’ et cetera”',
        plain: 'Eyes, ears, nose, spleen, liver, corns. Beelzebub lists the organs, and the elisions are in the source.',
      },
      {
        theme: 23,
        idea: 'And the completeness: “In short, he pronounced in various keys all the curses he knew, and not until he had done so would he pull the rope.”',
        plain: 'In various keys. Beelzebub’s musical word for cursing is the key to the story, and the ordering is fixed.',
      },
      {
        theme: 23,
        idea: 'And Beelzebub’s visit: “When I heard about this Karapet and this practice of his, I went to see him one evening after the day’s work, with a small ’boordook’ of Kahketeenian wine”',
        plain: 'A boordook of Kahketeenian wine. Beelzebub brings wine to an enquiry, and the wine is appropriate.',
      },
      {
        theme: 23,
        idea: 'And the ritual: “and after performing the indispensable solemn ’toasting ritual’ of the locality, I asked him, of course in a suitable form, according to the local code of ’amenities’ established for mutual relationship, why he did this.”',
        plain: 'The local code of amenities. Beelzebub’s respect for local codes is consistent, and it explains his behaviour in Rome.',
      },
      {
        theme: 23,
        idea: 'And the acceptance: “He emptied his glass at a draught and, having sung the famous Georgian song ’Drink up again, boys,’ obligatory when drinking, he began in a leisurely way to answer”',
        plain: 'Drink up again, boys. Beelzebub quotes the song, and the quotation fixes the scene.',
      },
      {
        theme: 23,
        idea: 'And the criterion: “Since you drink wine not as people do today, that is, merely for appearances, but in fact honestly, this already shows me that, unlike our engineers and technicians who plague me with questions, you wish to know about this practice of mine not out of curiosity but from a genuine desire for knowledge”',
        plain: 'Not out of curiosity but from a genuine desire for knowledge. Karapet uses Beelzebub’s own distinction, and the usage confirms it.',
      },
      {
        theme: 23,
        idea: 'And the duty: “and therefore I wish, and even consider it my duty, to confess to you sincerely the exact reason for the inner so to say scrupulous considerations that led me to this.”',
        plain: 'Consider it my duty. Karapet’s duty mirrors Beelzebub’s, and the parallel is deliberate.',
      },
      {
        theme: 24,
        idea: 'And the history: “Formerly I used to work in this station at night cleaning the boilers, but when they put in the steam whistle, the stationmaster, evidently considering my age and incapacity for the heavy work I was doing, gave me the one job of releasing the steam into the whistle”',
        plain: 'Considering my age and incapacity. Karapet’s demotion is kindness, and it is also the cause of his suffering.',
      },
      {
        theme: 24,
        idea: 'And the first symptom: “The very first week of my new service, I noticed that after performing this duty of mine I felt vaguely ill at ease for an hour or two.”',
        plain: 'Vaguely ill at ease. The symptom is vague, and Beelzebub stresses the vagueness.',
      },
      {
        theme: 24,
        idea: 'And the progression: “But when this queer feeling, increasing day by day, eventually became a definite instinctive uneasiness from which even my appetite for ’makokh’ disappeared”',
        plain: 'Even my appetite disappeared. Karapet’s uneasiness reaches his appetite, and the detail is bodily.',
      },
      {
        theme: 24,
        idea: 'And the effort: “I began to rack my brains in order to find out the cause I thought about it with particular intensity, for some reason or other, while going to and coming from my work, but however hard I tried I could not make anything clear to myself, even approximately”',
        plain: 'Could not make anything clear. Six months of effort produce nothing, and Beelzebub states the failure plainly.',
      },
      {
        theme: 24,
        idea: 'And the duration: “Things went on like this for almost six months, and the palms of my hands had become calloused from the rope of the steam whistle”',
        plain: 'Calloused palms. Beelzebub gives the physical cost, and the cost measures the duration.',
      },
      {
        theme: 24,
        idea: 'And the occasion: “One morning when I had not had enough sleep, since I spent the first half of the night at the christening of my neighbor’s ninth daughter”',
        plain: 'The ninth daughter. Beelzebub counts the children, and the count is the kind of detail only a witness gives.',
      },
      {
        theme: 24,
        idea: 'And the second half: “and the other half reading a rare and very interesting book I had come across entitled Dreams and Witchcraft”',
        plain: 'Dreams and Witchcraft. The book Karapet read is named, and it will matter to his conclusion.',
      },
      {
        theme: 24,
        idea: 'And the encounter: “I was hurrying on my way to release the steam, when I suddenly saw at a street corner a barber-surgeon I knew, employed in the local government service, who beckoned me to stop.”',
        plain: 'A barber-surgeon in the local government service. Beelzebub’s official is a barber, and the combination is exact.',
      },
      {
        theme: 24,
        idea: 'And the function: “to go through the town at certain hours, accompanied by an assistant pushing a specially constructed cart, and to seize all the stray dogs whose collars lacked the metal tags issued by the local authorities on payment of the tax”',
        plain: 'The metal tags issued on payment of the tax. Beelzebub’s bureaucracy reaches the dogs, and the detail is precise.',
      },
      {
        theme: 24,
        idea: 'And the detention: “He then had to take these dogs to the municipal slaughterhouse, where they were kept for two weeks at the town’s expense and fed on slaughterhouse offal.”',
        plain: 'Kept for two weeks at the town’s expense. Beelzebub’s municipal detail is unsparing, and it is given flatly.',
      },
      {
        theme: 24,
        idea: 'And the oven: “If by the end of this period their owners had not claimed them and paid the tax, these dogs were driven, with a certain solemnity, down a passageway that led directly to a specially designed oven.”',
        plain: 'With a certain solemnity. Beelzebub’s irony about the solemnity is the sharpest in the chapter.',
      },
      {
        theme: 24,
        idea: 'And the products: “from the other end of this remarkable and salutary oven, there flowed, with a delightful gurgling sound, a certain quantity of pellucid and ideally clean fat, to the profit of the fathers of our town, for the manufacture of soap”',
        plain: 'Pellucid and ideally clean fat, to the profit of the fathers of our town. Beelzebub’s irony is at its highest here.',
      },
      {
        theme: 24,
        idea: 'And the second product: “while, with a purling sound no less delightful to the ear, there poured out a fair quantity of useful substances for fertilizer.”',
        plain: 'No less delightful to the ear. Beelzebub’s ear is the organ he keeps describing, and here it is appalled.',
      },
      {
        theme: 24,
        idea: 'And the method: “He had somewhere obtained an old, quite large fishing net, which he carried on his broad shoulders, folded in a suitable manner”',
        plain: 'A fishing net on broad shoulders. Beelzebub’s description is painterly, and the painting is of routine.',
      },
      {
        theme: 24,
        idea: 'And the technique: “he, without haste and with the softness of a panther, would steal up close to it and, seizing a favorable moment when his victim was interested and attracted by something, would cast his net over it”',
        plain: 'With the softness of a panther. Beelzebub’s simile for the barber-surgeon is respectful, and the respect is the joke.',
      },
      {
        theme: 24,
        idea: 'And the victim: “which at that moment was standing and wagging his tail at a bitch.”',
        plain: 'Wagging his tail at a bitch. Beelzebub’s detail is tender toward the dog, and the tenderness is earned by the context.',
      },
      {
        theme: 24,
        idea: 'And the interruption: “My friend was just about to cast his net when suddenly the bells of a neighboring church rang out, calling the people to early prayer.”',
        plain: 'The bells of a neighboring church. Beelzebub’s interruption is sacred, and it ruins a capture.',
      },
      {
        theme: 24,
        idea: 'And the flight: “At this unexpected sound ringing out in the morning quiet, the doe took fright and, springing aside, shot off down the empty street at its full canine velocity.”',
        plain: 'At its full canine velocity. Beelzebub’s phrase is mock-scientific, and the mockery is gentle.',
      },
      {
        theme: 24,
        idea: 'And the fury: “This so infuriated the barber-surgeon that his hair, even in his armpits, stood on end and, flinging his net down on the pavement, he spat over his left shoulder and cried out: ’Oh, Hell! What a time to ring!’”',
        plain: 'His hair, even in his armpits, stood on end. Beelzebub’s detail is physical, and the exclamation is the hinge of the story.',
      },
      {
        theme: 24,
        idea: 'And the effect: “As soon as this exclamation of his reached my reflecting apparatus, numerous thoughts began to swarm in it”',
        plain: 'My reflecting apparatus. Beelzebub keeps Karapet’s speech in his own technical register, and the register is comic.',
      },
      {
        theme: 25,
        idea: 'And the understanding: “which ultimately led, in my view, to a correct understanding of lust why there proceeded in me the aforesaid instinctive uneasiness.”',
        plain: 'In my view. Karapet’s conclusion is his own, and Beelzebub marks the ownership.',
      },
      {
        theme: 25,
        idea: 'And the annoyance: “The moment I understood this I even felt annoyed at myself that such a simple and clear idea had not entered my head before”',
        plain: 'Annoyed at myself. Karapet’s irritation at his own slowness is the most human sentence in the chapter.',
      },
      {
        theme: 25,
        idea: 'And the sensing: “I sensed with the whole of my being that my interference in the communal life could have no other result than the very sensation that had been proceeding in me all this time.”',
        plain: 'Interference in the communal life. Karapet’s diagnosis is social, and Beelzebub’s whole book is the same diagnosis.',
      },
      {
        theme: 25,
        idea: 'And the consequence: “And indeed, everyone awakened from his sweet morning slumbers by the blast of my steam whistle must doubtless curse me by everything under the sun—just me, the cause of this infernal din”',
        plain: 'The cause of this infernal din. Karapet accepts the blame, and the acceptance is the resolution.',
      },
      {
        theme: 25,
        idea: 'And the mechanism: “and thanks to this, there must surely flow from all directions toward my person vibrations of all kinds of malice.”',
        plain: 'Vibrations of all kinds of malice. Karapet describes the impression he causes in cosmic language, and Beelzebub keeps it.',
      },
      {
        theme: 25,
        idea: 'And the setting: “On that memorable morning, after performing my duties, while sitting in my usual mood of depression in a neighboring ’dukhan’ and eating ’hachi’ with garlic, I continued to ponder”',
        plain: 'Hachi with garlic. Beelzebub’s Georgian details are specific, and they make the solution plausible.',
      },
      {
        theme: 25,
        idea: 'And the conclusion: “I came to the conclusion that if I should curse beforehand all those who are outraged by my service for the benefit of some of them”',
        plain: 'Curse beforehand. Karapet’s remedy is to insult in advance, and the remedy works.',
      },
      {
        theme: 25,
        idea: 'And the authority: “then according to the book I had read the night before, however much all those still lying in the ’realm of idiocy’—that is, between sleep and drowsiness—might curse me, it would have no effect on me at all”',
        plain: 'The realm of idiocy, between sleep and drowsiness. Karapet defines a state of consciousness, and Beelzebub quotes the definition.',
      },
      {
        theme: 25,
        idea: 'And the result: “And in fact, since I began to do this, I no longer feel that ’instinctive uneasiness.’”',
        plain: 'I no longer feel it. The solution is complete, and Beelzebub reports it without qualification.',
      },
      {
        theme: 25,
        idea: 'And the application: “Well now, patient reader, I must really conclude this opening chapter. It has only to be signed.”',
        plain: 'It has only to be signed. Beelzebub announces the end, and the announcement is itself delayed.',
      },
      {
        theme: 25,
        idea: 'And the halt: “He who… Stop! Misconceived formulation! With a signature there must be no joking.”',
        plain: 'Stop! Misconceived formulation! Beelzebub corrects his own grammar mid-sentence, and the correction is the last joke of the book’s opening.',
      },
      {
        theme: 25,
        idea: 'And the example: “Otherwise the same thing will happen to you as happened once before in one of the countries of Central Europe, when you were forced to pay ten years’ rent for a house you occupied for only three months”',
        plain: 'Ten years’ rent for three months. Beelzebub’s legal anecdote is a warning about signatures, and the warning is real.',
      },
      {
        theme: 25,
        idea: 'And the cause: “simply because you had signed a paper obliging you to renew the lease for the house each year.”',
        plain: 'A paper obliging you to renew. Beelzebub’s caution about written commitments is consistent with the book’s suspicion of words.',
      },
      {
        theme: 25,
        idea: 'And the resolve: “After this and many similar life experiences, I must, in any case as regards my own signature, be very, very careful.”',
        plain: 'Very, very careful. Beelzebub’s care is about his signature, and the care is comic after a chapter of carelessness.',
      },
      {
        theme: 25,
        idea: 'And the names: “He who in childhood was called ’Tatakh’; in early youth, ’Darky’; later, the ’Black Greek’”',
        plain: 'Tatakh, Darky, the Black Greek. Three names for one person, and Beelzebub lists them in order.',
      },
      {
        theme: 25,
        idea: 'And the fourth: “in middle age, the ’Tiger of Turkestan’”',
        plain: 'The Tiger of Turkestan. Beelzebub’s middle-age name is the most grandiose, and the grandiosity is deliberate.',
      },
      {
        theme: 25,
        idea: 'And the fifth: “and now, not just anybody, but the genuine ’Monsieur’ or ’Mister’ Gurdjieff”',
        plain: 'The genuine Monsieur Gurdjieff. Beelzebub signs the book with his own name, and the name arrives in the last line of the chapter.',
      },
      {
        theme: 25,
        idea: 'And the sixth: “or the ’nephew of Prince Mukhransky’”',
        plain: 'The nephew of Prince Mukhransky. Beelzebub offers an aristocratic relation, and the offer is a joke about ancestry.',
      },
      {
        theme: 25,
        idea: 'And the last: “or finally, simply a ’teacher of dancing.’”',
        plain: 'Simply a teacher of dancing. The book ends on the humblest of the names, and the humility is the last word of the opening.',
      },
      {
        theme: 25,
        idea: 'So the first chapter closes as it began: with a name, a formula, and a warning that the reader may return the book: “I think I might as well tell you about an idea that has only just arisen in my madcap brain, which is specially to request the printer to whom I shall entrust my first book to print this initial chapter of my writings in such a way that anybody can read it without cutting the pages of the book itself, whereupon, on learning that it is not written in the usual manner, that is, to help produce in the mind of the reader, very smoothly and easily, exciting images and lulling reveries, he may if he wishes, without wasting words with the bookseller, return it and get his money back, money perhaps earned by the sweat of his brow.”',
        plain: 'A name, a formula, and a warning. The chapter’s frame is complete, and everything after it follows from these three things.',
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
        title: 'The year, and the ship in flight',
        summary: 'The prologue establishes the date, the vessel and the route in one paragraph.',
      },
      {
        title: 'The exile, and what it left behind',
        summary: 'A history is given in retrospect, and it is unflattering.',
      },
      {
        title: 'The intervention, and the banishment',
        summary: 'A political episode, told as a failure of maturity.',
      },
      {
        title: 'Life on Mars, and the pardon',
        summary: 'The exile ends, and the reason is a messenger’s request.',
      },
      {
        title: 'The invitation, and the reason for it',
        summary: 'Why the journey is happening at all.',
      },
      {
        title: 'Hassein, and the education',
        summary: 'The grandson is introduced, and the relationship is explained.',
      },
      {
        title: 'The upper deck, and the conversation',
        summary: 'The scene is set, and the chapter ends where chapter 3 begins.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea: 'And the date: “It was in the year 223 after the creation of the world by objective time calculation or, as would be said here on the Earth, in the year 1921 after the birth of Christ.”',
        plain: 'Two calendars in one sentence. Beelzebub gives the cosmic date and the human equivalent, and the equivalence is exact.',
      },
      {
        theme: 0,
        idea: 'And the ship: “Through the Universe flew the trans-space communication ship Karnak.”',
        plain: 'The ship Karnak. Beelzebub’s vessel is named in the second sentence of the book’s main text.',
      },
      {
        theme: 0,
        idea: 'And the departure: “Having left the spaces of the ‘Assooparatsata,’ that is, the ‘Milky Way,’ it was flying from the planet ‘Karatas’ to the solar system ‘Pandetznokh,’ the sun of which is called the ‘Pole Star.’”',
        plain: 'Assooparatsata. Beelzebub names the Milky Way and glosses it immediately, as he does throughout.',
      },
      {
        theme: 0,
        idea: 'And the passengers: “On this trans-space ship was Beelzebub with his kinsmen and close companions.”',
        plain: 'Kinsmen and close companions. Beelzebub’s party, and the composition is stated without description.',
      },
      {
        theme: 0,
        idea: 'And the purpose: “He was on his way to the planet ‘Revozvradendr,’ to a conference in which he had consented to take part, at the request of friends of long standing”',
        plain: 'At the request of friends. Beelzebub is travelling for others, and the reluctance follows.',
      },
      {
        theme: 0,
        idea: 'And the reluctance: “Only the remembrance of these old friendships had induced him to accept the invitation, for he was no longer young”',
        plain: 'He was no longer young. Beelzebub’s age is given as the reason, and the reason is mundane.',
      },
      {
        theme: 0,
        idea: 'And the hardship: “and so lengthy a voyage with its inevitable hardships was by no means an easy task for one of his years.”',
        plain: 'By no means an easy task. Beelzebub complains about the journey, and the complaint is the book’s first human note.',
      },
      {
        theme: 1,
        idea: 'And the return: “A short time before this voyage Beelzebub had returned home to the planet Karatas, the place of his arising”',
        plain: 'The place of his arising. Beelzebub’s home planet, and the phrase is his standard one.',
      },
      {
        theme: 1,
        idea: 'And the distance: “and far from which, due to circumstances not depending on his essence, he had passed many years of his existence in conditions alien to his nature.”',
        plain: 'Not depending on his essence. Beelzebub’s formula for exile, and it removes personal responsibility.',
      },
      {
        theme: 1,
        idea: 'And the mark: “These long years of an existence unsuited to him, with all the perceptions and experiences foreign to his essence, had not failed to leave a noticeable mark on his common presence.”',
        plain: 'A noticeable mark. Beelzebub admits the effect of exile on himself, and the admission is brief.',
      },
      {
        theme: 1,
        idea: 'And the ageing: “Time itself had by now inevitably aged him”',
        plain: 'Inevitably aged him. Beelzebub’s verb for time, and it is passive.',
      },
      {
        theme: 1,
        idea: 'And the contrast: “and these unaccustomed conditions of existence had brought Beelzebub, that same Beelzebub who had had so exceptionally strong, fiery, and splendid a youth, to a no less exceptional old age.”',
        plain: 'Fiery, and splendid. Beelzebub’s account of his own youth, and the adjectives are unusually admiring.',
      },
      {
        theme: 1,
        idea: 'And the service: “Long, long before, when Beelzebub was still existing at home on the planet Karatas, he had been taken, owing to his extraordinarily resourceful intelligence, into service on the ‘Sun Absolute’”',
        plain: 'Extraordinarily resourceful. Beelzebub’s own assessment of his intelligence, and it is stated once.',
      },
      {
        theme: 1,
        idea: 'And the dwelling: “where our Lord Sovereign Endlessness has the fundamental place of His dwelling, and there Beelzebub, with a number of others like himself, had become an attendant upon His Endlessness.”',
        plain: 'An attendant. Beelzebub’s rank at the Center, and the rank is servile rather than exalted.',
      },
      {
        theme: 2,
        idea: 'And the cause: “But then, owing to his youthful and still unformed Reason, as well as to his callow and impetuous mentation with its unequally flowing associations”',
        plain: 'Callow and impetuous. Beelzebub’s adjectives for his own younger self, and they are harsh.',
      },
      {
        theme: 2,
        idea: 'And the limitation: “that is, a mentation based on a limited understanding—which is natural for beings who have not yet become fully responsible”',
        plain: 'Not yet become fully responsible. Beelzebub’s excuse, and he frames it as a developmental stage.',
      },
      {
        theme: 2,
        idea: 'And the sight: “Beelzebub once saw something in the government of the world that seemed to him ‘illogical’”',
        plain: 'Seemed to him illogical. Beelzebub’s complaint is not injustice but inconsistency, and the word is his.',
      },
      {
        theme: 2,
        idea: 'And the support: “and, having found support among his comrades, unformed beings like himself, interfered in what was none of his business.”',
        plain: 'None of his business. Beelzebub’s own verdict on the intervention, stated flatly.',
      },
      {
        theme: 2,
        idea: 'And the effect: “Thanks to the force and impetuosity of Beelzebub’s nature, his intervention, supported by his comrades, soon captured all minds and brought the central kingdom of the Megalocosmos to the brink of revolution.”',
        plain: 'The brink of revolution. Beelzebub’s account of what his interference achieved, and the scale is cosmic.',
      },
      {
        theme: 2,
        idea: 'And the response: “Having learned of this, His Endlessness, notwithstanding His all-lovingness and all-forgivingness, was constrained to banish Beelzebub and his comrades”',
        plain: 'Was constrained to. Beelzebub’s phrase for the punishment, and it presents the banishment as reluctant.',
      },
      {
        theme: 2,
        idea: 'And the place: “to one of the remote corners of the Universe, to the solar system ‘Ors,’ whose”',
        plain: 'A remote corner. The solar system Ors is named as the place of exile, and the name returns in chapter 9.',
      },
      {
        theme: 3,
        idea: 'And the migration: “As the years rolled by, many of these exiles, either on their own initiative or in response to needs of a general character, gradually migrated from Mars to other planets”',
        plain: 'On their own initiative. Beelzebub allows for both motives, and the alternatives are stated.',
      },
      {
        theme: 3,
        idea: 'And himself: “but Beelzebub himself with his close attendants remained on the planet Mars, where he organized his existence more or less tolerably.”',
        plain: 'More or less tolerably. Beelzebub’s standard for a settled life, and it is low.',
      },
      {
        theme: 3,
        idea: 'And the occupation: “One of his chief occupations was the setting up of an ‘observatory’ on the planet Mars for the observation of remote points of the Universe”',
        plain: 'His chief occupation. Beelzebub’s work during exile was astronomy, and the work is respectable.',
      },
      {
        theme: 3,
        idea: 'And the fame: “and this observatory of his, by the way, later became well known and even famous everywhere in the Universe.”',
        plain: 'By the way. Beelzebub mentions his own fame in a parenthesis, and the parenthesis is the joke.',
      },
      {
        theme: 3,
        idea: 'And the neglect: “Although the solar system Ors had been neglected because of its remoteness from the Center and for many other reasons”',
        plain: 'Neglected because of its remoteness. Beelzebub’s explanation for the system’s neglect, and it is administrative.',
      },
      {
        theme: 3,
        idea: 'And the Messengers: “the Most Holy Cosmic Individuals surrounding our Common Father Endlessness had sent Messengers from time to time to the planets of this solar system”',
        plain: 'From time to time. Beelzebub’s phrase for the visits, and the frequency is vague.',
      },
      {
        theme: 3,
        idea: 'And the purpose: “to regulate more or less the process of existence of the three-brained beings arising there, and to bring it into accord with the general world harmony.”',
        plain: 'More or less, and general world harmony. Two hedges in one sentence, and Beelzebub uses both.',
      },
      {
        theme: 3,
        idea: 'And the Messenger: “And thus to one of the planets of this solar system, the planet called ‘Earth,’ a Messenger was once sent from our Endlessness—a certain Ashiata Shiemash”',
        plain: 'A certain Ashiata Shiemash. Beelzebub introduces the Messenger with the same vagueness he uses for everyone else.',
      },
      {
        theme: 3,
        idea: 'And the task: “And as Beelzebub had fulfilled a special task indispensable to his mission, this Messenger, upon his return to the Sun Absolute, earnestly besought His Endlessness to pardon”',
        plain: 'Earnestly besought. Beelzebub’s service earned a pardon, and the mechanism is personal obligation.',
      },
      {
        theme: 3,
        idea: 'And the description: “to pardon the once young and fiery but now aged Beelzebub.”',
        plain: 'Once young and fiery but now aged. Beelzebub’s self-description in the request, and it is the third time in the chapter.',
      },
      {
        theme: 3,
        idea: 'And the reasons: “In view of this request of Ashiata Shiemash, and also of the modest and conscious existence of Beelzebub himself, our Maker Creator pardoned him”',
        plain: 'Modest and conscious. Beelzebub’s account of his own conduct during exile, and the account is favourable.',
      },
      {
        theme: 3,
        idea: 'And the permission: “and gave him permission to return to the place of his arising. And so it was that now, after a long absence, Beelzebub was again in the Center of the Universe.”',
        plain: 'Again in the Center. Beelzebub’s return is stated, and the return is the frame for the whole book.',
      },
      {
        theme: 3,
        idea: 'And the authority: “His influence and authority, far from having declined during his exile, had on the contrary greatly increased”',
        plain: 'Far from having declined. Beelzebub’s claim about his own standing, and the claim is emphatic.',
      },
      {
        theme: 3,
        idea: 'And the reason: “since all those around him clearly recognized that, thanks to the long years he had spent in unaccustomed conditions, his knowledge and experience had inevitably been broadened and deepened.”',
        plain: 'Broadened and deepened. Beelzebub’s account of what exile taught him, and the account contradicts his complaint.',
      },
      {
        theme: 4,
        idea: 'And the events: “And so, when events of great importance occurred on one of the planets of the solar system Pandetznokh, Beelzebub’s old friends decided to intrude upon him”',
        plain: 'Decided to intrude upon him. Beelzebub’s word for being asked, and the word is his own complaint.',
      },
      {
        theme: 4,
        idea: 'And the invitation: “and invite him to the conference concerning these events.”',
        plain: 'The conference. Beelzebub’s destination is a meeting about events he has not yet described.',
      },
      {
        theme: 4,
        idea: 'And the journey: “And that is why Beelzebub, with his kinsmen and attendants, was now making the long journey on the space ship Karnak from the planet Karatas to the planet Revozvradendr.”',
        plain: 'That is why. Beelzebub closes the causal chain, and the chain runs from a distant conference to the present voyage.',
      },
      {
        theme: 4,
        idea: 'And the occupation: “At the time to which our tale refers, all those aboard the big space ship Karnak were occupied either with their duties, or simply with actualizing what is called ‘active being-mentation.’”',
        plain: 'Active being-mentation. Beelzebub’s term for purposeful thinking, and the passengers are all doing it.',
      },
      {
        theme: 5,
        idea: 'And the boy: “Among the passengers one very handsome boy stood out; he was always near Beelzebub himself.”',
        plain: 'Very handsome. Beelzebub’s first description of Hassein is physical, and it is the only one.',
      },
      {
        theme: 5,
        idea: 'And the identity: “This was Hassein, the son of Beelzebub’s favorite son, Tooloof.”',
        plain: 'Tooloof. Beelzebub’s son is named here, and in chapter 35 the same son appears as Tooilan.',
      },
      {
        theme: 5,
        idea: 'And the first meeting: “After his return home from exile, Beelzebub had seen his grandson Hassein for the first time”',
        plain: 'For the first time. Beelzebub had not met his grandson until after the banishment ended.',
      },
      {
        theme: 5,
        idea: 'And the liking: “and, appreciating his good heart—and also owing to what is called ‘family attraction’—had taken an instant liking to him.”',
        plain: 'Family attraction. Beelzebub’s term for the fondness, and the scare-quotes suggest he is describing it as a mechanism.',
      },
      {
        theme: 5,
        idea: 'And the occasion: “And as the moment happened to coincide with the time when the Reason of young Hassein needed to be developed”',
        plain: 'Needed to be developed. Beelzebub’s timing is convenient, and the convenience is noted.',
      },
      {
        theme: 5,
        idea: 'And the charge: “Beelzebub, now having a good deal of free time, took charge of the education of his grandson himself”',
        plain: 'Himself. Beelzebub undertakes the education personally, and the free time is the enabling condition.',
      },
      {
        theme: 5,
        idea: 'And the constant presence: “and from then on kept Hassein with him wherever he went.”',
        plain: 'Wherever he went. Beelzebub’s travelling tutorship, and it explains the book’s form.',
      },
      {
        theme: 5,
        idea: 'And the love: “For his part, Hassein so loved his grandfather that he would not stir a step without him”',
        plain: 'Would not stir a step. Beelzebub’s account of Hassein’s dependence, and the account is one-sided.',
      },
      {
        theme: 5,
        idea: 'And the absorption: “and eagerly absorbed everything he said or taught.”',
        plain: 'Everything. Beelzebub’s claim about what Hassein absorbs, and the claim is total.',
      },
      {
        theme: 6,
        idea: 'And the party: “As this narrative begins, Beelzebub, Hassein, and Ahoon, the devoted old servant who always accompanied Beelzebub everywhere”',
        plain: 'Ahoon. The servant is named, and Beelzebub’s description of him is devoted rather than functional.',
      },
      {
        theme: 6,
        idea: 'And the place: “were sitting on the highest ‘kasnik,’ or upper deck, of the Karnak under the ‘kalnokranonis,’ a sort of glass bell”',
        plain: 'A sort of glass bell. Beelzebub glosses his own architecture, and the gloss is the only one he offers.',
      },
      {
        theme: 6,
        idea: 'And the activity: “talking among themselves while observing the boundless space.”',
        plain: 'The boundless space. Beelzebub’s conversation happens against a backdrop, and the backdrop is stated once.',
      },
      {
        theme: 6,
        idea: 'And the subject: “Beelzebub was speaking about the solar system where he had spent many years He was describing the peculiarities of the nature of a planet called ‘Venus.’”',
        plain: 'Venus. Beelzebub is describing Venus when he is interrupted, and the subject is never returned to.',
      },
      {
        theme: 6,
        idea: 'And the interruption: “During the conversation, word was brought to Beelzebub that the captain of the ship wished to speak with him”',
        plain: 'Wished to speak with him. The captain’s request interrupts the lesson, as it does in chapter 35.',
      },
      {
        theme: 6,
        idea: 'And the consent: “and Beelzebub gave his consent.”',
        plain: 'Gave his consent. The chapter ends on a permission, and the next chapter begins with what was permitted.',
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
        idea: 'So the point of the trouble is fixed in advance, and before any advice is given: “Faced with these alternatives, I cannot decide on my own what to do, so I am venturing to trouble Your Right Reverence for the benefit of your wise advice ." When the captain had finished speaking, Beelzebub thought a moment and then answered : "Really, I do not know how to advise you, my dear Captain . . .”',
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
        idea: 'So if we keep to our proposed course, we must inevitably cross the space through which this comet will have passed: “The point is that if we follow our intended course, in two ’kilprenos’* our ship will be passing through the solar system ’Vuanik .’ "But at the very place where our ship must pass, there will also pass, about one kilpreno before, the great comet belonging to that solar system and named ’Sakoor’ or, as it is sometimes called, ’the Madcap .’ "So if we keep to our proposed course, we must inevitably cross the space through which this comet will have passed.”',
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
        idea: 'The word used: a growing egoist: “Then, when you are quite free, come back and we will pass the time of our unavoidable delay in conversation useful for us all ." When the captain had gone, Hassein suddenly sprang to his feet and began to dance and clap his hands, shouting "Oh, I’m glad, I’m glad, I’m glad about this!" Beelzebub looked with affection on these joyful manifestations of his favorite, but old Ahoon could not restrain himself and, shaking his head reproachfully muttered half to himself that the boy was a growing "egoist.”',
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
        idea: 'So the two worlds differ in what their bodies are for: eyes and wings on Mars, sight and digestion on the cold planet: “Almost the entire strength of this huge planetary body is adapted by nature to generate energy for their eyes and their wings "As a result, the three-brained beings breeding on that planet can see freely everywhere, however great the ’kldatsakhti,’* and can move about not only on the planet but also in its atmosphere, and occasionally some of them even manage to travel beyond its limits.”',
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
        idea: 'So the two extremes are named in one sentence, with no middle: “Sometimes the cold is so intense on this Moon that everything is frozen through and through, and it becomes impossible for beings to breathe in the open atmosphere, and then suddenly it gets so hot that you could fry an egg in a Jiffy.”',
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
        idea: 'So the ranking is by spirit, not by body or by coating: “But in ’strength of spirit’ they do not begin to compare with the beings breeding on the little planet I just mentioned The external coating of the three- brained beings of that planet Earth closely resembles our own, except that their skin is a little slimier than ours Moreover, they have no tails, and their heads are without horns But the worst thing about them is their feet, for they have no hoofs It is true that for protection against external influences they have invented what they call ’boots,’ but this invention does not do them much good .”',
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
        title: 'The year, and a saint with free time',
        summary: 'The chapter is told by the captain, and it begins with a date.',
      },
      {
        title: 'The law of falling, formulated',
        summary: 'A cosmic law is stated, and its wording matters.',
      },
      {
        title: 'The obstacle, and the chamber that solved it',
        summary: 'Atmosphere prevents the falling, so the atmosphere is removed.',
      },
      {
        title: 'The first experiments, and the effect',
        summary: 'Beelzebub was present, and he reports what he saw.',
      },
      {
        title: 'What followed the experiments',
        summary: 'The system wins, and then shows its costs.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea: 'And the date: “This happened in the year 185 by objective time calculation.”',
        plain: 'By objective time calculation. Beelzebub’s chronology is cosmic, and the human equivalent is not given here.',
      },
      {
        theme: 0,
        idea: 'And the promotion: “Saint Venoma had been taken for his merits from the planet ‘Soort’ to the ‘Holy Planet Purgatory’”',
        plain: 'For his merits. Saint Venoma is rewarded with a transfer, and the reward is a promotion to Purgatory.',
      },
      {
        theme: 0,
        idea: 'And the settling: “where, after familiarizing himself with his new surroundings and new duties, he devoted all his free time to his favorite work.”',
        plain: 'All his free time. A saint with a hobby, and the hobby is research.',
      },
      {
        theme: 0,
        idea: 'And the hobby: “This favorite work was to try to discover what new phenomena could be obtained from various combinations of lawful phenomena already existing.”',
        plain: 'Combinations of lawful phenomena. Beelzebub’s description of experimental science, and it is exact.',
      },
      {
        theme: 1,
        idea: 'And the discovery: “Sometime later, in the course of his observations of cosmic laws, Saint Venoma made a discovery which afterward became famous, and which he was the first to call the ‘law of falling.’”',
        plain: 'He was the first to call it. Beelzebub credits the naming as well as the discovery, and the distinction is deliberate.',
      },
      {
        theme: 1,
        idea: 'And the formulation: “‘Everything existing in the world “falls to the bottom.” The “bottom” for any part of the Universe is its nearest “stability,” and this stability is the point toward which all the lines of force from all directions converge.’”',
        plain: 'Falls to the bottom. The law is defined by what “bottom” means, and the definition is the content.',
      },
      {
        theme: 1,
        idea: 'And the centres: “The centers of all the suns and planets of our Universe are precisely such points of stability.”',
        plain: 'Precisely such points. Suns and planets are the bottoms of the Universe, and the claim is universal.',
      },
      {
        theme: 1,
        idea: 'And the inevitability: “They are the lowest points of that region of space toward which forces from all directions of the given part of the Universe inexorably tend, and where they concentrate.”',
        plain: 'Inexorably tend. Beelzebub’s word for the direction of force, and it admits no exception.',
      },
      {
        theme: 1,
        idea: 'And the gravity: “Each of these points is also a center of gravity that enables suns and planets to maintain their proper places.”',
        plain: 'Maintain their proper places. Stability is not rest but holding a position, and Beelzebub means both.',
      },
      {
        theme: 1,
        idea: 'And the dropped object: “when an object, wherever it may be, is dropped into space, it tends to fall on one or another sun or planet, depending on which sun or planet this part of space belongs to”',
        plain: 'Depending on which. The destination is decided by ownership of the region, not by the object’s aim.',
      },
      {
        theme: 1,
        idea: 'And the question: “‘If this is so, could not this cosmic property be utilized for the locomotion we need between the spaces in the Universe?’ And from then on he worked along that line.”',
        plain: 'Could not this cosmic property be utilized. The leap from description to engineering, in one sentence.',
      },
      {
        theme: 2,
        idea: 'And the limitation: “although in principle this was possible, in fact the law of falling alone could not be employed fully to achieve this purpose”',
        plain: 'In principle, in fact. Beelzebub separates the two, and the separation is the whole problem.',
      },
      {
        theme: 2,
        idea: 'And the reason: “for the simple reason that the atmospheres surrounding most of the cosmic concentrations would hinder the direct falling of the object dropped in space.”',
        plain: 'Atmospheres hinder the falling. The medium that should block a ship is the medium that stops it falling freely.',
      },
      {
        theme: 2,
        idea: 'And the turn: “Saint Venoma turned his whole attention to finding some means of overcoming the atmospheric resistance to ships constructed on the principle of falling.”',
        plain: 'His whole attention. The obstacle becomes the programme.',
      },
      {
        theme: 2,
        idea: 'And the interval: “And three ‘looniases’ later, Saint Venoma did find such a means and, as soon as a suitable vessel had been completed under his direction, he went on to practical trials.”',
        plain: 'Three looniases later. Beelzebub dates the solution in a unit the reader has not been given.',
      },
      {
        theme: 2,
        idea: 'And the construction: “This construction had the appearance of a large chamber, the walls of which were made of a special material somewhat like glass”',
        plain: 'Somewhat like glass. Beelzebub’s description of an alien material, and the comparison is domestic.',
      },
      {
        theme: 2,
        idea: 'And the shutters: “On every wall of the chamber were fitted, so to say, ‘shutters’ made of material impervious to the rays of the cosmic substance ‘elekilpomagtistzen,’ and these shutters, although set close to the walls, could slide freely in any required direction”',
        plain: 'Impervious to the rays. The shutters block a specific substance while allowing movement, and the specificity is the design.',
      },
      {
        theme: 2,
        idea: 'And the battery: “Within the chamber was placed a special ‘battery’ which generated and supplied this substance elekilpomagtistzen.”',
        plain: 'A special battery. The power source is named as a battery, and the anachronism is Beelzebub’s.',
      },
      {
        theme: 3,
        idea: 'And the presence: “I was present myself, Your Right Reverence, at the first experiments in which Saint Venoma tested the principle he had discovered.”',
        plain: 'I was present myself. The captain claims eyewitness status, and the claim is stated once and never repeated.',
      },
      {
        theme: 3,
        idea: 'And the secret: “The whole secret lay in this when rays of elekilpomagtistzen were made to pass through this special glass, they destroyed everything in their path that the atmosphere of planets is usually composed of”',
        plain: 'Destroyed everything in their path. The rays do not push the atmosphere aside; they annihilate it.',
      },
      {
        theme: 3,
        idea: 'And the list: “such as ‘air,’ ‘gases’ of all kinds, ‘fog,’ and so on.”',
        plain: 'Air, gases of all kinds, fog. Beelzebub’s inventory of what counts as atmosphere.',
      },
      {
        theme: 3,
        idea: 'And the result: “This part of space became absolutely empty, without resistance to pressure, so that if even an infantbeing gave this enormous structure a push, it would move as lightly as a feather.”',
        plain: 'If even an infantbeing gave it a push. Beelzebub’s measure of the result, and the measure is a child.',
      },
      {
        theme: 3,
        idea: 'And the wings: “On the outer side of this peculiar structure were appendages like wings, which were set in motion by this same substance elekilpomagtistzen, and gave the impetus to move this immense structure in the required direction.”',
        plain: 'Appendages like wings. The propulsion is described as wings on an immense structure, and the image is unintentionally comic.',
      },
      {
        theme: 4,
        idea: 'And the approval: “when the results of these experiments had been approved and blessed by the Commission of Inspection, under the presidency of the Archangel Adossia, the construction of a big ship on these principles was begun.”',
        plain: 'Approved and blessed. Adossia presides, as in chapter 5, and the same name governs both systems.',
      },
      {
        theme: 4,
        idea: 'And the service: “The ship was soon ready and commissioned for service. And this type of ship gradually displaced all the systems that had existed before.”',
        plain: 'Displaced all the systems that had existed before. The succession is gradual, and Beelzebub says gradual.',
      },
      {
        theme: 4,
        idea: 'And the inconvenience: “Later, Your Right Reverence, the inconvenience of this system became more and more apparent; nevertheless it continued to be used exclusively on all the lines of trans-space communication.”',
        plain: 'Nevertheless it continued. A known inconvenience persists on every route, and Beelzebub reports both facts.',
      },
      {
        theme: 4,
        idea: 'And the praise: “It cannot be gainsaid that the ships constructed on this principle were ideal in atmosphereless spaces, and moved there with almost the speed of the ‘etzikolnianakhnian’ rays issuing from planets”',
        plain: 'Ideal in atmosphereless spaces. The system is excellent where there is nothing to impede it.',
      },
      {
        theme: 4,
        idea: 'And the torture: “yet when they approached some sun or planet it became real torture for the beings directing them, as much complicated maneuvering was necessary because of this same law of falling.”',
        plain: 'Real torture. Beelzebub’s word for the crew’s experience, and it is the strongest in the chapter.',
      },
      {
        theme: 4,
        idea: 'And the cause: “for as soon as a ship came into the atmospheric medium of some sun or planet that it had to pass, it immediately began to fall toward that sun or planet”',
        plain: 'Immediately began to fall. The law that propels in vacuum sabotages the ship on arrival.',
      },
      {
        theme: 4,
        idea: 'And the care: “great care and considerable knowledge were needed to keep the ship from falling off its course.”',
        plain: 'Falling off its course. Beelzebub’s phrase for the difficulty, and it is a pun on the law’s name.',
      },
      {
        theme: 4,
        idea: 'And the speed: “While the ships were passing near any sun or planet, their speed often had to be reduced hundreds of times below their usual rate”',
        plain: 'Hundreds of times below. The reduction is stated as a factor, and the factor is enormous.',
      },
      {
        theme: 4,
        idea: 'And the comets: “It was particularly difficult to steer them in any sphere where there was a large aggregation of ‘comets’.”',
        plain: 'A large aggregation of comets. The hazard is named, and Beelzebub does not develop it.',
      },
      {
        theme: 4,
        idea: 'And the demands: “Great demands were therefore made upon the beings who had to direct these ships, and they were prepared for their duties by beings of very high Reason.”',
        plain: 'Prepared by beings of very high Reason. The training is thorough, and Beelzebub does not say for how long.',
      },
      {
        theme: 4,
        idea: 'And the paradox: “But in spite of these drawbacks, the system of Saint Venoma, as I have already said, gradually replaced all the previous ones”',
        plain: 'In spite of these drawbacks. Beelzebub states the paradox plainly: a worse system won.',
      },
      {
        theme: 4,
        idea: 'And the rumour: “The ships of this system of Saint Venoma had been in existence for twenty-three years when it was first rumored that the Great Angel Hariton had invented a new type of ship for intersystem and interplanetary communication.”',
        plain: 'Twenty-three years. The chapter ends by handing over to chapter 5, and the interval is exact.',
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
    gist: '',
    themes: [
      {
        title: 'The tests, and a unanimous verdict',
        summary: 'An invention is proved in public, and adopted everywhere.',
      },
      {
        title: 'A cylinder shaped like an ordinary barrel',
        summary: 'The greatest invention in the Universe, and its description.',
      },
      {
        title: 'The hinged lid, and the lever it works',
        summary: 'How the barrel produces motion, step by step.',
      },
      {
        title: 'Where resistance helps, and where it does not',
        summary: 'The cylinder is for crowded space; empty space is better without it.',
      },
    ],
    cards: [
      {
        theme: 0,
        idea: 'And the supervision: “Shortly afterward, again under the supervision of the Great Archangel Adossia, practical tests open to all were made with this new invention, which was later to become so famous.”',
        plain: 'Open to all. Beelzebub notes that the tests were public, which is unusual for an administration.',
      },
      {
        theme: 0,
        idea: 'And the verdict: “The new system was unanimously acknowledged to be the best, and soon it was adopted for service throughout the Universe, gradually superseding all previous systems.”',
        plain: 'Unanimously. No dissent is recorded, and Beelzebub does not suggest that there was any.',
      },
      {
        theme: 0,
        idea: 'And the present use: “At the present time this system of the Great Angel, now Archangel, Hariton is in use everywhere.”',
        plain: 'Great Angel, now Archangel. Hariton has been promoted, and Beelzebub notes the change in rank in passing.',
      },
      {
        theme: 0,
        idea: 'And the ship: “The ship on which we are now flying is based on the same principles, and its construction is similar to that of all ships built according to this system. It is not very complicated.”',
        plain: 'It is not very complicated. Beelzebub’s claim about his own vessel, which he goes on to describe as a barrel.',
      },
      {
        theme: 1,
        idea: 'And the whole invention: “The whole of this great invention consists of a single ‘cylinder’ shaped like an ordinary barrel.”',
        plain: 'A single cylinder. Beelzebub reduces a universal technology to a household object, and he means the comparison.',
      },
      {
        theme: 1,
        idea: 'And the secret: “The secret of this cylinder lies in the disposition of the materials of which its inner walls are composed.”',
        plain: 'The disposition of the materials. Not the shape but the arrangement inside it, and that is where the secret is said to lie.',
      },
      {
        theme: 1,
        idea: 'And the insulation: “These materials are isolated from each other by means of ‘amber’ and, owing to their arrangement in a certain order, have the property of acting on any cosmic gaseous substance entering the space they enclose”',
        plain: 'Isolated by means of amber. Beelzebub’s insulating material is a familiar one, and he does not say why he chose it rather than anything else.',
      },
      {
        theme: 1,
        idea: 'And the range: “—whether ‘atmosphere,’ ‘air,’ ‘ether,’ or any other combination of homogeneous cosmic elements—causing it immediately to expand within the cylinder.”',
        plain: 'Any homogeneous cosmic element. The mechanism is not selective, and Beelzebub lists what it acts upon.',
      },
      {
        theme: 2,
        idea: 'And the seal: “The bottom of this ‘cylinder-barrel’ is hermetically sealed, but the lid, although it can also be tightly closed, is hinged in such a way that on pressure from within it opens, and then shuts again.”',
        plain: 'Hermetically sealed below, hinged above. The construction is a pressure vessel with a one-way flap.',
      },
      {
        theme: 2,
        idea: 'And the consequence: “if this cylinder-barrel is filled with atmosphere, air, or any other such substance, the action of its walls causes these substances to expand to such an extent that the interior becomes too small to hold them.”',
        plain: 'The interior becomes too small. Beelzebub’s explanation of thrust is that the walls crowd the gas out of its own container.',
      },
      {
        theme: 2,
        idea: 'And the escape: “Striving to find an outlet from this constricted interior, they naturally press against the lid of the cylinder-barrel, which opens on its hinges and allows these expanded substances to escape, and then immediately closes again”',
        plain: 'Striving to find an outlet. Beelzebub gives the gas a striving, and the word is his rather than the reader’s.',
      },
      {
        theme: 2,
        idea: 'And the cycle: “Since in general Nature abhors a vacuum, as soon as the expanded gaseous substances are released, the cylinder-barrel is again filled up with fresh substances from outside, and they in their turn undergo the same process, and so on without end”',
        plain: 'Nature abhors a vacuum. Beelzebub cites an ancient maxim as though it were physics, and the maxim drives the cycle.',
      },
      {
        theme: 2,
        idea: 'And the result: “Thus the substances are always being changed, and the lid of the cylinder-barrel alternately opens and shuts.”',
        plain: 'Alternately opens and shuts. The ship’s motion is a rapid succession of small escapements, stated without ornament.',
      },
      {
        theme: 2,
        idea: 'And the linkage: “Fixed to this lid is a very simple ‘lever,’ operated by the movement of the lid, which sets in motion some also very simple ‘cogwheels,’ and these in turn revolve fans attached to the sides and stern of the ship itself.”',
        plain: 'Very simple, and also very simple. Beelzebub repeats the word, and the repetition is the point: nothing mystical is required.',
      },
      {
        theme: 3,
        idea: 'And the free space: “in spaces where there is no resistance, contemporary ships like ours simply fall toward the nearest stability”',
        plain: 'Simply fall toward the nearest stability. With nothing to push against, the ship does what every body does.',
      },
      {
        theme: 3,
        idea: 'And the resistant space: “but where there are any cosmic substances that offer resistance, it is these substances, no matter what their density, that are acted upon by the cylinder and enable the ship to move in any desired direction.”',
        plain: 'No matter what their density. The cylinder uses whatever it finds, and Beelzebub generalises without qualification.',
      },
      {
        theme: 3,
        idea: 'And the paradox: “the denser the substance in any given part of the Universe, the better the charging and discharging of the cylinder-barrel proceed, and in consequence, of course, the rate of movement of the levers is accelerated.”',
        plain: 'The denser, the better. A thicker medium means faster travel, which is the reverse of what drag would suggest.',
      },
      {
        theme: 3,
        idea: 'And the caveat: “Nevertheless, I repeat, a region without atmosphere, that is, a space containing only ‘world ethernokrilno,’ is the best for contemporary ships as it was for earlier ones, because it offers no resistance at all, and the law of falling can therefore be employed to the full with no need for the work of the cylinder.”',
        plain: 'The law of falling employed to the full. In empty space the cylinder is not needed at all, which limits its usefulness.',
      },
      {
        theme: 3,
        idea: 'And the advantage: “contemporary ships have the advantage that in atmosphereless spaces they can be given an impetus in any direction, and can fall wherever intended without the complicated manipulations necessary in ships of the system of Saint Venoma.”',
        plain: 'Saint Venoma. A rival system is named and dismissed, and Beelzebub never says what was wrong with it.',
      },
      {
        theme: 3,
        idea: 'And the verdict: “In short, Your Right Reverence, both in convenience and simplicity, contemporary ships are beyond comparison with the earlier ones, which were often exceedingly complicated and at the same time had none of the possibilities of the ships we use now.”',
        plain: 'Beyond comparison. Beelzebub’s verdict on his own age, and the earlier ships are called complicated and useless.',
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
        theme: 0, idea: ': “for the sake of which at one time great numbers of them went quite ‘mad’ or even perished.”', plain: '“WAIT! WAIT!” Beelzebub interrupts: what the captain has just described must surely be that ephemeral idea the beings of Earth called “perpetual motion”.',
      },
      {
        theme: 0, idea: 'It once happened on that ill-fated planet that somebody got the crazy notion into his head that he could invent a mechanism that would run forever without requiring any material from the outside: “It once happened on that ill-fated planet that somebody got the ’crazy notion’ into his head that he could invent a ’mechanism’ that would run forever without requiring any material from the outside .”', plain: 'That is the whole idea, stated in one clause: motion with no input. Everything after follows from taking it seriously.',
      },
      {
        theme: 0, idea: 'This notion so took everybody’s fancy that most of the crackpots of that peculiar planet began thinking about it and trying to produce this miracle: “This notion so took everybody’s fancy that most of the crackpots of that peculiar planet began thinking about it and trying to produce this ’miracle ’ How many of them had to pay for this ephemeral idea with all the material and spiritual welfare that they had previously acquired at great cost!’ "For one reason or another, they were all quite determined to invent what they imagined would be a ’simple matter.’ "Whenever external conditions permitted, many of them gave themselves up to the search for this perpetual motion, without any inner data for such work, some relying upon their ’knowledge,’ others upon ’luck,’ but most of them driven by an already full-blown psychopathy.”', plain: 'For one reason or another they were all quite determined to invent what they imagined would be a “simple matter”.',
      },
      {
        theme: 0, idea: 'Whenever external conditions permitted, many gave themselves up to the search, without any inner data for such work — some relying upon their knowledge, others upon luck, but most of them driven by an already full-blown psychopathy: “In short, to invent perpetual motion became the ’rage’ there, and every crank felt obliged to be interested in this question.”', plain: 'Beelzebub’s diagnosis is precise: to invent perpetual motion became the “rage” there, and every crank felt obliged to be interested in this question.',
      },
      {
        theme: 1, idea: 'He was once in a town where a large number of: “What could not be found there? What ingenious and complicated machines did I not see? In any single one of these mechanisms there were more ideas and ‘wiseacrings’ than in all the laws of world-creation and world-existence.”', plain: 'He was once in a town where a large number of “models” and all kinds of “descriptions” of proposed mechanisms for this perpetual motion had been collected.',
      },
      {
        theme: 1, idea: 'In these innumerable models and plans, the idea of using what is called the force of weight predominated: “I noticed at the time that in these innumerable models and plans of proposed mechanisms, the idea of using what is called the ’force of weight’ predominated The idea was this a complicated mechanism was designed to lift a ’certain weight,’ which was then supposed to fall, and by its fall to set the whole mechanism in motion, and this motion would again lift the weight, and so on without end .”', plain: 'The design was this: a complicated mechanism was meant to lift a “certain weight”, which was then supposed to fall, and by its fall to set the whole mechanism in motion — and this motion would again lift the weight, and so on without end.',
      },
      {
        theme: 2, idea: 'The result of all this was that thousands of these unfortunates were shut up in lunatic asylums: “The result of all this was that thousands of these unfortunates were shut up in ’lunatic asylums,’ while thousands more, lost in this dream, completely neglected to fulfill even those being-duties that had somehow been established there in the course of many centuries, or else fulfilled them in the worst possible way.”', plain: 'And thousands more, lost in this dream, completely neglected to fulfil even those being-duties that had somehow been established there in the course of many centuries — or else fulfilled them in the worst possible way.',
      },
      {
        theme: 2, idea: 'Beelzebub asks how many of them had to pay for this ephemeral idea “with all the material and spiritual welfare that they had previously acquired at great cost”.', plain: 'The cost was not only the years spent. It was everything they already had, spent on nothing.',
      },
      {
        theme: 3, idea: 'The craze ended when some quite demented being with one: “I don’t know how it would all have ended”', plain: 'The craze ended when some quite demented being with one foot already in the grave — an “old dotard”, as they say, who had somehow acquired a certain authority — proved by “calculations” known only to himself that it was absolutely impossible to invent perpetual motion.',
      },
      {
        theme: 4, idea: '“Now, my dear Captain, after your explanation, I can understand very well how the cylinder invented by the Archangel Hariton works. It is the very thing those unfortunates dreamed of.”', plain: 'This is the turn of the chapter. The machine the Earthly cranks could not build exists — and it is the ship they are standing in.',
      },
      {
        theme: 4, idea: 'Indeed it can safely be said that, given atmosphere alone, this cylinder will work perpetually and without requiring any other outside materials: “Indeed it can safely be said that, given atmosphere alone, this cylinder will work perpetually and without requiring any other outside materials "And since the world cannot exist without planets and hence without atmospheres, it follows that as long as the world does exist, and in consequence atmospheres, the cylinder-barrel invented by the Great Archangel Hariton will always work.”', plain: 'Not “forever” in the abstract. Given atmosphere. Which is a condition the world happens to satisfy.',
      },
      {
        theme: 4, idea: 'And since the world cannot exist without planets and hence without atmospheres, it follows that as long as the world does exist, and in consequence atmospheres, the cylinder-barrel invented by the Great Archangel Hariton will always work: “Indeed it can safely be said that, given atmosphere alone, this cylinder will work perpetually and without requiring any other outside materials "And since the world cannot exist without planets and hence without atmospheres, it follows that as long as the world does exist, and in consequence atmospheres, the cylinder-barrel invented by the Great Archangel Hariton will always work.”', plain: 'A perpetual motion machine, in the exact sense the Earthly inventors wanted — conditional on the world continuing to exist. Beelzebub does not claim more than that.',
      },
      {
        theme: 5, idea: 'Then the question that matters: “Now just one question occurs to me — about the materials this cylinder-barrel is made of. Could you tell me, my dear Captain, what these materials are and how long they can last?”', plain: 'The captain’s answer opens with a concession.',
      },
      {
        theme: 5, idea: 'Its principal part is made of amber with platinum hoops, and the inner surfaces of the staves are composed of anthracite, copper, ivory, and a very strong mastic: “Its principal part is made of ’amber’ with ’platinum’ hoops, and the inner surfaces of the staves are composed of ’anthracite,’ ’copper,’ ’ivory,’ and a very strong ’mastic’ unaffected by ’paischakir,’ ’tainolair,’ ’saliakooriap,’ or even by the radiations of cosmic concentrations .”', plain: 'A mastic unaffected by “paischakir”, “tainolair”, “saliakooriap”, or even by the radiations of cosmic concentrations. The book’s own footnote glosses them: paischakir means heat, tainolair means cold, saliakooriap means water.',
      },
      {
        theme: 5, idea: 'But the other parts — both the exterior levers and the cogwheels — must certainly be renewed from time to time, for though they are made of the strongest metal, long use will wear them out: “* "But the other parts," the captain continued, "both the exterior levers and the cogwheels, must certainly be renewed from time to time, for though they are made of the strongest ’metal,’ long use will wear them out.”', plain: 'The working parts wear out. Only the cylinder itself is durable.',
      },
      {
        theme: 5, idea: '“And as for the body of the ship, its long existence can certainly not be guaranteed.”', plain: 'He would have said more, but at that moment a sound like the vibrations of a long minor chord from a far-off orchestra of wind instruments resounded through the ship.',
      },
      {
        theme: 5, idea: 'With an apology the captain rose, explaining that he must be needed on urgent business — since everybody knew he was with His Right Reverence, and no one would venture to trouble the ears of His Right Reverence for anything trifling: “With an apology the captain rose, explaining as he did so that he must be needed on urgent business, since everybody knew he was with His Right Reverence, and no one would venture to trouble the ears of His Right Reverence for anything trifling. * "Paischakir" means "heat", "tainolair" means "cold", "saliakooriap" means "water.”', plain: 'A small comic observation about rank, and the reason the next chapter can begin with a boy left alone with his grandfather.',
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
        theme: 0, idea: 'When the captain had gone, Beelzebub glanced at his grandson and, noticing his unusual state, asked with concern and a shade of anxiety: “What is the matter, my dear boy? What are you thinking about so deeply?”', plain: 'Looking up with eyes full of sorrow, Hassein answers.',
      },
      {
        theme: 0, idea: '“Thanks to your talk, it has gradually become clear to my consciousness that in the Universe of our Endlessness things have not always been as I now see and understand them.” — and further: “Formerly I should never have allowed myself to imagine, even if the thought had come to me by association, that this ship we are flying on, for instance, has not always been just as it is now.”', plain: 'The admission that matters: a cosmic being conceding that even the ship underfoot has a history.',
      },
      {
        theme: 1, idea: '“Only now have I come to understand clearly that everything we have and use today, all the contemporary amenities and everything necessary for our comfort and welfare, did not always exist, nor did they make their appearance so easily.” — and further: “It seems that in the past certain beings must have labored hard and suffered very much for all this, and endured a great deal that perhaps they could have spared themselves. They labored and suffered solely that we might have these advantages today.”', plain: 'The inference Hassein draws unasked — comfort has authors, and they suffered for it.',
      },
      {
        theme: 1, idea: '“And all this, consciously or unconsciously, they did for us — beings quite unknown and entirely indifferent to them.”', plain: 'This is the sharpest sentence in the chapter. The beings who suffered did not know who they were suffering for, and the ones benefiting are entirely indifferent. It happens constantly and nowhere is it acknowledged.',
      },
      {
        theme: 1, idea: '“And now not only do we not thank them, but we do not even know anything about them, and take it all as a matter of course, and neither ponder this question nor trouble ourselves in the slightest about it.”', plain: 'Not gratitude that is missing. Knowledge. You cannot be grateful to people you do not know exist.',
      },
      {
        theme: 1, idea: '“I, for instance, have already existed so many years in the Universe, yet the thought has never entered my head that perhaps there was a time when everything I see and have did not exist, and that everything was not born with me like my nose.”', plain: 'That last comparison is the whole chapter in miniature. A nose you never think about. Everything else you were also never taught to think about.',
      },
      {
        theme: 2, idea: '“The need has arisen in me to make clear to my Reason why I personally have these advantages, and what obligations I am under on their account. It is just because of this that there now arises in me a ‘process of remorse.’”', plain: 'Having said this, Hassein bowed his head and became silent. He has named the feeling himself, in the book’s own term.',
      },
      {
        theme: 3, idea: 'Looking at him affectionately, Beelzebub advises him not to put such questions to himself yet. “Be patient. Only when you reach the corresponding period of your existence for becoming aware of such essence-questions, and reflect actively upon them, will you understand what you must do in return.”', plain: '“At your age, you are not yet obliged to pay for your existence.” The debt is real; the timing is not.',
      },
      {
        theme: 3, idea: '“This present period of your life is not given you for paying for your existence, but for preparing yourself for the future — for the obligations becoming to a responsible three-brained being.”', plain: 'Preparation is not evasion. It is the only way the debt could ever be paid.',
      },
      {
        theme: 4, idea: '“Only do not forget one thing: at your age, it is indispensable that every day when the sun rises, while watching the reflection of its splendor, you bring about a contact between your consciousness and the various unconscious parts of your common presence.”', plain: 'This is the practice, and it is given precisely because he is too young for the question. A fixed time, a fixed object, and a contact to be made.',
      },
      {
        theme: 4, idea: '“Trying to make this state last, think and convince the unconscious parts — as if they were conscious — that if they hinder your general functioning in the process of ordinary existence, then in the period of your responsible age they will not only be unable to enjoy the good that is proper to them…” — and further: “…but also your whole presence, of which they are a part, will not be capable of becoming a good servant of our Common Endless Creator, and will thus be unable to pay honorably for your arising and existence.”', plain: 'The stake is not comfort but the ability to pay honourably for one’s own arising at all.',
      },
      {
        theme: 4, idea: 'Note the phrase “as if they were conscious”. The unconscious parts are addressed as though they could understand — because the point is to make them capable of it.', plain: 'And note what is at stake in the argument he is given: not virtue, but capacity. A part of you that hinders the whole cannot serve, and therefore cannot pay.',
      },
      {
        theme: 4, idea: '“I repeat once more, dear boy, try in the meantime not to think of these questions: at your age it is still too early to think about them. Everything in its proper time!”', plain: 'The chapter ends with an open invitation and the next chapters are what Hassein asks.',
      },
    ],
  },

];

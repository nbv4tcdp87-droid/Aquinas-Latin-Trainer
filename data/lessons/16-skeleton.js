// Lesson 16 (first of Part Two): taking a long sentence apart. The main verb, clauses inside clauses, clauses
// that come before the main verb, and adjectives set apart from their nouns.
export default {
  id: 'skeleton',
  title: 'Finding the Skeleton of a Long Sentence',
  summary: 'How to take a long sentence apart: find the main verb, set off the clauses that sit inside other clauses, and join words that Latin has put far apart.',
  intro: 'Most of Thomas\'s sentences are short. The long ones are hard for two reasons: one clause opens inside another, and the main verb often waits until the end. This lesson gives you a way to take such a sentence apart, using the clauses you learned in Part One.',
  sections: [
    {
      h: 'The main verb is the one left over',
      blocks: [
        'A clause that begins with a joining word (*quod*, *quia*, *cum*, *ut*, *sī*, *licet*, or a relative such as *quī, quae, quod*) is **dependent**. Its verb is not the main verb. So work by elimination:',
        {
          ul: [
            'Mark every joining word.',
            'Give each joining word its own verb, usually the next finite verb. If a second joining word comes before that verb, the second one claims it first (see the next section). *Ut* with only a noun after it ("as") and *cum* with an ablative ("with") need no verb.',
            'The finite verb left over, with no joining word to claim it, is the main verb. Translate it and its subject first, then hang the clauses on them.',
          ],
        },
        { ex: 'Ea autem [quae] non habent cognitionem, [non tendunt] in finem nisi directa ab aliquo cognoscente et intelligente, sicut sagitta a sagittante.', ref: 'I q. 2 a. 3 co.', en: 'Now things that do not have knowledge do not tend toward an end unless directed by something that knows and understands, as an arrow is by an archer.', note: '*Quae* claims *habent*. That leaves *tendunt* as the main verb, and its subject is *ea*. *Dīrēcta* is a participle, so it can\'t be a main verb.' },
        'A small word such as *autem*, *enim*, *ergō* or *unde* is not a joining word of this kind. It links a sentence to the one before, but the verb after it can still be the main verb ({{idioms}}).',
      ],
    },
    {
      h: 'A clause inside a clause',
      blocks: [
        'A second clause can open before the first has reached its verb. The inner clause closes first, like a pair of parentheses inside another pair:',
        { ex: 'Unde non oportet [quod] illud [quod] est totum totalitate essentiae in aliquo, nullo modo [sit] extra illud.', ref: 'I q. 8 a. 2 ad 3', en: 'Hence it is not necessary that what is whole in something by wholeness of essence should be in no way outside it.' },
        'Laid out by levels, with each clause under the one it depends on:',
        {
          table: [
            ['Level', 'Latin', 'Meaning'],
            ['1. main', 'Unde nōn oportet', 'hence it is not necessary'],
            ['2. *quod*, "that"', 'quod illud … nūllō modō sit extrā illud', 'that it should be in no way outside it'],
            ['3. *quod*, "which"', 'quod est tōtum tōtālitāte essentiae in aliquō', 'which is whole in something by wholeness of essence'],
          ],
          latin: [1],
        },
        'The first *quod* is still waiting for its verb when the second one opens. *Est* answers the second *quod*, whose clause runs on to *in aliquō*. Only then does *sit* arrive to answer the first. When two joining words come close together, count them: two joining words need two verbs.',
      ],
    },
    {
      h: 'Clauses that come first',
      blocks: [
        'Thomas often puts a whole clause, or several, before the main verb. Don\'t start translating until you have found where the main clause begins. Here *cum* and *ut* open the sentence, and the main verb is the single word *sequitur*:',
        { ex: 'Cum igitur in Deo nihil sit potentiale, ut ostensum est supra, [sequitur] quod non sit aliud in eo essentia quam suum esse.', ref: 'I q. 3 a. 4 co.', en: 'Since, then, nothing in God is potential, as was shown above, it follows that in him essence is not something other than his existence.', note: '*Cum* claims *sit*; *ut* claims *ostēnsum est*; the *quod* after *sequitur* claims the second *sit*.' },
        'A *quod* clause can also stand first as the subject of the whole sentence, with *manifēstum est* or a similar phrase after it. English prefers "It is clear that …":',
        { ex: '[Quod autem Deus non sit] in genere per reductionem ut principium, [manifestum est] ex eo quod principium quod reducitur in aliquod genus, non se extendit ultra genus illud…', ref: 'I q. 3 a. 5 co.', en: 'And it is clear that God is not in a genus by reduction, as a principle, from the fact that a principle which is reduced to some genus does not extend beyond that genus…' },
      ],
    },
    {
      h: 'Words set apart',
      blocks: [
        'English keeps an adjective next to its noun. Latin doesn\'t have to, because the endings show which words belong together. When you meet an adjective with no noun beside it, hold on to it and wait for a noun of the same gender, number and case:',
        { ex: 'Omnia enim haec [manifestam] continent [falsitatem]…', ref: 'I q. 3 a. 8 co.', en: 'For all these contain a manifest falsehood…', note: 'The verb sits between the feminine accusatives *manifēstam* and *falsitātem*.' },
        'A phrase can sit between a noun and the participle or adjective it goes with. It then belongs to that participle or adjective:',
        { ex: '…musica ex [principiis] per arithmeticam [notis].', ref: 'I q. 1 a. 2 co.', en: '…music (proceeds) from principles known through arithmetic.', note: '*Per arithmēticam* goes with *nōtīs*: "known through arithmetic".' },
        'The object can come before the subject, too, often because it picks up something from the sentence before. Trust the endings, not the order:',
        { ex: '[Hunc] autem [effectum] causat Deus in rebus…', ref: 'I q. 8 a. 1 co.', en: 'Now God causes this effect in things…' },
        { tip: 'When a sentence will not come clear, copy it out and break the line at every joining word. Indent each clause under the word it depends on, as in the table above. The skeleton is whatever is left at the margin.' },
      ],
    },
  ],
  practice: [
    {
      type: 'pick',
      q: 'Click the main verb.',
      la: 'Quidquid enim movet seipsum, {est} aliquo modo mutabile.',
      ref: 'I q. 9 a. 1 arg. 1',
      why: '*Quidquid* ("whatever") claims *movet*. That leaves *est*: "For whatever moves itself is in some way changeable."',
    },
    {
      type: 'typed',
      q: 'Type the main verb of this sentence.',
      la: 'Cum igitur aeternitas non sit pars temporis, quia aeternitas excedit tempus et includit ipsum; videtur quod tempus sit pars aeternitatis, et non aliud ab aeternitate.',
      ref: 'I q. 10 a. 4 arg. 1',
      answers: ['vidētur'],
      why: '*Cum* claims the first *sit*, *quia* claims *excēdit* and *inclūdit*, and *quod* claims the second *sit*. "Since, then, eternity is not a part of time, because eternity exceeds time and includes it, it seems that time is a part of eternity and not something other than eternity."',
    },
    {
      type: 'match',
      q: 'Match each joining word with the verb it claims.',
      la: 'Unde, cum forma quanti, inquantum huiusmodi, sit figura, oportebit quod habeat aliquam figuram.',
      ref: 'I q. 7 a. 3 co.',
      pairs: [
        ['*cum*', '*sit*'],
        ['*quod*', '*habeat*'],
        ['none (the main clause)', '*oportēbit*'],
      ],
      why: '"Hence, since the form of what has quantity, as such, is shape, it will have to have some shape." The "it" is a mathematical body, from the sentence before.',
    },
    {
      type: 'choice',
      q: 'What is the subject of *est causa*?',
      la: 'Quod autem dicitur maxime tale in aliquo genere, [est causa] omnium quae sunt illius generis…',
      ref: 'I q. 2 a. 3 co.',
      options: [
        'the whole clause *Quod autem … genere*',
        'the noun *genere*',
        'the pronoun *omnium*',
        '"it", carried over from the sentence before',
      ],
      answer: 0,
      why: 'The clause that comes first does the work of a noun: "What is called most such in any genus is the cause of all the things that belong to that genus."',
    },
    {
      type: 'pick',
      q: 'Click the noun that *nūllam* goes with.',
      la: 'Dicuntur tamen illa proprie delectabilia, quae nullam habent aliam {rationem} appetibilitatis nisi delectationem…',
      ref: 'I q. 5 a. 6 ad 2',
      why: '*Nūllam … aliam ratiōnem*, "no other ground". *Dēlectātiōnem* has the same gender, number and case, but it belongs with *nisi*: "Yet those things are properly called delightful which have no other ground of desirability than delight."',
    },
    {
      type: 'typed',
      q: 'Which word does the participle *existentem* agree with?',
      la: 'Si autem dicatur aliquid mutabile per potentiam in ipso [existentem], sic etiam aliquo modo omnis creatura est mutabilis.',
      ref: 'I q. 9 a. 2 co.',
      answers: ['potentiam'],
      why: '*Potentiam* is feminine accusative singular, like *existentem*, and *in ipsō* sits between them: "But if something is called changeable through a potency existing in it, then in this way too every creature is in some way changeable."',
    },
    {
      type: 'choice',
      q: 'What is the subject of *participant*?',
      la: 'Secundum tamen quod aliqua ab ipso immutabilitatem percipiunt, secundum hoc aliqua eius aeternitatem [participant].',
      ref: 'I q. 10 a. 3 co.',
      options: ['*aliqua*', '*aeternitātem*', '*immūtābilitātem*', '*hoc*'],
      answer: 0,
      why: '*Participant* is plural, and *aliqua* ("some things") is the only plural that can be its subject; *aeternitātem* is the object. "Yet insofar as some things receive unchangeableness from him, to that extent some things share in his eternity."',
    },
    {
      type: 'choice',
      q: 'How should the English of this sentence begin?',
      la: '[Quod vero est omnino immutabile], sicut nec successionem, ita nec principium aut finem habere potest.',
      ref: 'I q. 10 a. 1 co.',
      options: [
        'What is wholly unchangeable …',
        'Because it is wholly unchangeable …',
        'That it is wholly unchangeable …',
        'Whatever they wholly change …',
      ],
      answer: 0,
      why: 'The main verb is *potest*, and it needs a subject: the *quod* clause, "that which is wholly unchangeable". "But what is wholly unchangeable, just as it cannot have succession, so cannot have a beginning or an end."',
    },
    {
      type: 'translate',
      la: 'Ea vero quae addunt aliquid supra ens, contrahunt ipsum, sicut substantia, quantitas, qualitas, et alia huiusmodi.',
      ref: 'I q. 5 a. 3 arg. 1',
      model: 'But things that add something to being narrow it, as do substance, quantity, quality, and other things of this kind.',
      why: '*Quae* claims *addunt*, so *contrahunt* is the main verb, with *ea* as its subject and *ipsum* (that is, *ēns*) as its object.',
    },
  ],
};

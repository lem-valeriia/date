export const CATEGORIES = [
  {
    id: 'Activity',
    label: 'Activity',
    emoji: '🌿',
    description: 'Move your body. Move your heart. Confuse your neighbors.',
    accent: 'from-lavender-200 to-honey-100',
  },
  {
    id: 'Games',
    label: 'Games',
    emoji: '🎲',
    description: 'Playful chaos, cute rivalry, dramatic victory speeches.',
    accent: 'from-honey-100 to-lavender-100',
  },
  {
    id: 'Weird',
    label: 'Weird',
    emoji: '✨',
    description: 'Low-stakes absurdity, high-commitment seriousness.',
    accent: 'from-lavender-100 to-blush',
  },
  {
    id: 'Romantic',
    label: 'Romantic',
    emoji: '💜',
    description: 'Soft, warm, slightly unhinged love stuff.',
    accent: 'from-blush to-honey-100',
  },
]

export const dateIdeas = [
  // ——— ACTIVITY ———
  {
    category: 'Activity',
    title: 'Photo Hunt',
    duration: 'All day',
    type: 'All day + evening call',
    description:
      'You create photo hunt tasks for each other.\nEach person has to take up to 8 photos during the day based on the assigned theme.\n\nExample tasks:\n\n- “Capture the feeling of Monday”\n- “Find the saddest object”\n- “Photograph the place where pigeon thoughts live”\n- “Show me an orange fantasy”\n\nIn the evening, you call each other, show the results, and explain your photos.',
  },
  {
    category: 'Activity',
    title: 'Step Counter',
    duration: 'All day',
    type: 'Competition',
    punishment: 'The loser never closes the bathroom door again.',
    description:
      'For 24 hours, each of you tries to get as many steps as possible.\n\nYou can:\n\n- send step counter screenshots\n- brag about your routes\n- emotionally manipulate each other into walking more\n\nAt the end of the day, compare the results and determine the loser.',
  },
  {
    category: 'Activity',
    title: 'Dinner',
    duration: '1–2 hours',
    type: 'Video call + offline dinner',
    mood: 'Cozy / romantic',
    organizer: 'Beloved wife',
    description:
      'Each person receives a grocery list from their partner in advance.\nThen you call each other and cook the same dish at the same time.\n\nAfter cooking, you turn off the video call and have dinner separately, simply enjoying the food and the feeling of a shared evening.',
  },

  // ——— GAMES ———
  {
    category: 'Games',
    title: '15×2',
    duration: '1 hour',
    type: 'Online presentation',
    description:
      'Each of you prepares a mini-presentation for the other person.\nDuring the presentation, the other person can ask questions.\n\nThe topic can be beautiful, stupid, dramatic, scientific, suspicious, or completely unhinged.',
  },
  {
    category: 'Games',
    title: 'Online Quest',
    duration: '2 hours',
    type: 'Video call',
    organizer: 'Beloved wife',
    description:
      'You call each other and complete an online quest together.\nThe main rule: no one is allowed to become the annoying “I already solved it” person.\nTeamwork, chaos, and mild panic are encouraged.',
  },
  {
    category: 'Games',
    title: 'Geoguesser',
    duration: '20 minutes',
    type: 'Mini-game',
    organizer: 'Beloved wife',
    description:
      'This game has absolutely nothing to do with the original GeoGuessr.\n\nThe rules are decided by the organizer right before the game starts.\nNobody knows what is happening. That is the point.',
  },

  // ——— WEIRD ———
  {
    category: 'Weird',
    title: 'Debates',
    duration: '1 hour',
    type: 'Call',
    description:
      'Choose the strangest possible debate topic in advance.\n\nExamples:\n\n- who is more dangerous: bread or a shark\n- why socks are stronger than capitalism\n- should soup be considered a drink\n- can pigeons be trusted\n\nThen a random draw decides which side each person has to defend.\n\nMain rule:\nEven the dumbest position must be defended with complete seriousness.',
  },
  {
    category: 'Weird',
    title: 'Guess the Sound',
    duration: '20 minutes',
    type: 'Audio game',
    organizer: 'Beloved wife',
    description:
      'This game has nothing to do with the original version.\n\nOne person makes or sends a sound.\nThe other person has to guess what it is.\n\nWrong answers should be dramatic.\nCorrect answers should be treated like a Nobel Prize.',
  },
  {
    category: 'Weird',
    title: 'Life',
    duration: 'All day',
    type: 'All day roleplay',
    description:
      'Each partner chooses whose perspective they will live from for the day.\n\nExamples:\n\n- squirrel\n- left sock\n- stone\n- forgotten yogurt\n- office chair\n\nDuring the day, you have to periodically send your partner:\n\n- photos\n- video circles\n- messages\n- voice notes\n\nBut only from the perspective of your chosen character.\n\nExample:\n“Today I was kicked under the bed again. I am tired of being the left sock.”\n\nThe main goal is to live an absolutely ridiculous role with maximum seriousness.',
  },

  // ——— ROMANTIC (new, same vibe) ———
  {
    category: 'Romantic',
    title: 'Soft Launch: Candle Call',
    duration: '45 minutes',
    type: 'Video call',
    mood: 'Cozy / romantic',
    description:
      'Both of you light a candle, pour any drink (water counts), and do the most radical thing imaginable: talk slowly.\n\nRules:\n\n- no multitasking\n- one compliment must be extremely specific\n- one “I miss you” must be slightly poetic\n\nIf you laugh, you owe a kiss emoji. Yes, it’s legally binding.',
  },
  {
    category: 'Romantic',
    title: 'Love Letter Speedrun',
    duration: '15 minutes',
    type: 'Text + voice note',
    organizer: 'Beloved wife',
    description:
      'Set a timer for 7 minutes.\nWrite a love letter like you’re a dramatic novelist.\nThen record a voice note reading it like it’s the final scene of a movie.\n\nBonus points if you include:\n\n- one ridiculous metaphor\n- one fake award speech\n- one line that makes your partner go “stopppp” (affectionate)',
  },
  {
    category: 'Romantic',
    title: 'Future Date Manifestation Board',
    duration: '30–60 minutes',
    type: 'Co-op planning',
    description:
      'Pick one future date you’ll do IRL.\nMake a tiny plan together: place, snack, outfit vibe, one “main character” moment.\n\nYou are not allowed to say “whatever.”\nYou must commit to a color palette for the vibes. This is adulthood now.',
  },
]

export function getIdeasByCategory(categoryId) {
  return dateIdeas.filter((idea) => idea.category === categoryId)
}

export function getCategoryMeta(categoryId) {
  return CATEGORIES.find((c) => c.id === categoryId)
}

export function getRandomIdea() {
  const index = Math.floor(Math.random() * dateIdeas.length)
  return dateIdeas[index]
}

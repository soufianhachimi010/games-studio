/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CognitiveBenefit, Comparison, PlayGuide } from '../types';

export const cognitiveBenefits: CognitiveBenefit[] = [
  {
    slug: 'benefits-puzzle-games',
    category: 'Puzzle',
    title: 'Cognitive Benefits of Playing Puzzle Games',
    intro: 'Puzzle games do more than just pass the time—they are structured exercises for your brain. Discover how playing daily logical puzzles like 2048, Sudoku, and Tile Match can measurably improve your executive function, working memory, and mental agility.',
    benefits: [
      {
        title: 'Enhances Short-Term and Working Memory',
        description: 'Solving puzzles requires holding multiple pieces of spatial and numerical information in your head simultaneously. This mental juggling directly strengthens your working memory capacity, which is essential for rapid decision-making in real-world professional environments.'
      },
      {
        title: 'Improves Spatial Reasoning Skills',
        description: 'Visual puzzles like Tile Match require assessing geometric shapes, orientations, and patterns. Training your mind to rotate, match, and organize cards or tiles reinforces your parietal lobe activity, boosting your overall spatial intelligence.'
      },
      {
        title: 'Reinforces Pattern Recognition and Logic',
        description: 'The brain is a pattern-matching machine. Logical math grids like Sudoku and sequence-merging games like 2048 teach your subconscious to identify hidden numerical and visual correlations, speeding up your deductive logic processing speeds.'
      },
      {
        title: 'Increases Dopamine and Lowers Cortisol',
        description: 'Achieving a mini-victory, such as merging a high card or clearing a puzzle tile, triggers a small release of dopamine, the feel-good neurotransmitter. This structured feedback loop can relieve stress, reduce anxiety levels, and lower overall body cortisol.'
      },
      {
        title: 'Delays Age-Related Cognitive Decline',
        description: 'Regular cognitive engagement with abstract math puzzles acts as a protective shield for your brain. Research suggests that keeping your brain active with logical puzzles can build cognitive reserve, delaying the symptoms of neurological aging.'
      }
    ],
    faq: [
      {
        question: 'How long should I play puzzle games daily to see cognitive benefits?',
        answer: 'Research shows that just 15 to 20 minutes of focused, distraction-free puzzle solving per day is enough to stimulate neuroplasticity and improve working memory.'
      },
      {
        question: 'Are numbers-based puzzles better than visual pattern matching?',
        answer: 'Both offer distinct benefits! Numerical puzzles like Sudoku train sequential deductive reasoning, while pattern-matching games like Tile Match strengthen spatial-rotational intelligence. A balanced mixture of both is ideal.'
      },
      {
        question: 'Do these brain benefits translate to actual professional and academic tasks?',
        answer: 'Yes! The executive control, focus, and logical deduction skills you cultivate while navigating game grids directly enhance real-world problem-solving, reading comprehension, and task-switching.'
      }
    ]
  },
  {
    slug: 'benefits-action-games',
    category: 'Action',
    title: 'Cognitive Benefits of Playing Action Games',
    intro: 'Often dismissed as mindless adrenaline rushes, action games like Subway Surfers and Temple Run are highly demanding cognitive environments. Discover how fast-paced web runners can sharpen your reflexes, attention span, and dynamic decision-making under stress.',
    benefits: [
      {
        title: 'Boosts Visual-Motor Coordination (Reflexes)',
        description: 'High-speed action games require instantaneous reactions to sudden visual triggers. Dodging a roadblock or jumping over a train forces your motor cortex and optical nerve to communicate at maximum speed, measurable as improved physical reaction times.'
      },
      {
        title: 'Sharpens Selective Visual Attention',
        description: 'Action games force your brain to filter out background visual noise and focus intensely on high-priority threats. This improves your ability to maintain focus on specific details in highly chaotic and demanding work environments.'
      },
      {
        title: 'Improves Rapid Decision-Making',
        description: 'In Subway Surfers, a split-second delay between jumping or sliding results in a game over. Players learn to analyze situational dangers and commit to physical movements in milliseconds, training the brain to make fast, decisive choices under acute pressure.'
      },
      {
        title: 'Enhances Multitasking and Cognitive Flexibility',
        description: 'Managing jumping, sliding, collecting coins, and planning your next lateral lane shift requires tracking several moving variables simultaneously, directly boosting your cognitive multitasking capabilities.'
      },
      {
        title: 'Cultivates Resilience and Growth Mindset',
        description: 'Action games are built around rapid, high-frequency failure and immediate restarts. Crashing and instantly trying again trains the player\'s subconscious to view failure as a temporary learning input rather than an emotional defeat, fostering deep psychological resilience.'
      }
    ],
    faq: [
      {
        question: 'Can action games cause overstimulation or stress?',
        answer: 'In short bursts of 15-30 minutes, the mild stress induced by action games is actually beneficial, acting as a form of controlled cognitive conditioning (hormesis). However, playing for hours without breaks can lead to fatigue.'
      },
      {
        question: 'How do reflexes developed in web runners apply to real-world tasks?',
        answer: 'The rapid hand-eye coordination and spatial tracking developed in action games directly transfer to complex mechanical tasks like driving, piloting, operating machinery, and performing surgery.'
      }
    ]
  },
  {
    slug: 'benefits-strategy-games',
    category: 'Strategy',
    title: 'Cognitive Benefits of Playing Strategy Games',
    intro: 'Strategy games are the ultimate digital testing grounds for long-term planning, analytical thinking, and psychological endurance. Learn how games like Chess Master and cooperative puzzle solving can build a highly structured, analytical mind.',
    benefits: [
      {
        title: 'Cultivates Long-Term Planning (Foresight)',
        description: 'In strategy games, a move made now may not pay off until ten turns later. Players must simulate multiple future branching paths in their minds, training the prefrontal cortex to manage complex, multi-stage project planning in academic and professional settings.'
      },
      {
        title: 'Fosters Critical and Analytical Thinking',
        description: 'Strategy forces you to constantly hypothesize, analyze, and pivot based on your opponent\'s actions. You learn to dissect complex systems, identify critical vulnerabilities, and formulate elegant tactical workarounds.'
      },
      {
        title: 'Strengthens Cognitive Control and Impulse Regulation',
        description: 'Rushing into a move without assessing risks usually leads to immediate checkmate or trap triggers. Strategy games cultivate deep patience, teaching players to suppress impulsive actions in favor of calculated, logical execution.'
      },
      {
        title: 'Encourages Perspective-Taking (Theory of Mind)',
        description: 'To defeat a smart chess engine or outsmart opponents in tactical setups, you must actively put yourself in their shoes and predict their thoughts. This reinforces empathy, social decoding, and situational awareness.'
      },
      {
        title: 'Optimizes Resource Allocation and Risk Management',
        description: 'Managing pieces, space, and time teaches you to balance aggressive tactical growth against defensive safety, fostering an intuitive grasp of risk management and micro-resource optimization.'
      }
    ],
    faq: [
      {
        question: 'Is Chess the only strategy game that offers these benefits?',
        answer: 'Absolutely not! While Chess is a gold standard, any game that requires managing resource limits, planning multiple steps ahead, and predicting opposing reactions stimulates these identical executive brain areas.'
      },
      {
        question: 'Can children benefit from strategy games at an early age?',
        answer: 'Yes! Introducing basic strategy and chess concepts to young minds accelerates executive planning skills, logical deduction, and academic patience, giving them a strong structural learning foundation.'
      }
    ]
  }
];

export const comparisons: Comparison[] = [
  {
    slug: 'tilematch-vs-2048',
    gameAName: 'Tile Match Puzzle',
    gameASlug: 'tile-match-puzzle',
    gameBName: '2048 Original',
    gameBSlug: '2048-original',
    description: 'A comparison between two of the most popular puzzle games on our platform. While both target executive logic, they require very different cognitive tracks. We break down the core mechanics, cognitive focus areas, and playstyles to help you find your perfect puzzle match.',
    prosA: [
      'Excellent for training short-term spatial memory and focus.',
      'Beautiful modern visual card designs that are highly relaxing.',
      'Includes multiple difficulty settings to test your matching speed.'
    ],
    consA: [
      'Relies heavily on rapid visual search which can cause mild eye strain.',
      'Games are bound by a strict countdown timer, adding a sense of pressure.'
    ],
    prosB: [
      'Incredibly simple controls—just four swipe directions.',
      'Builds deep mathematical and sequential planning skills.',
      'No timer constraints; you can pause and think for as long as you want.'
    ],
    consB: [
      'Can feel highly repetitive once you learn the basic corner-clamping strategy.',
      'A single wrong swipe in the late game can instantly ruin your grid layout.'
    ],
    verdict: 'If you are looking for a calming, visual, memory-testing session with immediate satisfying feedback, select Tile Match Puzzle. If you prefer a slow, mathematical, high-strategy logical challenge where every single move must be calculated several steps in advance, 2048 Original is your ultimate choice.'
  },
  {
    slug: 'flappy-vs-slope',
    gameAName: 'Flappy Bird Clone',
    gameASlug: 'flappy-bird-clone',
    gameBName: 'Slope Run 3D',
    gameBSlug: 'slope-run',
    description: 'Comparing two absolute titans of the twitch-reflex arcade category. Both games are famous for simple control layouts paired with brutal difficulty curves. Let\'s evaluate which game delivers the most satisfying arcade experience.',
    prosA: [
      'Immediate physics-based gameplay that is extremely easy to learn.',
      'Satisfying flat graphics and micro-interactions.',
      'Perfect for quick, ultra-short sessions during brief work breaks.'
    ],
    consA: [
      'Extremely high frustration potential due to instant death mechanics.',
      'No progression or level variance—the obstacles are repeating pipes.'
    ],
    prosB: [
      'Stunning 3D neon visuals and high-speed perspective tracking.',
      'Dynamic ramps, jumping gaps, and speed changes provide excellent variety.',
      'Builds high-precision hand-eye coordination across dual-axis steering.'
    ],
    consB: [
      'Requires a larger layout space and can cause dizziness on small screens.',
      'The high speed leaves zero room for error, requiring absolute focus.'
    ],
    verdict: 'For players seeking nostalgic 2D pixel art and vertical rhythmic flapping, Flappy Bird Clone is an absolute masterclass of simple arcade loop design. However, if you crave immersive 3D physics, sense of high velocity, and responsive stereo sound effects, Slope Run 3D is the superior modern experience.'
  }
];

export const playGuides: PlayGuide[] = [
  {
    slug: 'how-to-play-2048',
    gameTitle: '2048 Original',
    gameSlug: '2048-original',
    intro: '2048 is a deceptively simple numbers puzzle that has captivated millions. The goal is to slide numbered tiles across a grid to combine them and create the ultimate 2048 tile. Our pro-player guide reveals the exact corner-locking technique and cell management strategies used to reach the 2048 and 4096 tiles consistently.',
    controlsDiagram: [
      { key: 'UP Arrow', action: 'Shifts all numbers up, merging matching adjacent cells.' },
      { key: 'DOWN Arrow', action: 'Shifts all numbers down, merging matching adjacent cells.' },
      { key: 'LEFT Arrow', action: 'Shifts all numbers to the left, merging matching adjacent cells.' },
      { key: 'RIGHT Arrow', action: 'Shifts all numbers to the right, merging matching adjacent cells.' }
    ],
    steps: [
      'Understand the Grid Mechanics: Each slide shifts all tiles simultaneously in that direction. A new tile (usually a "2" or occasionally a "4") randomly spawns in an empty square after every move.',
      'Pick Your Control Corner: To win consistently, choose one of the four corners (e.g., Bottom-Right) and commit to keeping your highest numbered tile locked there for the entire game.',
      'Establish a High-to-Low Gradient: Arrange your secondary high tiles in a descending sequence along the edge of your corner (e.g., Bottom row: 1024, 512, 256, 128). This allows you to execute clean chain-reactions.',
      'Avoid pressing the opposite direction: If your corner is Bottom-Right, NEVER press the UP arrow unless you have absolutely no other moves. Pressing UP will drag your highest tile out of its corner, allowing a "2" to spawn behind it and ruin your layout.',
      'Keep the grid active and clear: Keep combining smaller numbers in the upper rows so that you always have plenty of empty cells to maneuver and merge.'
    ],
    cheats: [
      'Corner Locking Method: Keep the bottom row fully packed with tiles so that shifting left or right does not displace your primary high-value corner tile.',
      'Undo Trick (Where available): If you make an accidental shift that threatens your high corner, focus on immediately merging the newly spawned tile laterally before it gets locked.'
    ]
  },
  {
    slug: 'how-to-play-flappy',
    gameTitle: 'Flappy Bird Clone',
    gameSlug: 'flappy-bird-clone',
    intro: 'Flappy Bird looks easy but is notorious for punishing players who lack rhythmic precision. Guide our retro pixelated bird through narrow gaps in a series of endless green pipes. Master this guide to control tap momentum and navigate high-frequency pipe sets.',
    controlsDiagram: [
      { key: 'SPACEBAR / CLICK', action: 'Flaps wings, giving the bird a short, sharp upward burst of velocity.' },
      { key: 'No Input', action: 'The bird falls rapidly under gravity, accelerating downward.' }
    ],
    steps: [
      'Find Your Flap Rhythm: Instead of frantic double-clicking, establish a calm, steady rhythm of single taps to hold a flat altitude.',
      'Master the Parabolic Drop: The bird falls in an accelerating arc. Learn to let the bird fall freely and execute a single flap just as it reaches the lower mouth of the pipe.',
      'Target the Lower Gap Edge: It is always safer to enter a pipe gap low and flap to gain height, rather than entering too high, as falling is faster and harder to correct than climbing.',
      'Manage Screen Latency: Ensure your cursor is focused inside the active canvas area. Play in a quiet, distraction-free environment to sync your physical taps with the on-screen physical frames.',
      'Stay Calm and Resilient: Panic leads to over-flapping, which causes you to crash into pipe ceilings. Keep a steady eye on the incoming horizontal spaces.'
    ],
    cheats: [
      'The "Flat-Glide" rhythm: To hold a perfect horizontal altitude, count exactly 0.4 seconds between gentle taps.',
      'Focus on the pipe bases: Aligning your visual focus with the bottom pipes helps you gauge jump timing much more accurately than looking at the top pipes.'
    ]
  },
  {
    slug: 'how-to-play-tilematch',
    gameTitle: 'Tile Match Puzzle',
    gameSlug: 'tile-match-puzzle',
    intro: 'Tile Match Puzzle combines the matching logic of Mahjong with speed-run mechanics. Clear the grid of cards by selecting identical pairs. With our strategic guide, learn visual scanning techniques and memory patterns to clear boards in record time.',
    controlsDiagram: [
      { key: 'MOUSE CLICK / TAP', action: 'Reveals a hidden card tile. Select two identical cards to eliminate them.' }
    ],
    steps: [
      'Scan the Corners First: When a new layout loads, quickly scan the outer columns and corners. It is always easier to match external cards to clear layout paths.',
      'Group by Icon Categories: Focus on matching cards that share high visual contrast first (e.g., bright purple vs dark blue) to make scanning less demanding.',
      'Maintain a Mental Memory Map: When you reveal a card but fail to find its partner immediately, whisper its location (e.g., "Top-Left console") to lock its spatial coordinates in your memory.',
      'Clear Multi-Layer Stacks Early: In stacked grid modes, prioritize matching tiles that sit on top of other hidden cards to reveal new matching opportunities as soon as possible.',
      'Pace Yourself: Rushing without thinking leads to clicking mistakes, which adds brief penalty freezes. Calm, methodical clicks are always faster than hyperactive guessing.'
    ],
    cheats: [
      'The Quadrant Scan: Divide the board into four equal quadrants and clear one quadrant fully before moving to the next to keep visual search spaces small.',
      'Color coding cues: Focus purely on matching matching card border colors first to quickly reduce the active tile pool by half.'
    ]
  },
  {
    slug: 'how-to-play-subway-surfers',
    gameTitle: 'Subway Surfers Runner',
    gameSlug: 'subway-surfers',
    intro: 'Subway Surfers is an endless visual thrill. Dodge speeding trains, collect coins, and vault over high hurdles. This expert run guide teaches you how to perform advanced swipe cancellations and maximize your score multiplier.',
    controlsDiagram: [
      { key: 'Arrow UP / W', action: 'Jump up onto trains or over barricades.' },
      { key: 'Arrow DOWN / S', action: 'Slide under signboards and barrier rails.' },
      { key: 'Arrow LEFT / A', action: 'Dodge left into adjacent lane.' },
      { key: 'Arrow RIGHT / D', action: 'Dodge right into adjacent lane.' },
      { key: 'SPACEBAR', action: 'Summon Hoverboard for 30s crash protection.' }
    ],
    steps: [
      'Get High on Trains: Whenever possible, lane shift up onto train roofs. Running on roofs is vastly safer because there are fewer obstacles and no oncoming surprises.',
      'Master Jump Canceling: While in mid-air from a jump, you can swipe DOWN to instantly cancel the jump and slide. This is crucial for landing on a train and immediately sliding under a signboard.',
      'Deploy Hoverboards Wisely: Save your Hoverboards for highly congested sections where speed is intense. Hoverboards act as a shield, letting you survive a crash.',
      'Prioritize Coin Magnet and Jetpack: Always upgrade your Magnet and Jetpack powerups first. The Jetpack takes you to the sky where you can collect hundreds of coins with zero risk.',
      'Keep Your Multiplier Maxed: Complete active mission sets to permanently increase your score multiplier up to 30x, enabling you to secure millions of points per run.'
    ],
    cheats: [
      'Swipe-Canceling: Jump, then swipe down immediately. This cuts your jump arc in half and allows you to land safely on small targets.',
      'Double-tap Hoverboard: Always double tap spacebar to get a hoverboard ready if you hear the train speed whistle and feel overwhelmed by incoming traffic.'
    ]
  }
];

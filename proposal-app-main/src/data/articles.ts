export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  exampleBox?: {
    label: string;
    text: string;
  };
}

export interface GuideArticle {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  readingTime: string;
  publishedDate: string;
  isoDate: string;
  summary: string;
  intro: string[];
  sections: ArticleSection[];
  takeaway: string;
}

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: 'creative-ways-to-propose',
    title: 'Creative Ways to Propose to Someone You Love',
    metaDescription:
      'Practical, thoughtful proposal ideas tailored to your shared memories—from quiet everyday rituals to playful digital reveals and scenic walks.',
    category: 'Proposal Ideas',
    readingTime: '6 min read',
    publishedDate: 'December 2026',
    isoDate: '2026-12-10',
    summary:
      'How to plan a proposal that reflects your actual relationship rather than a generic script, with concrete ideas for private, playful, and everyday moments.',
    intro: [
      'The most memorable proposals rarely depend on expensive venues or theatrical production. What stays with someone years later is the feeling that the moment was built specifically for them—referencing an inside joke, a favorite quiet spot, or a routine you already share.',
      'Whether you are asking someone to be your Valentine, making your relationship official, or planning a milestone commitment, creativity works best when it removes pressure and centers genuine attention. Below are grounded ways to plan a moment that feels natural, personal, and unmistakably yours.',
    ],
    sections: [
      {
        heading: '1. Turn an Ordinary Routine Into the Reveal',
        paragraphs: [
          'Surprise works best when the other person has no reason to expect it. If you always grab Saturday morning coffee together, cook dinner on Friday nights, or walk the same neighborhood trail, folding your question into that existing ritual keeps nerves low and makes the contrast unforgettable.',
          'For example, you can set a small envelope beside their morning mug or send a personalized digital card right before sitting down together. Because the setting already feels safe and familiar, their reaction is completely unhurried.',
        ],
        bullets: [
          'Morning coffee note: Leave a handwritten card—or text a private HeartNote link—alongside their favorite breakfast.',
          'Playlist transition: Queue three songs that mark different chapters of your time together, then ask the question when the fourth track starts.',
          'Book or photo bookmark: Tuck a note inside a novel they are reading or on the last page of a small printed photo album.',
        ],
      },
      {
        heading: '2. Build a Short Trail of Shared Memories',
        paragraphs: [
          'Instead of focusing everything on one sudden sentence, you can give the moment a gentle arc. Pick three small places or memories that matter to both of you—where you first met, the cafe where you talked for hours, or a bench overlooking a favorite street.',
          'At each stop, share one specific detail you still remember from that day. By the time you reach the final stop and ask your question, the buildup already feels emotional and earned without needing a crowd watching.',
        ],
        exampleBox: {
          label: 'Simple 3-Stop Walk Outline',
          text: 'Stop 1: Revisit where you first met and share what you first noticed about them. Stop 2: Grab a treat from a place you both love. Stop 3: Find a quiet bench or scenic corner, hand them a short letter or digital card, and ask the question.',
        },
      },
      {
        heading: '3. Combine a Playful Digital Prelude With an In-Person Moment',
        paragraphs: [
          'Not every gesture has to be purely physical or purely online. Many couples enjoy pairing a lighthearted digital card—where the "No" button playfully dodges or a special song unlocks after clicking "Yes"—with a real-world follow-up plan waiting right afterward.',
          'When you are sitting across the table or waiting outside their door, sending a link lets them smile through the interactive reveal first, read your private letter, and then look up to see you ready to celebrate.',
        ],
      },
      {
        heading: '4. Match the Privacy Level to Their Personality',
        paragraphs: [
          'Before choosing a location or format, ask one simple question: would your partner feel delighted or self-conscious if strangers started clapping? An extrovert who loves celebrations might enjoy friends joining afterward for dinner, while a more private person almost always prefers a quiet room, a late-evening walk, or a private message they can absorb at their own pace.',
          'If you want friends or family involved, a great compromise is proposing privately first and meeting everyone an hour later for dessert or a toast. That way, you protect the intimacy of the answer while still celebrating together.',
        ],
      },
      {
        heading: '5. Common Mistakes That Quietly Drain the Moment',
        paragraphs: [
          'Even heartfelt plans can stumble if logistics overshadow connection. Keep your plan resilient to weather, traffic, and timing hiccups so you are present instead of stressed.',
        ],
        bullets: [
          'Over-scheduling the day: Leave breathing room before and after the reveal so neither of you feels rushed to make a reservation.',
          'Skipping a backup plan: If your idea depends on sunset or dry weather, pick an indoor fallback you both genuinely like.',
          'Borrowing someone else’s script: One honest sentence about why you appreciate them beats a memorized speech.',
        ],
      },
    ],
    takeaway:
      'A creative proposal is simply an ordinary moment given deliberate care. Start with what your partner already loves, keep the setting comfortable for their personality, and make sure the words you share sound like you.',
  },
  {
    slug: 'how-to-create-online-proposal',
    title: 'How to Create a Memorable Online Proposal',
    metaDescription:
      'Step-by-step advice for crafting a personal online proposal with thoughtful wording, a meaningful song, private letters, and a clean reveal.',
    category: 'Digital Gestures',
    readingTime: '6 min read',
    publishedDate: 'December 2026',
    isoDate: '2026-12-10',
    summary:
      'How to turn a simple shareable link into a warm, intentional experience—covering tone, music pairing, preview checks, and real-world follow-through.',
    intro: [
      'Sending a question over a link can either feel rushed—like a forwarded meme—or deeply personal, like opening a hand-addressed envelope. The difference comes down to the details you choose before hitting send.',
      'Online proposal tools work best when every field carries real intention: a greeting that uses their name naturally, a question pitched to your relationship, a song that brings back a real memory, and a written note waiting on the other side.',
    ],
    sections: [
      {
        heading: '1. Set the Tone With Your Greeting and Question',
        paragraphs: [
          'The first two lines set expectations within seconds. If your relationship thrives on banter, a playful greeting and teasing button labels immediately make them grin. If the moment is meant to feel tender and sincere, keep the wording clean, warm, and free of clutter.',
          'Avoid packing three paragraphs into the main question prompt. Short, clear questions read effortlessly on a phone screen and let the surprise breathe.',
        ],
        exampleBox: {
          label: 'Tone Comparison',
          text: 'Playful: "Hey Maya — quick official question before Friday night: Will you be my Valentine?" · Sincere: "Dear Maya, every week with you feels brighter. Will you be mine?"',
        },
      },
      {
        heading: '2. Pair a Song That Actually Means Something to Both of You',
        paragraphs: [
          'Music turns a static screen into an emotional atmosphere. Instead of picking whatever track is currently trending, choose a song tied to a specific shared memory—a road-trip chorus you always sing badly together, the track playing during your first long drive, or an artist they introduced you to.',
          'When using a YouTube link in HeartNote, the song remains hidden until after your recipient clicks YES, turning the audio into a second surprise rather than giving the mood away too early.',
        ],
      },
      {
        heading: '3. Write a Post-YES Letter Worth Keeping',
        paragraphs: [
          'Interactive animations get an instant smile, but the written letter is what someone screenshots and rereads weeks later. Use the private letter space to say the thing you might rush past out loud.',
          'Mention one specific habit of theirs you admire, a memory from recent months that stuck with you, and what you are looking forward to next together. Even four or five genuine sentences feel vastly more personal than a generic romantic quote.',
        ],
      },
      {
        heading: '4. Always Preview Before Sending the Link',
        paragraphs: [
          'Typos happen quickly when typing on a phone, and song URLs occasionally copy with extra tracking parameters or broken characters. Use Preview Mode before sharing your link so you can read the card the exact way your recipient will see it.',
        ],
        bullets: [
          'Check spelling on both names and the greeting line.',
          'Confirm the question fits cleanly on mobile without awkward line breaks.',
          'Verify your YouTube song link shows as valid and opens the right track.',
          'Send the link at a moment when they are likely off work or relaxed—not in the middle of a busy meeting.',
        ],
      },
      {
        heading: '5. Bridge the Screen Back to Real Life',
        paragraphs: [
          'A digital proposal shines brightest when it connects back to your real plans. Right after they respond—or inside your post-YES letter—include what comes next: "I already booked our table for 7:30 PM on Saturday" or "Meet me at the park entrance after work."',
          'You can also save the keepsake receipt or read their reply envelope privately on your creator page so both of you have something to look back on.',
        ],
      },
    ],
    takeaway:
      'An online proposal feels memorable when every element—wording, song, letter, and timing—is chosen with one specific person in mind. Keep the question crisp, put your heart into the letter, and follow up in real life.',
  },
  {
    slug: 'long-distance-proposal-ideas',
    title: 'Romantic Proposal Ideas for Long-Distance Relationships',
    metaDescription:
      'Meaningful proposal ideas for long-distance couples across time zones, including live video reveals, local deliveries, and keepsake rituals.',
    category: 'Long Distance',
    readingTime: '7 min read',
    publishedDate: 'December 2026',
    isoDate: '2026-12-10',
    summary:
      'How to bridge miles and time zones with proposals that feel close, coordinated, and emotionally present—even when you are on two separate screens.',
    intro: [
      'When you are separated by cities, borders, or time zones, big relationship moments take extra coordination. You cannot simply hand someone a bouquet across the dinner table—but distance does not make a proposal less romantic.',
      'In fact, long-distance couples often appreciate thoughtful preparation even more because it proves you are actively closing the emotional gap. These ideas are built around video calls, synchronized timing, and tangible keepsakes.',
    ],
    sections: [
      {
        heading: '1. The Synchronized Video-Call Link Reveal',
        paragraphs: [
          'Schedule a relaxed video call when neither of you has to rush off for work or sleep. Once you are settled in—maybe both holding a cup of tea or dinner from your favorite local spots—tell them you made something small and drop your private proposal link into the chat.',
          'Staying on camera while they open the card lets you watch their genuine smile, laugh together if the "No" button dodges their cursor, and share the exact second the celebration screen and song appear.',
        ],
      },
      {
        heading: '2. Pair a Local Delivery With a Digital Card',
        paragraphs: [
          'Combining something physical in their hands with an interactive digital message bridges both worlds. Arrange for a bakery near them to deliver pastries, flowers, or their favorite takeout on a specific afternoon, with a tiny tag that says: "Check your messages before taking a bite."',
          'As soon as the delivery arrives, send the link so they open your personal letter and song while enjoying something tangible right in front of them.',
        ],
        bullets: [
          'Check local delivery windows early so the surprise does not arrive while they are out running errands.',
          'Ask a trusted friend or roommate in their city to receive the package if timing is tricky.',
          'Keep the card attached to the gift short so your digital letter carries the full message.',
        ],
      },
      {
        heading: '3. Build Around Your Time-Zone Overlap',
        paragraphs: [
          'If you live several hours apart, lean into the quirk of your clocks rather than fighting it. You might send a link scheduled for their morning alarm alongside a short voice note recorded the night before, or plan a "shared sunset" where the earlier partner films a two-minute walk and sends the card right before bed.',
          'Small rituals like acknowledging "my midnight, your 6 PM" remind your partner that you think in their timezone as naturally as your own.',
        ],
      },
      {
        heading: '4. Create a Shared Countdown Ritual for Your Next Visit',
        paragraphs: [
          'For many long-distance couples, the hardest part of any milestone is hanging up afterward. Give the moment forward momentum by tying your question to the next time you will be in the same place.',
          'Inside your post-YES letter, list three ordinary things you want to do together on your next visit—cooking breakfast, grocery shopping, or driving with no destination—so the celebration points straight toward your reunion.',
        ],
        exampleBox: {
          label: 'Example Reunion Note',
          text: '"Say yes to being my Valentine from 1,400 miles away—and next month, I am taking you to get midnight tacos the minute my flight lands."',
        },
      },
      {
        heading: '5. Keep Audio Simple and Save the Keepsake',
        paragraphs: [
          'Video calls can lag if both devices play music over speakers at the same time. If you include a YouTube song in your proposal, ask them to wear headphones or mute the call briefly while they listen and read your letter, then unmute to talk.',
          'Afterward, download the keepsake receipt or save their sealed reply letter so you both have a memento from that call.',
        ],
      },
    ],
    takeaway:
      'Distance changes the logistics of a proposal, not its sincerity. When you coordinate timing, add a thoughtful physical or audio detail, and stay present on camera, miles feel much smaller.',
  },
  {
    slug: 'how-to-write-personal-proposal-message',
    title: 'How to Write a Personal Proposal Message',
    metaDescription:
      'A clear writing framework and real message examples to help you write a sincere, personal proposal note without sounding cliché.',
    category: 'Writing Guide',
    readingTime: '6 min read',
    publishedDate: 'December 2026',
    isoDate: '2026-12-10',
    summary:
      'How to move past stiff clichés and write a proposal greeting, question, and love letter that genuinely sounds like your voice.',
    intro: [
      'Staring at a blank text box often makes people reach for borrowed quotes that sound like they came off a greeting card rack. Yet your partner does not want polished poetry from a stranger—they want to recognize you in the sentences.',
      'Good romantic writing is specific, unforced, and concrete. You only need a simple structure to turn scattered feelings into a message they will want to read more than once.',
    ],
    sections: [
      {
        heading: '1. Follow a Simple Four-Part Structure',
        paragraphs: [
          'Whether you are writing three lines on a proposal card or a longer post-YES letter, four small beats cover everything you need without rambling:',
        ],
        bullets: [
          '1. Ground it in a real memory: Start with one specific moment, habit, or recent day that made you smile.',
          '2. Name what you appreciate: Mention how they make ordinary days feel—calm, funny, brave, or warm.',
          '3. Ask clearly: State your question directly without hiding behind vague jokes.',
          '4. Look forward: Share one small thing you are excited to do together next.',
        ],
      },
      {
        heading: '2. Replace Vague Adjectives With Concrete Details',
        paragraphs: [
          'Phrases like "you are amazing in every way" feel polite but forgettable because they could apply to anyone. Swap broad praise for one detail only the two of you share: the way they still text you when they spot a dog on the street, how they saved the last dumpling for you, or how they stayed up to help you prepare for an interview.',
          'One concrete observation carries more emotional weight than five generic compliments.',
        ],
      },
      {
        heading: '3. Examples for Different Relationship Styles',
        paragraphs: [
          'Use these examples as starting points and swap in your own memories and phrasing:',
        ],
        exampleBox: {
          label: 'Playful & Lighthearted',
          text: '"Dear Priya, after six months of stealing my hoodies and somehow winning every trivia round, I have one formal request left. Will you be my Valentine? (Fair warning: the NO button has commitment issues.)"',
        },
      },
      {
        heading: '4. Two More Message Styles: Sincere and Longtime Partner',
        paragraphs: [
          'If your relationship is newer or naturally quiet, keep the tone calm and honest: "Dear Sam, I always look forward to our Thursday walks more than the rest of my week put together. Thank you for making everything feel easy and real. Will you be mine?"',
          'For a longtime partner, acknowledge the history you have already built: "Even after three years, watching you laugh over coffee still makes my morning. I do not want to take a single ordinary week with you for granted—happy early anniversary, and will you still be my date this Friday?"',
        ],
      },
      {
        heading: '5. Quick Self-Edit Checklist Before You Send',
        paragraphs: [
          'Read your message aloud once before finalizing. Whenever a phrase sounds stiff or overly formal, rewrite it the way you actually speak when you two are relaxed.',
        ],
        bullets: [
          'Did I spell their name and nicknames right?',
          'Is there at least one detail specific to us?',
          'Does the message end on a clear question or warm invitation?',
          'Would I actually say these words out loud to them?',
        ],
      },
    ],
    takeaway:
      'You do not have to be a poet to write a moving proposal message. One honest memory, one specific reason you appreciate them, and your natural voice are more than enough.',
  },
  {
    slug: 'creative-birthday-and-anniversary-surprise-ideas',
    title: 'Creative Birthday and Anniversary Surprise Ideas',
    metaDescription:
      'Thoughtful, budget-friendly birthday and anniversary surprise ideas—from custom question cards and memory letters to recreated first dates.',
    category: 'Celebrations',
    readingTime: '6 min read',
    publishedDate: 'December 2026',
    isoDate: '2026-12-10',
    summary:
      'How to adapt interactive question cards, memory letters, and thoughtful small rituals for birthdays, dating anniversaries, and milestone dates.',
    intro: [
      'Interactive cards and love letters are not reserved solely for Valentine’s Day. Because HeartNote lets you customize the greeting, question, button labels, song, and private letter, the same format works naturally for birthdays, anniversaries, and "just because" milestones.',
      'Great birthday and anniversary surprises focus on attention rather than budget. Here are practical ideas you can assemble in an evening that feel remarkably thoughtful.',
    ],
    sections: [
      {
        heading: '1. Customize an Interactive Card for Any Milestone',
        paragraphs: [
          'Instead of sticking to default Valentine phrasing, rewrite the card around the occasion. For a birthday, your question might be: "Ready to unlock your birthday surprise plan?" with YES labeled "Show me! 🎉" and NO labeled "Make me guess".',
          'For an anniversary, try turning the card into a playful check-in: "One whole year together—ready for year two?" followed by a personal letter reflecting on your favorite moments from the past twelve months.',
        ],
      },
      {
        heading: '2. Recreate Your First Date With a Modern Twist',
        paragraphs: [
          'Nostalgia is one of the easiest ways to make an anniversary feel special. Visit the same taco stand, coffee shop, or park bench from your first hangout—or cook the exact meal you ordered the night you first stayed in together.',
          'Before heading out, send a digital card with the song you both listened to back then, turning the evening into a gentle tribute to how far you have come.',
        ],
      },
      {
        heading: '3. The "Morning-to-Evening" Mini Surprise Trail',
        paragraphs: [
          'Instead of giving one single gift at dinner, spread three small gestures across the day so they feel celebrated from morning until night:',
        ],
        bullets: [
          'Morning: Send a short digital card with a birthday or anniversary letter while they wake up.',
          'Afternoon: Drop off—or deliver—their favorite snack or iced drink with no strings attached.',
          'Evening: Share a home-cooked meal, board game night, or quiet walk without phones on the table.',
        ],
      },
      {
        heading: '4. Write a "10 Small Things From This Year" Letter',
        paragraphs: [
          'Memory fades faster than we expect. One of the kindest anniversary or birthday gifts is simply noticing small things your partner assumed nobody remembered—the weekend you got caught in the rain, the dish they nailed on the first try, or a funny quote you wrote down in your notes app.',
          'Formatting your letter as ten short numbered memories makes it effortless to read and deeply comforting to keep.',
        ],
        exampleBox: {
          label: 'Anniversary Prompt Starter',
          text: '"Happy 2 years, Jordan! Three things from this year I never want to forget: 1) Our chaotic midnight pancake experiment, 2) How calm you stayed when our train got canceled, 3) Every Sunday walk to the corner bakery."',
        },
      },
      {
        heading: '5. End With an Experience Instead of Clutter',
        paragraphs: [
          'If your partner already has enough mugs and gadgets, use your surprise card to reveal an experience you planned together: tickets to a local comedy show, a pottery class, a weekend picnic kit, or simply a screen-free Saturday planned entirely around their favorite activities.',
        ],
      },
    ],
    takeaway:
      'Birthdays and anniversaries feel unforgettable when they prove you were paying attention all year. Pair a personalized digital reveal with a specific memory letter and an unhurried plan together.',
  },
  {
    slug: 'thoughtful-date-night-ideas-at-home',
    title: 'Thoughtful Date Night Ideas You Can Plan at Home',
    metaDescription:
      'Relaxed, budget-friendly date night ideas at home—from themed tasting dinners and blind music nights to handwritten memory games.',
    category: 'Date Ideas',
    readingTime: '6 min read',
    publishedDate: 'December 2026',
    isoDate: '2026-12-10',
    summary:
      'How to turn an ordinary evening on the couch into an intentional, memorable date without spending heavily or fighting weekend restaurant crowds.',
    intro: [
      'Staying in gets a bad reputation only when it defaults to scrolling on separate phones while a random show plays in the background. With thirty minutes of light planning, a home date can feel warmer, funnier, and far more relaxing than an overpriced noisy restaurant.',
      'The secret is setting a clear boundary around the evening—clearing the table, changing the lighting, picking a playful theme, and giving each other your full attention.',
    ],
    sections: [
      {
        heading: '1. Host a Mini Tasting Menu in Your Kitchen',
        paragraphs: [
          'Instead of one heavy dinner, build a three-item tasting board around something easy and fun. That could be three kinds of homemade tacos, a side-by-side comparison of bakery pastries, or a homemade mocktail and appetizer flight.',
          'Give each dish a silly printed or handwritten name tied to a memory you share, and rate each round together on paper.',
        ],
      },
      {
        heading: '2. Run a "Songs That Defined Our Year" Listening Session',
        paragraphs: [
          'Each partner secretly picks five songs—one from childhood, one that reminds them of the other person, one guilty pleasure, one road-trip anthem, and one track for the year ahead. Take turns playing each song and explaining the story behind it before skipping to the next.',
          'To open the night, send a HeartNote invitation card asking "Ready for tonight’s private DJ session?" with your opening track queued inside Gift 1.',
        ],
      },
      {
        heading: '3. Try a Living-Room Dessert Picnic',
        paragraphs: [
          'Spread a blanket on the living-room floor, dim the overhead lights, light two candles or string fairy lights, and serve strawberries, warm cookies, or takeout dessert in the center.',
          'Changing where you sit in your own apartment immediately signals to your brain that the evening is not a regular Tuesday night.',
        ],
        bullets: [
          'Put both phones in another room on silent for 90 minutes.',
          'Play a calm acoustic or jazz playlist in the background.',
          'Keep cleanup minimal by prepping snacks beforehand.',
        ],
      },
      {
        heading: '4. Play a "Memory Map" Conversation Game',
        paragraphs: [
          'Grab a blank sheet of paper and sketch a rough map of places that matter to your relationship—even if they are just neighborhood blocks, favorite food spots, or cities you visited together. Pick spots on the map and tell one story neither of you has talked about in a while.',
        ],
        exampleBox: {
          label: 'Easy Starter Prompts',
          text: '"What was your honest first impression of me at that cafe?" · "Which ordinary weekend together would you happily repeat word for word?"',
        },
      },
    ],
    takeaway:
      'Great at-home dates are built on intention, not expense. Clear away screens, pick one simple activity that sparks conversation, and treat your living room like a place worth dressing the evening up for.',
  },
  {
    slug: 'how-to-write-a-love-letter-that-feels-natural',
    title: 'How to Write a Love Letter That Feels Natural and Sincere',
    metaDescription:
      'Learn how to write a heartfelt love letter without sounding dramatic or awkward—complete with real prompts and pacing tips.',
    category: 'Writing Guide',
    readingTime: '6 min read',
    publishedDate: 'December 2026',
    isoDate: '2026-12-10',
    summary:
      'Practical advice for writing a sincere love letter that sounds like you—whether you are writing a 150-word digital note or a full stationery page.',
    intro: [
      'Many people avoid writing love letters because they assume a good letter requires sweeping metaphors or dramatic promises. In reality, letters feel awkward only when you try to sound like someone else.',
      'The letters people tuck into drawers or screenshot in HeartNote are almost always quiet, specific, and grounded in everyday affection. Here is how to write one comfortably in fifteen minutes.',
    ],
    sections: [
      {
        heading: '1. Start With a Specific Time Stamp',
        paragraphs: [
          'Opening with "I love you so much" can feel heavy if you do not know where to go next. Instead, open with an ordinary scene: "I am writing this while waiting for my coffee to cool after our walk this morning" or "Ever since Sunday night when we laughed in the kitchen for twenty minutes, I wanted to put something into words."',
          'A concrete starting scene relaxes your tone and immediately pulls the reader in.',
        ],
      },
      {
        heading: '2. Name Three Things You Usually Keep in Your Head',
        paragraphs: [
          'Every day, we notice small admirable things about the people we love and forget to say them out loud. Jot down three quick observations before drafting:',
        ],
        bullets: [
          'A small habit of theirs that always softens your day.',
          'A moment when they handled something difficult with grace or humor.',
          'One way your life feels steadier, lighter, or happier with them around.',
        ],
      },
      {
        heading: '3. Keep Sentences Conversational and Uncluttered',
        paragraphs: [
          'If you would never say "my heart overflows with endless devotion" across the breakfast table, do not type it in a letter. Write "I genuinely feel lucky every time I get to end my day talking to you" instead. Honest, everyday language feels ten times more intimate than theatrical phrasing.',
        ],
        exampleBox: {
          label: 'Natural Closing Example',
          text: '"Thank you for being the easiest person in the world to sit next to—even when neither of us says a word. I cannot wait for everything we get to do next together."',
        },
      },
      {
        heading: '4. Give Yourself Permission to Keep It Short',
        paragraphs: [
          'A thoughtful 120-word letter beats a rambling four-page draft that repeats itself. Once you have shared one vivid memory, named why they matter to you, and closed warmly, stop right there while the feeling is sharp.',
        ],
      },
    ],
    takeaway:
      'A natural love letter simply captures out loud what you already appreciate quietly. Anchor it in real moments, speak in your own voice, and finish cleanly.',
  },
  {
    slug: 'first-date-and-asking-someone-out-tips',
    title: 'Low-Pressure Ways to Ask Someone Out Without Making It Awkward',
    metaDescription:
      'Practical tips for asking someone on a first date or making plans official while keeping things clear, respectful, and comfortable.',
    category: 'Dating Advice',
    readingTime: '5 min read',
    publishedDate: 'December 2026',
    isoDate: '2026-12-10',
    summary:
      'How to express clear interest, suggest a concrete plan, and give the other person zero-pressure room to respond honestly.',
    intro: [
      'Asking someone out often feels nerve-wracking because nobody wants to put a friend or crush in an uncomfortable spot. Yet vague hints like "we should hang out sometime" usually leave both people guessing.',
      'The most considerate way to ask someone out combines clarity with low pressure: be upfront about your interest, propose a simple specific activity, and make it easy for them to answer honestly.',
    ],
    sections: [
      {
        heading: '1. Suggest Something Specific, Short, and Casual',
        paragraphs: [
          'First invitations feel much lighter when they have a natural start and end. Asking someone to grab Saturday morning coffee, walk through a neighborhood market, or try a new bakery is far easier to say yes to than an open-ended formal dinner.',
          'A specific suggestion also shows you put real thought into the invitation rather than tossing out a generic text.',
        ],
      },
      {
        heading: '2. Keep Humor Gentle and Respectful',
        paragraphs: [
          'If you use a playful interactive card like HeartNote to ask someone out, customize the wording so it feels light and considerate rather than pushy. Remember that after a few playful dodges, a gentle option or clear conversation matters—and your real message should always leave them comfortable.',
        ],
        exampleBox: {
          label: 'Low-Pressure Invitation Text',
          text: '"Hey Alex, I’ve really enjoyed talking with you this week—want to grab coffee or boba together this Saturday afternoon? No pressure at all if your weekend is packed!"',
        },
      },
      {
        heading: '3. Give Them a Graceful Exit',
        paragraphs: [
          'Adding "no worries if you’re busy or not up for it" removes social awkwardness immediately. Ironically, giving someone complete freedom to say no makes people feel far safer saying yes because they know there will be no weirdness either way.',
        ],
        bullets: [
          'Ask when neither of you is rushed or around a large group.',
          'Avoid asking multiple times if they pass without suggesting another day.',
          'If they suggest a different day, follow through promptly with a time and place.',
        ],
      },
    ],
    takeaway:
      'Confidence and kindness look the same when asking someone out: state what you would enjoy doing together, keep the plan simple, and respect their answer with warmth.',
  },
  {
    slug: 'meaningful-songs-for-romantic-surprises',
    title: 'How to Choose the Right Song for a Proposal or Anniversary Surprise',
    metaDescription:
      'Tips for selecting a meaningful song for a proposal link, celebration playlist, or anniversary card without falling into awkward lyric traps.',
    category: 'Music & Mood',
    readingTime: '5 min read',
    publishedDate: 'December 2026',
    isoDate: '2026-12-10',
    summary:
      'How to match tempo, lyrics, and personal memories when picking a song reveal for an interactive card or celebration moment.',
    intro: [
      'Music shapes the emotional memory of a moment faster than almost anything else. When you attach a song to a HeartNote reveal or queue up a playlist for an anniversary evening, the right track instantly sets the atmosphere.',
      'Still, picking a song blindly from a generic "Top Love Songs" chart can backfire if the lyrics are actually about heartbreak or the tempo feels jarring. Here is how to choose one that fits naturally.',
    ],
    sections: [
      {
        heading: '1. Prioritize Shared History Over Chart Popularity',
        paragraphs: [
          'A slightly goofy song you sang badly during a late-night drive will always hit harder than a viral ballad neither of you listens to. Think back to concert videos you watched together, tracks from your partner’s favorite album, or songs playing during a memorable trip.',
        ],
      },
      {
        heading: '2. Read the Full Lyrics Before You Pick',
        paragraphs: [
          'Surprisingly many famous romantic-sounding songs are actually breakup tracks or bittersweet warnings disguised behind warm melodies. Take sixty seconds to read the second verse and bridge before embedding a track in a proposal surprise.',
        ],
        bullets: [
          'Check the chorus and second verse for breakup or regret themes.',
          'Consider acoustic or stripped-back versions if the original production is very loud.',
          'When in doubt, a warm instrumental or lo-fi piano piece never clashes with reading a heartfelt letter.',
        ],
      },
      {
        heading: '3. Match Energy to the Moment',
        paragraphs: [
          'Think about how your partner will experience the reveal. If they are opening your card while reading a quiet personal letter, mellow acoustic, indie folk, or soft R&B lets them read comfortably without feeling rushed. If your proposal is playful and celebratory, an upbeat feel-good track amplifies the grin.',
        ],
        exampleBox: {
          label: 'Song Pairing Rule of Thumb',
          text: 'Quiet evening or heartfelt letter -> warm acoustic or mellow indie track. Playful invitation or birthday celebration -> upbeat, joyful favorite you both dance to in the kitchen.',
        },
      },
    ],
    takeaway:
      'The best song for a surprise is one your partner immediately recognizes as "ours." Double-check the lyrics, match the energy to the setting, and let the melody carry the memory.',
  },
  {
    slug: 'small-everyday-gestures-that-strengthen-relationships',
    title: 'Small Everyday Gestures That Mean More Than Grand Displays',
    metaDescription:
      'Why small, consistent romantic gestures—like thoughtful notes, remembering preferences, and unhurried check-ins—build deeper trust than big events.',
    category: 'Relationships',
    readingTime: '6 min read',
    publishedDate: 'December 2026',
    isoDate: '2026-12-10',
    summary:
      'Practical everyday habits that show care all year round, helping partners feel seen without waiting for Valentine’s Day or birthdays.',
    intro: [
      'Holidays and anniversaries give us an excuse to celebrate, but relationship closeness is rarely built on two calendar dates a year. Most people feel most loved through quiet consistency—small reminders that their partner notices how their week is going.',
      'You do not need elaborate gifts to keep warmth alive. Small, repeatable gestures take minutes and leave a lasting sense of safety and affection.',
    ],
    sections: [
      {
        heading: '1. Remember Tiny Details Without Being Asked',
        paragraphs: [
          'Noticing how someone takes their tea, picking up their favorite snack after a long shift, or reminding yourself to text good luck ten minutes before their big presentation communicates care more clearly than grand speeches.',
          'Keeping a small private note on your phone for gift ideas, book titles they mention in passing, or favorite flowers turns casual listening into effortless thoughtfulness months later.',
        ],
      },
      {
        heading: '2. Send "Just Because" Appreciation Notes',
        paragraphs: [
          'You do not need an occasion to write three appreciative sentences. Sending a surprise lunch note, slipping a sticky note into a travel bag, or sharing a playful digital card on an ordinary Wednesday reminds your partner they are appreciated even when life gets busy.',
        ],
        bullets: [
          'Thank them for something specific they did earlier in the week.',
          'Celebrate small wins—finishing a tough project, surviving a hectic Monday, or sticking to a personal goal.',
          'Share a photo or song that reminded you of them during your commute.',
        ],
      },
      {
        heading: '3. Protect Fifteen Minutes of Undivided Attention',
        paragraphs: [
          'Sitting in the same room while scrolling different feeds rarely feels restorative. Picking even fifteen minutes after dinner to put devices face-down and catch up without multitasking makes conversations feel noticeably closer.',
        ],
      },
    ],
    takeaway:
      'Grand gestures make great photos, but small daily attentiveness builds the relationship underneath. Notice the tiny details, express appreciation early, and keep showing up on ordinary days.',
  },
  {
    slug: 'how-to-plan-a-surprise-celebration-without-stress',
    title: 'How to Plan a Surprise Celebration Without Stress or Spoilers',
    metaDescription:
      'A calm, practical checklist for planning a romantic or birthday surprise—covering decoy plans, timing buffers, and backup options.',
    category: 'Celebrations',
    readingTime: '6 min read',
    publishedDate: 'December 2026',
    isoDate: '2026-12-10',
    summary:
      'How to pull off a thoughtful proposal, birthday, or anniversary surprise smoothly without blowing the secret or stressing yourself out.',
    intro: [
      'Surprises often fall apart for one predictable reason: the planner tries to coordinate too many moving pieces on a tight clock, turning a joyful day into an anxious scramble.',
      'A calm surprise relies on simple logistics, realistic timing, and a comfortable cover story that does not require constant white lies.',
    ],
    sections: [
      {
        heading: '1. Use a True-Adjacent Decoy Plan',
        paragraphs: [
          'Elaborate fake stories unravel quickly when someone asks follow-up questions. Instead, anchor your cover plan to something normal—like "let’s grab dinner around 7 PM and take a walk beforehand"—so your partner naturally dresses comfortably and arrives on time without suspicion.',
        ],
      },
      {
        heading: '2. Build Generous Timing Buffers',
        paragraphs: [
          'Traffic, late meetings, and slow prep happen. Never schedule a surprise reveal within fifteen minutes of a strict reservation or sunset window. Give yourself at least a 45-minute cushion so if anyone runs late, the moment still feels relaxed.',
        ],
        bullets: [
          'Confirm bookings, deliveries, or links at least 24 hours ahead.',
          'Preview any digital card or song link on your own phone before the day arrives.',
          'Keep essential items (notes, keys, reservations, gift) packed in one spot the night before.',
        ],
      },
      {
        heading: '3. Keep the Circle of Secrets Small',
        paragraphs: [
          'Every extra person who knows about a surprise increases the odds of an accidental slip. If you do not need help with logistics, keep the plan between yourself and whoever directly needs to hold a door or deliver something.',
        ],
        exampleBox: {
          label: 'Day-Before Quick Audit',
          text: '1) Timing buffer checked? 2) Weather backup ready? 3) Digital card previewed and spelling verified? 4) Cover plan simple and truthful on dress code?',
        },
      },
    ],
    takeaway:
      'The smoothest surprises are the simplest ones. Pick a realistic cover plan, pad your schedule, double-check your details the day before, and enjoy the reaction alongside your partner.',
  },
];

export function getArticleBySlug(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find((article) => article.slug === slug);
}

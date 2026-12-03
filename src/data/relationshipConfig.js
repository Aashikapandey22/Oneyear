/**
 * CENTRALIZED EDITABLE RELATIONSHIP CONFIGURATION
 * Edit names, nicknames, captions, letter text, timeline dates, 10 reasons,
 * quiz questions, and board game prompts here — zero components need editing.
 */

export const RELATIONSHIP_CONFIG = {
  // Couple identity (clearly marked placeholders ready for personalization)
  couple: {
    partnerOneName: 'Her', // e.g. replace with your first name
    partnerTwoName: 'Him', // e.g. replace with his first name
    combinedTitle: 'ONLY US',
    tagline: 'Two idiots. One love story. 365 days.',
    relationshipStartDate: '2025-12-04',
    firstAnniversaryDate: '2026-12-04',
    displayStartDate: '04 DECEMBER 2025',
    displayAnniversaryDate: '04 DECEMBER 2026',
    issueLabel: 'VOL. 01 · FIRST ANNIVERSARY EDITION',
  },

  // Opening 365 Days Screen
  opening: {
    heading: '365 DAYS OF US ♡',
    subtitle: 'Our love contributions in the last year.',
    dateRange: '04 DECEMBER 2025 — 04 DECEMBER 2026',
    headlineReveal: '365 DAYS. COUNTLESS MEMORIES. ONE FAVOURITE PERSON.',
    subReveal: "AND I'D STILL CHOOSE YOU.",
    enterButton: 'ENTER OUR WORLD ♡',
    disclaimer:
      'A symbolic constellation of 365 days from 04 Dec 2025 to 03 Dec 2026 — leading to our first anniversary on 04 Dec 2026.',
  },

  // Homepage Editorial Cover
  hero: {
    badgeTop: 'HAPPY FIRST ANNIVERSARY',
    badgeDate: '04 DECEMBER 2026',
    badgeBottom: 'MADE WITH LOVE, JUST FOR YOU.',
    sideColumnText: ['Every', 'moment', 'feels a', 'little', 'brighter', 'when it’s', 'just us'],
    calendarNote: 'A little anniversary note',
    calendarSubNote: 'FROM US <3',
  },

  // Section 06: Our Story
  story: {
    heading: 'HOW IT ALL BEGAN.',
    herLabel: 'Her Story',
    herStory:
      "it's actually hilarious when i think about it — the one person i genuinely dislike is somehow the whole reason shlok and i even met. something i can easily laugh about now ended up becoming the start of our story. our very first conversation was painfully awkward because this boy didn't even know how to text properly and literally needed his bestie's help just to get through it. but once we had our first real conversation, everything just clicked — it was genuinely amazing, and i still smile thinking about how effortlessly that started it all.",
    hisLabel: 'His Story',
    hisStory:
      "this side of the page belongs to you, shlok — whenever you're ready, tell your own version of how our story began from your eyes.",
    chapters: [
      {
        id: 'how-we-met',
        title: 'How We Met',
        dateNote: '',
        body: 'The only person I hate is somehow the reason we met. Kinda funny how something I can laugh about now became the beginning of us. Never thought that person would indirectly become such an important part of my story.',
      },
      {
        id: 'first-convo',
        title: 'First Conversation',
        dateNote: '',
        body: "Our first-day conversation was honestly kinda awkward because man, you didn't even know how to text properly 😭 and of course your bestie had to help you. So, 2/10 for that attempt. But our first REAL conversation? Absolutely amazing. That's the one I remember.",
      },
      {
        id: 'first-date',
        title: 'First Date',
        dateNote: '',
        body: "McDonald's. That's what I remember first. But honestly, what I'll always remember is all the walking we did together. It wasn't about where we went; it was about getting to spend that time with you.",
      },
      {
        id: 'first-ily',
        title: "First 'I Love You'",
        dateNote: '30 Nov & 04 Dec 2025',
        body: "You said it first on 30th November 2025, and I said it back on 4th December 2025. You seemed a little desperate, not gonna lie 😭 but the kind of desperate I actually liked. And look at us now.",
      },
      {
        id: 'fav-memories',
        title: 'Favourite Memories',
        dateNote: 'Dec 2025 — Dec 2026',
        body: "All the time I've spent with you has been a happy memory, but if I had to pick one, it would be that night when you kissed me all over my face in the middle of the night. YAAA, that one's my absolute favourite. I don't think you understand how much I love that memory.",
      },
    ],
  },

  // Top Control Bar Speaker Track
  topbarSong: {
    uri: 'spotify:track:4sgYmcu4FKb1ZC6qBlxMiw',
    trackUrl: 'https://open.spotify.com/track/4sgYmcu4FKb1ZC6qBlxMiw?si=d6ef3acc047b4d62',
    embedUrl: 'https://open.spotify.com/embed/track/4sgYmcu4FKb1ZC6qBlxMiw?utm_source=generator',
  },

  // Section 08: Spotify Soundtrack (real embeds; zero guessed song metadata)
  soundtrack: {
    heading: 'IF OUR LOVE HAD A SOUNDTRACK...',
    subtitle: 'Some songs just sound like us.',
    selections: [
      {
        id: 'track-1',
        label: 'Selection 01 · Official Track',
        handwrittenNote: 'Press play on our song — Side A',
        type: 'track',
        spotifyUrl: 'https://open.spotify.com/track/0op7p4Q6gFh44KKeTaKocv',
        embedUrl: 'https://open.spotify.com/embed/track/0op7p4Q6gFh44KKeTaKocv?utm_source=generator',
        height: 152,
      },
      {
        id: 'album-1',
        label: 'Selection 02 · Official Album',
        handwrittenNote: 'The album woven through our year — Side B',
        type: 'album',
        spotifyUrl: 'https://open.spotify.com/album/6jVg0POvGYH1Pt6lISl3ok',
        embedUrl: 'https://open.spotify.com/embed/album/6jVg0POvGYH1Pt6lISl3ok?utm_source=generator',
        height: 352,
      },
    ],
  },

  // Section 09: A Letter To You
  loveLetter: {
    heading: 'A LITTLE LETTER FOR MY FAVOURITE PERSON.',
    salutation: 'hey shlok,',
    paragraphs: [
      "happy one year to us, shlok. it still feels a little crazy that a whole year has gone by and i somehow get to call you mine through all of it. i'm not even sure when you quietly became my favourite part of every single day, only that somewhere along the way, everything just started feeling softer and a lot more like home with you around.",
      "There are so many little moments with you that I don't think you realise how much they mean to me. Like the bouquet you gave me on 24th December, and then that one rose on 5th January. It's funny how something so small can stay with me for so long. And that hug we shared that day — I don't even know how to explain it. We've hugged before, but something about that one felt different. It felt so personal, so warm, and I remember getting a little emotional because I just didn't want it to end.",
      "I think that's what I love about us. It's not always the grand gestures or the big occasions. Sometimes it's a flower, a hug, a little effort, or an ordinary moment that ends up meaning more than you could imagine.",
      "i notice all of it, even when i don't say it out loud every time. i notice the little efforts you put in, the quiet reassurance you give me without even making a big deal out of it, the affection you show in a hundred small ways, and how thoughtful you are with me. more than anything, i see how genuinely you try to understand me — even on days when i barely make sense to myself — and it makes me feel so safe and so deeply loved.",
      "and i don't think i tell you enough how proud i am of you. watching you grow, work toward your dreams, and become the person you are becoming is honestly one of my favourite things to witness. i admire your heart and your strength more than words ever catch, and all i really want is to keep cheering you on, annoying you just a little, and being right there beside you for every part of your journey ahead.",
    ],
    signOff: 'always yours,',
    signature: 'ashu ♡',
    postscript: "p.s. thank you for being you — and yes, i'd still choose you every single time.",
  },

  // Section 10: 10 Reasons I Love You
  tenReasons: {
    heading: '10 REASONS WHY I LOVE YOU.',
    subtitle: 'Tap any vintage card to turn it over and read the note inside.',
    reasons: [
      {
        number: '01',
        prompt: 'The way you look at me',
        backHeading: 'You make me feel considered.',
        message:
          "I love that you never force me to talk to people I'm uncomfortable around. You understand that just because someone is there doesn't mean I have to interact with them. You respect my comfort without making it a big deal, and I notice that.",
        motif: 'heart',
      },
      {
        number: '02',
        prompt: 'Your shoulder on long rides',
        backHeading: 'You make time for me.',
        message:
          "You literally drop me till Thane every day just so we can spend those extra 40 minutes together. You could save yourself that time, but you choose to spend it with me. I don't think you realise how much those ordinary rides mean to me.",
        motif: 'train',
      },
      {
        number: '03',
        prompt: 'How you make me laugh',
        backHeading: 'You make even our teasing special.',
        message:
          "From our silly conversations to you being a little desperate when you first said I love you 😭, there's always something that makes me smile. I love how we can tease each other and turn the smallest things into something funny.",
        motif: 'sparkle',
      },
      {
        number: '04',
        prompt: 'Little thoughtful habits',
        backHeading: 'You put effort into making me happy.',
        message:
          "The birthday countdown, the entire Q&A you made to figure out the perfect gift, all the thought you put into it. You didn't just want to give me something; you wanted it to be something I'd love. And I love that you care enough to try that hard.",
        motif: 'coffee',
      },
      {
        number: '05',
        prompt: 'Holding my hand',
        backHeading: 'You look after me without making a fuss.',
        message:
          "The way you hold my hand so I don't fall. It's such a tiny thing, but I notice it every time. I love how even in the middle of an ordinary moment, you find these little ways to look out for me.",
        motif: 'hands',
      },
      {
        number: '06',
        prompt: 'Your patience with me',
        backHeading: 'You try to understand me.',
        message:
          "I know I don't always know how to explain what's going on in my head. But you try to understand, even when my feelings are complicated. And when I cry, you hold me instead of making me feel silly for it. That means so much to me.",
        motif: 'moon',
      },
      {
        number: '07',
        prompt: 'Our shared silliness',
        backHeading: 'You let me be completely myself.',
        message:
          "I can be cringe, dramatic, childish and ridiculously unserious around you, and I don't feel like I have to tone any of it down. I love that I get to be this version of myself with you. Also, our fish-in-the-pond jokes deserve their own award 😭",
        motif: 'camera',
      },
      {
        number: '08',
        prompt: 'Your voice & warmth',
        backHeading: 'Your hugs feel like home.',
        message:
          "Especially that hug on 5th January. We've hugged before, but something about that one felt so personal and warm. I remember getting emotional because I genuinely didn't want it to end. I still think about that hug.",
        motif: 'music',
      },
      {
        number: '09',
        prompt: 'Being genuinely yourself',
        backHeading: 'I genuinely admire you.',
        message:
          "Your intelligence, your curiosity, your ambition, how much you know and how you're always trying to discover more about yourself. I love listening to the way your mind works. There's so much about you that I admire, and I hope you never stop being curious.",
        motif: 'star',
      },
      {
        number: '10',
        prompt: 'Choosing us every day',
        backHeading: 'You make an effort to be part of my world.',
        message:
          "I love that you make an effort with my friends, try to stay connected to the people who matter to me, and respect the things that make me comfortable or uncomfortable. It makes me happy knowing that you don't just want to know me, you want to know the little world that comes with me.",
        motif: 'infinity',
      },
    ],
  },

  // Section 11: Fun Zone — Personalised Keepsake Games
  funZone: {
    heading: 'OUR LITTLE GAME WORLD',
    subtitle: 'Four playable keepsake games made just for Shlok & Aashi.',
    quiz: [
      {
        id: 'q1',
        question: "What was our first proper date remembered for, apart from McDonald's?",
        options: [
          'All the walking we did together',
          'Watching a movie',
          'Going shopping',
          'Getting caught in the rain',
        ],
        correctIndex: 0,
        note: 'It was never about where we went — it was all the walking and time with you.',
      },
      {
        id: 'q2',
        question: 'Which date did you first say "I love you" to me?',
        options: [
          '4th December 2025',
          '30th November 2025',
          '24th December 2025',
          '5th January 2026',
        ],
        correctIndex: 1,
        note: '30th November 2025 — a little desperate, and I secretly loved it 😭',
      },
      {
        id: 'q3',
        question: 'When did I say "I love you" back?',
        options: [
          '30th November 2025',
          '5th January 2026',
          '4th December 2025',
          '24th December 2025',
        ],
        correctIndex: 2,
        note: '4th December 2025 — and look at us now ♡',
      },
      {
        id: 'q4',
        question: "Which little gesture made me especially emotional because I didn't want it to end?",
        options: [
          'Our first date',
          'That warm hug on 5th January',
          'The birthday countdown',
          'Our first photograph',
        ],
        correctIndex: 1,
        note: 'That hug on 5th January — so warm and personal I still think about it.',
      },
      {
        id: 'q5',
        question: 'What is the joke about our future that we keep coming back to?',
        options: [
          'Our little universe',
          'The only fish in my pond till my day zero',
          'Being professional food critics',
          'Having matching playlists',
        ],
        correctIndex: 1,
        note: 'The only fish in my pond till my day zero 😭',
      },
    ],
    likelyTo: [
      {
        id: 'l1',
        prompt: 'Who is more likely to turn an ordinary car ride into their favourite part of the day?',
      },
      {
        id: 'l2',
        prompt: 'Who is more likely to remember a tiny detail from a conversation months ago?',
      },
      {
        id: 'l3',
        prompt: 'Who is more likely to start laughing at the worst possible moment?',
      },
      {
        id: 'l4',
        prompt: 'Who is more likely to take 40 photos together and still pick the blurriest one as their favourite?',
      },
      {
        id: 'l5',
        prompt: "Who is more likely to get emotional after a really good hug but pretend they're fine? 😭",
      },
      {
        id: 'l6',
        prompt: 'Who is more likely to turn a completely normal conversation into a fish-in-the-pond joke?',
      },
    ],
    memoryPairs: [
      {
        id: 'mp-1',
        title: "McDonald's & Our First Date",
        sublabel: 'All that walking together',
        motif: 'coffee',
        matchNote: 'Remember this one? ♡',
      },
      {
        id: 'mp-2',
        title: 'First Proper Conversation',
        sublabel: 'When everything clicked',
        motif: 'message',
        matchNote: 'One of my favourite little moments.',
      },
      {
        id: 'mp-3',
        title: '30th November 2025',
        sublabel: 'The first "I love you"',
        motif: 'heart',
        matchNote: "A memory I'll always keep.",
      },
      {
        id: 'mp-4',
        title: '4th December 2025',
        sublabel: 'When I said it back ♡',
        motif: 'sparkles',
        matchNote: 'How did we get so lucky?',
      },
      {
        id: 'mp-5',
        title: '24th December Bouquet',
        sublabel: 'A moment I still remember',
        motif: 'flower',
        matchNote: 'Remember this one? ♡',
      },
      {
        id: 'mp-6',
        title: '5th January Hug',
        sublabel: 'Warm, personal & emotional',
        motif: 'hug',
        matchNote: "A memory I'll always keep.",
      },
      {
        id: 'mp-7',
        title: 'The Single Rose',
        sublabel: 'Small gesture, big meaning',
        motif: 'rose',
        matchNote: 'One of my favourite little moments.',
      },
      {
        id: 'mp-8',
        title: 'Our Train Moments',
        sublabel: 'Your shoulder & hand in mine',
        motif: 'train',
        matchNote: 'How did we get so lucky?',
      },
      {
        id: 'mp-9',
        title: 'Fish-in-the-Pond Joke',
        sublabel: 'Till my day zero 😭',
        motif: 'smile',
        matchNote: 'Remember this one? ♡',
      },
      {
        id: 'mp-10',
        title: 'Late-Night Memories',
        sublabel: 'Middle-of-the-night kisses',
        motif: 'moon',
        matchNote: 'One of my favourite little moments.',
      },
    ],
    secretSurprise: {
      buttonLabel: 'Unlock Secret Keepsake',
      revealedTitle: 'A Little Reward for My Favourite Person ♡',
      revealedParagraphs: [
        'Okay, first of all, look at you completing all these little games just for me. I hope you know that you were never actually competing for a prize. You already have me, which is a pretty great deal if you ask me. 😭',
        "But since you've made it this far, you're officially entitled to one very tight hug, your favourite dessert, unlimited kisses, and a lifetime subscription to being adored by me.",
        "No expiry date. No cancellation. Sorry, you're stuck with me. ♡",
      ],
      voucherText: 'VALID FOR: UNLIMITED HUGS, KISSES & DATE NIGHTS · REDEEMABLE ANYTIME',
    },
  },

  // Section 12: Our Love Journey Timeline
  timeline: {
    heading: 'Our Love Journey',
    subtitle: 'A winding road through our first year — 04 Dec 2025 to 04 Dec 2026.',
    milestones: [
      {
        id: 'm1',
        date: '04 December 2025',
        title: 'Chapter One Begins',
        description: 'The day our first-year calendar started ticking — 04 Dec 2025.',
        icon: 'heart',
        mediaId: 'media-02',
      },
      {
        id: 'm2',
        date: 'date to be added',
        title: 'First Meeting & Conversation',
        description: 'From an awkward start to a conversation that changed everything.',
        icon: 'sparkles',
        mediaId: 'media-05',
      },
      {
        id: 'm3',
        date: 'date to be added',
        title: 'Our First Date',
        description: "McDonald's, long walks together, and not wanting the time to end.",
        icon: 'coffee',
        mediaId: 'media-06',
      },
      {
        id: 'm4',
        date: 'date to be added',
        title: 'Our Candid Moments',
        description: 'Caught in little snapshots we still smile looking back at.',
        icon: 'camera',
        mediaId: 'media-04',
      },
      {
        id: 'm5',
        date: 'date to be added',
        title: 'Favourite Rides & Trips',
        description: 'Ordinary train rides, shared quiet, and sleepy shoulders.',
        icon: 'map',
        mediaId: 'media-07',
      },
      {
        id: 'm6',
        date: '04 December 2026',
        title: 'Happy First Anniversary!',
        description: '365 days down — every ordinary moment made extraordinary with you.',
        icon: 'crown',
        mediaId: 'media-01',
      },
    ],
  },

  // Section 13: Monopoly of Love — Original 16-Space Perimeter Board Game
  boardGame: {
    title: 'MONOPOLY OF LOVE',
    subtitle: 'Our Little Edition',
    centerCaption: 'Roll the dice & collect all 16 memory stamps around our year.',
    // 16 perimeter tiles ordered clockwise starting top-left corner:
    // Top row: 0,1,2,3,4 | Right col: 5,6,7 | Bottom row (R->L): 8,9,10,11,12 | Left col (B->T): 13,14,15
    spaces: [
      { id: 'sp-0', title: 'Start With Love', color: 'burgundy', icon: 'heart', tag: '04 DEC', prompt: 'Collect a warm smile & begin our year together from Day 1.' },
      { id: 'sp-1', title: 'First Date', color: 'blue', icon: 'coffee', tag: 'DATE', prompt: 'Name one detail from our very first date you still remember clearly.' },
      { id: 'sp-2', title: 'Inside Jokes', color: 'burgundy', icon: 'smile', tag: 'LAUGH', prompt: 'Say the one phrase that makes both of us lose it immediately.' },
      { id: 'sp-3', title: 'Late Night Talks', color: 'blue', icon: 'moon', tag: '2 AM', prompt: 'Share one thing you love talking to me about when the whole world is asleep.' },
      { id: 'sp-4', title: 'Movie Night', color: 'cream', icon: 'film', tag: 'CORNER', prompt: 'Pick the next movie or comfort show for our cosy night in.' },
      { id: 'sp-5', title: 'Rainy Day Walks', color: 'burgundy', icon: 'cloudRain', tag: 'WALK', prompt: 'Hold hands for 15 seconds — no phones allowed.' },
      { id: 'sp-6', title: 'Coffee Together', color: 'blue', icon: 'cup', tag: 'TREAT', prompt: 'Owe your partner their favourite drink or sweet treat next time you meet.' },
      { id: 'sp-7', title: 'Shared Dreams', color: 'burgundy', icon: 'plane', tag: 'FUTURE', prompt: 'Name one place we haven’t visited together yet that is next on our list.' },
      { id: 'sp-8', title: 'Forever Together', color: 'cream', icon: 'crown', tag: 'GOAL', prompt: 'Year One milestone! Whisper one wish for our second year together.' },
      { id: 'sp-9', title: 'Stolen Kisses', color: 'blue', icon: 'kiss', tag: 'SWEET', prompt: 'Redeem one forehead kiss or cheek kiss right this moment.' },
      { id: 'sp-10', title: 'Favourite Memories', color: 'burgundy', icon: 'camera', tag: 'MEMORY', prompt: 'Pick your favourite photo in our scrapbook and explain why it wins.' },
      { id: 'sp-11', title: 'Unexpected Surprises', color: 'blue', icon: 'gift', tag: 'BONUS', prompt: 'Bonus card! You earn +20 Love Points and an extra turn of affection.' },
      { id: 'sp-12', title: 'Comfort Hug', color: 'cream', icon: 'hug', tag: 'CORNER', prompt: 'A long 10-second hug — guaranteed to reset any stressful day.' },
      { id: 'sp-13', title: 'Love Notes', color: 'burgundy', icon: 'mail', tag: 'NOTE', prompt: 'Write a 5-word compliment for your partner in your head and say it aloud.' },
      { id: 'sp-14', title: 'Holding Hands', color: 'blue', icon: 'hands', tag: 'CLOSE', prompt: 'Interlock fingers and never skip the walk home.' },
      { id: 'sp-15', title: 'Our Soundtrack', color: 'burgundy', icon: 'music', tag: 'SONG', prompt: 'Hum three seconds of the song that reminds you of us.' },
    ],
  },

  // Section 14: Final Surprise
  finalSurprise: {
    sealPrompt: 'Tap the wax seal to unseal our final page',
    headline: 'ONE YEAR DOWN, FOREVER TO GO.',
    body:
      "Thank you for making ordinary days feel special. If I could go back and choose again, I'd still choose you. Every single time.",
    closingLine: 'I LOVE YOU. ALWAYS. ♡',
    footnote: '04 DECEMBER 2025 — 04 DECEMBER 2026 · OUR LITTLE UNIVERSE',
  },
}

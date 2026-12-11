export interface FaqItem {
  question: string;
  answer: string;
}

export const HEARTNOTE_FAQS: FaqItem[] = [
  {
    question: 'What is HeartNote and what does it cost to use?',
    answer:
      'HeartNote is a free web application for creating personalized, interactive question cards, sharing a hidden YouTube song reveal, writing a stationery love letter, and receiving a private reply and keepsake receipt. No account, password, or payment is required.',
  },
  {
    question: 'Do I or my recipient need to create an account?',
    answer:
      'No. Neither the creator nor the recipient needs to sign up or log in. HeartNote generates an anonymous browser identifier stored locally in your browser so your My Proposals dashboard remembers links you created on that device.',
  },
  {
    question: 'How does the interactive YES and NO card work?',
    answer:
      'When your recipient opens your shared /p/ link, they see your custom greeting, cute illustrated character, your question, and YES/NO buttons. Trying to click or hover over NO causes the button to playfully dodge a few times while the YES button grows slightly larger. Once they click YES, the celebration screen unlocks your optional song, personal letter, reply form, and keepsake receipt.',
  },
  {
    question: 'Can I preview my card before sending it to someone?',
    answer:
      'Yes. You can test both the question view and the YES Gifts screen directly inside Live Card Preview on the homepage, or click Preview Card (?preview=1) after generating your link. Preview Mode does not increment view counts or save test answers.',
  },
  {
    question: 'Can I use HeartNote for birthdays, anniversaries, or asking someone out?',
    answer:
      'Yes. Every text field—greeting, main question, YES/NO button labels, celebration heading, success message, song link, and letter—can be customized for anniversaries, birthdays, date-night invitations, or Valentine proposals.',
  },
  {
    question: 'How do YouTube song links work?',
    answer:
      'If you paste a standard youtube.com or youtu.be URL when creating your card, it stays hidden until your recipient clicks YES. Inside the celebration screen, Gift 1 opens the song using YouTube’s privacy-enhanced player (youtube-nocookie.com) along with a link to open it on YouTube.',
  },
  {
    question: 'Who can read the reply letter my recipient sends?',
    answer:
      'Reply notes sent through Gift 3 are stored in Cloud Firestore under your proposal’s private letter record and appear as a sealed envelope on your /creator/ details page, which you access from your browser’s My Proposals dashboard.',
  },
  {
    question: 'Do generated HeartNote links expire?',
    answer:
      'Generated links do not automatically expire after a set number of days. They remain active in Cloud Firestore so you and your recipient can revisit the keepsake until you delete the proposal from My Proposals or request removal by email.',
  },
  {
    question: 'How do I delete a proposal I created?',
    answer:
      'Open My Proposals from the navigation bar and click the trash icon on any card created from your browser. If you cleared your browser storage or lost access to your dashboard, email neerzthapa1@gmail.com with the proposal link ID and we will remove it for you.',
  },
  {
    question: 'Where do advertisements appear on HeartNote?',
    answer:
      'When enabled after AdSense approval, display advertisements are restricted exclusively to informational guide article pages under /guides/... and labeled "Advertisement". Google ads are never shown on the homepage card generator, generated /p/ proposal links, YES/NO interactions, celebration views, dashboard pages, or error screens.',
  },
];

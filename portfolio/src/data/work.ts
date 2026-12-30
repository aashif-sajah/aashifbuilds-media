import type { ImageMetadata } from 'astro';
import hlab from '../assets/work/hlab.jpg'; import star from '../assets/work/star.jpg'; import lex from '../assets/work/lexl.jpg';
import store from '../assets/work/store.jpg'; import sales from '../assets/work/sales.png'; import gosports from '../assets/work/gosports.jpg';
import sd from '../assets/work/sd.jpg'; import sf from '../assets/work/sfw.jpg';
import mHlab from '../assets/work/m-hlab.png'; import mStar from '../assets/work/m-star.png'; import mGo from '../assets/work/m-gosports.png';
import mSd from '../assets/work/m-sd.png'; import mSf from '../assets/work/m-sf.png';

export interface Work {
  slug: string; name: string; sub: string; intro: string; img?: ImageMetadata; phone?: ImageMetadata; colour?: boolean;
  /** heading, big line, smaller text */
  parts: [string, string, string?][];
  screens?: { src: ImageMetadata; alt: string; cap: string; phone?: boolean }[];
  coach: string; url?: string; urlName?: string;
}
// Only facts Aashif gave or that can be checked on the live sites. No invented problems or results.
export const works: Work[] = [
  { slug: 'my-linkedin', name: 'My own LinkedIn', sub: 'The path I use myself', intro: 'I test on myself before I ask a coach to do it.',
    parts: [
      ['Problem', 'A good post on its own gets a like, and then the person is gone.', 'They need somewhere to go next, and it has to be obvious.'],
      ['Solution', 'Every post leads to one next step.', 'The post shows I understand the problem. The profile says who I help. The message starts a conversation, and the call has a time on it.'],
      ['Decisions', 'I check what people read and drop what they skip.', 'I put out 42 posts from October to December 2026. I changed the topics and the format as I went, and my text posts did better than my single pictures.'],
    ],
    coach: "You get the same path with your own words in it, and I already know which posts I'd have you try first." },
  { slug: 'hlab', name: 'HLAB', sub: 'Shopify store, Dubai delivery', intro: "A men's scalp care brand. I built the Shopify store.", img: hlab, phone: mHlab, colour: true,
    parts: [
      ['What it is', 'A small range for the scalp, sold online.', 'It delivers the same day in Dubai.'],
      ['My part', 'I built the store on Shopify.'],
    ],
    screens: [{ src: hlab, alt: 'HLAB home page on a computer: dark bottles on stone steps', cap: 'Home page on a computer' }, { src: mHlab, alt: 'HLAB home page on a phone', cap: 'On a phone', phone: true }],
    coach: "Your page needs the same thing a store does. People should see what it is, who it's for and what to press.", url: 'https://hlabscalp.com', urlName: 'hlabscalp.com' },
  { slug: 'star-access-scaffold', name: 'Star Access Scaffold', sub: 'Website and AI assistant', intro: 'A scaffolding company in the UAE. I built the website and its AI assistant.', img: star, phone: mStar,
    parts: [
      ['Problem', 'People could visit the old site and leave without asking for anything.', 'Nothing took a visitor from the page to WhatsApp, where the company could talk to them and close the job.'],
      ['Solution', 'I built the whole site around one action: ask for a quote.', "Wherever you stop scrolling, the next step is close by. If you'd rather ask first, Sara answers, takes your details and emails the enquiry to the team."],
    ],
    coach: "Same idea, smaller. One clear button on your page, and something that answers when you can't.", url: 'https://starscaffold.com', urlName: 'starscaffold.com' },
  { slug: 'lex-rice-mill', name: 'Lex Rice Mill', sub: 'Private business system', intro: 'I built the private system a rice mill uses to run its day.', img: lex,
    parts: [
      ['What it is', 'One place for buying, selling, lorries, workers and cheques.'],
      ['Why you only see the door', "It's their private system, so I show the sign-in page and nothing from inside.", "I'd treat your client list the same way."],
    ],
    screens: [{ src: lex, alt: 'Sign-in page of the Lex Rice Mill system', cap: 'The sign-in page' }],
    coach: 'Your version is much smaller: one list of who asked, who booked and who needs a follow-up.' },
  { slug: 'uae-online-store', name: 'A UAE online store', sub: 'Rebuild and SEO', intro: 'An old store that needed a new one. I rebuilt it and did the SEO.', img: store,
    parts: [
      ['My part', 'I rebuilt the old store and did the SEO, so people searching could find it.'],
      ['The number', 'It sold AED 302,215 from 3 January to 3 December 2026.', "That's the store's own sales figure. The owner lets me share the number, not the name, so everything else is hidden."],
    ],
    screens: [{ src: sales, alt: 'Shopify sales screen showing AED 302,215 in total sales, with every private detail blurred', cap: 'Sales screen, private details hidden' }],
    coach: "If you already have something that works, I'd rather fix it than start again." },
  { slug: 'gosports', name: 'GoSports', sub: 'Co-founder', intro: "An online sports and fitness store in Sri Lanka. I'm a co-founder.", img: gosports, phone: mGo,
    parts: [
      ['What it is', 'Sports items and equipment, delivered across Sri Lanka.', 'You can shop by sport: cricket, fitness, football, swimming and more.'],
      ['My part', "I'm a co-founder. My co-founders built the store."],
    ],
    screens: [{ src: gosports, alt: 'GoSports home page on a computer', cap: 'Home page on a computer' }, { src: mGo, alt: 'GoSports home page on a phone', cap: 'On a phone', phone: true }],
    coach: "I'm on the owner's side of this one. I know what it's like when the enquiries are yours to answer.", url: 'https://gosports.lk', urlName: 'gosports.lk' },
  { slug: 'scaledev', name: 'ScaleDev', sub: 'Co-founder', intro: "AI agents that answer a business's new leads on WhatsApp and by phone. I'm a co-founder.", img: sd, phone: mSd,
    parts: [
      ['What it is', 'Someone asks at 11 at night, and they get an answer.', 'The agent replies on WhatsApp or by phone, asks the right questions and books the appointment.'],
      ['My part', "I'm a co-founder. My co-founders built the website."],
    ],
    screens: [{ src: sd, alt: 'ScaleDev home page on a computer', cap: 'Home page on a computer' }, { src: mSd, alt: 'ScaleDev home page on a phone', cap: 'On a phone', phone: true }],
    coach: "A solo coach doesn't need all of that. You need the part that replies while you train." },
  { slug: 'scaleforge', name: 'ScaleForge', sub: 'Website and voice agent', intro: 'An AI agency in Canada. I built the website.', img: sf, phone: mSf,
    parts: [
      ['What it is', 'A website with a voice agent on it.', "Visitors can talk to the agent on the page, so they try the service before they ask for it."],
      ['My part', 'I built the website.'],
    ],
    screens: [{ src: sf, alt: 'ScaleForge home page on a computer', cap: 'Home page on a computer' }],
    coach: "Let people try you before they pay. For a coach that's a short trial session or one useful reel." },
];

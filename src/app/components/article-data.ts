export type ArticleSection = { heading?: string; paragraphs: string[] };
export type Article = {
  slug: string;
  category: string;
  competition: string;
  title: string;
  summary: string;
  author: string;
  published: string;
  readTime: string;
  image: string;
  imageAlt: string;
  sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    slug: "the-press-is-changing",
    category: "TACTICAL NOTEBOOK",
    competition: "EUROPEAN FOOTBALL",
    title: "The press is changing. Here is why.",
    summary: "Across Europe, leading sides are finding new ways to make pressure work. The difference is increasingly in the spaces they leave, and the moments they choose to close them.",
    author: "Maya Okafor",
    published: "23 December 2025",
    readTime: "6 min read",
    image: "photo-1522778119026-d647f0596c20",
    imageAlt: "Footballers contesting possession on a floodlit pitch",
    sections: [
      { paragraphs: ["Pressing has become one of football’s most recognisable ideas, but the modern version is less about chasing the ball everywhere than choosing when to make the pitch feel small. The best teams are patient enough to wait for a cue, then quick enough to act together.", "That cue might be a square pass into a full-back, a receiver taking a touch with their back to play, or a goalkeeper showing the ball to one side. Each moment gives the defending team a shared reference point."] },
      { heading: "The trap matters as much as the chase", paragraphs: ["A coordinated press is built around what happens after the first run. One player angles the approach to screen a passing lane; the next moves early to close the obvious outlet. The aim is to guide the ball toward a space where the defending side has numbers.", "It is a demanding balance. Step too early and a calm opponent can play through the first line. Step too late and the ball carrier has time to turn. Small differences in timing can change the whole picture."] },
      { heading: "Reading the next phase", paragraphs: ["Coaches now talk as much about the rest defence as the first pressure. The players behind the press need to hold a compact shape and be ready for a direct pass over the top. That structure lets a team apply pressure without leaving every transition to chance.", "The evolution is a reminder that tactical trends are rarely a single formation or instruction. They are a collection of decisions, repeated well, by players who understand one another’s cues."] },
    ],
  },
  {
    slug: "inside-the-next-generation",
    category: "THE LONG READ",
    competition: "GLOBAL GAME",
    title: "The people behind football’s next generation",
    summary: "The pathway from academy prospect to first-team regular is shaped by far more than talent. Coaches, families and patient planning all play a part in helping young players find their footing.",
    author: "Daniel Mensah",
    published: "21 December 2025",
    readTime: "8 min read",
    image: "photo-1574629810360-7efbbe195018",
    imageAlt: "A football pitch seen from the stands",
    sections: [
      { paragraphs: ["Every season introduces a new group of young players to the wider football audience. Their first breakthrough may look sudden from the outside, but it is usually the result of years of steady work and careful decisions.", "Academy staff balance technical development with the less visible parts of the job: helping a player manage setbacks, understand different roles and build the confidence to take responsibility on the pitch."] },
      { heading: "A pathway with room to grow", paragraphs: ["There is no single route into senior football. Some players move quickly through age groups; others benefit from a loan, a position change or time training with the first team before the right opportunity arrives.", "The strongest programmes give young players a clear idea of what comes next while allowing the journey to be individual. Progress is measured in habits and understanding as well as minutes played."] },
      { heading: "The wider team", paragraphs: ["Families and mentors help provide stability away from the training ground. That support can matter when attention rises quickly or when a player needs the space to recover from a difficult run of form.", "For clubs, the challenge is to create an environment where potential can become dependable performance. That work rarely belongs to one person, and it rarely follows a straight line."] },
    ],
  },
  {
    slug: "a-window-of-opportunity",
    category: "THE TRANSFER DESK",
    competition: "MARKET WATCH",
    title: "A window of opportunity: planning beyond the next signing",
    summary: "Recruitment is at its best when a transfer fits a wider idea. We look at the questions clubs ask before a target becomes a name on a shortlist.",
    author: "Sofia Laurent",
    published: "19 December 2025",
    readTime: "5 min read",
    image: "photo-1518604666860-9ed391f76460",
    imageAlt: "A player preparing to receive the ball during a match",
    sections: [
      { paragraphs: ["Transfer conversations tend to focus on the final decision: who arrives, who leaves and what the fee might be. The work behind those headlines begins much earlier, with clubs mapping the shape of a squad and the demands of the season ahead.", "A shortlist is only useful when it is connected to a role. Teams compare how a player receives under pressure, covers space and responds to the tempo they want to set."] },
      { heading: "Fit before reputation", paragraphs: ["A familiar name can attract attention, but recruitment departments have to ask whether a player solves a specific problem. The answer may depend on age profile, availability, versatility and the balance already in the dressing room.", "Those discussions also include uncertainty. A player’s recent form can be informative, but it is not a guarantee of what comes next. Good planning leaves room to adapt when the market changes."] },
      { heading: "The value of patience", paragraphs: ["Sometimes the best move is to wait. A club may decide that internal development offers more value than a hurried signing, or that a different profile will become available later in the window.", "That patience is not inactivity. It is the result of preparation: knowing the priorities, understanding the alternatives and being ready to act when the right opportunity appears."] },
    ],
  },
];

export function articleImage(image: string, width = 1600) {
  return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`;
}

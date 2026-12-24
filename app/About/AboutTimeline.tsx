import TimelineItem from "../components/animations/Progress/TimelineItem";
import TimelineProgress from "../components/animations/Progress/TimelineProgress";

interface Milestone {
  id: string;
  label: string;
  side: "left" | "right";
  description: string;
  logo: string;
  logoAlt: string;
}

const MILESTONES: Milestone[] = [
  {
    id: "2012",
    label: "In 2012",
    side: "right",
    description:
      "We embarked on our mission to produce authentic, high-quality wines in Bali. This period marked the beginning of the long road cultivating our vineyards and developing a unique agronomy program in the tropics.",
    logo: "/assets/logo/LogoAboutDark.png",
    logoAlt: "Isola Wine crest",
  },
  {
    id: "2014",
    label: "2014",
    side: "left",
    description:
      "Was the year we released our first and limited batch of wine to the market. Two years of experimentation, research, and development, as well as an iron will to succeed without compromising our non-negotiable quality, were required to reach this milestone in our history.",
    logo: "/assets/logo/LogoPura.png",
    logoAlt: "Balinese temple illustration",
  },
  {
    id: "today",
    label: "Today",
    side: "right",
    description:
      "We are now years into the development of Isola Wine, and we have only just started. This is a reflection of where we are today, and you can expect great things from us!",
    logo: "/assets/logo/LogoDance.png",
    logoAlt: "Balinese dancer illustration",
  },
];

export default function AboutTimeline() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20">
      <TimelineProgress>
        {MILESTONES.map((item) => (
          <TimelineItem
            key={item.id}
            label={item.label}
            side={item.side}
            description={item.description}
            logo={item.logo}
            logoAlt={item.logoAlt}
          />
        ))}
      </TimelineProgress>
    </section>
  );
}
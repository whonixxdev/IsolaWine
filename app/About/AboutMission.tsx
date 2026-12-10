import TextTitle from "../components/ui/title/Texttitle";

export default function AboutMission() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-5 py-16 text-center sm:px-6 md:py-24">
      <TextTitle
        eyebrow="Our Mission"
        title="Our Mission is to produce Balinese wines that can challenge Global brands."
        as="h2"
        titleClassName="text-xl sm:text-2xl md:text-[28px] lg:text-3xl leading-snug tracking-normal"
        staggerDelay={0.05}
      />
    </section>
  );
}
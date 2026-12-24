import {
  CONTACT_DETAILS,
  WHATSAPP_PRIMARY_URL,
  WHATSAPP_SECONDARY_URL,
} from "./contact-data";

export default function ContactDetails() {
  return (
    <aside className="flex flex-col rounded-xl bg-[#1E2A21] p-6 text-[#F8F6EF] sm:p-10">
      <h2 className="font-[family-name:var(--font-contact-serif)] text-3xl font-light sm:text-4xl">
        Contact details
      </h2>

      <span className="mt-5 block h-px w-14 bg-[#C49A3C]" />

      <dl className="mt-8 flex flex-col gap-6">
        {CONTACT_DETAILS.map((item) => (
          <div key={item.label} className="flex flex-col gap-2">
            <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#C49A3C]">
              {item.label}
            </dt>

            {item.layout === "pair" ? (
              <dd className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#F8F6EF]/60">
                    {item.primaryLabel}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="break-words text-sm font-light leading-relaxed text-[#F8F6EF] transition-colors hover:text-[#C49A3C]"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-sm font-light leading-relaxed text-[#F8F6EF]">
                      {item.value}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#F8F6EF]/60">
                    {item.secondaryLabel}
                  </span>
                  {item.secondaryHref ? (
                    <a
                      href={item.secondaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-words text-sm font-light leading-relaxed text-[#F8F6EF] transition-colors hover:text-[#C49A3C]"
                    >
                      {item.secondaryValue}
                    </a>
                  ) : (
                    <span className="text-sm font-light leading-relaxed text-[#F8F6EF]">
                      {item.secondaryValue}
                    </span>
                  )}
                </div>
              </dd>
            ) : (
              <dd className="text-sm font-light leading-relaxed text-[#F8F6EF]">
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="break-words transition-colors hover:text-[#C49A3C]"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            )}
          </div>
        ))}
      </dl>

      <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <a
          href={WHATSAPP_PRIMARY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-center rounded-full bg-[#C49A3C] px-4 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[#1E2A21] transition-opacity hover:opacity-90"
        >
          WA Winery
        </a>
        <a
          href={WHATSAPP_SECONDARY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-center rounded-full border border-[#C49A3C] px-4 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[#C49A3C] transition-colors hover:bg-[#C49A3C] hover:text-[#1E2A21]"
        >
          WA Distributor
        </a>
      </div>
    </aside>
  );
}
import SectionHeading from "@/components/ui/SectionHeading";
import { aura } from "@/components/ui/aura";
import Reveal from "@/components/ui/Reveal";
import { getContent } from "@/cms/content";

export default async function ServicesGrid() {
  const { services } = await getContent("startseite");
  return (
    <section id="therapie" className="bg-base-200 py-24 md:py-32" aria-labelledby="services-title">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading id="services-title" eyebrow={services.eyebrow} title={services.title} intro={services.intro} />
        <Reveal as="ul" stagger={0.1} className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.groups.map((g) => (
            <li key={g.title} className={aura}>
              <div className="card h-full bg-base-100 shadow-sm text-base-content">
                <div className="card-body gap-5">
                  <h3 className="card-title text-xl">{g.title}</h3>
                  <ul className="space-y-4">
                    {g.items.map((i) => (
                      <li key={i}>
                        <p className="font-medium">{services.items[i].title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-base-content/70">{services.items[i].text}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="card-actions mt-auto pt-2">
                    <a href={services.link.href} className="link link-primary" aria-label={`Mehr erfahren: ${g.title}`}>
                      Mehr erfahren →
                    </a>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </Reveal>
        <a href={services.link.href} className="btn btn-outline btn-primary mt-10 rounded-(--radius-button)">{services.link.label}</a>
      </div>
    </section>
  );
}

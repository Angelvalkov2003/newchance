import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactCta from "../components/ContactCta";
import { EXPERIENCE, TENNIS } from "../data/site";
import { pageMetadata } from "../data/seo";

export const metadata = pageMetadata({
  title: "Проекти",
  description:
    "Избрани обекти на New Chance – национални стадиони, клубни и тренировъчни бази, лекоатлетически писти и тенис кортове за турнири от ATP, WTA и Купа „Дейвис“.",
  path: "/projects",
});

export default function Projects() {
  return (
    <>
      <Header />
      <main>
        {/* HERO – НС „Васил Левски“ и стадион „Ивайло“ */}
        <section className="relative flex h-[70vh] min-h-[480px] items-end overflow-hidden bg-midnight text-white">
          <Image
            src="/stadioni-levski-etar.webp"
            alt="Национален стадион „Васил Левски“ и стадион „Ивайло“, Велико Търново"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[30%_50%] lg:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70" />
          <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 xl:px-15">
            <p className="text-sm font-semibold uppercase tracking-wide text-evergreen">Нашият опит</p>
            <h1 className="heading-xl mt-4 max-w-[18ch]">Нашите проекти</h1>
          </div>
        </section>

        {/* ИЗБРАНИ ОБЕКТИ */}
        <section className="bg-white py-24">
          <div className="mx-auto max-w-[1600px] px-6 xl:px-15">
            <h2 className="heading-lg max-w-[20ch] text-sis-purple">Избрани обекти</h2>

            <div className="mt-16 flex flex-col gap-24">
              {EXPERIENCE.map((g, gi) => (
                <div key={g.title} className="grid gap-10 xl:grid-cols-12 xl:gap-16">
                  <div className={`relative aspect-[4/3] overflow-hidden xl:col-span-5 ${gi % 2 ? "xl:order-2 xl:col-start-8" : ""}`}>
                    <Image
                      src={g.img.src}
                      alt={g.img.alt}
                      fill
                      sizes="(min-width: 1280px) 40vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: g.img.pos }}
                    />
                  </div>
                  <div className={`xl:col-span-7 ${gi % 2 ? "xl:order-1 xl:col-span-6" : ""}`}>
                    <span className="font-display text-sm font-semibold text-sis-purple">
                      {String(gi + 1).padStart(2, "0")} / {String(EXPERIENCE.length).padStart(2, "0")}
                    </span>
                    <h3 className="heading-md mt-3 mb-6 text-sis-purple">{g.title}</h3>
                    <ul className={`grid gap-3 ${g.items.length > 6 ? "md:grid-cols-2 md:gap-x-8" : ""}`}>
                      {g.items.map((item) => (
                        <li key={item} className="flex gap-3 border-t border-neutral-200 pt-3 text-neutral-800">
                          <span className="mt-2 h-2 w-2 shrink-0 bg-evergreen" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ТЕНИС НА МЕЖДУНАРОДНО НИВО */}
        <section className="bg-neutral-100 py-24">
          <div className="mx-auto grid max-w-[1600px] gap-12 px-6 xl:grid-cols-12 xl:px-15">
            <div className="xl:col-span-5">
              <h2 className="heading-lg text-sis-purple">{TENNIS.title}</h2>
            </div>
            <p className="text-lg text-neutral-700 xl:col-span-6 xl:col-start-7 xl:pt-4">{TENNIS.intro}</p>
          </div>

          <div className="mx-auto mt-16 grid max-w-[1600px] gap-6 px-6 md:grid-cols-2 xl:grid-cols-3 xl:px-15">
            {TENNIS.events.map((e) => (
              <article key={e.title} className="flex flex-col border-t-4 border-evergreen bg-white p-8">
                <h3 className="font-display text-2xl font-semibold uppercase leading-tight text-sis-purple">{e.title}</h3>
                <p className="mt-4 text-neutral-700">{e.text}</p>
                {e.items.length > 0 && (
                  <ul className="mt-4 grid gap-3">
                    {e.items.map((item) => (
                      <li key={item} className="flex gap-3 border-t border-neutral-200 pt-3 text-neutral-800">
                        <span className="mt-2 h-2 w-2 shrink-0 bg-evergreen" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          <p className="mx-auto mt-16 max-w-[1600px] px-6 text-lg font-semibold text-sis-purple xl:px-15">{TENNIS.outro}</p>
        </section>

        <ContactCta />
      </main>
      <Footer />
    </>
  );
}

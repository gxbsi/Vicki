import AdventTree from "@/components/AdventTree"
import { Flourish, Sparkle } from "@/components/Ornaments"
import PathView, { type PathStation } from "@/components/PathView"
import StarTally from "@/components/StarTally"
import { days } from "@/content/days"
import { currentDoorDay, doorAccess } from "@/lib/date"
import { devUnlockAll, effectiveTodayISO } from "@/lib/preview"

export default async function HomePage() {
  const todayISO = await effectiveTodayISO()
  const todayDay = currentDoorDay(todayISO)
  const unlockAll = devUnlockAll()
  const stations: PathStation[] = days.map((d) => ({
    day: d.day,
    token: d.token,
    occasion: d.occasion,
    access: doorAccess(d.day, todayISO, unlockAll),
  }))

  return (
    <main className="page">
      <header className="page-hero path-intro">
        <p className="eyebrow">
          <Sparkle className="eyebrow-star" />
          Adventkalender von Gabo
          <Sparkle className="eyebrow-star" />
        </p>
        <h1 className="brand-title">
          <span className="brand-title-ink">Für Vicki</span>
        </h1>
        <Flourish className="hero-flourish" />
        <p className="lead">
          Vierundzwanzig Türchen. Jeden Tag eines — und erst, wenn der Tag da
          ist.
        </p>
      </header>
      <PathView stations={stations} todayDay={todayDay} />
      <section className="tree-finish" aria-label="Der Christbaum">
        <AdventTree cascade />
        <StarTally />
      </section>
    </main>
  )
}

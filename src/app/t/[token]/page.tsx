import { notFound } from "next/navigation"
import DoorExperience from "@/components/DoorExperience"
import { getDayByToken } from "@/content/days"
import { doorAccess } from "@/lib/date"
import { devUnlockAll, effectiveTodayISO } from "@/lib/preview"

type Props = {
  params: Promise<{ token: string }>
}

export default async function DoorPage({ params }: Props) {
  const { token } = await params
  const day = getDayByToken(token)
  if (!day) notFound()

  const todayISO = await effectiveTodayISO()
  const access = doorAccess(day.day, todayISO, devUnlockAll())
  const unlocked = access !== "locked"

  return (
    <main className="page">
      <DoorExperience
        day={day.day}
        access={access}
        occasion={day.occasion}
        theme={unlocked ? day.theme : undefined}
        quiz={unlocked ? day.quiz : null}
        gift={
          unlocked
            ? {
                name: day.giftName,
                note: day.giftNote,
                motif: day.motif,
                letter: day.letter,
                voucher: day.voucher,
                extras: day.extras,
              }
            : null
        }
      />
    </main>
  )
}

import PreviewBar from "@/components/PreviewBar"
import { effectiveTodayISO, isPreviewMode } from "@/lib/preview"

export default async function PreviewChrome() {
  const preview = await isPreviewMode()
  if (!preview) return null
  const todayISO = await effectiveTodayISO()
  return <PreviewBar todayISO={todayISO} />
}

import { pageMetadata } from "@/app/site"
import ResearchPage from "./research-page"

export const metadata = pageMetadata("/research")

export default function Page() {
  return <ResearchPage />
}

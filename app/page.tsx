import { pageMetadata } from "@/app/site"
import { Landing } from "./sepia/landing"

export const metadata = pageMetadata("/")

export default function Page() {
  return <Landing />
}

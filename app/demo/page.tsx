import { pageMetadata } from "@/app/site"
import { ChatDemo } from "./chat/chat-demo"

export const metadata = pageMetadata("/demo")

export default function Page() {
  return <ChatDemo />
}

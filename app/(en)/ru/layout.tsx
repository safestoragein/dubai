import type { Metadata } from "next"
import HtmlLangSync from "@/components/ar/html-lang-sync"

export const metadata: Metadata = { openGraph: { locale: "ru_RU" } }

export default function RussianLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="ru">
      <HtmlLangSync lang="ru" />
      {children}
    </div>
  )
}

import type { Metadata } from 'next'
import { wpTranslations } from '@/lib/wpTranslations'

export const metadata: Metadata = {
  title: wpTranslations.pl.metaTitle,
  description: wpTranslations.pl.metaDescription,
}

export default function WordPressLayout({ children }: { children: React.ReactNode }) {
  return children
}

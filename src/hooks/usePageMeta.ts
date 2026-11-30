import { useEffect } from 'react'

const SITE = 'Chinwendu Adiole'

/** Sets the document title and meta description for the current page. */
export function usePageMeta(title: string | null, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE}` : `${SITE} — Product Designer`
    if (description) {
      const tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
      tag?.setAttribute('content', description)
    }
  }, [title, description])
}

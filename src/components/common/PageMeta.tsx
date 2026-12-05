// React 19 hoists <title> and <meta> rendered anywhere in the tree into <head>,
// so no helmet library is needed. Defaults for the Home page live in index.html.
const SITE = 'Eron Salihu'

export function PageMeta({ title, description }: { title: string; description: string }) {
  return (
    <>
      <title>{`${title} | ${SITE}`}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={`${title} | ${SITE}`} />
      <meta property="og:description" content={description} />
    </>
  )
}

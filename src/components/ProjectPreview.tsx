import Image from 'next/image'

type Props = { src: string; alt: string; sizes: string; priority?: boolean }

export function ProjectPreview({src, alt, sizes, priority=false}: Props) {
  const loading = priority ? 'eager' : 'lazy'
  if (src.endsWith('.svg')) return <Image src={src} alt={alt} fill unoptimized loading={loading} />
  const base = src.replace('/images/', '/previews/').replace(/\.png$/, '')
  // Static encodes avoid a first-request resize and work without client JS.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="project-photo" alt={alt} width="1280" height="800"
      loading={loading} fetchPriority={priority ? 'high' : 'auto'} decoding="async"
      srcSet={base+'-640.webp 640w, '+base+'-1280.webp 1280w'}
      sizes={sizes} src={base+'-1280.webp'} />
  )
}

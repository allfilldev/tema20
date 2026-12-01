interface MapEmbedProps {
  src: string
  title: string
  className?: string
}

/** Iframe Google Maps, dimuat lazy saat mendekati viewport. */
export function MapEmbed({ src, title, className = '' }: MapEmbedProps) {
  return (
    <div className={`overflow-hidden rounded-[var(--radius-card)] bg-media ${className}`}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-full min-h-[380px] w-full border-0"
      />
    </div>
  )
}

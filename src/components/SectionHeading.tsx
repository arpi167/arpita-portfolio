export default function SectionHeading({ id, eyebrow, title, intro, description }: { id: string; eyebrow: string; title: string; intro?: string; description?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={`${id}-title`}>{title}</h2>
      {intro && <p className="lead">{intro}</p>}
      {description && <p className="muted">{description}</p>}
    </div>
  )
}

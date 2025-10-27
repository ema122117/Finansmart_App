// Componente que recibe props (propiedades)
type HeroSectionProps = {
  title: string
  subtitle: string
}

export function HeroSection({ title, subtitle }: HeroSectionProps) {
  return (
    <div className="max-w-2xl">
      <h1 className="font-serif text-6xl font-bold leading-tight mb-6">{title}</h1>
      <p className="text-xl text-gray-300 mb-8">{subtitle}</p>
    </div>
  )
}

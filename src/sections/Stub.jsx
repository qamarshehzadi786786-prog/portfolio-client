export default function Stub({ id, title }) {
  return (
    <section id={id} data-s className="relative flex min-h-screen items-center px-[clamp(22px,6vw,96px)]">
      <h2 className="font-serif text-[clamp(2.4rem,7vw,6rem)] font-light italic text-gold">{title}</h2>
    </section>
  )
}
const links = [
  ['About', '#about'],
  ['Journey', '#journey'],
  ['Ventures', '#ventures'],
  ['Awards', '#achievements'],
  ['Work', '#projects'],
]

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 flex items-center justify-between px-[clamp(20px,4vw,56px)] py-5 text-white mix-blend-difference">
      <a href="#hero" className="font-serif text-xl tracking-wide">
        M Asif <b className="font-medium text-[#c8a45a]">Sahil</b>
      </a>
      <nav className="flex items-center gap-7">
        {links.map(([label, href]) => (
          <a key={href} href={href} className="hidden text-[.7rem] uppercase tracking-[.2em] opacity-70 transition-opacity hover:opacity-100 md:block">
            {label}
          </a>
        ))}
        <a href="#contact" className="text-[.7rem] uppercase tracking-[.2em]">Contact</a>
      </nav>
    </header>
  )
}
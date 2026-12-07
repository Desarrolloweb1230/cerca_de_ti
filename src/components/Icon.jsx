const Icon = ({ name, size = 24 }) => {
  const paths = {
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    search: <><circle cx="11" cy="11" r="6"/><path d="m16 16 5 5"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    wrench: <path d="M14.7 6.3a4 4 0 0 0-5-5l2.1 2.1-3.4 3.4-2.1-2.1a4 4 0 0 0 5 5l7.4 7.4a2.1 2.1 0 0 0 3-3l-7-7.8Z"/>,
    bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>,
    paint: <><path d="M12 3a9 9 0 0 0-9 9 3 3 0 0 0 3 3h2.5a2.5 2.5 0 0 1 2.5 2.5v1A2.5 2.5 0 0 0 13.5 21H15a6 6 0 0 0 6-6c0-6.6-4-12-9-12Z"/><circle cx="7.5" cy="10.5" r=".8" fill="currentColor" stroke="none"/><circle cx="11" cy="7" r=".8" fill="currentColor" stroke="none"/><circle cx="16" cy="9" r=".8" fill="currentColor" stroke="none"/></>,
    clean: <><path d="M9 3h6l1 5H8l1-5ZM7 8h10l-1 13H8L7 8Z"/><path d="M10 12v5M14 12v5"/></>,
    garden: <><path d="M12 22V10"/><path d="M12 14c-5 0-8-3-8-7 5 0 8 3 8 7ZM12 18c5 0 8-3 8-7-5 0-8 3-8 7Z"/><path d="M9 22h6"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8Z"/>,
    education: <><path d="m3 10 9-5 9 5-9 5-9-5Z"/><path d="M7 12v4c2.8 2 7.2 2 10 0v-4"/><path d="M21 10v5"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></>,
    special: <><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="m19 17 .7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7L19 17Z"/></>,
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    close: <path d="M18 6 6 18M6 6l12 12"/>,
  }

  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

export default Icon

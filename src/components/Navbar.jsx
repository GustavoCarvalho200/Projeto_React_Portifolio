import { useState } from 'react'
import { Link } from 'react-router-dom'
import profile from '../data/profile'
import styles from './Navbar.module.css'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.brand} onClick={closeMenu}>{profile.nome}</Link>

      <button
        className={styles.menuButton}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="main-navigation"
      >
        <span className={styles.menuIcon} aria-hidden="true" />
        <span>{isOpen ? 'Fechar' : 'Menu'}</span>
      </button>

      <nav id="main-navigation" className={`${styles.nav} ${isOpen ? styles.open : ''}`} aria-label="Navegação principal">
        <Link to="/" className={styles.link} onClick={closeMenu}>Início</Link>
        <Link to="/sobre" className={styles.link} onClick={closeMenu}>Sobre</Link>
        <Link to="/projetos" className={styles.link} onClick={closeMenu}>Projetos</Link>
        <Link to="/contato" className={styles.link} onClick={closeMenu}>Contato</Link>
      </nav>
    </header>
  )
}

export default Navbar

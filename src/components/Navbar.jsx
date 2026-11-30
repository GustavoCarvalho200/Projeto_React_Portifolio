import { Link } from 'react-router-dom'
import profile from '../data/profile'
import styles from './Navbar.module.css'

function Navbar() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.brand}>{profile.nome}</Link>

      <nav className={styles.nav} aria-label="Navegação principal">
        <Link to="/" className={styles.link}>Início</Link>
        <Link to="/sobre" className={styles.link}>Sobre</Link>
        <Link to="/projetos" className={styles.link}>Projetos</Link>
        <Link to="/contato" className={styles.link}>Contato</Link>
      </nav>
    </header>
  )
}

export default Navbar

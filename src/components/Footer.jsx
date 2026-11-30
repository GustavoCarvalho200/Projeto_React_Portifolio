import styles from './Footer.module.css'
import profile from '../data/profile'

function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© 2026 {profile.nome} · {profile.profissao}</p>
    </footer>
  )
}

export default Footer

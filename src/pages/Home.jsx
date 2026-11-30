import { Link } from 'react-router-dom'
import SocialLinks from '../components/SocialLinks'
import profile from '../data/profile'
import styles from './Home.module.css'

function Home() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>PORTFÓLIO MUSICAL</p>
        <h1>
          Olá, eu sou {profile.nome}.
        </h1>
        <p className={styles.description}>
          {profile.profissao}. Este é meu portfólio de músicas e projetos.
        </p>

        <div className={styles.actions}>
          <Link to="/projetos" className={styles.link}>Ver projetos</Link>
          <Link to="/contato" className={styles.link}>Contato</Link>
        </div>

        <SocialLinks
          instagram={profile.instagram}
          soundcloud={profile.soundcloud}
          tiktok={profile.tiktok}
        />
      </div>
    </section>
  )
}

export default Home

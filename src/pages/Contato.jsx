import SocialLinks from '../components/SocialLinks'
import profile from '../data/profile'
import styles from './Contato.module.css'

function Contato() {
  return (
    <section className={styles.page}>
      <h1>Contato</h1>
      <p>Entre em contato pelas minhas redes sociais:</p>
      <SocialLinks
        instagram={profile.instagram}
        soundcloud={profile.soundcloud}
        tiktok={profile.tiktok}
      />
    </section>
  );
}

export default Contato

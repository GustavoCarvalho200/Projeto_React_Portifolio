import styles from './SocialLinks.module.css'

function SocialLinks({ instagram, soundcloud, tiktok }) {
  return (
    <nav className={styles.links} aria-label="Redes sociais">
      <a href={instagram} target="_blank" rel="noreferrer">Instagram</a>
      <a href={soundcloud} target="_blank" rel="noreferrer">SoundCloud</a>
      <a href={tiktok} target="_blank" rel="noreferrer">TikTok</a>
    </nav>
  )
}

export default SocialLinks

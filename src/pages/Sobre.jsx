import profile from '../data/profile'
import styles from './Sobre.module.css'

function Sobre() {
  return (
    <section className={styles.page}>
      <h1>Sobre mim</h1>
      <p>{profile.nome} é {profile.profissao}.</p>
      <p>Este site apresenta alguns projetos e músicas autorais.</p>
    </section>
  )
}

export default Sobre

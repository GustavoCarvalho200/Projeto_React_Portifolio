import styles from './ProjectCard.module.css'

function ProjectCard({
  imagem,
  titulo,
  categoria,
  descricao,
  tecnologias,
  link,
}) {
  return (
    <article className={styles.card}>
      <img src={imagem} alt={`Imagem do projeto ${titulo}`}
        className={styles.image}
      />

      <div className={styles.body}>
        <span className={styles.category}>{categoria}</span>
        <h3>{titulo}</h3>
        <p>{descricao}</p>
        <p>Tecnologias: {tecnologias}</p>

        <a className={styles.link} href={link} target="_blank" rel="noreferrer">
          Ouvir outros projetos no SoundCloud
        </a>
      </div>
    </article>
  )
}

export default ProjectCard

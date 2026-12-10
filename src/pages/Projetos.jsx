import setImage from '../assets/external-dj-controller-music-fest-ddara-flat-ddara.jpg'
import remixesImg from '../assets/remixes.png'
import producaoImg from '../assets/producao.png'
import ProjectCard from '../components/ProjectCard'
import AudioPlayer from '../components/AudioPlayer'
import SocialLinks from '../components/SocialLinks'
import profile from '../data/profile'
import styles from './Projetos.module.css'
import fututoProjeto from '../tracks/Fututo Projeto.mp3'

function Projetos() {
  return (
    <section className={styles.page}>
      <h1>Projetos</h1>
      <p>Conheça alguns dos meus trabalhos musicais.</p>

      <div className={styles.grid}>
        <ProjectCard
          imagem={setImage}
          titulo="Set Sunset"
          categoria="DJ set"
          descricao="Uma seleção musical feita para acompanhar o pôr do sol."
          tecnologias="Deep house, Live mix, DJ set"
          link={profile.soundcloud}
        />

        <ProjectCard
          imagem={remixesImg}
          titulo="Remixes e edits"
          categoria="Remixes"
          descricao="Releituras de músicas com novas batidas e elementos de pista."
          tecnologias="Remix, Edit, Dance"
          link={profile.soundcloud}
        />

        <ProjectCard
          imagem={producaoImg}
          titulo="Produção autoral"
          categoria="Projeto autoral"
          descricao="Faixas autorais e experimentações musicais."
          tecnologias="Produção, Mixagem, Masterização"
          link={profile.soundcloud}
        />
      </div>

      <section className={styles.musicas}>
        <h2>Faixa em destaque</h2>
        <div className={styles.players}>
          <AudioPlayer src={fututoProjeto} title="Futuro Projeto" />
        </div>
      </section>

      <div className={styles.social}>
        <SocialLinks
          instagram={profile.instagram}
          soundcloud={profile.soundcloud}
          tiktok={profile.tiktok}
        />
      </div>
    </section>
  )
}

export default Projetos

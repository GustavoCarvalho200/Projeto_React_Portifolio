import setImage from '../assets/external-dj-controller-music-fest-ddara-flat-ddara.jpg'
import remixesImg from '../assets/remixes.png'
import producaoImg from '../assets/producao.png'
import LAST_KISS from '../tracks/LAST_KISS.mp3'
import trapDoBom from '../tracks/TRAPDOBOM.mp3'
import tyler from '../tracks/tyler.mp3'
import ProjectCard from '../components/ProjectCard'
import SocialLinks from '../components/SocialLinks'
import profile from '../data/profile'
import styles from './Projetos.module.css'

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

        <div className={styles.autoral}>
          <ProjectCard
            imagem={producaoImg}
            titulo="Produção autoral"
            categoria="Projeto autoral"
            descricao="Faixas autorais e experimentações musicais."
            tecnologias="Produção, Mixagem, Masterização"
            link={profile.soundcloud}
          />
          <div className={styles.musicas}>
            <h2>Projetos e Releituras</h2>
            <p>LAST KISS</p>
            <audio controls src={LAST_KISS}>Seu navegador não suporta áudio.</audio>
            <p>TRAP DO BOM</p>
            <audio controls src={trapDoBom}>Seu navegador não suporta áudio.</audio>
            <p>TYLER</p>
            <audio controls src={tyler}>Seu navegador não suporta áudio.</audio>
          </div>
          <SocialLinks
            instagram={profile.instagram}
            soundcloud={profile.soundcloud}
            tiktok={profile.tiktok}
          />
        </div>
      </div>
    </section>
  )
}

export default Projetos

"use client";

import { useMemo, useState } from "react";
import "./gta6.css";

type Episode = { number: number; title: string; description: string; videoId: string };
type Chapter = { number: number; title: string; subtitle: string; episodes: Episode[] };

const makeEpisodes = (chapter: number): Episode[] =>
  Array.from({ length: 10 }, (_, index) => ({
    number: index + 1,
    title: `Épisode ${index + 1} — à compléter`,
    description: `Emplacement réservé pour l’épisode ${index + 1} du chapitre ${chapter}. Ajoute le titre, le résumé et le lien vidéo lorsqu’ils seront prêts.`,
    videoId: "",
  }));

const chapters: Chapter[] = [
  { number: 1, title: "Le début de la légende", subtitle: "Les premiers pas dans l’univers GTA VI", episodes: makeEpisodes(1) },
  { number: 2, title: "Les rues de Vice City", subtitle: "Nouveaux visages, nouvelles alliances", episodes: makeEpisodes(2) },
  { number: 3, title: "La montée en puissance", subtitle: "Le monde s’ouvre et les enjeux grandissent", episodes: makeEpisodes(3) },
  { number: 4, title: "L’heure des conséquences", subtitle: "Chaque décision laisse une trace", episodes: makeEpisodes(4) },
  { number: 5, title: "Une nouvelle ère", subtitle: "La suite de l’histoire reste à écrire", episodes: makeEpisodes(5) },
];

export default function GTA6ArchivePage() {
  const [chapterNumber, setChapterNumber] = useState(1);
  const [episodeNumber, setEpisodeNumber] = useState(1);
  const [search, setSearch] = useState("");
  const chapter = chapters.find((item) => item.number === chapterNumber)!;
  const episode = chapter.episodes.find((item) => item.number === episodeNumber)!;
  const filteredEpisodes = useMemo(
    () => chapter.episodes.filter((item) => `${item.title} ${item.description}`.toLowerCase().includes(search.toLowerCase())),
    [chapter, search],
  );

  function selectChapter(number: number) {
    setChapterNumber(number);
    setEpisodeNumber(1);
    setSearch("");
  }

  return (
    <main className="gtaArchive">
      <div className="gtaScanlines" />
      <header className="gtaTopbar">
        <a className="gtaBack" href="/">← RETOUR À L’ACCUEIL</a>
        <span className="gtaStatus"><i /> ARCHIVES PERSONNELLES · EN CONSTRUCTION</span>
      </header>

      <section className="gtaHero">
        <div className="gtaHeroGlow" />
        <div className="gtaHeroContent">
          <span className="gtaEyebrow">K E N S H I N 5 9 9 6 <b> / </b> DOSSIER CLASSIFIÉ</span>
          <div className="gtaLogo" aria-label="Grand Theft Auto VI">
            <span className="gtaLogoSmall">GRAND THEFT</span>
            <strong>AUTO</strong>
            <em>VI</em>
          </div>
          <h1>CATALOGUE <span>GTA VI</span></h1>
          <p>Ton espace dédié aux aventures GTA VI. Cinq chapitres sont prêts à accueillir tes épisodes, vidéos et histoires.</p>
          <a className="gtaPrimary" href="#gtaChapters">EXPLORER LES CHAPITRES <b>↓</b></a>
        </div>
        <div className="gtaCoordinates"><span>VICE CITY</span><b>26° 07' N — 80° 08' W</b><small>LEONIDA · FLORIDA</small></div>
        <div className="gtaHeroFooter"><span>GTA VI / MEDIA ARCHIVE</span><span>CHAPTERS 01—05 <b>●</b></span></div>
      </section>

      <section className="gtaChapterSection" id="gtaChapters">
        <div className="gtaSectionHead">
          <div><small>BASE DE DONNÉES / SÉLECTION</small><h2>LES <span>CHAPITRES</span></h2></div>
          <label className="gtaSearch">⌕ <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher un épisode…" /></label>
        </div>
        <nav className="gtaChapterTabs" aria-label="Choisir un chapitre">
          {chapters.map((item) => (
            <button key={item.number} type="button" className={chapterNumber === item.number ? "active" : ""} onClick={() => selectChapter(item.number)}>
              <small>CHAPITRE</small><strong>0{item.number}</strong><span>{item.title}</span>
            </button>
          ))}
        </nav>

        <div className="gtaCurrentChapter">
          <div><small>CHAPITRE 0{chapter.number} / 05</small><h3>{chapter.title}</h3><p>{chapter.subtitle}</p></div>
          <span className="gtaChapterMark">0{chapter.number}</span>
        </div>

        <div className="gtaEpisodeLayout">
          <article className="gtaPlayerPanel">
            <div className="gtaPlayer">
              {episode.videoId ? (
                <iframe src={`https://www.youtube-nocookie.com/embed/${episode.videoId}`} title={episode.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
              ) : (
                <div className="gtaPlayerEmpty"><span>▶</span><b>ÉPISODE EN ATTENTE</b><small>AJOUTE TON LIEN YOUTUBE POUR LANCER LA LECTURE</small></div>
              )}
            </div>
            <div className="gtaPlayerInfo"><small>CHAPITRE 0{chapter.number} · ÉPISODE {String(episode.number).padStart(2, "0")}</small><h3>{episode.title}</h3><p>{episode.description}</p></div>
          </article>
          <aside className="gtaEpisodePanel">
            <div className="gtaEpisodePanelHead"><div><small>PLAYLIST DU CHAPITRE</small><h3>ÉPISODES</h3></div><b>{filteredEpisodes.length.toString().padStart(2, "0")}</b></div>
            <div className="gtaEpisodeList">
              {filteredEpisodes.map((item) => (
                <button key={item.number} type="button" className={`gtaEpisodeRow ${episodeNumber === item.number ? "active" : ""}`} onClick={() => setEpisodeNumber(item.number)}>
                  <span className="gtaEpisodeNumber">{String(item.number).padStart(2, "0")}</span>
                  <span className="gtaEpisodeText"><b>{item.title}</b><small>VIDÉO À AJOUTER</small></span>
                  <span className="gtaEpisodeArrow">↗</span>
                </button>
              ))}
              {filteredEpisodes.length === 0 && <p className="gtaNoResults">Aucun épisode ne correspond à cette recherche.</p>}
            </div>
          </aside>
        </div>
      </section>
      <footer className="gtaFooter"><a href="/">KENSHIN5996</a><span>ARCHIVES GTA VI · FAN CATALOGUE NON OFFICIEL</span><a href="#gtaChapters">HAUT DE PAGE ↑</a></footer>
    </main>
  );
}

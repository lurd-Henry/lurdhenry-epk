
import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Play,
  Pause,
  Menu,
  X,
  Music2,
  Instagram,
  Youtube,
  Mail,
  Download,
  Headphones,
  Disc3,
  Globe,
  Mic2,
  Copy,
  Check,
  ExternalLink,
  Camera,
  ChevronDown,
  Sparkles
} from "lucide-react";

import "./App.css";

/* =========================================
   LURD HENRY - ARTIST CONFIGURATION
   EDIT THESE VALUES WITH YOUR REAL DETAILS
========================================= */

const ARTIST = {
  name: "LURD HENRY",
  location: "Lagos, Nigeria",
  genre: "Afrobeats / Afrofusion",
  tagline: "A SOUND WITHOUT BOUNDARIES.",
  email: "management@lurdhenry.com",
  instagram: "https://instagram.com/iamlurdhenry",
  youtube: "https://youtube.com/",
  spotify: "https://open.spotify.com/",
  audiomack: "https://audiomack.com/lurdhenry",
  appleMusic: "https://music.apple.com/",
  tiktok: "https://tiktok.com/@heislurdhenry",
};

const BIO = `Lurd Henry is a Nigerian Afrobeats singer and songwriter whose musical journey is rooted in melody, emotion and creative exploration.

Beginning his songwriting journey in 2019, Henry developed through different musical expressions, from gospel songwriting to melodic trap, before finding a deeper connection with Afrobeats.

His sound draws from the emotional honesty of contemporary African music, blending melodic expression, rhythmic influences and personal storytelling.

As an independent artist, Lurd Henry is building a distinct musical identity that explores love, self-discovery, ambition and the complexities of human experiences.

With a growing catalogue and an evolving creative vision, he represents a new generation of Nigerian artists determined to build music that connects beyond borders.`;

const SHORT_BIO =
  "Lurd Henry is a Nigerian Afrobeats singer and songwriter exploring melody, emotion, rhythm and contemporary African sounds.";


const TRACKS = [
  {
    id: 1,
    title: "Come Closer",
    project: "COME CLOSER",
    type: "Single",
    year: "2026",
    genre: "Afrobeats",
    cover: "/images/come-closer.jpg",
    link: "#",
    featured: true,
  },
  {
    id: 2,
    title: "This Shit",
    project: "KICK START",
    type: "EP Track",
    year: "2025",
    genre: "Afrobeats",
    cover: "/images/kick-start.png",
    link: "#",
  },
  {
    id: 3,
    title: "Your Love",
    project: "KICK START",
    type: "EP Track",
    year: "2025",
    genre: "Afrobeats",
    cover: "/images/kick-start.png",
    link: "#",
  },
  {
    id: 4,
    title: "Body",
    project: "KICK START",
    type: "EP Track",
    year: "2025",
    genre: "Afrobeats",
    cover: "/images/kick-start.png",
    link: "#",
  },
];

const RELEASES = [
  {
    title: "COME CLOSER",
    type: "SINGLE",
    tracks: "1 TRACK",
    year: "MARCH 2026",
    cover: "/images/come-closer.jpg",
    link: "#",
  },
  {
    title: "KICK START",
    type: "EP",
    tracks: "7 TRACKS",
    year: "DECEMBER 2025",
    cover: "/images/kick-start.png",
    link: "#",
  },
];

const PHOTOS = [
  "../public/images/artist-1.JPG",
  "../public/images/artist-2.JPG",
  "../public/images/artist-3.JPG",
  "../public/images/artist-4.JPG",
];


const NAV_LINKS = [
  ["Home", "home"],
  ["Music", "music"],
  ["About", "about"],
  ["Visuals", "visuals"],
  ["EPK", "epk"],
  ["Contact", "contact"],
];

/* =========================================
   REUSABLE COMPONENTS
========================================= */

function SectionHeading({ number, title, description }) {
  return (
    <div className="section-heading">
      <div className="section-label">
        <span>{number}</span>
        <span className="section-line" />
        <span>0{number} / LURD HENRY</span>
      </div>

      <div className="heading-content">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

function ImagePlaceholder({ src, alt, className = "" }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={(e) => {
        e.currentTarget.style.background = "#25211e";
        e.currentTarget.style.objectFit = "contain";
        e.currentTarget.style.padding = "20px";
        e.currentTarget.alt = "Replace with your artist photograph";
      }}
    />
  );
}

function SocialLink({ href, children, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="social-link"
    >
      {children}
    </a>
  );
}

/* =========================================
   MAIN APPLICATION
========================================= */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTrack, setActiveTrack] = useState(null);
  const [copied, setCopied] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ARTIST.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${ARTIST.email}`;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleTrackClick = (track) => {
    if (track.link && track.link !== "#") {
      window.open(track.link, "_blank", "noopener,noreferrer");
    } else {
      setActiveTrack(track.id);
    }
  };

  return (
    <div className="app">

      {/* ================= NAVIGATION ================= */}

      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          LURD<span>HENRY</span><i>.</i>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {NAV_LINKS.map(([label, id]) => (
            <a
              href={`#${id}`}
              key={id}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}

          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            LET'S CONNECT <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* ================= HERO ================= */}

      <main>

        <section className="hero" id="home">

          <div className="hero-background">
            <ImagePlaceholder
              src="/images/hero.jpg"
              alt="Lurd Henry artist portrait"
            />
          </div>

          <div className="hero-overlay" />

          <div className="hero-content">

            <div className="hero-location">
              <span className="live-dot" />
              NIGERIA · AFRICA · WORLDWIDE
            </div>

            <p className="hero-pretitle">
              THE NEXT CHAPTER BEGINS HERE.
            </p>

            <h1>
              LURD
              <br />
              <span>HENRY</span>
              <i>.</i>
            </h1>

            <p className="hero-tagline">
              {ARTIST.tagline}
            </p>

            <p className="hero-description">
              Nigerian Afrobeats singer, songwriter
              and creative. Making music that moves
              beyond boundaries.
            </p>

            <div className="hero-actions">
              <a href="#music" className="button-primary">
                <Play size={16} fill="currentColor" />
                EXPLORE MY MUSIC
              </a>

              <a href="#about" className="button-outline">
                DISCOVER THE ARTIST
                <ArrowUpRight size={16} />
              </a>
            </div>

          </div>

          <div className="hero-side-text">
            INDEPENDENT SPIRIT. GLOBAL SOUND.
          </div>

          <a href="#music" className="scroll-indicator">
            SCROLL TO EXPLORE
            <span />
          </a>

          <div className="hero-index">001 — 026</div>

        </section>

        {/* ================= INTRO STRIP ================= */}

        <section className="intro-strip">
          <div>AFROBEATS</div>
          <span>✳</span>
          <div>SONGWRITER</div>
          <span>✳</span>
          <div>AFRICAN SOUND</div>
          <span>✳</span>
          <div>LAGOS, NIGERIA</div>
          <span>✳</span>
          <div>GLOBAL VISION</div>
        </section>

        {/* ================= MUSIC ================= */}

        <section className="section music-section" id="music">

          <SectionHeading
            number="01"
            title="THE MUSIC."
            description="Every record tells a story. These are a few chapters."
          />

          <div className="music-feature">

            <div className="featured-cover">
              <ImagePlaceholder
                src="/images/kick-start.jpg"
                alt="Kick Start project artwork"
              />

              <div className="cover-tag">FEATURED PROJECT</div>
              <div className="cover-caption">
                <span>LH / PROJECT 001</span>
                <span>2026</span>
              </div>
            </div>

            <div className="featured-details">
              <span className="eyebrow">THE DEBUT PROJECT</span>

              <h3>
                KICK
                <br />
                START<span>.</span>
              </h3>

              <p>
                A collection of sounds, emotions and
                experiences. A starting point in the
                evolving musical journey of Lurd Henry.
              </p>

              <div className="project-meta">
                <div>
                  <span>FORMAT</span>
                  <strong>EP</strong>
                </div>

                <div>
                  <span>TRACKS</span>
                  <strong>07</strong>
                </div>

                <div>
                  <span>GENRE</span>
                  <strong>AFROBEATS</strong>
                </div>
              </div>

              <a
                href={ARTIST.spotify}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                EXPLORE PROJECT <ArrowUpRight size={18} />
              </a>
            </div>

          </div>

          <div className="track-header">
            <div>
              <span className="eyebrow">SELECTED RECORDS</span>
              <h3>THE SOUNDS.</h3>
            </div>

            <span className="track-count">03 / SELECTED</span>
          </div>

          <div className="track-list">

            {TRACKS.map((track, index) => (
              <div className="track-item" key={track.id}>

                <span className="track-number">
                  0{index + 1}
                </span>

                <ImagePlaceholder
                  src={track.cover}
                  alt={track.title}
                  className="track-cover"
                />

                <div className="track-info">
                  <h4>{track.title}</h4>
                  <span>
                    {track.project} · {track.genre}
                  </span>
                </div>

                <span className="track-year">
                  {track.year}
                </span>

                <button
                  className="track-play"
                  onClick={() => handleTrackClick(track)}
                  aria-label={`Listen to ${track.title}`}
                >
                  {activeTrack === track.id
                    ? <Pause size={19} />
                    : <Play size={19} />
                  }
                </button>

              </div>
            ))}

          </div>

          <div className="music-platforms">
            <span>FIND MY MUSIC</span>

            <a href={ARTIST.spotify} target="_blank" rel="noreferrer">
              SPOTIFY <ArrowUpRight size={13} />
            </a>

            <a href={ARTIST.appleMusic} target="_blank" rel="noreferrer">
              APPLE MUSIC <ArrowUpRight size={13} />
            </a>

            <a href={ARTIST.audiomack} target="_blank" rel="noreferrer">
              AUDIOMACK <ArrowUpRight size={13} />
            </a>
          </div>

        </section>

        {/* ================= ARTIST STATEMENT ================= */}

        <section className="statement-section">
          <div className="statement-mark">“</div>

          <p>
            MUSIC IS MORE THAN WHAT YOU HEAR.
            IT'S WHAT YOU FEEL.
          </p>

          <span>— LURD HENRY</span>
        </section>

        {/* ================= ABOUT ================= */}

        <section className="section about-section" id="about">

          <SectionHeading
            number="02"
            title="THE ARTIST."
            description="The person behind the sound."
          />

          <div className="about-grid">

            <div className="about-image">
              <ImagePlaceholder
                src="../public/images/artist-1.JPG"
                alt="Lurd Henry portrait"
              />

              <div className="image-caption">
                LURD HENRY — ARTIST / SONGWRITER
              </div>
            </div>

            <div className="about-content">

              <span className="eyebrow">MY STORY · MY SOUND</span>

              <h3>
                NOT JUST
                <br />
                ANOTHER
                <br />
                <span>VOICE.</span>
              </h3>

              <p>{BIO}</p>

              <div className="about-details">

                <div>
                  <span>BASED IN</span>
                  <strong>LAGOS, NIGERIA</strong>
                </div>

                <div>
                  <span>OCCUPATION</span>
                  <strong>SINGER / SONGWRITER</strong>
                </div>

                <div>
                  <span>MUSICAL DIRECTION</span>
                  <strong>AFROBEATS / AFROFUSION</strong>
                </div>

              </div>

              <a href="#epk" className="text-link">
                VIEW ARTIST PRESS KIT
                <ArrowUpRight size={17} />
              </a>

            </div>

          </div>

        </section>

        {/* ================= VISUALS ================= */}

        <section className="section visuals-section" id="visuals">

          <SectionHeading
            number="03"
            title="THE VISUALS."
            description="A visual expression of the sound and the story."
          />

          <div className="gallery-grid">

            {PHOTOS.map((photo, index) => (
              <div className={`gallery-item gallery-${index + 1}`} key={photo}>
                <ImagePlaceholder
                  src={photo}
                  alt={`Lurd Henry artist photography ${index + 1}`}
                />

                <div className="gallery-label">
                  <span>LH / 0{index + 1}</span>
                  <Camera size={17} />
                </div>
              </div>
            ))}

          </div>

          <div className="video-feature">

            <div className="video-placeholder">
              <ImagePlaceholder
                src="/images/artist-2.jpg"
                alt="Lurd Henry music video preview"
              />

              <a
                href={ARTIST.youtube}
                target="_blank"
                rel="noreferrer"
                className="video-play"
                aria-label="Watch on YouTube"
              >
                <Play fill="currentColor" size={28} />
              </a>

              <span className="video-label">OFFICIAL VISUALS</span>
            </div>

            <div className="video-details">
              <span className="eyebrow">WATCH / EXPERIENCE</span>
              <h3>BEYOND THE SOUND.</h3>
              <p>
                Music, movement and visual storytelling.
                Explore the visual world of Lurd Henry.
              </p>

              <a href={ARTIST.youtube} target="_blank" rel="noreferrer" className="text-link">
                VISIT YOUTUBE <ArrowUpRight size={16} />
              </a>
            </div>

          </div>

        </section>

        {/* ================= DISCOGRAPHY ================= */}

        <section className="section discography-section">

          <SectionHeading
            number="04"
            title="DISCOGRAPHY."
            description="The catalogue. The evolution. The journey."
          />

          <div className="release-grid">

            {RELEASES.map((release) => (
              <div className="release-card" key={release.title}>

                <div className="release-cover">
                  <ImagePlaceholder
                    src={release.cover}
                    alt={release.title}
                  />

                  <span>{release.year}</span>
                </div>

                <div className="release-info">
                  <h4>{release.title}</h4>
                  <span>
                    {release.type} · {release.tracks}
                  </span>
                </div>

              </div>
            ))}

          </div>

        </section>

        {/* ================= EPK ================= */}

        <section className="section epk-section" id="epk">

          <SectionHeading
            number="05"
            title="PRESS & MEDIA."
            description="For media, music executives, promoters and collaborators."
          />

          <div className="epk-card">

            <div className="epk-top">
              <div>
                <span className="eyebrow">OFFICIAL ELECTRONIC PRESS KIT</span>
                <h3>
                  GET TO
                  <br />
                  KNOW <span>THE ARTIST.</span>
                </h3>
              </div>

              <div className="epk-stamp">
                LH
                <span>OFFICIAL</span>
              </div>
            </div>

            <div className="epk-bio">
              <span className="eyebrow">SHORT BIOGRAPHY</span>
              <p>{SHORT_BIO}</p>
            </div>

            <div className="epk-information">

              <div>
                <span>ARTIST</span>
                <strong>LURD HENRY</strong>
              </div>

              <div>
                <span>GENRE</span>
                <strong>AFROBEATS / AFROFUSION</strong>
              </div>

              <div>
                <span>ORIGIN</span>
                <strong>NIGERIA</strong>
              </div>

              <div>
                <span>BASE</span>
                <strong>LAGOS</strong>
              </div>

              <div>
                <span>ROLE</span>
                <strong>SINGER / SONGWRITER</strong>
              </div>

            </div>

            <div className="epk-actions">

              <button
                onClick={handlePrint}
                className="button-primary"
              >
                <Download size={17} />
                DOWNLOAD / PRINT EPK
              </button>

              <a
                href={`mailto:${ARTIST.email}?subject=Media%20Enquiry%20-%20Lurd%20Henry`}
                className="button-outline"
              >
                MEDIA ENQUIRY <ArrowUpRight size={16} />
              </a>

            </div>

            <p className="epk-note">
              For press photography, extended biography,
              music and professional enquiries, contact management.
            </p>

          </div>

        </section>

        {/* ================= CONTACT ================= */}

        <section className="contact-section" id="contact">

          <div className="contact-inner">

            <span className="eyebrow">LET'S CREATE SOMETHING.</span>

            <h2>
              THE NEXT
              <br />
              <span>CHAPTER</span>
              <br />
              STARTS HERE.
            </h2>

            <p>
              For bookings, collaborations, media enquiries,
              partnerships and other professional opportunities.
            </p>

            <div className="contact-actions">

              <a
                href={`mailto:${ARTIST.email}`}
                className="button-primary"
              >
                <Mail size={17} />
                CONTACT MANAGEMENT
              </a>

              <button
                className="button-outline"
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "COPIED!" : "COPY EMAIL"}
              </button>

            </div>

            <div className="contact-email">
              {ARTIST.email}
            </div>

          </div>

        </section>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div className="footer-top">

          <a href="#home" className="footer-brand">
            LURD<span>HENRY</span><i>.</i>
          </a>

          <p>
            A SOUND WITHOUT BOUNDARIES.
            <br />
            LAGOS, NIGERIA.
          </p>

          <div className="footer-socials">

            <SocialLink href={ARTIST.instagram} label="Instagram">
              <Instagram />
            </SocialLink>

            <SocialLink href={ARTIST.youtube} label="YouTube">
              <Youtube />
            </SocialLink>

            <SocialLink href={`mailto:${ARTIST.email}`} label="Email">
              <Mail />
            </SocialLink>

          </div>

        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} LURD HENRY. ALL RIGHTS RESERVED.</span>
          <span>INDEPENDENT SPIRIT. GLOBAL SOUND.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>

      </footer>

    </div>
  );
}

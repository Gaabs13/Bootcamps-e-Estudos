import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useIdioma } from '../contexts/IdiomaContext';

const scenes = [
  {
    id: 'gaming',
    video: 'https://videos.pexels.com/video-files/7914824/7914824-hd_1920_1080_30fps.mp4',
    poster: 'https://images.pexels.com/videos/7914824/adult-arcade-band-blur-7914824.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200',
    title: 'heroGamingTitle',
    description: 'heroGamingDescription',
  },
  {
    id: 'office',
    video: 'https://videos.pexels.com/video-files/35331904/14970151_2560_1440_25fps.mp4',
    poster: 'https://images.pexels.com/videos/35331904/pexels-photo-35331904.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200',
    title: 'heroOfficeTitle',
    description: 'heroOfficeDescription',
  },
  {
    id: 'smartwatch',
    video: 'https://videos.pexels.com/video-files/8342831/8342831-hd_1920_1080_25fps.mp4',
    poster: 'https://images.pexels.com/videos/8342831/pexels-photo-8342831.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200',
    title: 'heroSmartwatchTitle',
    description: 'heroSmartwatchDescription',
  },
  {
    id: 'tablet',
    video: 'https://videos.pexels.com/video-files/1086533/1086533-hd_1280_720_25fps.mp4',
    poster: 'https://images.pexels.com/videos/1086533/free-video-1086533.jpg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200',
    title: 'heroTabletTitle',
    description: 'heroTabletDescription',
  },
  {
    id: 'laptop',
    video: 'https://videos.pexels.com/video-files/39645503/16901721_1080_1920_30fps.mp4',
    poster: 'https://images.pexels.com/videos/39645503/pexels-photo-39645503.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200',
    title: 'heroLaptopTitle',
    description: 'heroLaptopDescription',
  },
];

const slideDuration = 7000;

// Carrossel hero com cenas em vídeo, alternância automática e navegação por miniaturas.
function CinematicHero() {
  const { t } = useIdioma();
  const [activeIndex, setActiveIndex] = useState(0);
  const [interacting, setInteracting] = useState(false);
  const activeScene = scenes[activeIndex];

  useEffect(() => {
    if (interacting) return undefined;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % scenes.length);
    }, slideDuration);

    return () => window.clearInterval(interval);
  }, [interacting]);

  function moveSlide(offset) {
    setActiveIndex((current) => (current + offset + scenes.length) % scenes.length);
  }

  return (
    <section
      className="cinematic-hero"
      aria-roledescription={t('heroCarouselRole')}
      aria-label={t('heroCarouselLabel')}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
      }}
    >
      <div className="cinematic-hero__backdrop" key={activeScene.id}>
        <video
          src={activeScene.video}
          poster={activeScene.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      </div>
      <div className="cinematic-hero__shade" />

      <div className="cinematic-hero__side-controls" role="group" aria-label={t('heroCarouselControls')}>
        <button
          className="cinematic-hero__arrow cinematic-hero__arrow--previous"
          type="button"
          onClick={() => moveSlide(-1)}
          aria-label={t('heroPrevious')}
        >‹</button>
        <button
          className="cinematic-hero__arrow cinematic-hero__arrow--next"
          type="button"
          onClick={() => moveSlide(1)}
          aria-label={t('heroNext')}
        >›</button>
      </div>

      <div className="cinematic-hero__content">
        <p className="section-label">{t('heroEyebrow')}</p>
        <h1>{t('heroTitle')}</h1>
        <p className="cinematic-hero__intro">{t('heroDescription')}</p>
        <div className="cinematic-hero__story" aria-live="off" aria-atomic="true">
          <p className="cinematic-hero__scene-label">{t(activeScene.title)}</p>
          <p>{t(activeScene.description)}</p>
        </div>
        <Link className="hero-link" to="/produtos#lifestyle-catalog">
          {t('catalogTitle')} <span aria-hidden="true">↓</span>
        </Link>
      </div>

      <div className="cinematic-hero__footer">
        <div className="cinematic-hero__thumbnails" aria-label={t('heroChooseScene')}>
          {scenes.map((scene, index) => (
            <button
              className={`cinematic-hero__thumbnail${index === activeIndex ? ' is-active' : ''}`}
              key={scene.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={t('heroSelectScene', { number: index + 1, title: t(scene.title) })}
              aria-current={index === activeIndex ? 'true' : undefined}
            >
              <img src={scene.poster} alt="" loading="lazy" />
              <span>{t(scene.title)}</span>
            </button>
          ))}
        </div>
        <div className="cinematic-hero__footer-bottom">
          <div className="cinematic-hero__indicators" role="group" aria-label={t('heroChooseScene')}>
            {scenes.map((scene, index) => (
              <button
                className={`cinematic-hero__indicator${index === activeIndex ? ' is-active' : ''}`}
                key={scene.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={t('heroSelectScene', { number: index + 1, title: t(scene.title) })}
                aria-current={index === activeIndex ? 'true' : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CinematicHero;

'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './immersive-journey.module.css';

// ======================================================
// CINEMATIC JOURNEY FILM
// A looping, muted product film over its WebP poster.
//
// • Nothing is requested until `poster` or `load` is true.
// • A loaded film is cued on its hero frame (the poster),
//   so the hand-over from still image to motion is seamless.
// • It plays only while `play` is true; otherwise it pauses
//   on its current frame.
// • `stillOnly` (reduced motion, data saver) never loads video.
// • If neither source can play, the poster stays.
// ======================================================

const BASE = '/immersive-web/journey';

// ============================================
// CLOUDINARY OPTIMIZED JOURNEY MOTION GRAPHICS
// ============================================

const CLOUDINARY_BASE =
  'https://res.cloudinary.com/firstnotchsolutions/video/upload';

const VIDEO_OPTIMIZATION =
  'c_limit,w_1280/q_auto:good';

const CLOUDINARY_VIDEOS: Record<string, string> = {
  brief: 'v1797323130/brief',
  design: 'v1797323132/design',
  build: 'v1797323131/build',
  test: 'v1797323130/test',
  launch: 'v1797323129/launch',
};

// ============================================
// VIDEO URL GENERATOR
// ============================================

function getFilmUrl(
  name: string,
  format: 'webm' | 'mp4'
): string {
  const video = CLOUDINARY_VIDEOS[name.toLowerCase()];

  if (!video) {
    return `${BASE}/${name}.${format}`;
  }

  return `${CLOUDINARY_BASE}/${VIDEO_OPTIMIZATION}/${video}.${format}`;
}
const FPS = 30;

/** hero frame of each 7 s loop: the frame the poster was taken from */
export const JOURNEY_FILMS = {
  brief: { posterFrame: 151 },
  design: { posterFrame: 160 },
  build: { posterFrame: 151 },
  test: { posterFrame: 155 },
  launch: { posterFrame: 172 },
} as const;

export type JourneyFilmName = keyof typeof JOURNEY_FILMS;

type Props = {
  name: JourneyFilmName;
  /** request the video (the active scene and its neighbours) */
  load: boolean;
  /** show the poster image */
  poster: boolean;
  /** play now */
  play: boolean;
  /** posters only: reduced motion or a constrained connection */
  stillOnly: boolean;
};

export default function JourneyFilm({ name, load, poster, play, stillOnly }: Props) {
  const [failed, setFailed] = useState(false);
  const useVideo = load && !stillOnly && !failed;

  return (
    <div className={styles.film} aria-hidden="true">
      {(poster || useVideo) && (
        <img
          className={styles.filmPoster}
          src={`${BASE}/${name}.webp`}
          alt=""
          width={1440}
          height={960}
          decoding="async"
          draggable={false}
        />
      )}
      {useVideo && <FilmVideo name={name} play={play} onFail={() => setFailed(true)} />}
    </div>
  );
}

function FilmVideo({ name, play, onFail }: { name: JourneyFilmName; play: boolean; onFail: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [shown, setShown] = useState(false);
  const posterTime = JOURNEY_FILMS[name].posterFrame / FPS;

  // cue the hero frame once metadata exists; abort the download on unmount
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    let cued = false;
    const cue = () => {
      if (cued) return;
      cued = true;
      v.currentTime = posterTime;
    };
    if (v.readyState >= HTMLMediaElement.HAVE_METADATA) cue();
    else v.addEventListener('loadedmetadata', cue);

    return () => {
      v.removeEventListener('loadedmetadata', cue);
      // only once React has detached it (not during Strict Mode's re-run)
      if (!v.isConnected) {
        v.pause();
        v.querySelectorAll('source').forEach((source) => source.remove());
        v.removeAttribute('src');
        v.load();
      }
    };
  }, [posterTime]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (play) {
      // autoplay can still be refused (power saving): the poster stays visible
      v.play().catch(() => undefined);
    } else {
      v.pause();
    }
  }, [play]);

  return (
    <video
      ref={video}
      className={`${styles.filmVideo} ${shown ? styles.filmShown : ''}`}
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      disableRemotePlayback
      tabIndex={-1}
      onSeeked={() => setShown(true)}
      onPlaying={() => setShown(true)}
      onError={onFail}
    >
      <source src={getFilmUrl(name, 'webm')} type="video/webm" />
      <source src={getFilmUrl(name, 'mp4')} type="video/mp4" onError={onFail} />
    </video>
  );
}

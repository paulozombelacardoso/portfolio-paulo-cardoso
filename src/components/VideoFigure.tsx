import React from "react";

interface VideoFigureProps {
  src: string;
  title: string;
  caption: string;
  portrait?: boolean;
}

/** Vídeo que só é descarregado quando a pessoa carrega em reproduzir. */
export function VideoFigure({ src, title, caption, portrait = false }: VideoFigureProps) {
  const poster = src.replace(/\.\w+$/, "-poster.webp");

  // Reproduzir um vídeo pausa os restantes.
  const pauseOthers = (event: React.SyntheticEvent<HTMLVideoElement>) => {
    document.querySelectorAll("video").forEach((video) => {
      if (video !== event.currentTarget) video.pause();
    });
  };

  return (
    <figure className={`video-figure ${portrait ? "is-portrait" : ""}`}>
      <video src={src} poster={poster} controls playsInline preload="none" onPlay={pauseOthers} aria-label={title} />
      <figcaption>
        <strong>{title}</strong>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}

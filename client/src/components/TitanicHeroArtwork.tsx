import React from "react";

type TitanicHeroArtworkProps = {
  desktopImage: string;
  mobileImage: string;
  alt: string;
};

export default function TitanicHeroArtwork({ desktopImage, mobileImage, alt }: TitanicHeroArtworkProps) {
  return (
    <picture className="block h-full w-full" data-testid="titanic-header-picture">
      <source media="(max-width: 767px)" srcSet={mobileImage} />
      <img
        src={desktopImage}
        alt={alt}
        className="w-full h-full object-contain object-top"
        style={{ objectFit: "contain" }}
        data-testid="titanic-header-artwork"
        decoding="async"
        sizes="100vw"
      />
    </picture>
  );
}

const Images = Object.freeze({
  LOGO: "/images/logo.svg",
  PLACEHOLDER_USER: "/images/placeholder-user.png",
});

export default Images;

export type ImageProps = keyof typeof Images;
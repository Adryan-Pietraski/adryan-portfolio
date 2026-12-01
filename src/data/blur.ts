/**
 * Placeholders LQIP gerados a partir das próprias imagens (12x12, JPEG q35).
 * Evitam o "pop-in" abrupto quando a imagem entra na viewport:
 * o next/image mostra este blur enquanto carrega. Zero JavaScript.
 *
 * Regerar: convert img.webp -resize 12x12! -quality 35 jpeg:- | base64 -w0
 */
export const BLUR: Record<string, string> = {
};

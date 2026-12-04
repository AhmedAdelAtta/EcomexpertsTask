const images = import.meta.glob('../assets/images/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function getImageUrl(filename) {
  if (!filename) return undefined;

  return images[`../assets/images/${filename}`];
}

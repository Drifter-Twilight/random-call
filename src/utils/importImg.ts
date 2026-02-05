export default function importImg(img: string) {
  return new URL(`../assets/images/cards/${img}.png`, import.meta.url).href
}

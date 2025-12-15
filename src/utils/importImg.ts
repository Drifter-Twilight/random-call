export default function importImg(img: string, path?: string) {
  if (path) {
    return new URL(`@/assets/images/${path}/${img}`, import.meta.url).href
  } else {
    return new URL(`@/assets/images/${img}`, import.meta.url).href
  }
}

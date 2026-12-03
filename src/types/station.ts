// Станция из API — только те поля, которые реально используем.
// Так учили 27.11: «типизировать можно не всё подряд».
export interface Station {
  code: string
  name: string
}

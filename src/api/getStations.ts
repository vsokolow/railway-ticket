import type { Station } from '../types/station'

// Все запросы к API живут отдельным файлом, а не внутри компонентов.
// Ссылка та, которую ментор дала на консультации 24.11 вместо мёртвой из ТЗ.
const STATIONS_URL =
  'https://raw.githubusercontent.com/prasenjit-27/Indian-Railway-Data/main/stations.json'

export const getStations = async (): Promise<Station[]> => {
  const response = await fetch(STATIONS_URL)

  if (!response.ok) {
    throw new Error(`Не удалось загрузить станции: ${response.status}`)
  }

  return response.json()
}

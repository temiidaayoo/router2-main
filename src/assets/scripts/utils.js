export const movies = [
  'tt1757678',
  'tt0120868',
  'tt0454921',
  'tt11378946',
  'tt1345836',
  'tt2560140',
  'tt1270797',
  'tt32916440',
  'tt0075148',
  'tt29268110',
  'tt12343534',
  'tt0318871',
]

export const apiUrl = 'https://www.omdbapi.com/?apikey=da73609&i='

export async function getMovieInfo(id) {
  const response = await fetch(apiUrl + id)
  return await response.json()
}

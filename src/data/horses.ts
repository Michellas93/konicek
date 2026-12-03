import rawHorses from '../../podklady/kone.json'

export type Horse = {
  id: string
  name: string
  age: number
  breed: string
  distanceKm: number
  likesYou: boolean
  bio: string
  interests: string[]
  photo: string
  photoUrl: string
}

const photoUrls = import.meta.glob<string>('../../podklady/kone/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const horses: Horse[] = rawHorses.map((horse) => ({
  ...horse,
  photoUrl: photoUrls[`../../podklady/${horse.photo}`] ?? '',
}))

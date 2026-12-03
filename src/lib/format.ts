const czechNumber = new Intl.NumberFormat('cs-CZ')

export function formatNumber(value: number): string {
  return czechNumber.format(value)
}

export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m od tebe`
  return `${formatNumber(km)} km od tebe`
}

export function yearsWord(age: number): string {
  if (age === 1) return 'rok'
  if (age >= 2 && age <= 4) return 'roky'
  return 'let'
}

export function formatAge(age: number): string {
  return `${formatNumber(age)} ${yearsWord(age)}`
}

export function formatMatchCount(count: number): string {
  if (count === 1) return '1 shodu'
  if (count >= 2 && count <= 4) return `${count} shody`
  return `${formatNumber(count)} shod`
}

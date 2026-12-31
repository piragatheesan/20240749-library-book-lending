export interface Book {
  id: number
  title: string
  author: string
  category: string
  year: number
  available: boolean
  description?: string
  cover?: string
  publisher?: string
  country?: string
}
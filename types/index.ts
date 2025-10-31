export interface Question {
  id: number
  question: string
  feature: string
  options: Array<{
    text: string
    value: boolean
  }>
}

export interface Temple {
  id: number
  name: string
  city: string
  latitude: number
  longitude: number
  image: string
  description: string
  features: {
    dresscode: boolean
    coconutcracking: boolean
    pradaksihna: boolean
  }
  rating: number
  reviews: number
}

export interface Badge {
  id: number
  name: string
  description: string
  icon: string
  requiredPhotos: number
}

export interface UserCheckIn {
  templeId: number
  date: string
  photo?: string
  notes?: string
}

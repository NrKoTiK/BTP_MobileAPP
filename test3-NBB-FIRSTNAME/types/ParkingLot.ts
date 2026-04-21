// These need to match the API: "https://parkapi1.vercel.app/api/lots/all"

// You can use this site to verify/generate the types:
// https://app.quicktype.io/

export type Location = {
  lat: number
  lng: number
}

export type ParkingLot = {
  zone: string
  name: string
  location: Location
}
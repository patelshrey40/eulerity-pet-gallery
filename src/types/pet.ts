export type ApiPet = {
  created: string
  description: string
  title: string
  url: string
}

export type Pet = ApiPet & {
  createdAt: number
  detailImageUrl: string
  id: string
  searchText: string
  thumbnailUrl: string
}

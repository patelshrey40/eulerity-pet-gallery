import { motion } from 'motion/react'
import styled from 'styled-components'
import { PetCard } from './PetCard'
import type { Pet } from '../types/pet'
import { staggerContainer } from '../utils/animations'

type PetGridProps = {
  pets: Pet[]
  selectedUrls: Set<string>
  onTogglePet: (url: string) => void
}

export function PetGrid({ pets, selectedUrls, onTogglePet }: PetGridProps) {
  return (
    <Grid aria-label="Pet gallery" variants={staggerContainer} initial="hidden" animate="visible">
      {pets.map((pet) => (
        <PetCard
          key={pet.url}
          pet={pet}
          selected={selectedUrls.has(pet.url)}
          onToggle={onTogglePet}
        />
      ))}
    </Grid>
  )
}

const Grid = styled(motion.ul)`
  display: grid;
  gap: 26px;
  grid-template-columns: 1fr;
  margin: 0;
  min-width: 0;
  padding: 0;
  width: 100%;

  @media (max-width: 679px) {
    max-width: calc(100vw - 40px);
    width: calc(100vw - 40px);
  }

  @media (min-width: 680px) {
    gap: 26px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1060px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  @media (min-width: 1500px) {
    gap: 28px;
  }
`

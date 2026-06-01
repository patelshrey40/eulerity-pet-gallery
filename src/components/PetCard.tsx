import { Check, Plus } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import type { Pet } from '../types/pet'
import { formatCreatedDate, toDateTime } from '../utils/dates'
import { buttonTap, cardReveal, selectedPop } from '../utils/animations'
import { petIdForPet } from '../utils/pets'

type PetCardProps = {
  pet: Pet
  selected: boolean
  onToggle: (url: string) => void
}

export function PetCard({ pet, selected, onToggle }: PetCardProps) {
  return (
    <Card data-selected={selected} variants={cardReveal} layout>
      <Article>
        <ImageFrame>
          <Image
            src={pet.thumbnailUrl}
            alt={pet.title}
            decoding="async"
            loading="lazy"
            sizes="(min-width: 1060px) 20vw, (min-width: 680px) 45vw, calc(100vw - 40px)"
          />
          <SelectButton
            type="button"
            aria-label={`${selected ? 'Deselect' : 'Select'} ${pet.title}`}
            aria-pressed={selected}
            animate={selected ? 'selected' : 'idle'}
            onClick={() => onToggle(pet.url)}
            variants={selectedPop}
            whileTap={buttonTap}
          >
            {selected ? <Check size={18} aria-hidden /> : <Plus size={18} aria-hidden />}
          </SelectButton>
        </ImageFrame>
        <Content>
          <Title>
            <DetailLink to={`/pets/${petIdForPet(pet)}`}>{pet.title}</DetailLink>
          </Title>
          <Description>{pet.description}</Description>
          <Created dateTime={toDateTime(pet.created)}>{formatCreatedDate(pet.created)}</Created>
        </Content>
      </Article>
    </Card>
  )
}

const Card = styled(motion.li)`
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: 0 10px 28px rgba(13, 27, 61, 0.05);
  list-style: none;
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
  width: 100%;
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease,
    transform 160ms ease;

  &:hover {
    border-color: rgba(30, 64, 255, 0.3);
    box-shadow: 0 16px 36px rgba(13, 27, 61, 0.09);
    transform: translateY(-1px);
  }

  &:hover img {
    transform: scale(1.035);
  }

  &[data-selected='true'] {
    border-color: var(--accent);
    box-shadow: 0 0 0 1px var(--accent), 0 14px 34px rgba(30, 64, 255, 0.1);
  }
`

const Article = styled.article`
  display: flex;
  flex-direction: column;
  height: 100%;
  min-width: 0;
`

const ImageFrame = styled.div`
  aspect-ratio: 4 / 3;
  background: var(--surface-muted);
  overflow: hidden;
  position: relative;

  @media (max-width: 1059px) {
    aspect-ratio: 16 / 9;
  }
`

const Image = styled.img`
  height: 100%;
  max-width: none;
  object-fit: cover;
  transition: transform 240ms ease;
  width: 100%;
`

const SelectButton = styled(motion.button)`
  align-items: center;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(13, 27, 61, 0.1);
  border-radius: 999px;
  box-shadow: 0 8px 18px rgba(13, 27, 61, 0.14);
  color: var(--ink);
  display: inline-flex;
  height: 42px;
  justify-content: center;
  position: absolute;
  right: 12px;
  top: 12px;
  transition:
    background 160ms ease,
    color 160ms ease,
    transform 160ms ease;
  width: 42px;

  &:hover {
    transform: scale(1.04);
  }

  &:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 2px;
  }

  &[aria-pressed='true'] {
    background: var(--accent);
    color: #ffffff;
  }

  @media (max-width: 679px) {
    height: 58px;
    right: 16px;
    top: 16px;
    width: 58px;

    svg {
      height: 26px;
      width: 26px;
    }
  }
`

const Content = styled.div`
  display: grid;
  gap: 8px;
  grid-template-rows: auto 1fr auto;
  min-height: 124px;
  padding: 16px 18px 15px;

  @media (max-width: 679px) {
    gap: 9px;
    min-height: 146px;
    padding: 22px 24px 20px;
  }
`

const Title = styled.h2`
  color: var(--ink);
  font-size: 1.12rem;
  letter-spacing: 0;
  line-height: 1.2;
  margin: 0;

  @media (max-width: 679px) {
    font-size: 1.45rem;
  }
`

const DetailLink = styled(Link)`
  color: inherit;
  text-decoration: none;

  &:hover {
    color: var(--accent);
  }

  &:focus-visible {
    border-radius: 4px;
    outline: 3px solid var(--focus);
    outline-offset: 2px;
  }
`

const Description = styled.p`
  color: var(--muted);
  display: -webkit-box;
  font-size: 0.92rem;
  line-height: 1.38;
  margin: 0;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;

  @media (max-width: 679px) {
    font-size: 1.08rem;
    line-height: 1.42;
  }
`

const Created = styled.time`
  color: var(--ink);
  font-size: 0.72rem;
  font-weight: 900;
  text-transform: uppercase;

  @media (max-width: 679px) {
    font-size: 1.08rem;
    text-transform: none;
  }
`

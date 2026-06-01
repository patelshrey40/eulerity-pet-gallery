import { ArrowLeft, Check, Download, Plus } from 'lucide-react'
import { motion } from 'motion/react'
import { Link, useParams } from 'react-router-dom'
import styled from 'styled-components'
import { PageHeader } from '../components/PageHeader'
import { StatusView } from '../components/StatusView'
import { useSelection } from '../context/useSelection'
import { usePets } from '../hooks/usePets'
import { buttonTap, fadeUp, staggerContainer } from '../utils/animations'
import { formatCreatedDate, toDateTime } from '../utils/dates'
import { downloadPetImages } from '../utils/downloads'
import { findPetById } from '../utils/pets'

export function PetDetailPage() {
  const { petId } = useParams()
  const { error, isLoading, pets, refetch } = usePets()
  const { selectedUrls, toggleSelection } = useSelection()
  const pet = findPetById(pets, petId)
  const isSelected = pet ? selectedUrls.has(pet.url) : false

  if (isLoading) {
    return <StatusView title="Loading pet" message="Fetching this pet from the Eulerity feed." />
  }

  if (error) {
    return (
      <StatusView
        title="Could not load pet"
        message={error}
        action={
          <RetryButton type="button" onClick={refetch}>
            Try again
          </RetryButton>
        }
      />
    )
  }

  if (!pet) {
    return (
      <StatusView
        title="Pet not found"
        message="This pet is not part of the current Eulerity feed."
        action={<BackLink to="/">Back to gallery</BackLink>}
      />
    )
  }

  return (
    <PageMotion variants={fadeUp} initial="hidden" animate="visible" exit="exit">
      <PageHeader eyebrow="Pet detail" title={pet.title}>
        {pet.description}
      </PageHeader>

      <DetailLayout variants={staggerContainer} initial="hidden" animate="visible">
        <Image
          src={pet.detailImageUrl}
          alt={pet.title}
          decoding="async"
          sizes="(max-width: 840px) 100vw, 65vw"
        />
        <DetailPanel variants={fadeUp}>
          <MetaLabel>Created</MetaLabel>
          <Created dateTime={toDateTime(pet.created)}>{formatCreatedDate(pet.created)}</Created>

          <Actions>
            <PrimaryButton
              type="button"
              onClick={() => void downloadPetImages([pet])}
              whileTap={buttonTap}
            >
              <Download size={18} aria-hidden />
              Download image
            </PrimaryButton>
            <Button
              type="button"
              aria-pressed={isSelected}
              onClick={() => toggleSelection(pet.url)}
              whileTap={buttonTap}
            >
              {isSelected ? <Check size={18} aria-hidden /> : <Plus size={18} aria-hidden />}
              {isSelected ? 'Selected' : 'Add to selection'}
            </Button>
          </Actions>

          <BackLink to="/">
            <ArrowLeft size={18} aria-hidden />
            Back to gallery
          </BackLink>
        </DetailPanel>
      </DetailLayout>
    </PageMotion>
  )
}

const PageMotion = styled(motion.div)`
  display: grid;
  gap: 24px;
`

const DetailLayout = styled(motion.section)`
  display: grid;
  gap: 24px;
  grid-template-columns: minmax(0, 1.3fr) minmax(280px, 0.7fr);

  @media (max-width: 840px) {
    grid-template-columns: 1fr;
  }
`

const Image = styled(motion.img).attrs({
  variants: fadeUp,
})`
  aspect-ratio: 4 / 3;
  background: var(--surface-muted);
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--shadow-soft);
  height: 100%;
  object-fit: cover;
  width: 100%;
`

const DetailPanel = styled(motion.aside)`
  align-self: start;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--shadow-soft);
  display: grid;
  gap: 14px;
  padding: 22px;
`

const MetaLabel = styled.p`
  color: var(--muted-strong);
  font-size: 0.78rem;
  font-weight: 800;
  margin: 0;
  text-transform: uppercase;
`

const Created = styled.time`
  color: var(--ink);
  font-size: 1.1rem;
  font-weight: 800;
`

const Actions = styled.div`
  display: grid;
  gap: 10px;
  margin-top: 8px;
`

const Button = styled(motion.button)`
  align-items: center;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  color: var(--ink);
  display: inline-flex;
  font-weight: 800;
  gap: 8px;
  justify-content: center;
  min-height: 42px;
  padding: 9px 13px;

  &:hover {
    border-color: rgba(15, 118, 110, 0.46);
  }

  &:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 2px;
  }

  &[aria-pressed='true'] {
    border-color: var(--accent);
    color: var(--accent-strong);
  }
`

const PrimaryButton = styled(Button)`
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;

  &:hover {
    background: var(--accent-strong);
    border-color: var(--accent-strong);
  }
`

const RetryButton = styled(PrimaryButton)`
  margin-top: 8px;
`

const BackLink = styled(Link)`
  align-items: center;
  color: var(--accent-strong);
  display: inline-flex;
  font-weight: 800;
  gap: 8px;
  justify-self: start;
  margin-top: 8px;
  text-decoration: none;

  &:hover {
    color: var(--ink);
  }

  &:focus-visible {
    border-radius: 4px;
    outline: 3px solid var(--focus);
    outline-offset: 2px;
  }
`

import { ArrowLeft } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { PageHeader } from '../components/PageHeader'
import { fadeUp, staggerContainer } from '../utils/animations'

export function AboutPage() {
  return (
    <PageMotion variants={fadeUp} initial="hidden" animate="visible" exit="exit">
      <PageHeader eyebrow="About" title="Find, match, and save your favorite pets">
        Eulerity Pet Gallery is a calm, visual way to browse a live collection of pets, compare
        their details, and download the images you want to keep.
      </PageHeader>

      <Content variants={staggerContainer} initial="hidden" animate="visible">
        <Section variants={fadeUp}>
          <h2>Browse with focus</h2>
          <p>
            The gallery brings each pet forward with a large image, name, description, and created
            date. Search and sorting controls help narrow the collection without interrupting the
            browsing flow.
          </p>
        </Section>

        <Section variants={fadeUp}>
          <h2>Build a collection</h2>
          <p>
            Select one pet or many, review the selected count and estimated file size, then download
            the original source images when your collection is ready.
          </p>
        </Section>

        <Section variants={fadeUp}>
          <h2>Designed for every screen</h2>
          <p>
            The experience adapts from a compact mobile list to a spacious desktop gallery, with
            clear controls, readable cards, and motion that keeps interactions feeling responsive.
          </p>
        </Section>

        <BackLink to="/">
          <ArrowLeft size={18} aria-hidden />
          Back to gallery
        </BackLink>
      </Content>
    </PageMotion>
  )
}

const PageMotion = styled(motion.div)`
  display: grid;
  gap: 24px;
`

const Content = styled(motion.div)`
  display: grid;
  gap: 18px;
  max-width: 760px;
`

const Section = styled(motion.section)`
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 22px;

  h2 {
    color: var(--ink);
    font-size: 1.15rem;
    letter-spacing: 0;
    margin: 0 0 8px;
  }

  p {
    color: var(--muted);
    margin: 0;
  }
`

const BackLink = styled(Link)`
  align-items: center;
  background: var(--accent);
  border-radius: 8px;
  color: #ffffff;
  display: inline-flex;
  font-weight: 800;
  gap: 8px;
  justify-self: start;
  padding: 10px 14px;
  text-decoration: none;

  &:hover {
    background: var(--accent-strong);
  }

  &:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 2px;
  }
`

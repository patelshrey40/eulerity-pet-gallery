import { ArrowLeft } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { PageHeader } from '../components/PageHeader'
import { fadeUp, staggerContainer } from '../utils/animations'

export function AboutPage() {
  return (
    <PageMotion variants={fadeUp} initial="hidden" animate="visible" exit="exit">
      <PageHeader eyebrow="About me" title="A production-minded React submission">
        I built this take-home as a compact front-end system that favors explicit data flow,
        accessible controls, and behavior that is easy to verify.
      </PageHeader>

      <Content variants={staggerContainer} initial="hidden" animate="visible">
        <Section variants={fadeUp}>
          <h2>What it demonstrates</h2>
          <p>
            The app fetches live pet data, keeps selection state shared across the gallery flow,
            filters and sorts predictably, and downloads selected image files from their source
            URLs.
          </p>
        </Section>

        <Section variants={fadeUp}>
          <h2>Code approach</h2>
          <p>
            The code is intentionally small: typed API access, one custom data hook, pure helpers
            for search and sorting, and styled-components for layout and visual states.
          </p>
        </Section>

        <Section variants={fadeUp}>
          <h2>Quality bar</h2>
          <p>
            Components use semantic buttons, labels, visible focus states, responsive grids, and
            direct tests for the behavior most likely to regress.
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

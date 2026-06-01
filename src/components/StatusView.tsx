import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import styled from 'styled-components'
import { fadeUp } from '../utils/animations'

type StatusViewProps = {
  title: string
  message: string
  action?: ReactNode
}

export function StatusView({ title, message, action }: StatusViewProps) {
  return (
    <Panel role="status" aria-live="polite" variants={fadeUp} initial="hidden" animate="visible">
      <h2>{title}</h2>
      <p>{message}</p>
      {action}
    </Panel>
  )
}

const Panel = styled(motion.section)`
  align-items: center;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  color: var(--muted);
  display: grid;
  gap: 10px;
  justify-items: center;
  min-height: 260px;
  padding: 36px 24px;
  text-align: center;

  h2 {
    color: var(--ink);
    font-size: 1.4rem;
    letter-spacing: 0;
    margin: 0;
  }

  p {
    margin: 0;
    max-width: 440px;
  }
`

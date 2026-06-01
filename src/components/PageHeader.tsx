import type { ReactNode } from 'react'
import styled from 'styled-components'

type PageHeaderProps = {
  eyebrow: string
  title: string
  children: ReactNode
}

export function PageHeader({ eyebrow, title, children }: PageHeaderProps) {
  return (
    <Header>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Title>{title}</Title>
      <Copy>{children}</Copy>
    </Header>
  )
}

const Header = styled.section`
  display: grid;
  gap: 10px;
  margin-bottom: 28px;
  max-width: 760px;
`

const Eyebrow = styled.p`
  color: var(--accent-strong);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0;
  margin: 0;
  text-transform: uppercase;
`

const Title = styled.h1`
  color: var(--ink);
  font-size: clamp(2.2rem, 6vw, 4.8rem);
  letter-spacing: 0;
  line-height: 0.98;
  margin: 0;
`

const Copy = styled.p`
  color: var(--muted);
  font-size: 1.05rem;
  margin: 0;
  max-width: 680px;
`

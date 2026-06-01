import { LayoutGrid, PawPrint, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { buttonTap, cardReveal, fadeUp, staggerContainer } from '../utils/animations'

const MotionLink = motion.create(Link)

export function LandingPage() {
  return (
    <LandingRoot>
      <HeroStage initial={{ opacity: 0, scale: 0.992 }} animate={{ opacity: 1, scale: 1 }}>
        <HeroImage
          src="/landing/hero-pet-path-clean.png"
          alt="Illustrated pets moving through a playful gallery path"
          decoding="async"
          initial={{ opacity: 0, scale: 1.035 }}
          animate={{ opacity: 0.88, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />

        <Pattern aria-hidden>
          <PawPrint size={42} />
          <Sparkles size={30} />
          <PawPrint size={34} />
          <Sparkles size={24} />
        </Pattern>

        <HeroContent variants={staggerContainer} initial="hidden" animate="visible">
          <BrandMark aria-label="Eulerity Pet Gallery" variants={fadeUp}>
            <BrandName>
              Eulerity
              <PawDot aria-hidden>
                <PawPrint size={30} />
              </PawDot>
            </BrandName>
            <BrandSubline>Pet Gallery</BrandSubline>
          </BrandMark>

          <Tagline variants={fadeUp}>Find. Match. Love.</Tagline>

          <FlowRow aria-label="Landing animation steps" variants={staggerContainer}>
            <FlowChip data-step="1" variants={cardReveal}>Find</FlowChip>
            <FlowLine />
            <FlowChip data-step="2" variants={cardReveal}>Match</FlowChip>
            <FlowLine />
            <FlowChip data-step="3" variants={cardReveal}>Love</FlowChip>
          </FlowRow>
        </HeroContent>

        <GalleryEntry
          to="/gallery"
          aria-label="Open gallery"
          initial={{ opacity: 0, x: '-50%', y: 18, scale: 0.94 }}
          animate={{ opacity: 1, x: '-50%', y: 0, scale: 1 }}
          whileHover={{ x: '-50%', y: -3, scale: 1.03 }}
          whileTap={{ ...buttonTap, x: '-50%' }}
          transition={{ delay: 0.38, duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <EntryIcon>
            <LayoutGrid size={34} aria-hidden />
          </EntryIcon>
          <EntryLabel>Gallery</EntryLabel>
        </GalleryEntry>
      </HeroStage>
    </LandingRoot>
  )
}

const LandingRoot = styled.main`
  align-items: center;
  background:
    radial-gradient(circle at 20% 16%, rgba(255, 209, 228, 0.42), transparent 24%),
    radial-gradient(circle at 84% 12%, rgba(255, 230, 0, 0.24), transparent 22%),
    var(--page);
  display: grid;
  min-height: 100svh;
  padding: 16px;

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 1ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
    }
  }
`

const HeroStage = styled(motion.section)`
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--shadow-lifted);
  display: grid;
  isolation: isolate;
  min-height: calc(100svh - 32px);
  overflow: hidden;
  place-items: center;
  position: relative;

  &::after {
    background: linear-gradient(180deg, rgba(255, 253, 247, 0.82), rgba(255, 253, 247, 0.1) 58%);
    content: '';
    inset: 0;
    pointer-events: none;
    position: absolute;
    z-index: -1;
  }
`

const HeroImage = styled(motion.img)`
  height: 100%;
  inset: 0;
  object-fit: cover;
  object-position: 50% 52%;
  opacity: 0.88;
  position: absolute;
  width: 100%;
  z-index: -2;

  @media (max-width: 900px) {
    object-position: 50% 58%;
  }

  @media (max-width: 520px) {
    object-position: 50% 62%;
  }
`

const Pattern = styled.div`
  color: rgba(30, 64, 255, 0.16);
  inset: 0;
  pointer-events: none;
  position: absolute;

  svg {
    animation: floatMark 4s ease-in-out infinite;
    position: absolute;
  }

  svg:nth-child(1) {
    color: rgba(255, 230, 0, 0.42);
    left: 8%;
    top: 14%;
  }

  svg:nth-child(2) {
    color: var(--petal);
    left: 23%;
    top: 10%;
  }

  svg:nth-child(3) {
    color: rgba(13, 27, 61, 0.14);
    right: 8%;
    top: 26%;
  }

  svg:nth-child(4) {
    color: var(--lemon);
    right: 16%;
    top: 15%;
  }

  @keyframes floatMark {
    0%,
    100% {
      transform: translateY(0);
    }

    50% {
      transform: translateY(-10px);
    }
  }

  @media (max-width: 720px) {
    display: none;
  }
`

const HeroContent = styled(motion.div)`
  align-self: start;
  display: grid;
  gap: 24px;
  justify-items: center;
  padding: 12vh 24px 220px;
  text-align: center;

  @media (max-width: 720px) {
    gap: 20px;
    padding-top: 13vh;
  }

  @media (max-width: 520px) {
    padding-top: 10vh;
  }
`

const BrandMark = styled(motion.div)`
  display: grid;
  gap: 8px;
  justify-items: center;
`

const BrandName = styled.h1`
  color: var(--accent);
  font-size: 6.25rem;
  font-weight: 1000;
  letter-spacing: 0;
  line-height: 0.86;
  margin: 0;
  position: relative;
  text-shadow: 0 14px 34px rgba(30, 64, 255, 0.14);

  @media (max-width: 860px) {
    font-size: 4.75rem;
  }

  @media (max-width: 520px) {
    font-size: 3.35rem;
  }
`

const PawDot = styled.span`
  color: var(--lemon);
  position: absolute;
  right: 25.5%;
  top: -16px;

  svg {
    filter: drop-shadow(0 5px 0 rgba(13, 27, 61, 0.08));
  }

  @media (max-width: 520px) {
    top: -12px;

    svg {
      height: 22px;
      width: 22px;
    }
  }
`

const BrandSubline = styled.p`
  color: #f4719c;
  font-size: 2rem;
  font-weight: 900;
  letter-spacing: 0;
  line-height: 1;
  margin: 0;

  @media (max-width: 520px) {
    font-size: 1.35rem;
  }
`

const Tagline = styled(motion.p)`
  color: var(--ink);
  font-size: 2.15rem;
  font-weight: 1000;
  line-height: 1.1;
  margin: 0;

  @media (max-width: 520px) {
    font-size: 1.6rem;
  }
`

const FlowRow = styled(motion.div)`
  align-items: center;
  display: grid;
  grid-template-columns: auto 48px auto 48px auto;
  margin-top: 6px;

  @media (max-width: 520px) {
    grid-template-columns: auto 26px auto 26px auto;
  }
`

const FlowChip = styled(motion.span)`
  align-items: center;
  background: rgba(255, 255, 255, 0.74);
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--ink);
  display: inline-flex;
  font-size: 0.82rem;
  font-weight: 900;
  height: 36px;
  justify-content: center;
  min-width: 74px;
  padding: 0 14px;

  &[data-step='2'] {
    background: var(--petal);
  }

  &[data-step='3'] {
    background: var(--lemon);
  }

  @media (max-width: 520px) {
    min-width: 58px;
    padding: 0 10px;
  }
`

const FlowLine = styled.span`
  background: repeating-linear-gradient(
    90deg,
    var(--accent),
    var(--accent) 6px,
    transparent 6px,
    transparent 12px
  );
  height: 2px;
  opacity: 0.58;
`

const GalleryEntry = styled(MotionLink)`
  align-items: center;
  bottom: 54px;
  color: #ffffff;
  display: grid;
  gap: 10px;
  justify-items: center;
  left: 50%;
  position: absolute;
  text-decoration: none;

  &:focus-visible {
    border-radius: 8px;
    outline: 4px solid var(--focus);
    outline-offset: 8px;
  }

  @media (max-width: 900px) {
    bottom: 46px;
  }

  @media (max-width: 520px) {
    bottom: 34px;
  }
`

const EntryIcon = styled.span`
  align-items: center;
  background: var(--lemon);
  border: 6px solid #ffffff;
  border-radius: 999px;
  box-shadow: 0 18px 40px rgba(13, 27, 61, 0.22);
  color: var(--accent);
  display: inline-flex;
  height: 86px;
  justify-content: center;
  position: relative;
  transition:
    background 160ms ease,
    color 160ms ease,
    transform 160ms ease;
  width: 86px;

  &::before,
  &::after {
    background: var(--lemon);
    border-radius: 999px;
    content: '';
    height: 4px;
    position: absolute;
    top: 50%;
    width: 34px;
  }

  &::before {
    left: -42px;
    transform: rotate(18deg);
  }

  &::after {
    right: -42px;
    transform: rotate(-18deg);
  }

  ${GalleryEntry}:hover & {
    background: #ffffff;
    color: var(--accent-strong);
    transform: translateY(-3px) scale(1.03);
  }

  @media (max-width: 520px) {
    height: 74px;
    width: 74px;

    &::before,
    &::after {
      width: 24px;
    }

    &::before {
      left: -30px;
    }

    &::after {
      right: -30px;
    }
  }
`

const EntryLabel = styled.span`
  color: #ffffff;
  font-size: 1.05rem;
  font-weight: 1000;
  text-shadow: 0 2px 10px rgba(13, 27, 61, 0.22);
`

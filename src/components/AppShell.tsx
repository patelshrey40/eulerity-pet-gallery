import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { Check, Download, LayoutGrid, Menu, PawPrint, UserRound } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import styled from 'styled-components'
import { useSelection } from '../context/useSelection'
import { usePets } from '../hooks/usePets'
import { useImageSizes } from '../hooks/useImageSizes'
import { downloadPetImages } from '../utils/downloads'
import { formatFileSize } from '../utils/fileSizes'

type AppShellProps = {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const { selectedCount, selectedUrls } = useSelection()
  const { pets } = usePets()
  const [isDownloading, setIsDownloading] = useState(false)
  const selectedPets = useMemo(
    () => pets.filter((pet) => selectedUrls.has(pet.url)),
    [pets, selectedUrls],
  )
  const imageSizes = useImageSizes(selectedPets)
  const selectedSizeLabel = useMemo(() => {
    const selectedSize = selectedPets.reduce(
      (total, pet) => {
        const size = imageSizes.get(pet.url)

        return {
          bytes: total.bytes + (size ?? 0),
          unknownCount: total.unknownCount + (typeof size === 'number' ? 0 : 1),
        }
      },
      { bytes: 0, unknownCount: 0 },
    )

    return selectedPets.length > 0 && selectedSize.unknownCount > 0
      ? `${formatFileSize(selectedSize.bytes)}+ estimated`
      : `${formatFileSize(selectedSize.bytes)} estimated`
  }, [imageSizes, selectedPets])

  const handleSidebarDownload = async () => {
    if (selectedPets.length === 0 || isDownloading) {
      return
    }

    setIsDownloading(true)

    try {
      await downloadPetImages(selectedPets)
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <Shell>
      <Header>
        <HeaderInner>
          <Brand to="/" aria-label="Eulerity Pet Gallery home">
            <BrandIcon aria-hidden>
              <PawPrint size={22} />
            </BrandIcon>
            <BrandText>
              <strong>Eulerity</strong>
              <span>Pet Gallery</span>
            </BrandText>
          </Brand>
          <Nav aria-label="Primary navigation">
            <NavItem to="/gallery">
              <DesktopNavIcon data-nav-icon>
                <LayoutGrid size={18} aria-hidden />
              </DesktopNavIcon>
              <MobileNavIcon data-nav-icon>
                <Menu size={28} aria-hidden />
              </MobileNavIcon>
              <span>Gallery</span>
            </NavItem>
            <NavItem to="/about">
              <UserRound size={18} aria-hidden />
              <span>About</span>
            </NavItem>
          </Nav>

          <SelectionPanel aria-label="Selected pet summary">
            <SelectionMeta>
              <SelectionIcon aria-hidden>
                <Check size={18} />
              </SelectionIcon>
              <span>
                <strong>{selectedCount} selected</strong>
                <small>{selectedSizeLabel}</small>
              </span>
            </SelectionMeta>
            <SidebarDownload
              type="button"
              disabled={selectedCount === 0 || isDownloading}
              onClick={handleSidebarDownload}
            >
              <Download size={18} aria-hidden />
              {isDownloading ? 'Downloading' : 'Download selected'}
            </SidebarDownload>
          </SelectionPanel>
        </HeaderInner>
      </Header>
      <Main>{children}</Main>
    </Shell>
  )
}

const Shell = styled.div`
  display: grid;
  grid-template-columns: 272px minmax(0, 1fr);
  min-height: 100vh;
  background:
    radial-gradient(circle at 10% 8%, rgba(255, 209, 228, 0.46), transparent 22%),
    radial-gradient(circle at 90% 0%, rgba(255, 230, 0, 0.24), transparent 24%),
    var(--page);

  @media (max-width: 1160px) {
    display: block;
  }
`

const Header = styled.header`
  position: sticky;
  top: 0;
  align-self: start;
  height: 100vh;
  z-index: 20;
  border-right: 1px solid var(--line);
  background: rgba(255, 253, 247, 0.78);
  backdrop-filter: blur(16px);

  @media (max-width: 1160px) {
    height: auto;
    border-bottom: 1px solid var(--line);
    border-right: 0;
  }

  @media (max-width: 679px) {
    position: relative;
    background: rgba(255, 247, 230, 0.94);
  }
`

const HeaderInner = styled.div`
  display: flex;
  align-items: stretch;
  flex-direction: column;
  gap: 34px;
  height: 100%;
  padding: 36px 28px;

  @media (max-width: 1160px) {
    align-items: center;
    flex-direction: row;
    gap: 14px;
    height: auto;
    justify-content: space-between;
    padding: 14px 18px;
  }

  @media (max-width: 679px) {
    display: grid;
    grid-template-columns: 52px minmax(0, 1fr) 52px;
    padding: 22px 20px 18px;
  }
`

const Brand = styled(NavLink)`
  align-items: center;
  color: var(--ink);
  display: inline-flex;
  gap: 10px;
  text-decoration: none;

  &:focus-visible {
    border-radius: 8px;
    outline: 3px solid var(--focus);
    outline-offset: 4px;
  }

  @media (max-width: 679px) {
    gap: 0;
    grid-column: 2;
    justify-self: center;
  }
`

const BrandIcon = styled.span`
  align-items: center;
  background: var(--lemon);
  border-radius: 999px;
  color: var(--ink);
  display: inline-flex;
  height: 42px;
  justify-content: center;
  width: 42px;

  @media (max-width: 679px) {
    display: none;
  }
`

const BrandText = styled.span`
  display: grid;
  gap: 1px;

  strong {
    color: var(--ink);
    font-size: 1.25rem;
    line-height: 1;
  }

  span {
    color: #f4719c;
    font-size: 0.9rem;
    font-weight: 900;
    line-height: 1;
  }

  @media (max-width: 679px) {
    justify-items: center;

    strong {
      color: var(--accent);
      font-size: 3.05rem;
      font-weight: 1000;
      line-height: 0.86;
    }

    span {
      font-size: 1.24rem;
    }
  }

  @media (max-width: 360px) {
    strong {
      font-size: 2.45rem;
    }

    span {
      font-size: 1.02rem;
    }
  }
`

const Nav = styled.nav`
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 1160px) {
    flex-direction: row;
  }

  @media (max-width: 679px) {
    display: contents;
  }
`

const NavItem = styled(NavLink)`
  align-items: center;
  border-radius: 8px;
  color: var(--muted);
  display: inline-flex;
  gap: 8px;
  font-weight: 700;
  padding: 14px 16px;
  text-decoration: none;
  width: 100%;

  &:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 2px;
  }

  &.active {
    background: var(--petal);
    color: var(--ink);
  }

  @media (max-width: 1160px) {
    border-radius: 999px;
    padding: 8px 12px;
    width: auto;
  }

  @media (max-width: 679px) {
    height: 44px;
    justify-content: center;
    padding: 0;
    width: 44px;

    > span:not([data-nav-icon]) {
      border: 0;
      clip: rect(0 0 0 0);
      height: 1px;
      margin: -1px;
      overflow: hidden;
      padding: 0;
      position: absolute;
      white-space: nowrap;
      width: 1px;
    }

    &.active {
      background: transparent;
    }

    &:first-child {
      color: var(--ink);
      grid-column: 1;
      grid-row: 1;
      justify-self: start;
    }

    &:last-child {
      background: var(--petal);
      color: var(--ink);
      grid-column: 3;
      grid-row: 1;
      justify-self: end;
    }
  }
`

const Main = styled.main`
  min-width: 0;
  padding: 36px 36px 28px;

  @media (max-width: 1160px) {
    padding: 24px 38px 36px;
  }

  @media (max-width: 679px) {
    padding: 18px 20px 34px;
  }
`

const SelectionPanel = styled.aside`
  background: rgba(255, 253, 247, 0.74);
  border: 1px solid var(--line);
  border-radius: 8px;
  display: grid;
  gap: 18px;
  margin-top: auto;
  padding: 12px;

  @media (max-width: 1160px) {
    display: none;
  }
`

const DesktopNavIcon = styled.span`
  display: inline-flex;

  @media (max-width: 679px) {
    display: none;
  }
`

const MobileNavIcon = styled.span`
  display: none;

  @media (max-width: 679px) {
    display: inline-flex;
  }
`

const SelectionMeta = styled.p`
  align-items: center;
  color: var(--muted);
  display: flex;
  gap: 12px;
  margin: 0;

  span {
    display: grid;
    gap: 2px;
  }

  strong {
    color: var(--ink);
  }

  small {
    font-size: 0.9rem;
  }
`

const SelectionIcon = styled.span`
  align-items: center;
  background: var(--accent);
  border-radius: 999px;
  color: #ffffff;
  display: inline-flex;
  flex: 0 0 auto;
  height: 30px;
  justify-content: center;
  width: 30px;
`

const SidebarDownload = styled.button`
  align-items: center;
  background: var(--accent);
  border: 1px solid var(--accent);
  border-radius: 8px;
  color: #ffffff;
  display: inline-flex;
  font-weight: 800;
  gap: 8px;
  justify-content: center;
  min-height: 48px;
  padding: 10px 12px;

  &:hover:not(:disabled) {
    background: var(--accent-strong);
    border-color: var(--accent-strong);
  }

  &:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.55;
  }
`

import { render, screen, waitForElementToBeRemoved } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { PetsProvider } from '../context/PetsProvider'
import { SelectionProvider } from '../context/SelectionProvider'
import { GalleryPage } from './GalleryPage'

const petResponse = [
  {
    created: 'Wed May 27 21:33:29 UTC 2026',
    description: 'The best buds',
    title: 'Tim & Jim',
    url: 'https://example.com/tim-jim.jpg',
  },
]

describe('GalleryPage', () => {
  it('loads and renders pets from the API', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify(petResponse), {
          headers: { 'Content-Type': 'application/json' },
          status: 200,
        }),
      ),
    )

    render(
      <MemoryRouter>
        <SelectionProvider>
          <PetsProvider>
            <GalleryPage />
          </PetsProvider>
        </SelectionProvider>
      </MemoryRouter>,
    )

    expect(screen.getByText('Loading pets')).toBeInTheDocument()
    await waitForElementToBeRemoved(() => screen.queryByText('Loading pets'))

    expect(screen.getByRole('heading', { name: 'Tim & Jim' })).toBeInTheDocument()
    expect(screen.getByText(/Showing/i)).toHaveTextContent('Showing 1-1 of 1 results')
  })
})

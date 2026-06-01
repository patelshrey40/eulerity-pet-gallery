import { fireEvent, render, screen, waitFor, waitForElementToBeRemoved } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

const petResponse = [
  {
    created: 'Wed May 27 21:33:29 UTC 2026',
    description: 'The best buds',
    title: 'Tim & Jim',
    url: 'https://images.pexels.com/photos/789/tim-jim.jpg?format=tiny',
  },
]

describe('App data loading', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    window.history.pushState({}, '', '/')
  })

  it('shares the pets request across route navigation', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(petResponse), {
        headers: { 'Content-Type': 'application/json' },
        status: 200,
      }),
    )
    vi.stubGlobal('fetch', fetchMock)
    window.history.pushState({}, '', '/gallery')

    render(<App />)

    await waitForElementToBeRemoved(() => screen.queryByText('Loading pets'))
    fireEvent.click(screen.getByRole('link', { name: 'Tim & Jim' }))

    await waitFor(() =>
      expect(screen.getByRole('heading', { name: 'Tim & Jim' })).toBeInTheDocument(),
    )
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})

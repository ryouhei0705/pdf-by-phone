import { render, screen } from '@testing-library/react'
import Home from './page'

describe('Home', () => {
  test('Homeが表示される', () => {
    render(<Home />)

    const title = screen.getByRole('heading', {
      name: 'To get started, edit the page.tsx file.',
    })

    expect(title).toBeInTheDocument()
  })
})
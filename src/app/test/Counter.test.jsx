import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Counter from '../components/Counter'

test('counter increments', async () => {
  render(<Counter />)

  await userEvent.click(
    screen.getByText('Increment')
  )

  expect(screen.getByText('1')).toBeInTheDocument()
})
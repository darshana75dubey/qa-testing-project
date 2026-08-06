import { render, screen } from '@testing-library/react'
import Input from '../components/Input'

test('input renders placeholder', () => {
  render(<Input placeholder="Enter Name" />)

  expect(screen.getByPlaceholderText('Enter Name')).toBeInTheDocument()
})
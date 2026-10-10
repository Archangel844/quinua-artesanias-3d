import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import OnboardingGuide from './OnboardingGuide'

describe('OnboardingGuide', () => {
  it('can be dismissed and remembers the dismissal locally', async () => {
    render(<OnboardingGuide storageKey="test-onboarding" />)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /entendido/i }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(localStorage.getItem('test-onboarding')).toBe('dismissed')
  })
})

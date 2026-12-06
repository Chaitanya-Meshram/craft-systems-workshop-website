'use server'

export type RsvpState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<'fullName' | 'email' | 'ticketType', string>>
  name?: string
  ticketType?: string
  values?: { fullName: string; email: string; ticketType: string; notes: string }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function submitRsvp(
  _prev: RsvpState,
  formData: FormData,
): Promise<RsvpState> {
  const fullName = String(formData.get('fullName') ?? '').trim().slice(0, 120)
  const email = String(formData.get('email') ?? '').trim().slice(0, 200)
  const ticketType = String(formData.get('ticketType') ?? '')
  const notes = String(formData.get('notes') ?? '').trim().slice(0, 1000)

  const errors: RsvpState['errors'] = {}
  if (!fullName) errors.fullName = 'Please enter your full name.'
  if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid work email.'
  if (ticketType !== 'in-person' && ticketType !== 'virtual')
    errors.ticketType = 'Please choose a ticket type.'

  if (Object.keys(errors).length > 0) {
    return {
      status: 'error',
      message: 'Please fix the highlighted fields.',
      errors,
      values: { fullName, email, ticketType, notes },
    }
  }

  return {
    status: 'success',
    name: fullName,
    ticketType: ticketType === 'in-person' ? 'In-Person' : 'Virtual',
  }
}

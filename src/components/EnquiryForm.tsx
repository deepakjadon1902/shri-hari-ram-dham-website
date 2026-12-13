import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import ArrowUpRight from 'lucide-react/icons/arrow-up-right'
import { whatsapp } from '../data/stay'
import { hotel, rooms } from '../data/hotel'

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(100),
  phone: z
    .string()
    .trim()
    .transform((number) => number.replace(/[ -]/g, ''))
    .transform((number) => (/^\d{10}$/.test(number) ? '+91' + number : number))
    .refine(
      (number) => !number || /^\+[1-9]\d{7,14}$/.test(number),
      'Enter 10 digits or include the country code, for example +91 9876543210.',
    ),
  email: z.union([z.literal(''), z.email('Please enter a valid email address.')]),
  room: z.string(),
  topic: z.enum(['change', 'cancel']),
  reference: z.string().trim().max(100),
  message: z.string().max(1000, 'Please keep your message under 1,000 characters.'),
  consent: z.boolean().refine(Boolean, 'Please agree before continuing.'),
})
type FormValues = z.infer<typeof schema>
const existingSchema = schema.refine((data) => data.reference.length > 0, {
  path: ['reference'],
  message: 'Enter your booking reference or original check-in date.',
})

export function EnquiryForm({
  booking,
  existing = false,
  dayUse = false,
}: {
  booking?: string
  existing?: boolean
  dayUse?: boolean
}) {
  const [draft, setDraft] = useState<{ link: string; booking?: string }>()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(existing ? existingSchema : schema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      room: '',
      topic: 'change',
      reference: '',
      message: '',
      consent: false,
    },
  })
  function submit(data: FormValues) {
    const request =
      data.topic === 'cancel'
        ? 'I’d like to ask about cancelling my booking. Please share any charges and refund terms before proceeding.'
        : 'I’d like to change my booking. Could you confirm availability and any price difference?'
    const text = [
      existing
        ? `Hello ${hotel.name}, ${request}`
        : booking ||
          `Hello ${hotel.name}, I have a question about ${data.room || 'a stay in Vrindavan'}.`,
      existing && `Booking reference or original check-in: ${data.reference}`,
      `Name: ${data.name}`,
      data.phone && `Callback: ${data.phone}`,
      data.email && `Email: ${data.email}`,
      data.message.trim() && `Notes: ${data.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')
    const link = whatsapp(text)
    setDraft({ link, booking })
    window.open(link, '_blank', 'noopener,noreferrer')
  }
  return (
    <form
      className="enquiry-form"
      onChange={() => setDraft(undefined)}
      onSubmit={handleSubmit(submit)}
      noValidate
    >
      <div className={booking ? 'form-grid form-booking' : 'form-grid'}>
        <label>
          <span>{existing ? 'Name on booking' : 'Full name'} *</span>
          <input required autoComplete="name" {...register('name')} aria-invalid={!!errors.name} />
          {errors.name && <small className="error">{errors.name.message}</small>}
        </label>
        <label>
          <span>Callback number (optional)</span>
          <input
            placeholder="+91"
            type="tel"
            autoComplete="tel"
            {...register('phone')}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && <small className="error">{errors.phone.message}</small>}
        </label>
        <label>
          <span>
            Email address <small>(optional)</small>
          </span>
          <input
            type="email"
            autoComplete="email"
            {...register('email')}
            aria-invalid={!!errors.email}
          />
          {errors.email && <small className="error">{errors.email.message}</small>}
        </label>
        {existing && (
          <>
            <label>
              Request type
              <select {...register('topic')}>
                <option value="change">Change my booking</option>
                <option value="cancel">Ask about cancellation</option>
              </select>
            </label>
            <label className="full-width">
              <span>Booking reference or original check-in date *</span>
              <input
                required
                maxLength={100}
                {...register('reference')}
                aria-invalid={!!errors.reference}
              />
              {errors.reference && <small className="error">{errors.reference.message}</small>}
            </label>
          </>
        )}
        {!booking && !existing && (
          <label>
            Room category
            <select {...register('room')}>
              <option value="">General enquiry</option>
              {rooms.map((room) => (
                <option key={room.slug} value={room.name}>
                  {room.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="full-width">
          <span>
            {existing
              ? 'New dates, room changes or questions'
              : dayUse
                ? 'Preferred arrival and departure times, vehicles or requests'
                : booking
                  ? 'Arrival time, vehicles or special requests'
                  : 'Your question'}{' '}
            <small>(optional)</small>
          </span>
          <textarea rows={3} {...register('message')} />
          {errors.message && <small className="error">{errors.message.message}</small>}
        </label>
      </div>
      <label className="consent">
        <input type="checkbox" required {...register('consent')} aria-invalid={!!errors.consent} />
        <span>
          I agree to share these details with the property via WhatsApp for this enquiry. <b>*</b>
        </span>
      </label>
      {errors.consent && <small className="error">{errors.consent.message}</small>}
      <button type="submit" className="button button-dark">
        <span>OPEN WHATSAPP</span> <ArrowUpRight size={16} />
      </button>
      <p className="form-note">
        Review your message and press Send in WhatsApp.{' '}
        {existing
          ? 'Your reservation stays as booked until the hotel confirms a change or cancellation.'
          : 'Please wait for the hotel to confirm your reservation.'}
      </p>
      {draft && draft.booking === booking && (
        <p className="form-note" role="status">
          WhatsApp didn’t open?{' '}
          <a href={draft.link} target="_blank" rel="noreferrer">
            Open your message here
          </a>{' '}
          or <a href={hotel.phoneHref}>call us</a>.
        </p>
      )}
    </form>
  )
}

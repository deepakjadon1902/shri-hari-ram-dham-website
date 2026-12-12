import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowUpRight } from 'lucide-react'
import { hotel, rooms } from '../data/hotel'

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(100),
  phone: z.string().trim().regex(/^\+[1-9][0-9\s-]{7,19}$/, 'Include your country code, for example +91 9876543210.'),
  email: z.union([z.literal(''), z.email('Please enter a valid email address.')]),
  room: z.string(), checkin: z.string(), checkout: z.string(),
  adults: z.string().regex(/^[1-9]\d?$/, 'Enter between 1 and 99 adults.'),
  children: z.string().regex(/^\d{1,2}$/, 'Enter between 0 and 99 children.'),
  roomCount: z.string().regex(/^[1-9]\d?$/, 'Enter between 1 and 99 rooms.'),
  message: z.string().max(1000, 'Please keep your message under 1,000 characters.'),
  consent: z.boolean().refine(Boolean, 'Please agree before continuing.'),
}).refine(data => !data.checkin || !data.checkout || data.checkout > data.checkin, { path: ['checkout'], message: 'Check-out must be after check-in.' })
type FormValues = z.infer<typeof schema>

export function EnquiryForm({ initialRoom = '' }: { initialRoom?: string }) {
  const [whatsappLink, setWhatsappLink] = useState('')
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { name: '', phone: '+91 ', email: '', room: initialRoom, checkin: '', checkout: '', adults: '2', children: '0', roomCount: '1', message: '', consent: false } })
  function submit(data: FormValues) {
    const text = [`Hello Shri Hari Ram Dham, I would like to enquire about a stay.`, '', `Name: ${data.name}`, `Phone: ${data.phone}`, ...(data.email ? [`Email: ${data.email}`] : []), `Room category: ${data.room || 'Please advise'}`, `Check-in: ${data.checkin || 'Not specified'}`, `Check-out: ${data.checkout || 'Not specified'}`, `Adults: ${data.adults}`, `Children: ${data.children}`, `Number of rooms: ${data.roomCount}`, `Special requests: ${data.message || 'None'}`].join('\n')
    const link = `${hotel.whatsapp}?text=${encodeURIComponent(text)}`
    setWhatsappLink(link)
    window.open(link, '_blank', 'noopener,noreferrer')
  }
  return <form className="enquiry-form" onSubmit={handleSubmit(submit)} noValidate>
    <div className="form-grid"><label>Full name <span>*</span><input autoComplete="name" {...register('name')} aria-invalid={!!errors.name} />{errors.name && <small className="error">{errors.name.message}</small>}</label><label>Mobile number with country code <span>*</span><input type="tel" autoComplete="tel" {...register('phone')} aria-invalid={!!errors.phone} />{errors.phone && <small className="error">{errors.phone.message}</small>}</label><label>Email address <small>(optional)</small><input type="email" autoComplete="email" {...register('email')} aria-invalid={!!errors.email} />{errors.email && <small className="error">{errors.email.message}</small>}</label><label>Room category<select {...register('room')}><option value="">Please advise</option>{rooms.map(room => <option key={room.slug} value={room.name}>{room.name}{room.sample ? ' (sample)' : ''}</option>)}</select></label><label>Check-in date<input type="date" {...register('checkin')} /></label><label>Check-out date<input type="date" {...register('checkout')} aria-invalid={!!errors.checkout} />{errors.checkout && <small className="error">{errors.checkout.message}</small>}</label><label>Adults<input type="number" min="1" max="99" {...register('adults')} />{errors.adults && <small className="error">{errors.adults.message}</small>}</label><label>Children<input type="number" min="0" max="99" {...register('children')} />{errors.children && <small className="error">{errors.children.message}</small>}</label><label>Number of rooms<input type="number" min="1" max="99" {...register('roomCount')} />{errors.roomCount && <small className="error">{errors.roomCount.message}</small>}</label><label className="full-width">Special requests <small>(optional)</small><textarea rows={4} {...register('message')} />{errors.message && <small className="error">{errors.message.message}</small>}</label></div>
    <label className="consent"><input type="checkbox" {...register('consent')} /><span>I agree to share these details with the property via WhatsApp for this enquiry. <b>*</b></span></label>{errors.consent && <small className="error">{errors.consent.message}</small>}<button type="submit" className="button button-dark">CONTINUE TO WHATSAPP <ArrowUpRight size={16} /></button><p className="form-note">WhatsApp will open with your message. Please press Send there to submit your enquiry. This does not confirm a reservation.</p>{whatsappLink && <p className="form-note" role="status">WhatsApp didn’t open? <a href={whatsappLink} target="_blank" rel="noreferrer">Open your message here</a> or <a href={hotel.phoneHref}>call us</a>.</p>}
  </form>
}

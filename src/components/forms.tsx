import type { ReactNode } from 'react'
import { eventTypes, roles, site } from '../data/site'
import { Submit } from './ui'

// Netlify reads these forms from the built HTML. Keep the form names and field
// names: they match the submissions already collected from the old site.
function Form({ name, intro, children, button }: { name: string; intro?: ReactNode; children: ReactNode; button: string }) {
  return (
    <form className="form" name={name} method="POST" action="/thank-you/" data-netlify="true" netlify-honeypot="bot-field" data-form>
      <input type="hidden" name="form-name" value={name} />
      <p hidden><label>Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      {intro}
      <div className="fields">{children}</div>
      <p className="form-msg" role="alert" data-form-msg />
      <Submit>{button}</Submit>
      <p className="form-note">In a hurry? Call <a href={site.tel}>{site.phone}</a>.</p>
    </form>
  )
}
const F = ({ label, wide, children }: { label: string; wide?: boolean; children: ReactNode }) => (
  <label className={wide ? 'wide' : undefined}><span>{label}</span>{children}</label>
)

export const ContactForm = () => (
  <Form name="contact" button="Send it">
    <F label="First name"><input name="firstName" autoComplete="given-name" required /></F>
    <F label="Last name (optional)"><input name="lastName" autoComplete="family-name" /></F>
    <F label="Email"><input name="email" type="email" autoComplete="email" required /></F>
    <F label="Phone (optional)"><input name="phone" type="tel" autoComplete="tel" /></F>
    <F label="What’s it about?" wide>
      <select name="subject" defaultValue="General">{['General', 'Muffin box', 'Catering', 'Private Room', 'Other'].map((s) => <option key={s} value={s}>{calm(s)}</option>)}</select>
    </F>
    <F label="Your message" wide><textarea name="message" rows={6} required /></F>
  </Form>
)
// The saved value stays as it always was. Only the wording on screen relaxes.
export const calm = (s: string) => s[0] + s.slice(1).toLowerCase()
export const EventForm = ({ type = eventTypes[0], button = 'Get a quote', hint = 'Food you love, where it is, what time' }: { type?: string; button?: string; hint?: string }) => (
  <Form name="catering" button={button}>
    <F label="Your name"><input name="name" autoComplete="name" required /></F>
    <F label="Phone"><input name="phone" type="tel" autoComplete="tel" required /></F>
    <F label="Email" wide><input name="email" type="email" autoComplete="email" required /></F>
    <F label="Event date (optional)"><input name="eventDate" type="date" data-future /></F>
    <F label="Guests (optional)"><input name="guests" type="number" min="1" max="2000" inputMode="numeric" /></F>
    <F label="Occasion" wide><select name="eventType" defaultValue={type}>{eventTypes.map((s) => <option key={s} value={s}>{calm(s)}</option>)}</select></F>
    <F label="What should we know? (optional)" wide><textarea name="message" rows={5} placeholder={hint} /></F>
  </Form>
)
export const JobForm = () => (
  <Form name="application" button="Send my application">
    <F label="Your name"><input name="name" autoComplete="name" required /></F>
    <F label="Phone"><input name="phone" type="tel" autoComplete="tel" required /></F>
    <F label="Email" wide><input name="email" type="email" autoComplete="email" required /></F>
    <F label="Position" wide>
      <select name="position" defaultValue="Any / Not Sure">{[...roles.map((r) => r.value), 'Any / Not Sure'].map((s) => <option key={s} value={s}>{calm(s)}</option>)}</select>
    </F>
    <F label="Where have you worked, and when can you work? (optional)" wide><textarea name="message" rows={5} /></F>
  </Form>
)

import type { ReactNode } from 'react'
import { site } from '../data/site'

const Page = ({ h, children }: { h: string; children: ReactNode }) => (
  <>
    <section className="head head-small"><div className="head-words"><h1>{h}</h1></div></section>
    <section className="paper legal"><p>Updated December 24, 2026</p>{children}</section>
  </>
)
const Reach = () => <p>Call <a href={site.tel}>{site.phone}</a>, email <a href={`mailto:${site.email}`}>{site.email}</a>, or write to {site.street}, Ashtabula, Ohio {site.zip}.</p>

export const Privacy = () => (
  <Page h="Privacy">
    <p>Here’s what this website does with your information, in plain words.</p>
    <h2>What you send us</h2>
    <p>When you use a form, we get what you typed: your name, email, phone number, message, and any event or job details. You don’t need an account, and we never take payment on this site.</p>
    <h2>What we do with it</h2>
    <p>We use it to answer you, plan your event, or follow up on your job application. We don’t sell it or rent it. We only share it with the companies that run this site’s forms and hosting, or if the law requires it.</p>
    <h2>The Ask us chat and page reading</h2>
    <p>If you use the chat, your question goes to an AI service that writes the answer, so please don’t put private details in it. If you have a page or an answer read out loud, the text may be sent to a voice service.</p>
    <h2>Cookies and the map</h2>
    <p>The map on the Visit page comes from Google and may set cookies. It only loads after you say yes. Your browser remembers that choice, and your text size settings, on your own device. You can change your mind with the Cookies link at the bottom of any page.</p>
    <h2>Server logs</h2>
    <p>Our host keeps basic records, such as IP address and browser type, to keep the site secure.</p>
    <h2>Other websites</h2>
    <p>We link to places like Facebook, Yelp and Google. They have their own privacy policies.</p>
    <h2>Children</h2>
    <p>This site is for a general audience. We don’t knowingly collect information from children under 13.</p>
    <h2>See it, fix it or delete it</h2>
    <p>Ask us any time to update or delete what you’ve sent.</p>
    <Reach />
  </Page>
)
export const Terms = () => (
  <Page h="Terms of use">
    <p>By using this website you agree to these terms.</p>
    <h2>Menu, prices and hours</h2>
    <p>We try to keep everything here right, but menus, prices, specials and hours can change without notice. The menu in the restaurant and a call to {site.phone} are the final word.</p>
    <h2>Forms</h2>
    <p>Sending a form isn’t a booking, an order or a job offer. It’s confirmed once somebody from Becker’s confirms it with you.</p>
    <h2>The Ask us chat</h2>
    <p>The chat is an AI helper and it can get things wrong. Never rely on it for allergies or dietary needs. Ask your server.</p>
    <h2>Alcohol</h2>
    <p>You must be 21 or older with valid ID to order alcohol.</p>
    <h2>Our stuff</h2>
    <p>The Becker’s name, logo, photos and words belong to {site.name} or are used with permission. Please don’t copy them without asking.</p>
    <h2>Other websites</h2>
    <p>We link to sites we don’t run and can’t answer for them.</p>
    <h2>Liability</h2>
    <p>This website is provided as is. To the fullest extent the law allows, {site.name} isn’t liable for damages that come from using it or not being able to use it.</p>
    <h2>Questions</h2>
    <Reach />
  </Page>
)
export const Accessibility = () => (
  <Page h="Accessibility">
    <p>We want everybody to be able to use this site, the same way we want everybody to be able to get a table. We build toward WCAG 2.1 Level AA.</p>
    <h2>What’s built in</h2>
    <ul>
      <li>Everything works from a keyboard, with a clear outline showing where you are.</li>
      <li>Text and buttons have strong contrast.</li>
      <li>Photos have descriptions, and forms have labels a screen reader can read.</li>
      <li>If your device is set to reduce motion, the page holds still.</li>
      <li>At the bottom of every page you can have the page read to you, or change the text size and contrast.</li>
    </ul>
    <h2>At the restaurant</h2>
    <p>The entrance, parking, restroom and seating are wheelchair accessible.</p>
    <h2>Something not working?</h2>
    <p>Tell us which page and what happened, and we’ll fix it or help you another way.</p>
    <Reach />
  </Page>
)

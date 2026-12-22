import { useState, type SubmitEvent } from 'react'
import Page from '../components/Page'
import { contact } from '../data/copy.json'
const email = 'contact@midwestcubing.org'
export default function Contact() {
  const [status, setStatus] = useState<'ready' | 'draft' | 'sent'>('ready')
  function send(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const name = form.get('first') + ' ' + form.get('last')
    const body =
      form.get('message') + '\r\n\r\n' + name + '\r\n' + form.get('email')
    window.location.href =
      'mailto:' +
      email +
      '?subject=General%20Information%20Request&body=' +
      encodeURIComponent(body)
    setStatus('draft')
  }
  return (
    <Page title="Contact" accent="Us" image="scramble">
      <div className="panel contact">
        <section className="pad ocean prose">
          <h2>Midwest Cubing Association</h2>
          <p>{contact[0]}</p>
          <a href={'mailto:' + email}>{email}</a>
        </section>
        <form
          className="pad"
          onSubmit={send}
          onChange={() => setStatus('ready')}
        >
          <label>
            First Name
            <input autoComplete="given-name" name="first" required />
          </label>
          <label>
            Last Name
            <input name="last" autoComplete="family-name" required />
          </label>
          <label>
            Email
            <input type="email" autoComplete="email" name="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} required />
          </label>
          <small role="status">
            {status === 'sent'
              ? contact[1]
              : status === 'draft'
                ? 'Finish sending in your email app. If no draft opened, email ' +
                  email +
                  ' directly.'
                : 'Send opens a draft in your email app. Review it there and send it to MCA.'}
          </small>
          {status === 'draft' && (
            <button
              type="button"
              className="ack"
              onClick={() => setStatus('sent')}
            >
              I sent the email
            </button>
          )}
          {status !== 'sent' && (
            <button className="action" type="submit">
              Send{' '}
              <span className="outbound" aria-hidden="true">
                →
              </span>
            </button>
          )}
        </form>
      </div>
    </Page>
  )
}

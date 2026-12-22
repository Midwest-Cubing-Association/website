import { useRef, useState, type SubmitEvent } from 'react'
import Page from '../components/Page'
import { donate } from '../data/copy.json'
import staff from '../assets/gallery/7.webp'
import logo from '../assets/mca.webp'
import './Donate.css'

// Public recipient shown on MCA's donation form and verified on PayPal.
const recipient = 'contact@midwestcubing.org'
const suggestions = ['10', '25', '50', '100']

// Normalize USD as a string so fractions of a cent are never rounded or truncated.
function dollars(value: string) {
  const trimmed = value.trim()
  if (!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(trimmed)) return null
  const [whole, fraction = ''] = trimmed.split('.')
  const normalized =
    (whole.replace(/^0+/, '') || '0') + '.' + fraction.padEnd(2, '0')
  return normalized === '0.00' ? null : normalized
}

export default function Donate() {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [amount, setAmount] = useState('')
  const [invalid, setInvalid] = useState(false)
  const usd = dollars(amount)

  function change(value: string) {
    setAmount(value)
    setInvalid(false)
  }

  function continueToPayPal(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!usd) {
      setInvalid(true)
      input.current?.focus()
      return
    }

    const checkout = new URL('https://www.paypal.com/donate/')
    checkout.searchParams.set('business', recipient)
    checkout.searchParams.set('currency_code', 'USD')
    checkout.searchParams.set('amount', usd)
    window.location.assign(checkout.href)
  }

  return (
    <Page title="Donate" image="corn">
      <section className="feature panel">
        <img src={staff} alt="Volunteers at Cubetcha 2022" />
        <div className="prose pad">
          <p>{donate[0]}</p>
          <p>{donate[1]}</p>
          <button
            type="button"
            className="action"
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            Donate with PayPal <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
      <section className="panel pad prose">
        <p>{donate[2]}</p>
      </section>
      <dialog
        className="gift"
        ref={dialog}
        aria-labelledby="gift-title"
        aria-describedby="gift-recipient gift-note"
        onClose={() => change('')}
      >
        <div className="gift-brand">
          <img src={logo} width="44" height="44" alt="" />
          <strong id="gift-recipient">Midwest Cubing Association</strong>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <form onSubmit={continueToPayPal} noValidate>
          <h2 id="gift-title">Choose an amount</h2>
          <p id="gift-note">
            Select a one-time gift or enter your own amount. You’ll review it on
            PayPal before paying.
          </p>
          <div
            className="gift-presets"
            role="group"
            aria-label="Suggested amounts in US dollars"
          >
            {suggestions.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={usd === value + '.00'}
                onClick={() => change(value)}
              >
                ${value}
              </button>
            ))}
          </div>
          <label htmlFor="gift-amount">Donation amount (USD)</label>
          <div className="gift-field">
            <span aria-hidden="true">$</span>
            <input
              ref={input}
              id="gift-amount"
              type="text"
              inputMode="decimal"
              placeholder="0.00"
              autoComplete="off"
              value={amount}
              onChange={(event) => change(event.target.value)}
              aria-invalid={invalid}
              aria-describedby={invalid ? 'gift-error' : undefined}
              required
            />
          </div>
          {invalid && (
            <p id="gift-error" role="alert">
              Enter an amount greater than zero with up to two decimal places,
              like 12.50.
            </p>
          )}
          <button className="action" type="submit">
            Continue to PayPal{' '}
            <span className="outbound" aria-hidden="true">
              →
            </span>
          </button>
          <button
            className="gift-cancel"
            type="button"
            onClick={() => dialog.current?.close()}
          >
            Cancel
          </button>
        </form>
      </dialog>
    </Page>
  )
}

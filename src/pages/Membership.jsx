import { useState } from 'react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Field from '../components/ui/Field'
import Input from '../components/ui/Input'
import Radio from '../components/ui/Radio'
import { plans } from '../data/mockData'
import './PageHeader.css'
import './Membership.css'

export default function Membership() {
  const [selectedPlan, setSelectedPlan] = useState('annual')
  const [email, setEmail] = useState('')
  const [emailTouched, setEmailTouched] = useState(false)

  const emailError =
    emailTouched && !/^\S+@\S+\.\S+$/.test(email) ? 'Enter a valid email address' : ''

  function handleSubmit(e) {
    e.preventDefault()
    setEmailTouched(true)
  }

  return (
    <>
      <header className="page-header">
        <div className="container">
          <div className="eyebrow">Membership</div>
          <h1>Simple, fair pricing.</h1>
          <p>Membership fees keep courts booked and events running. Cancel anytime.</p>
        </div>
      </header>

      <section className="membership-section">
        <div className="container">
          <div className="plan-grid" role="list">
            {plans.map((plan) => (
              <div role="listitem" key={plan.id}>
                <Card className={`plan-card ${plan.highlighted ? 'is-highlighted' : ''}`}>
                  {plan.highlighted && <span className="plan-badge">Best value</span>}
                  <h2>{plan.name}</h2>
                  <p className="plan-price">
                    {plan.price} <span>{plan.cadence}</span>
                  </p>
                  <ul className="plan-features">
                    {plan.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>

          <Card as="form" className="signup-form" onSubmit={handleSubmit} noValidate>
            <h2>Create your membership</h2>

            <Field id="signup-email" label="Email" error={emailError}>
              <Input
                id="signup-email"
                type="email"
                value={email}
                invalid={!!emailError}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setEmailTouched(true)}
                required
              />
            </Field>

            <fieldset style={{ border: 'none', padding: 0, margin: '0 0 24px' }}>
              <legend style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Choose a plan</legend>
              {plans.map((plan) => (
                <Radio
                  key={plan.id}
                  id={`plan-${plan.id}`}
                  name="plan"
                  label={`${plan.name} — ${plan.price}${plan.cadence}`}
                  checked={selectedPlan === plan.id}
                  onChange={() => setSelectedPlan(plan.id)}
                />
              ))}
            </fieldset>

            <Button type="submit" style={{ width: '100%', justifyContent: 'center' }}>
              Continue to payment
            </Button>
          </Card>
        </div>
      </section>
    </>
  )
}

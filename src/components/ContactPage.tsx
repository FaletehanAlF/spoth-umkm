import { useState } from 'react'
import type { FormEvent } from 'react'
import { links } from '../content'
import { goTo } from '../routes'
import { Icon } from './Icon'
import { LottieBox } from './LottieBox'

const formEndpoint = 'https://formspree.io/f/xnpvqqrw'

type Fields = {
  username: string
  email: string
  topic: string
  message: string
}

type Errors = Partial<Fields>

function validate(fields: Fields): Errors {
  const errors: Errors = {}
  const username = fields.username.trim()
  const email = fields.email.trim()
  const message = fields.message.trim()

  if (username.length < 5) {
    errors.username = 'Nama minimal 5 karakter.'
  }

  const parts = email.split('@')
  const domain = parts[1] ?? ''
  const labels = domain.split('.')
  const tld = labels[labels.length - 1] ?? ''
  const validEmail =
    parts.length === 2 &&
    parts[0].length >= 2 &&
    parts[0].length <= 64 &&
    email.length <= 254 &&
    !email.includes('..') &&
    /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(parts[0]) &&
    labels.length >= 2 &&
    labels.every((label) => /^[a-z0-9-]+$/i.test(label) && !label.startsWith('-') && !label.endsWith('-')) &&
    /^[a-z]{2,24}$/i.test(tld)

  if (!validEmail) {
    errors.email = 'Masukkan alamat email yang valid, misalnya nama@domain.com.'
  }

  if (message.length < 5) {
    errors.message = 'Pesan minimal 5 karakter.'
  }

  return errors
}

export function ContactPage() {
  const [fields, setFields] = useState<Fields>({ username: '', email: '', topic: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  const update = (name: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [name]: value }))
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }))
    }
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setStatus('idle')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: fields.username.trim(),
          email: fields.email.trim(),
          topic: fields.topic,
          message: fields.message.trim(),
          _subject: `Pesan baru dari ${fields.username.trim()} - Spoth UMKM`,
        }),
      })
      if (!response.ok) {
        throw new Error(`Formspree merespons ${response.status}`)
      }
      setFields({ username: '', email: '', topic: '', message: '' })
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <div className="contact-page">
      <div className="shell">
        <div className="contact-page-head">
          <p className="section-label">Bantuan dan diskusi</p>
          <h1>Mari terhubung dengan kami.</h1>
          <p>
            Konsultasikan kebutuhan sewa lapak Anda. Kirim pesan atau hubungi kami langsung lewat WhatsApp.
          </p>
          <div className="contact-channels">
            <a href={links.whatsapp} target="_blank" rel="noreferrer">
              <Icon name="whatsapp" /> 081219010664
            </a>
            <a href={links.issues} target="_blank" rel="noreferrer">
              <Icon name="chat" /> Laporan masalah
            </a>
          </div>
        </div>

        <div className="contact-page-grid">
          <div className="contact-card">
            <h2>Kirim Pesan</h2>
            <p>Isi formulir ini untuk memulai diskusi dengan tim kami.</p>
            <form className="contact-form" onSubmit={submit} noValidate>
              <div className="form-field">
                <label htmlFor="username">Nama</label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="name"
                  minLength={5}
                  placeholder="John Doe"
                  value={fields.username}
                  onChange={(event) => update('username', event.target.value)}
                  aria-invalid={Boolean(errors.username)}
                  aria-describedby={errors.username ? 'username-error' : undefined}
                />
                {errors.username && <p className="form-error" id="username-error">{errors.username}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="contoh123@gmail.com"
                  value={fields.email}
                  onChange={(event) => update('email', event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && <p className="form-error" id="email-error">{errors.email}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="topic">Kebutuhan</label>
                <select
                  id="topic"
                  name="topic"
                  value={fields.topic}
                  onChange={(event) => update('topic', event.target.value)}
                >
                  <option value="">Pilih kebutuhan</option>
                  <option value="Penyewa lapak">Penyewa lapak</option>
                  <option value="Pemilik lapak">Pemilik lapak</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="message">Pesan</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  minLength={5}
                  placeholder="contoh: bagaimana cara mengelola tempat di aplikasi spoth umkm"
                  value={fields.message}
                  onChange={(event) => update('message', event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && <p className="form-error" id="message-error">{errors.message}</p>}
              </div>

              <button className="button form-submit" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Mengirim...' : 'Kirim Pesan'}
                <Icon name="arrow" />
              </button>
              <p className="form-status" role="status" aria-live="polite">
                {status === 'sent' && 'Pesan berhasil dikirim.'}
                {status === 'failed' && 'Pesan gagal dikirim. Periksa koneksi lalu coba lagi.'}
              </p>
            </form>
          </div>

          <aside className="contact-aside">
            <LottieBox
              src="/contact.lottie"
              className="contact-lottie"
              label="Animasi kontak Spoth UMKM"
            />
            <div>
              <p className="section-label">Pusat bantuan</p>
              <h2>Pertanyaan umum.</h2>
              <p>Cari jawaban singkat sebelum mengirim pesan.</p>
              <a
                className="contact-faq-link"
                href="/pertanyaan-umum"
                onClick={(event) => { event.preventDefault(); goTo('/pertanyaan-umum') }}
              >
                Lihat semua pertanyaan <Icon name="arrow" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

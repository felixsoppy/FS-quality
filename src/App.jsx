import { useEffect, useState } from 'react'
import emailjs from '@emailjs/browser'
import {
  ArrowRight, ChevronRight, Clock3, Gift, Heart, Menu, PackageCheck,
  Phone, ShieldCheck, ShoppingBag, Truck, Users, Watch, X, ZoomIn,
} from 'lucide-react'
import Tomi1 from './images/Tomi 1.jpeg'
import Tomi2 from './images/Tomi2.jpeg'
import Tomi3 from './images/Tomi3.jpeg'
import Tomi0 from './images/Tomi0.jfif'
import Tomi4 from './images/Tomi4.jpeg'
import GuaranteeBadge from './images/Guarantee.webp'
import PaymentOnDelivery from './images/payment on delivery.jpg'

const colors = {
  ink: '#171512',
  brown: '#7a5540',
  brownDark: '#4d3527',
  cream: '#f7f5f0',
  line: '#e7e1d8',
  muted: '#777168',
}

const navLinks = [
  ['Home', 'home'],
  ['About the Watch', 'about'],
  ['Features', 'features'],
  ['Gallery', 'gallery'],
]

const products = [
  { name: 'Tomi Double-Strap Watch', detail: 'Buy 1', price: '₦35,000', value: 35000, quantity: 1, image: Tomi2 },
  { name: 'Tomi Double-Strap Watch', detail: 'Buy 2', price: '₦64,000', value: 64000, quantity: 2, image: Tomi3 },
  { name: 'Tomi Double-Strap Watch', detail: 'Buy 3', price: '₦90,000', value: 90000, quantity: 3, image: Tomi1 },
]

const galleryItems = products.map((product) => ({
  src: product.image,
  alt: `${product.name} ${product.detail}`,
}))

const features = [
  [Watch, 'Double-Strap Design', 'A distinctive two-strap appearance shown in the available black and brown styles.'],
  [Clock3, 'Case and Display', 'Confirm material, movement, dimensions and display details with the physical product or verified supplier listing.'],
  [Heart, 'Everyday Style', 'A versatile design intended to complement both casual and dressed-up looks.'],
  [ShieldCheck, 'Buy with Confidence', 'Delivery coverage and order details are confirmed directly before dispatch.'],
]

const reasons = [
  [ShoppingBag, 'Carefully Presented', 'Clear product choices and straightforward package details.'],
  [Users, 'Customer-Focused', 'Order confirmation and personal assistance before delivery.'],
  [Truck, 'Easy Ordering', 'A direct form that sends your complete request to the team.'],
  [PackageCheck, 'Payment on Delivery', 'Convenient payment subject to delivery coverage and confirmation.'],
]

const gifts = ['Birthdays', 'Anniversaries', "Father's Day", "Valentine's Day", 'Graduations', 'Christmas', 'Personal gifting']
const steps = ['Select your preferred watch', 'Complete the order form', 'Receive confirmation', 'Get your order delivered', 'Pay upon delivery']

const sectionStyle = { padding: 'clamp(3.5rem, 8vw, 6rem) 0' }
const headingStyle = { color: colors.ink, fontFamily: 'Georgia, serif', letterSpacing: '-1px' }
const kickerStyle = { color: colors.brown, fontSize: '.75rem', fontWeight: 800, letterSpacing: '2px' }

function App() {

 useEffect(() => {
  if (window.fbq) return;

  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod
        ? n.callMethod.apply(n, arguments)
        : n.queue.push(arguments);
    };

    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];

    t = b.createElement(e);
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  }(
    window,
    document,
    'script',
    'https://connect.facebook.net/en_US/fbevents.js'
  );

  window.fbq('init', '1854506162364170');
  window.fbq('track', 'PageView');

}, []);
  const [menuOpen, setMenuOpen] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState(null)
  const [form, setForm] = useState({
    name: '', phone: '', alternatePhone: '', email: '', address: '',
    state: '', availableNextDays: '', quantity: 1, note: '', consent: false,
  })

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  const choosePackage = (product) => {
    setForm((current) => ({
      ...current,
      quantity: product.quantity,
      note: `${product.detail} package — ${product.price}${current.note ? `\n${current.note}` : ''}`,
    }))
    scrollTo('order')
  }

  const updateForm = (event) => {
    const { name, value, type, checked } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  const submitOrder = async (event) => {
    event.preventDefault()
    setStatus(null)

    const phonePattern = /^(?:\+?\d[\d\s-]{7,14})$/
    const cleanPhone = form.phone.replace(/[^\d+]/g, '')
    const cleanAlternatePhone = form.alternatePhone.replace(/[^\d+]/g, '')
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim() || !form.state.trim()) {
      setStatus({ type: 'error', message: 'Please complete your name, primary phone, delivery address and state.' })
      return
    }
    if (!form.availableNextDays) {
      setStatus({ type: 'error', message: 'Please tell us whether you will be available in the next 1–3 days.' })
      return
    }
    if (!phonePattern.test(form.phone.trim()) || cleanPhone.length < 8) {
      setStatus({ type: 'error', message: 'Enter a valid phone number, including your area or country code.' })
      return
    }
    if (form.alternatePhone.trim() && (!phonePattern.test(form.alternatePhone.trim()) || cleanAlternatePhone.length < 8)) {
      setStatus({ type: 'error', message: 'Enter a valid alternative phone number or leave that field blank.' })
      return
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus({ type: 'error', message: 'Enter a valid email address or leave that field blank.' })
      return
    }
    if (Number(form.quantity) < 1) {
      setStatus({ type: 'error', message: 'Quantity must be at least 1.' })
      return
    }
    if (!form.consent) {
      setStatus({ type: 'error', message: 'Please confirm the order details before submitting.' })
      return
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    const recipientEmail = import.meta.env.VITE_ORDER_EMAIL
    if (!serviceId || !templateId || !publicKey || !recipientEmail || recipientEmail === 'FS_QUALITY_GMAIL_ADDRESS') {
      setStatus({
        type: 'error',
        message: 'Email service is not configured yet. Set the EmailJS service, template and public key plus a real order recipient, then restart the app.',
      })

      return
    }

    setSubmitting(true)
    try {
      await emailjs.send(serviceId, templateId, {
        to_email: recipientEmail,
        name: form.name.trim(),
        email: form.email.trim() || recipientEmail,
        reply_to: form.email.trim() || recipientEmail,
        message: [
          'New FS QUALITY watch order',
          `Customer: ${form.name.trim()}`,
          `Primary phone: ${form.phone.trim()}`,
          `Alternative phone: ${form.alternatePhone.trim() || 'Not provided'}`,
          `Customer email: ${form.email.trim() || 'Not provided'}`,
          `Delivery address: ${form.address.trim()}`,
          `State: ${form.state.trim()}`,
          `Available in the next 1–3 days: ${form.availableNextDays}`,
          `Quantity: ${Number(form.quantity)}`,
          `Note: ${form.note.trim() || 'None'}`,
          'Payment method: Payment on Delivery',
          `Order date: ${new Date().toLocaleString()}`,
        ].join('\n'),
        customer_name: form.name.trim(),
        phone_number: form.phone.trim(),
        alternative_phone_number: form.alternatePhone.trim() || 'Not provided',
        customer_email: form.email.trim() || 'Not provided',
        delivery_address: form.address.trim(),
        delivery_state: form.state.trim(),
        available_next_1_3_days: form.availableNextDays,
        selected_colour: 'Not specified',
        quantity: Number(form.quantity),
        note: form.note.trim() || 'None',
        additional_requirements: form.note.trim() || 'None',
        payment_method: 'Payment on Delivery',
        order_date: new Date().toLocaleString(),
      }, { publicKey })
      if (window.fbq) {
        const selectedPackage = products.find((product) => product.quantity === Number(form.quantity))
        window.fbq('track', 'Purchase', {
          ...(selectedPackage ? { value: selectedPackage.value } : {}),
          currency: 'NGN',
        })
      }
      setStatus({ type: 'success', message: 'Order submitted successfully. FS QUALITY will contact you to confirm the details.' })
      setForm({
        name: '', phone: '', alternatePhone: '', email: '', address: '',
        state: '', availableNextDays: '', quantity: 1, note: '', consent: false,
      })
    } catch (error) {
      const details = error && typeof error === 'object'
        ? error.text || error.message
        : ''
      const statusCode = error && typeof error === 'object' ? error.status : null
      console.error('EmailJS order submission failed', error)
      setStatus({
        type: 'error',
        message: `Order email failed${statusCode ? ` (${statusCode})` : ''}: ${details || 'Check the EmailJS service and template settings, then try again.'}`,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div style={{ color: colors.ink, fontFamily: 'Inter, "Segoe UI", Arial, sans-serif', overflowX: 'hidden' }}>
      <header className="sticky-top" style={{ background: 'rgba(255,255,255,.96)', backdropFilter: 'blur(12px)', borderBottom: `1px solid ${colors.line}` }}>
        <nav className="container navbar navbar-expand-lg d-flex align-items-center justify-content-between py-3" aria-label="Main navigation">
          <button type="button" className="btn p-0 border-0 d-flex align-items-center gap-2 fw-bold" style={{ color: colors.ink }} onClick={() => scrollTo('home')}>
            <span className="rounded-circle d-grid place-items-center text-white" style={{ width: 40, height: 40, display: 'grid', placeItems: 'center', background: colors.ink, fontSize: 12 }}>FS</span>
            <span style={{ letterSpacing: '1px' }}>FS QUALITY</span>
          </button>
          <button className="navbar-toggler d-lg-none" type="button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <div className={`collapse navbar-collapse justify-content-lg-end ${menuOpen ? 'show' : ''}`} style={{ zIndex: 5 }}>
            {navLinks.map(([label, id]) => (
              <button key={id} type="button" className="btn btn-link text-decoration-none text-start text-lg-center" style={{ color: colors.muted }} onClick={() => scrollTo(id)}>{label}</button>
            ))}
            <button type="button" className="btn text-white mt-2 mt-lg-0 ms-lg-3" style={{ background: colors.ink }} onClick={() => scrollTo('order')}>Order Now</button>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="py-5" style={{ background: 'linear-gradient(135deg,#fbfaf7 0%,#f2ede5 100%)' }}>
          <div className="container py-lg-5">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <div className="mb-3" style={kickerStyle}>— TOMI DOUBLE-STRAP COLLECTION</div>
                <h1 className="display-3 fw-bold mb-4" style={{ ...headingStyle, lineHeight: '.98' }}>TIMELESS STYLE.<br /><em style={{ color: colors.brown, fontWeight: 400 }}>EVERYDAY QUALITY.</em></h1>
                <p className="fs-5 lh-lg" style={{ color: '#68635c', maxWidth: 560 }}>Discover the elegance of Tomi double-strap watches. A stylish timepiece designed to complement your appearance and make every moment count.</p>
                <div className="d-flex flex-column flex-sm-row gap-3 mt-4">
                  <button className="btn btn-lg text-white px-4" type="button" style={{ background: colors.ink }} onClick={() => scrollTo('order')}>Order Now <ArrowRight size={18} className="ms-2" /></button>
                  <button className="btn btn-lg px-4" type="button" style={{ borderColor: colors.ink, color: colors.ink }} onClick={() => scrollTo('collection')}>Explore Collection</button>
                </div>
                <div className="d-flex flex-wrap gap-4 mt-4 small" style={{ color: colors.muted }}>
                  <span><ShieldCheck size={17} className="me-2" />Order confirmation</span>
                  <span><Truck size={17} className="me-2" />Delivery options</span>
                </div>
              </div>
              <div className="col-lg-6 position-relative text-center py-3">
                <img className="img-fluid shadow-lg" src={Tomi0} alt="Tomi watch presentation" style={{ width: 'min(100%, 430px)', height: 'min(72vh, 500px)', objectFit: 'cover', borderRadius: '220px 220px 24px 24px' }} />
                <div className="position-absolute bottom-0 end-0 translate-middle-y rounded-circle text-white d-flex flex-column align-items-center justify-content-center shadow" style={{ width: 112, height: 112, background: colors.ink }}>
                  <small className="text-white-50">From</small><strong>₦35,000</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="collection" style={sectionStyle}>
          <div className="container">
            <div className="row align-items-end mb-4 g-3">
              <div className="col-md-8"><span style={kickerStyle}>THE COLLECTION</span><h2 className="display-6 mt-2" style={headingStyle}>Discover the Tomi Double-Strap Watch</h2></div>
              <p className="col-md-4 mb-0" style={{ color: colors.muted }}>Choose your preferred package and complete your order below.</p>
            </div>
            <div className="row g-4">
              {products.map((product) => (
                <div className="col-md-6 col-lg-4 " key={product.detail}>
                  <article className="card h-100 shadow-sm border-0 overflow-hidden">
                    <div className="px-4 pt-4 pb-3 col-5 mx-auto">
                      <span className="text-uppercase fw-bolder " style={{ fontSize: '22px', letterSpacing: '1.5px' }}>{product.detail}</span>
                    </div>
                    <div>
                      <img className="card-img-top" src={product.image} alt={`${product.name}, ${product.detail}`} loading="lazy" style={{ height: 360, objectFit: 'cover' }} />
                    </div>
                    <div className="card-body p-4">
                      <span className="text-uppercase small fw-bold" style={{ color: colors.brown, letterSpacing: '1px' }}>Tomi Collection</span>
                      <h3 className="h6 mt-2" style={headingStyle}>Free delivery  <span className='text-danger mx-2'>x</span>  Payment on delivery</h3>
                      <p className="text-secondary small">{product.quantity} {product.quantity === 1 ? 'watch' : 'watches'} package</p>
                      <div className="d-flex justify-content-between align-items-center border-top pt-3 mt-3">
                        <strong className="fs-5">{product.price}</strong>
                        <button className="btn btn-link text-decoration-none fw-bold" style={{ color: colors.brown }} type="button" onClick={() => choosePackage(product)}>Buy Now <ChevronRight size={17} /></button>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" style={{ ...sectionStyle, background: colors.cream }}>
          <div className="container">
            <div className="text-center mb-5"><span style={kickerStyle}>DETAILS THAT MATTER</span><h2 className="display-6 mt-2" style={headingStyle}>Designed to Make a Statement</h2></div>
            <div className="row g-5 align-items-center">
              <div className="col-lg-5"><img className="img-fluid rounded-3 shadow" src={Tomi2} alt="Tomi watch detail" loading="lazy" style={{ width: '100%', height: 470, objectFit: 'cover' }} /></div>
              <div className="col-lg-7" id="about">
                {features.map(([Icon, title, text]) => (
                  <div className="d-flex gap-3 py-3 border-bottom" key={title}>
                    <span className="rounded-circle bg-white d-flex align-items-center justify-content-center flex-shrink-0 shadow-sm" style={{ width: 50, height: 50, color: colors.brown }}><Icon size={22} /></span>
                    <div><h3 className="h6 fw-bold">{title}</h3><p className="mb-0 small lh-lg text-secondary">{text}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section style={{ ...sectionStyle, background: colors.ink, color: 'white' }}>
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <span style={{ ...kickerStyle, color: '#d3bba8' }}>A THOUGHTFUL CHOICE</span>
                <h2 className="display-6 my-3 text-white" style={headingStyle}>The Perfect Gift for Someone Special</h2>
                <p className="lh-lg text-white-50">More than just a timepiece, the Tomi double-strap watch makes a thoughtful gift for someone who appreciates style and elegance.</p>
                <div className="d-flex flex-wrap gap-2 my-4">
                  {gifts.map((tag) => <span className="badge rounded-pill border border-secondary fw-normal p-2" key={tag}><Gift size={14} className="me-1" />{tag}</span>)}
                </div>
                <button className="btn btn-light px-4" type="button" onClick={() => scrollTo('order')}>Order as a Gift <ArrowRight size={18} className="ms-2" /></button>
              </div>
              <div className="col-lg-6"><img className="img-fluid rounded-3 border border-secondary p-2" src={Tomi4} alt="Tomi watch gift presentation" loading="lazy" style={{ width: '100%', height: 390, objectFit: 'cover' }} /></div>
            </div>
          </div>
        </section>

        <section id="gallery" style={sectionStyle}>
          <div className="container">
            <div className="text-center mb-4"><span style={kickerStyle}>IN FOCUS</span><h2 className="display-6 mt-2" style={headingStyle}>Product Gallery</h2></div>
            <div className="row g-3">
              {galleryItems.map((item) => (
                <div className="col-12 col-sm-6 col-lg-4" key={item.src}>
                  <button className="btn p-0 w-100 border-0 position-relative" type="button" onClick={() => setLightbox(item)} aria-label={`Enlarge ${item.alt}`}>
                    <img className="img-fluid rounded-2 w-100" src={item.src} alt={item.alt} loading="lazy" style={{ height: 300, objectFit: 'cover' }} />
                    <span className="position-absolute bottom-0 end-0 m-3 bg-white rounded-circle p-2"><ZoomIn size={20} /></span>
                  </button>
                </div>
              ))}
            </div>
            <p className="text-center small mt-3" style={{ color: colors.muted }}>Replace these product photos with verified Tomi images and upload approved demonstration videos.</p>
          </div>
        </section>

        <section style={{ ...sectionStyle, background: '#fbfaf7' }}>
          <div className="container">
            <div className="text-center mb-5"><span style={kickerStyle}>THE FS QUALITY DIFFERENCE</span><h2 className="display-6 mt-2" style={headingStyle}>Why Choose FS Quality?</h2></div>
            <div className="row g-3">
              {reasons.map(([Icon, title, text]) => (
                <div className="col-sm-6 col-lg-3" key={title}>
                  <article className="card h-100 border-0 shadow-sm p-4">
                    <Icon size={28} style={{ color: colors.brown }} /><h3 className="h6 fw-bold mt-3">{title}</h3><p className="small text-secondary mb-0 lh-lg">{text}</p>
                  </article>
                </div>
              ))}
            </div>
            <div className="card border-0 shadow-sm mt-4 p-3 p-md-4">
              <div className="row align-items-center g-3">
                <div className="col-4 col-sm-3 col-md-2 text-center">
                  <img className="img-fluid" src={GuaranteeBadge} alt="30-day money-back guarantee badge" loading="lazy" style={{ maxHeight: 150, objectFit: 'contain' }} />
                </div>
                <div className="col-8 col-sm-9 col-md-10">
                  <span style={kickerStyle}>SHOP WITH CONFIDENCE</span>
                  <h3 className="h4 mt-2 mb-1" style={headingStyle}>30-Day Money-Back Guarantee</h3>
                  <p className="small text-secondary mb-0">Your watch purchase is covered by the 30-day money-back guarantee.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section style={{ ...sectionStyle, background: colors.brownDark, color: 'white' }}>
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-sm-4 col-lg-2">
                <img className="img-fluid rounded-3" src={PaymentOnDelivery} alt="Pay on delivery" loading="lazy" style={{ width: '100%', maxHeight: 150, objectFit: 'contain', background: 'white' }} />
              </div>
              <div className="col-sm-8 col-lg-4">
                <span style={{ ...kickerStyle, color: '#d3bba8' }}>SHOP WITH CONFIDENCE</span>
                <h2 className="h2 mt-2 text-white" style={headingStyle}>Convenient, Direct and Secure</h2>
                <p className="small lh-lg text-white-50">Place your order today and conveniently pay when your watch is delivered, subject to delivery coverage and order confirmation.</p>
              </div>
              <ol className="col-lg-6 list-unstyled row g-3 mb-0">
                {steps.map((step, index) => <li className="col-sm-6 d-flex align-items-center gap-2 small text-white-50" key={step}><span className="rounded-circle d-inline-flex justify-content-center align-items-center text-white" style={{ width: 26, height: 26, background: 'rgba(255,255,255,.15)' }}>{index + 1}</span>{step}</li>)}
              </ol>
            </div>
          </div>
        </section>

        <section id="order" style={{ ...sectionStyle, background: colors.cream, scrollMarginTop: 80 }}>
          <div className="container">
            <div className="text-center mx-auto mb-4" style={{ maxWidth: 650 }}>
              <span style={kickerStyle}>DIRECT ORDER</span><h2 className="display-6 mt-2" style={headingStyle}>Place Your Order with FS Quality</h2>
              <p className="text-secondary lh-lg">Complete the form below and our team will contact you to confirm your order and delivery details.</p>
            </div>
            <form className="bg-white border rounded-3 shadow-sm p-3 p-md-5 mx-auto" style={{ maxWidth: 900 }} onSubmit={submitOrder} noValidate>
              <div className="row g-3">
                <div className="col-12"><label className="form-label fw-semibold w-100">Full Name <span className="text-danger">*</span><input className="form-control mt-2" name="name" value={form.name} onChange={updateForm} placeholder="Your full name" required /></label></div>
                <div className="col-12"><label className="form-label fw-semibold w-100">Phone Number <span className="text-danger">*</span><input className="form-control mt-2" name="phone" value={form.phone} onChange={updateForm} placeholder="+234..." required inputMode="tel" /></label></div>
                <div className="col-12"><label className="form-label fw-semibold w-100">Alternative Phone Number <span className="text-secondary fw-normal">(optional)</span><input className="form-control mt-2" name="alternatePhone" value={form.alternatePhone} onChange={updateForm} placeholder="Optional second contact number" inputMode="tel" /></label></div>
                <div className="col-12"><label className="form-label fw-semibold w-100">Email Address <span className="text-secondary fw-normal">(optional)</span><input className="form-control mt-2" name="email" type="email" value={form.email} onChange={updateForm} placeholder="you@example.com" /></label></div>
                <div className="col-12"><label className="form-label fw-semibold w-100">Delivery Address <span className="text-danger">*</span><textarea className="form-control mt-2 w-100" name="address" value={form.address} onChange={updateForm} placeholder="Full address, city and nearest landmark" required rows="3" style={{ width: '100%' }} /></label></div>
                <div className="col-12"><label className="form-label fw-semibold w-100">Delivery State <span className="text-danger">*</span><input className="form-control mt-2" name="state" value={form.state} onChange={updateForm} placeholder="State" required /></label></div>

                <div className="col-12"><label className="form-label fw-semibold">Quantity <span className="text-danger">*</span><input className="form-control mt-2" name="quantity" type="number" min="1" value={form.quantity} onChange={updateForm} required /></label></div>
                <fieldset className="col-12 border-0 p-0 my-4">
                  <p className="form-label fw-semi-bold">Will you be available in the next 1–3 days? <span className="text-danger">*</span></p>
                  <div className="d-flex gap-4 ">
                    {['Yes', 'No'].map((answer) => (
                      <label className="form-check d-flex align-items-center gap-2 mb-0" key={answer}>
                        <input
                          className="form-check-input  "
                          type="radio"
                          name="availableNextDays"
                          value={answer}
                          checked={form.availableNextDays === answer}
                          onChange={updateForm}
                          required
                        />
                        <span className="form-check-label">{answer}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="col-12"><label className="form-label fw-semibold w-100">Note<textarea className="form-control mt-2" name="note" value={form.note} onChange={updateForm} placeholder="Have any question?" rows="4" style={{ width: '100%' }} /></label></div>
                <div className="col-12"><label className="form-label fw-semibold">Payment Method</label><div className="form-control d-flex align-items-center gap-2" style={{ background: colors.cream, color: colors.brownDark }}><PackageCheck size={19} /> Payment on Delivery</div></div>
                <div className="col-12"><label className="form-check d-flex gap-2"><input className="form-check-input flex-shrink-0" name="consent" type="checkbox" checked={form.consent} onChange={updateForm} /><span className="form-check-label small">I confirm that the order and delivery details above are correct.</span></label></div>
              </div>
              {status && <div className={`alert mt-3 mb-0 ${status.type === 'success' ? 'alert-success' : 'alert-danger'}`} role="alert">{status.message}</div>}
              <button className="btn w-100 text-white mt-4 py-3 fw-bold text-uppercase" style={{ background: colors.ink }} type="submit" disabled={submitting}>
                {submitting ? 'Submitting Order...' : 'Submit My Order'} <ArrowRight size={18} className="ms-2" />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="text-white py-5" style={{ background: '#11100e' }}>
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6 col-lg-5"><strong className="fs-5">FS QUALITY</strong><p className="small mt-3 mb-0" style={{ color: '#aaa59e' }}>Carefully presented watches and a simple, customer-focused ordering experience.</p></div>
            <div className="col-6 col-md-3"><h3 className="h6">Quick Links</h3>{navLinks.map(([label, id]) => <button key={id} className="btn btn-link d-block p-0 text-decoration-none small mb-2" style={{ color: '#aaa59e' }} type="button" onClick={() => scrollTo(id)}>{label}</button>)}</div>
            <div className="col-6 col-md-3"><h3 className="h6">Contact</h3><p className="small mb-2" style={{ color: '#aaa59e' }}><Phone size={15} className="me-2" />+234 813 101 8731</p><p className="small" style={{ color: '#aaa59e' }}></p></div>
          </div>
          <div className="d-flex flex-column flex-sm-row justify-content-between gap-2 border-top mt-4 pt-3 small" style={{ borderColor: '#302e2a', color: '#77736d' }}>
            <span>© {new Date().getFullYear()} FS QUALITY. All rights reserved.</span><span>Elegance. Quality. Confidence.</span>
          </div>
        </div>
      </footer>

      <a className="position-fixed bottom-0 end-0 m-3 rounded-pill d-flex align-items-center gap-2 text-white text-decoration-none px-3 py-2 shadow" href="https://wa.me/message/7IJDUKHRPH5VO1" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" style={{ zIndex: 10, background: '#1e9a58' }}>
        <Phone size={21} /><span className="d-none d-sm-inline small fw-bold">Chat with us</span>
      </a>

      {lightbox && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3" role="dialog" aria-modal="true" aria-label="Image preview" onClick={() => setLightbox(null)} style={{ zIndex: 1100, background: 'rgba(10,10,9,.92)' }}>
          <button className="btn btn-outline-light position-absolute top-0 end-0 m-3 rounded-circle" type="button" aria-label="Close image" onClick={() => setLightbox(null)}><X /></button>
          <img className="img-fluid" src={lightbox.src} alt={lightbox.alt} onClick={(event) => event.stopPropagation()} style={{ maxHeight: '85vh', objectFit: 'contain' }} />
        </div>
      )}
    </div>
  )
}

export default App

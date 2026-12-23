import { Print } from '@/components/Print'
import { SocialIcon } from '@/components/ui/SocialIcon'
export const metadata = { title:'Request a call', alternates:{canonical:'/book-call'} }
export default function BookCall() {
  return <div className="wrap inner booking">
      <header className="print-head">
        <div>
          <div className="studio-label">Free 15-minute call</div>
          <h1>Talk through <em>your idea.</em></h1>
          <p>Send a short summary, your time zone and two times that suit you. We’ll confirm a slot by reply.</p>
          <div className="btn-row">
            <a className="btn-primary" href="mailto:zubair@zyvone.site?subject=15-minute%20call%20request">Request by email →</a>
            <a className="btn-ghost" href="https://wa.me/923167697273?text=I%20would%20like%20to%20request%20a%2015-minute%20call."><SocialIcon name="WhatsApp" />Use WhatsApp</a>
          </div>
        </div>
        <Print edition={0} />
      </header>
    <section className="answers">
      <h2>On the <em>call.</em></h2>
      <div><h3>What should I prepare?</h3><p>A rough idea is enough. Bring a screenshot or a sample order if it helps explain the task.</p>
        <h3>Who will I speak to?</h3><p>You’ll talk to a founder about the problem, the people using the product and your current constraints.</p>
        <h3>What happens next?</h3><p>We’ll suggest a first step and explain what we need to estimate the work. You decide whether to continue.</p>
      </div>
    </section>
  </div>
}

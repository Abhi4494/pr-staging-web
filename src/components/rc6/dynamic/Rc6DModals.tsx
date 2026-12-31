/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages, react/no-unescaped-entities -- static design port: plain <a>/<img> kept 1:1 with the source markup */

/** Lead popup, "your requirement" follow-up popup, and the mobile sticky CTA. */
import Rc6DPopup from "./Rc6DPopup";

export default function Rc6DModals({ productId, name, secureNote, sendText }: { productId: number; name: string; secureNote?: string; sendText?: string }) {
  return (
    <>
      

{/* Old: static design popup (fake-success script). Replaced by <Rc6DPopup> (FormProviderV2).
<div className="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="m-title">
  <div className="form-card modal-box">
    <div className="form-wrap">
      <div className="modal-head">
        <div className="xl">XLS</div>
        <div><h3 id="m-title">SAPDMA (Stearamidopropyl Dimethylamine) Price Trends</h3><small id="m-sub">Download Free Sample</small></div>
        <button type="button" className="modal-x" id="m-close" aria-label="Close">✕</button>
      </div>
      <div className="modal-body">
        <form className="lead-form" data-form="popup" noValidate>
          <div className="field"><label>Name <em>*</em></label><input type="text" name="name" placeholder="Enter your full name" required autoComplete="name" /></div>
          <div className="field"><label>Business Email <em>*</em></label><input type="email" name="email" placeholder="Business email" required autoComplete="email" /></div>
          <div className="field"><label>Phone Number <em>*</em></label>
            <div className="phone-row">
              <select name="phone_code" aria-label="Country code"><option>+91</option><option>+1</option><option>+44</option><option>+49</option><option>+86</option><option>+61</option><option>+971</option></select>
              <input type="tel" name="phone" placeholder="Your phone no." required autoComplete="tel-national" />
            </div>
          </div>
          <div className="field"><label>Company Name <em>*</em></label><input type="text" name="company" placeholder="Your company" required autoComplete="organization" /></div>
          <div className="field"><label>Designation</label><input type="text" name="designation" placeholder="Your designation" autoComplete="organization-title" /></div>
          <div className="field"><label>Any Additional Requirements</label><textarea name="message" placeholder="Tell us what you'd like to know..."></textarea></div>
          <div className="field"><label>Captcha <em>*</em></label>
            <div className="cap-row" data-cap>
              <img className="cap-img" alt="Captcha code" />
              <input type="text" name="captcha" inputMode="numeric" placeholder="Enter the digits" required autoComplete="off" />
              <button type="button" className="cap-ref" aria-label="New captcha">⟳</button>
            </div>
          </div>
          <input type="hidden" name="interest" defaultValue="Popup" />
          <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" className="btn btn-send btn-block" id="m-submit">Send Request</button>
          <p className="secure">🔒 Your data is secure and never sold or shared.</p>
        </form>
      </div>
    </div>
    <div className="success">
      <div className="tick">✓</div>
      <h3>Thank you, request received!</h3>
      <p>Our team will get back to you shortly. Please check your inbox (and spam folder).</p>
      <button type="button" className="btn btn-outline" style={{ marginTop: "16px" }} id="m-done">Close</button>
    </div>
  </div>
</div>
*/}
<Rc6DPopup productId={productId} productName={name} secureNote={secureNote} sendText={sendText} />


<div className="modal" id="modal-req" role="dialog" aria-modal="true" aria-labelledby="mr-title">
  <div className="form-card modal-box">
    <div className="form-wrap">
      <div className="modal-head">
        <div className="xl mr-tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></div>
        <div><h3 id="mr-title">Request received</h3><small>Tell us what you need (optional)</small></div>
        <button type="button" className="modal-x" id="mr-close" aria-label="Close">✕</button>
      </div>
      <div className="modal-body">
        <form id="req-form" noValidate>
          <div className="field"><label htmlFor="mr-msg">Your requirement <span className="opt">(optional)</span></label><textarea id="mr-msg" name="message" placeholder="Add any specific product, grade or region"></textarea></div>
          <div className="mr-actions">
            <button type="button" className="btn btn-outline" id="mr-skip">Skip</button>
            <button type="submit" className="btn btn-send" id="mr-send">Send</button>
          </div>
        </form>
      </div>
    </div>
    <div className="success">
      <div className="tick">✓</div>
      <h3>Thank you, noted!</h3>
      <p>Our team will review your requirement and reply shortly.</p>
      <button type="button" className="btn btn-outline" style={{ marginTop: "16px" }} id="mr-done">Close</button>
    </div>
  </div>
</div>

<div className="sticky-cta"><a href="#get-report" data-open-popup className="btn btn-primary btn-block" data-cta="sticky">Get Free Sample</a></div>


    </>
  );
}

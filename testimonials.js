// Keep the customer-feedback area honest: never publish invented reviews or identities.
const section=document.getElementById('testimonials');
if(section){
  section.innerHTML=`
    <div class="testimonials-heading">
      <div class="eyebrow"><span></span> Real customers · Real experiences</div>
      <h2>Your experience<br><em>matters to us.</em></h2>
      <p>We’re making room for genuine feedback from people who have actually bought from CVC Farms. We won’t publish made-up names, reviews or customer photos.</p>
    </div>
    <div class="testimonial-track" aria-label="How CVC Farms serves customers">
      <article class="testimonial-card"><span class="trust-icon" aria-hidden="true">🌱</span><h3>Farm produce</h3><p>Browse our current selection of pigs, broiler chickens, turkeys, fresh catfish and frozen chicken.</p></article>
      <article class="testimonial-card"><span class="trust-icon" aria-hidden="true">💬</span><h3>Direct answers</h3><p>Ask our team about stock, size, price and delivery. We confirm the details with you before an order is finalised.</p></article>
      <article class="testimonial-card"><span class="trust-icon" aria-hidden="true">📍</span><h3>Rooted in Ogbaku</h3><p>CVC Farms is based in Ogbaku, Enugu State, Nigeria. Contact us directly by WhatsApp or phone.</p></article>
    </div>
    <div class="testimonial-disclosure"><span>Have ordered from us? We’d love to hear your honest feedback:</span><a href="https://wa.me/2348035681385?text=Hello%20CVC%20Farms%2C%20I%20would%20like%20to%20share%20feedback%20about%20my%20order." target="_blank" rel="noopener noreferrer">WhatsApp +234 803 568 1385</a><a href="https://wa.me/2348035487972?text=Hello%20CVC%20Farms%2C%20I%20would%20like%20to%20share%20feedback%20about%20my%20order." target="_blank" rel="noopener noreferrer">WhatsApp +234 803 548 7972</a></div>
    <div class="feedback-cta"><a class="btn primary" href="#products">Explore farm produce <span>↗</span></a><small>Customer reviews and photos will be added only with permission.</small></div>`;
}

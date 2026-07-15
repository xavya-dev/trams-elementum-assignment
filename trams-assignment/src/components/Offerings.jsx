import React from 'react';
import './Offerings.css';

function Offerings() {
  return (
    <section className="offerings-container">
      <div className="offerings-left">
        <h2 className="offerings-title">
          What we <span className="highlight-green">can</span><br />
          offer you!
        </h2>
      </div>

      <div className="offerings-right">
        {/* Item 1 */}
        <div className="offer-item">
          <p className="offer-desc">Office of multiple interest content</p>
          <h3 className="offer-name">Collaborative & partnership</h3>
          <span className="arrow">&#8594;</span>
        </div>

        {/* Item 2 */}
        <div className="offer-item">
          <p className="offer-desc">The hanger US Air force digital experimental</p>
          <h3 className="offer-name">We talk about our weight</h3>
          <span className="arrow">&#8594;</span>
        </div>

        {/* Item 3 */}
        <div className="offer-item">
          <p className="offer-desc">Delta faucet content, social, digital</p>
          <h3 className="offer-name">Piloting digital confidence</h3>
          <span className="arrow">&#8594;</span>
        </div>
      </div>
    </section>
  );
}

export default Offerings;
import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function Home() {
  const ref = usePage("home");
  return (
    <div ref={ref} data-page="home">
      <section className="n-hero">
        <div className="w n-hg">
          <div>
            <span className="n-lab">Verified causes · Transparent impact</span>
            <h1>
              Every person deserves <em>food, shelter</em> and dignity.
            </h1>
            <p>
              We reach people in need with food, education and a way back to a stable life. Your donation goes straight
              to the cause you choose.
            </p>
            <div className="n-cta">
              <Link to="/campaigns" className="n-btn sky">
                Donate to a cause
              </Link>
              <Link to="/about" className="n-btn o">
                About our work
              </Link>
            </div>
          </div>
          <div className="n-hr">
            <img src="/images/volunteer-reading.jpg" alt="Volunteer reading a book with a group of children" />
            <div className="n-stamp">
              <small>Verified</small>
              <b>80G</b>
              <small>and 12A</small>
            </div>
          </div>
        </div>
        <div className="n-strip">
          <div className="n-sr">
            <img src="/images/grain-hands.jpg" alt="" />
            <img src="/images/outdoor-class.jpg" alt="" />
            <img src="/images/schoolgirls.jpg" alt="" />
            <img src="/images/women-group.jpg" alt="" />
            <img src="/images/tree-plantation.jpg" alt="" />
            <img src="/images/open-class.jpg" alt="" />
            <img src="/images/grain-hands.jpg" alt="" />
            <img src="/images/outdoor-class.jpg" alt="" />
            <img src="/images/schoolgirls.jpg" alt="" />
            <img src="/images/women-group.jpg" alt="" />
            <img src="/images/tree-plantation.jpg" alt="" />
            <img src="/images/open-class.jpg" alt="" />
          </div>
        </div>
      </section>
      <section className="n-stats">
        <div className="w n-sg">
          <div>
            <b>12,500+</b>
            <span>Lives impacted</span>
          </div>
          <div>
            <b>3.2 lakh+</b>
            <span>Meals served</span>
          </div>
          <div>
            <b>48+</b>
            <span>Campaigns completed</span>
          </div>
          <div>
            <b>260+</b>
            <span>Volunteers</span>
          </div>
        </div>
      </section>
      <section className="n-sec n-kraft">
        <div className="w">
          <div className="n-sh">
            <span className="n-k">Featured campaigns</span>
            <h2 className="n-h">Urgent needs you can support today</h2>
          </div>
          <article className="n-tk">
            <img src="/images/grain-hands.jpg" alt="Food and learning for children in need" />
            <div className="n-tb">
              <small>Food · No. 01</small>
              <h3>Food and learning for children in need</h3>
              <div className="n-bar">
                <i style={{ width: "60%" }}></i>
              </div>
              <div className="n-mt">60% funded · 214 donors</div>
            </div>
            <div className="n-sb">
              <b>₹1,80,000</b>
              <span>raised of ₹3,00,000</span>
              <Link to="/campaigns" className="n-btn sky s">
                Donate now
              </Link>
            </div>
          </article>
          <article className="n-tk">
            <img src="/images/tree-plantation.jpg" alt="Plant a tree with every child in our community" />
            <div className="n-tb">
              <small>Environment · No. 02</small>
              <h3>Plant a tree with every child in our community</h3>
              <div className="n-bar">
                <i style={{ width: "45%" }}></i>
              </div>
              <div className="n-mt">45% funded · 96 donors</div>
            </div>
            <div className="n-sb">
              <b>₹67,500</b>
              <span>raised of ₹1,50,000</span>
              <Link to="/campaigns" className="n-btn sky s">
                Donate now
              </Link>
            </div>
          </article>
          <article className="n-tk">
            <img src="/images/unity-globe.jpg" alt="Join hands for our community relief fund" />
            <div className="n-tb">
              <small>Disaster relief · No. 03</small>
              <h3>Join hands for our community relief fund</h3>
              <div className="n-bar">
                <i style={{ width: "55%" }}></i>
              </div>
              <div className="n-mt">55% funded · 158 donors</div>
            </div>
            <div className="n-sb">
              <b>₹2,75,000</b>
              <span>raised of ₹5,00,000</span>
              <Link to="/campaigns" className="n-btn sky s">
                Donate now
              </Link>
            </div>
          </article>
        </div>
      </section>
      <section className="n-sec">
        <div className="w">
          <div className="n-sh">
            <span className="n-k">Our services</span>
            <h2 className="n-h">Where your support goes</h2>
          </div>
          <div className="n-sg2">
            <div className="n-ic">
              <div className="n-ih">
                <span>NO. 01</span>
                <img src="/images/grain-hands.jpg" alt="Food distribution" />
              </div>
              <h3>Food distribution</h3>
              <p>Ration kits and fresh meals for families and children who would otherwise go hungry.</p>
            </div>
            <div className="n-ic">
              <div className="n-ih">
                <span>NO. 02</span>
                <img src="/images/outdoor-class.jpg" alt="Education support" />
              </div>
              <h3>Education support</h3>
              <p>Free daily classes for children who cannot reach or afford a school.</p>
            </div>
            <div className="n-ic">
              <div className="n-ih">
                <span>NO. 03</span>
                <img src="/images/schoolgirls.jpg" alt="Girl child education" />
              </div>
              <h3>Girl child education</h3>
              <p>Books, uniforms and fees so that girls stay in school and finish their studies.</p>
            </div>
            <div className="n-ic">
              <div className="n-ih">
                <span>NO. 04</span>
                <img src="/images/open-class.jpg" alt="Community learning centres" />
              </div>
              <h3>Community learning centres</h3>
              <p>Open-air and village classrooms run by trained local volunteers.</p>
            </div>
            <div className="n-ic">
              <div className="n-ih">
                <span>NO. 05</span>
                <img src="/images/women-group.jpg" alt="Women empowerment" />
              </div>
              <h3>Women empowerment</h3>
              <p>Self-help groups, skill training and savings support that help women earn independently.</p>
            </div>
            <div className="n-ic">
              <div className="n-ih">
                <span>NO. 06</span>
                <img src="/images/tree-plantation.jpg" alt="Tree plantation" />
              </div>
              <h3>Tree plantation</h3>
              <p>Plantation drives with children that make neighbourhoods greener and healthier.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="n-sec n-kraft" id="how">
        <div className="w n-rw">
          <div className="n-rc">
            <h3>Umang Care</h3>
            <div className="sub">Donation receipt · 80G · no. 0001</div>
            <div className="n-ln">
              <b>01</b>
              <strong>Find your cause</strong>
              <span>Browse verified campaigns and pick the one closest to your heart.</span>
            </div>
            <div className="n-ln">
              <b>02</b>
              <strong>Make your donation</strong>
              <span>Pay securely by UPI, card or net banking and get your 80G receipt.</span>
            </div>
            <div className="n-ln">
              <b>03</b>
              <strong>We deliver the help</strong>
              <span>Our team takes your support to the people who need it on the ground.</span>
            </div>
            <div className="n-ln">
              <b>04</b>
              <strong>See your impact</strong>
              <span>Receive photos and updates showing exactly what your donation did.</span>
            </div>
            <div className="n-tot">
              <span>Total impact</span>
              <span>Priceless</span>
            </div>
          </div>
          <div>
            <span className="n-k">How it works</span>
            <h2 className="n-h" style={{ marginBottom: "34px" }}>
              Four simple steps to make an impact
            </h2>
            <div className="n-rp">
              <img src="/images/grain-hands.jpg" alt="Hands holding grain" />
            </div>
          </div>
        </div>
      </section>
      <section className="n-sec">
        <div className="w n-ab">
          <div className="n-ai">
            <img src="/images/women-group.jpg" alt="Women's self-help group meeting" />
          </div>
          <div>
            <span className="n-k">Who we are</span>
            <h2 className="n-h">Built on trust, run with full transparency</h2>
            <p className="n-mu" style={{ margin: "20px 0 26px" }}>
              We began as a handful of volunteers serving hot meals on weekends. Today we run food drives, open-air
              classes and women's self-help groups in the neighbourhoods that need them most.
            </p>
            <div>
              <span className="n-chip">Verified causes</span>
              <span className="n-chip">80G tax benefit</span>
              <span className="n-chip">Live impact updates</span>
              <span className="n-chip">Secure giving</span>
            </div>
            <Link to="/about" className="n-btn" style={{ marginTop: "18px" }}>
              Know more about us
            </Link>
          </div>
        </div>
      </section>
      <section className="n-sec n-kraft">
        <div className="w">
          <div className="n-sh">
            <span className="n-k">Monthly giving</span>
            <h2 className="n-h">Become a monthly hero for a child</h2>
            <p className="n-mu" style={{ marginTop: "14px" }}>
              A small gift every month lets us plan food and classes in advance. Pick a plan, change or cancel it any
              time.
            </p>
          </div>
          <div className="n-pg">
            <div className="n-pt">
              <em>Supporter</em>
              <b>₹500</b>
              <span>Ration support for one child · per month</span>
              <Link to="/campaigns" className="n-btn s ">
                Start giving
              </Link>
            </div>
            <div className="n-pt hot">
              <em>Sustainer · most chosen</em>
              <b>₹1,000</b>
              <span>Ration and a school kit for one child · per month</span>
              <Link to="/campaigns" className="n-btn s sky">
                Start giving
              </Link>
            </div>
            <div className="n-pt">
              <em>Champion</em>
              <b>₹2,500</b>
              <span>Food and classes for a small group · per month</span>
              <Link to="/campaigns" className="n-btn s ">
                Start giving
              </Link>
            </div>
            <div className="n-pt">
              <em>Guardian</em>
              <b>₹5,000</b>
              <span>A full month of one open class · per month</span>
              <Link to="/campaigns" className="n-btn s ">
                Start giving
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="n-sec" style={{ paddingBottom: "50px" }}>
        <div className="w">
          <div className="n-sh" style={{ marginBottom: "20px" }}>
            <span className="n-k">Our donors</span>
            <h2 className="n-h">
              People who made it possible <small className="smp">sample</small>
            </h2>
            <p className="n-mu" style={{ marginTop: "14px" }}>
              <b style={{ color: "#3B2A20" }}>1,840+</b> donors have given{" "}
              <b style={{ color: "#3B2A20" }}>₹38.6 lakh</b> so far.
            </p>
          </div>
        </div>
        <div className="n-dm">
          <div className="n-dt">
            <div className="n-sl">
              <small>Received with thanks</small>
              <strong>Anonymous donor</strong>
              <span>Food and learning · Today</span>
              <b>₹500</b>
            </div>
            <div className="n-sl">
              <small>Received with thanks</small>
              <strong>Priya S.</strong>
              <span>Plant a tree · Yesterday</span>
              <b>₹2,500</b>
            </div>
            <div className="n-sl">
              <small>Received with thanks</small>
              <strong>Rahul M.</strong>
              <span>Relief fund · 2 days ago</span>
              <b>₹1,100</b>
            </div>
            <div className="n-sl">
              <small>Received with thanks</small>
              <strong>Anonymous donor</strong>
              <span>Open-air classes · 3 days ago</span>
              <b>₹251</b>
            </div>
            <div className="n-sl">
              <small>Received with thanks</small>
              <strong>Sunita D.</strong>
              <span>School kits for girls · Last week</span>
              <b>₹5,000</b>
            </div>
            <div className="n-sl">
              <small>Received with thanks</small>
              <strong>Anonymous donor</strong>
              <span>Food and learning · Today</span>
              <b>₹500</b>
            </div>
            <div className="n-sl">
              <small>Received with thanks</small>
              <strong>Priya S.</strong>
              <span>Plant a tree · Yesterday</span>
              <b>₹2,500</b>
            </div>
            <div className="n-sl">
              <small>Received with thanks</small>
              <strong>Rahul M.</strong>
              <span>Relief fund · 2 days ago</span>
              <b>₹1,100</b>
            </div>
            <div className="n-sl">
              <small>Received with thanks</small>
              <strong>Anonymous donor</strong>
              <span>Open-air classes · 3 days ago</span>
              <b>₹251</b>
            </div>
            <div className="n-sl">
              <small>Received with thanks</small>
              <strong>Sunita D.</strong>
              <span>School kits for girls · Last week</span>
              <b>₹5,000</b>
            </div>
          </div>
        </div>
      </section>
      <section className="n-sec n-kraft">
        <div className="w">
          <div className="n-sh">
            <span className="n-k">Donor stories</span>
            <h2 className="n-h">
              What our donors say <small className="smp">sample</small>
            </h2>
          </div>
          <div className="n-qs">
            <figure className="n-q">
              <blockquote>
                I sponsor a school kit every month. The photos and the receipt reach me on time, every time.
              </blockquote>
              <figcaption>
                Anita R.<span>Jaipur</span>
              </figcaption>
            </figure>
            <figure className="n-q">
              <blockquote>
                We donated on my father's birthday. The team shared pictures from the food drive the same week.
              </blockquote>
              <figcaption>
                Vikram J.<span>Pune</span>
              </figcaption>
            </figure>
            <figure className="n-q">
              <blockquote>
                Small amount, but I can see exactly where it went. That is why I keep giving here.
              </blockquote>
              <figcaption>
                Meera K.<span>Delhi</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="ip-sec ip-tint mb-sec" id="member-plan">
        <div className="w">
          <div className="mb-head">
            <span className="ip-ey">Membership plan</span>
            <h2>Pick a plan and start your journey</h2>
          </div>
          <div className="mb-card">
            <img src="/images/unity-globe.jpg" alt="Hands joined around a globe" />
            <div className="mb-txt">
              <h3>Be a part of change with our membership plans</h3>
              <p>
                When you join as a member, you don't just support us financially. You become a part of our mission to
                bring positive change in society. Your membership helps us run projects, support underprivileged
                communities and continue our efforts for a better tomorrow. Select a plan that suits you and walk with
                us on this journey of hope and impact.
              </p>
              <Link to="/membership" className="ip-btn">
                Explore Plan &nbsp;→
              </Link>
              <span className="mb-no" aria-hidden="true">
                01
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="n-sec" style={{ paddingBottom: "90px" }}>
        <div className="w">
          <div className="n-nl">
            <h2>Get impact stories and new campaigns in your inbox.</h2>
            <form style={{ flex: "1 1 360px", display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <label htmlFor="nnl" style={{ position: "absolute", left: "-9999px" }}>
                Email address
              </label>
              <input id="nnl" type="email" placeholder="name@email.com" />
              <button type="button" className="n-btn sky" style={{ fontFamily: "'Work Sans',sans-serif" }}>
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default memo(Home);

import { ShieldCheck, BadgeCheck, Truck, IndianRupee, Handshake, HeartHandshake } from 'lucide-react';
import './WhyChooseUsSection.css';

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Quality products',
    desc: 'Premium-grade oils sourced and distributed with careful quality checks at every step.',
  },
  { icon: BadgeCheck, title: 'Trusted supplier', desc: 'A verified, dependable wholesale partner in the region.' },
  { icon: Truck, title: 'Reliable network', desc: 'An efficient distribution network that delivers on time.' },
  { icon: IndianRupee, title: 'Competitive pricing', desc: 'Fair market rates on bulk orders, without cutting corners.' },
  { icon: Handshake, title: 'Long-term ties', desc: 'We value relationships and build lasting partnerships.' },
  { icon: HeartHandshake, title: 'Customer first', desc: 'Meeting — and exceeding — what our clients expect.' },
];

const steps = [
  { title: 'Enquire', desc: 'Call, WhatsApp or visit us with your requirement.' },
  { title: 'Get a quote', desc: 'Clear wholesale pricing for the oils and quantity you need.' },
  { title: 'Dispatch', desc: 'Stock is packed and loaded from our Nandigama base.' },
  { title: 'Delivered', desc: 'Your order arrives on schedule — and repeats just as easily.' },
];

const WhyChooseUsSection = () => {
  const [first, ...rest] = reasons;
  const FirstIcon = first.icon;

  return (
    <section id="why-us" className="section why">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow reveal">
              <span className="num">04</span> Why choose us
            </p>
            <h2 className="display reveal" style={{ '--d': '0.06s' }}>
              Reasons businesses <em>keep coming back</em>.
            </h2>
          </div>
          <p className="lead reveal" style={{ '--d': '0.12s' }}>
            Wholesale is about consistency. We focus on the basics that matter most to retailers
            and distributors — product, price and punctuality.
          </p>
        </div>

        <div className="why__bento">
          <article className="why__card why__card--feature reveal">
            <span className="why__icon">
              <FirstIcon size={26} />
            </span>
            <div>
              <h3>{first.title}</h3>
              <p>{first.desc}</p>
            </div>
            <svg className="why__drop" viewBox="0 0 100 130" aria-hidden="true">
              <path d="M50 0C72 33 100 58 100 82A50 50 0 0 1 0 82C0 58 28 33 50 0z" />
            </svg>
          </article>
          {rest.map(({ icon: Icon, title, desc }, i) => (
            <article key={title} className="why__card reveal" style={{ '--d': `${(i + 1) * 0.06}s` }}>
              <span className="why__icon">
                <Icon size={22} />
              </span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>

        <div className="process">
          <p className="process__label reveal">How ordering works</p>
          <ol className="process__steps">
            {steps.map((s, i) => (
              <li key={s.title} className="reveal" style={{ '--d': `${i * 0.08}s` }}>
                <span className="process__dot">{i + 1}</span>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;

import Link from "next/link";

function Logo(){return <div className="logo"><span className="logo-icon"><span className="house"></span></span><span>HomeLens</span></div>}
function ScoreMetric({name, score}:{name:string; score:number}){return <div className="metric"><div className="metric-row"><span>{name}</span><span>{score}</span></div><div className="bar"><div className="fill" style={{width:`${score}%`}} /></div></div>}

export default function Home(){
  return <>
    <nav className="nav"><Logo/><div className="nav-links"><a href="#how">How it works</a><a href="#demo">Demo report</a><a href="#waitlist">Waitlist</a></div><Link className="btn secondary" href="/report">View Demo</Link></nav>
    <main>
      <section className="hero">
        <div><span className="badge">AI-powered real estate insight</span><h1>See Beyond the Listing.</h1><p className="sub">HomeLens analyzes listing photos, descriptions, and property data to reveal how updated a home really is — and what that means for buyers, agents, and investors.</p><div className="search"><input placeholder="Enter a property address..." /><Link className="btn" href="/report">Analyze Property</Link></div><p className="note">Demo mode: start with the sample report for 1136 Haverhill Dr.</p></div>
        <div className="hero-card"><div className="report-top"><div><h2 style={{marginTop:0}}>1136 Haverhill Dr</h2><p className="note">Brentwood, TN · Concord Hunt</p></div><div className="score-circle"><strong>83</strong><span>/100</span></div></div><div className="property-img">Property Photo Preview</div><div className="metrics"><ScoreMetric name="Kitchen" score={86}/><ScoreMetric name="Bathrooms" score={73}/><ScoreMetric name="Living Areas" score={82}/><ScoreMetric name="Luxury Quality" score={92}/></div></div>
      </section>
      <section className="section" id="how"><h2>Zillow tells you what a home is worth. HomeLens tells you why.</h2><p className="sub">Most buyers can see the price. Fewer can quickly understand condition, modernization, and hidden renovation gaps.</p><div className="grid3"><div className="feature"><h3>1. Analyze photos</h3><p>Review kitchens, bathrooms, flooring, lighting, curb appeal, and visible finish quality.</p></div><div className="feature"><h3>2. Read listing data</h3><p>Extract remodel claims, appliance brands, roof age, property details, and neighborhood context.</p></div><div className="feature"><h3>3. Generate a score</h3><p>Create an easy HomeLens Score with room-by-room insights and renovation opportunities.</p></div></div></section>
      <section className="section" id="demo"><div className="demo-wrap"><div className="card"><h2>HomeLens Score™</h2><ScoreMetric name="Kitchen" score={86}/><br/><ScoreMetric name="Bathrooms" score={73}/><br/><ScoreMetric name="Trend Alignment" score={76}/><br/><ScoreMetric name="Custom Features" score={88}/></div><div><h2>Actionable buyer insight</h2><div className="insight">This home shows strong construction quality and high-end maintenance, but several luxury finishes appear tied to the 2004–2015 design period. Select bathroom and fixture updates could improve buyer appeal.</div><br/><Link className="btn" href="/report">View Full Demo Report</Link></div></div></section>
      <section className="section" id="waitlist"><div className="cta"><h2>Be first to try HomeLens.</h2><p>Join the early list for real estate agents, buyers, and investors.</p><div className="email"><input placeholder="Email address" /><button className="btn">Join Waitlist</button></div></div></section>
    </main><footer className="footer">© 2026 HomeLens · See Beyond the Listing</footer>
  </>
}

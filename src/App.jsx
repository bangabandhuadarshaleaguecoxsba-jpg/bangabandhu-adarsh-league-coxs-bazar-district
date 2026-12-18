import { useState } from 'react'
import './App.css'

const news = [
  {
    category: 'সংগঠনী',
    title: 'কক্সবাজার জেলা ও উপজেলা শাখার যৌথ কর্মপরিকল্পনা ঘোষণা',
    excerpt: 'শহর ও সমুদ্রতীরের সমৃদ্ধি নিশ্চিত করতে তরুণদের নেতৃত্বে নতুন কর্মসূচির সূচনা।',
    date: '১৮ ডিসেম্বর ২০২৬',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=82',
  },
  {
    category: 'সামাজিক কার্যক্রম',
    title: 'শীতার্ত মানুষের মাঝে কম্বল বিতরণ কর্মসূচি',
    excerpt: 'জেলা শাখার উদ্যোগে অসহায় ও দরিদ্র পরিবারের পাশে দাঁড়াল সংগঠনের সদস্যরা।',
    date: '১৬ ডিসেম্বর ২০২৬',
    image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=900&q=82',
  },
  {
    category: 'উন্নয়ন',
    title: 'সবুজ ও পরিচ্ছন্ন কক্সবাজার গড়ে যৌথ প্রচেষ্টা',
    excerpt: 'সমুদ্রতীর পরিচ্ছন্নতা ও পরিবেশ সচেতনতা কার্যক্রম শুরু হয়েছে।',
    date: '১২ ডিসেম্বর ২০২৬',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=82',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site-shell">
      <header>
        <div className="topbar">
          <div className="container topbar-inner">
            <p>স্থানীয় সময়: বৃহস্পতিবার, ২০ ডিসেম্বর ২০২৬</p>
            <div className="top-links">
              <a href="#notice">নোটিশ</a>
              <a href="#contact">যোগাযোগ</a>
            </div>
          </div>
        </div>

        <div className="brandbar">
          <div className="container brand-inner">
            <a className="brand" href="#" aria-label="হোম">
              <div className="brand-mark" aria-hidden="true">
                <span>ব</span>
              </div>
              <div>
                <strong>বঙ্গবন্ধু আদর্শ লীগ</strong>
                <p>কক্সবাজার জেলা শাখা</p>
              </div>
            </a>
            <button
              className="menu-button"
              type="button"
              aria-label="মেনু খুলুন"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span></span><span></span><span></span>
            </button>
            <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="প্রধান মেনু">
              <a className="active" href="#">প্রচ্ছদ</a>
              <a href="#news">সংবাদ</a>
              <a href="#activities">কার্যক্রম</a>
              <a href="#about">আমাদের সম্পর্কে</a>
              <a href="#contact">যোগাযোগ</a>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <section className="news-ticker" aria-label="শীর্ষ সংবাদ">
          <div className="container ticker-inner">
            <strong>সর্বশেষ</strong>
            <p>কক্সবাজার জেলা শাখার বার্ষিক কর্মপরিকল্পনা ও সদস্য নিবন্ধন কার্যক্রম চলমান</p>
          </div>
        </section>

        <section className="hero container">
          <article className="hero-main">
            <img
              src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1500&q=86"
              alt="জনসমাবেশে একত্রিত সংগঠনের সদস্য"
            />
            <div className="hero-overlay">
              <span>প্রধান সংবাদ</span>
              <h1>জনতার কল্যাণে একসঙ্গে এগিয়ে চলা সংগঠনের অঙ্গীকার</h1>
              <p>কক্সবাজারকে আরও সমৃদ্ধ, সুন্দর ও মানবিক করতে সদস্যদের ঐক্য ও সেবামূলক কার্যক্রম শুরু।</p>
            </div>
          </article>

          <aside className="hero-side" id="notice">
            <div className="side-heading">
              <h2>বিজ্ঞপ্তি</h2>
            </div>
            <a href="#news" className="notice-item">
              <time>২০<br /><span>ডিসে.</span></time>
              <p>২০২৬ সালের বার্ষিক সদস্য নিবন্ধন ও নবায়ন নোটিশ</p>
            </a>
            <a href="#news" className="notice-item">
              <time>১৪<br /><span>ডিসে.</span></time>
              <p>সাংগঠনিক সভার নথি ও গুরুত্বপূর্ণ নির্দেশনা</p>
            </a>
            <a href="#news" className="notice-item">
              <time>০৮<br /><span>ডিসে.</span></time>
              <p>উপজেলা প্রতিনিধি ফোরাম নির্বাচন সংক্রান্ত ঘোষণা</p>
            </a>
          </aside>
        </section>

        <section className="content container" id="news">
          <div className="section-heading">
            <div>
              <span className="eyebrow">জানুন সর্বশেষ</span>
              <h2>সদ্যপ্রাপ্ত সংবাদ</h2>
            </div>
            <a href="#news">সব সংবাদ দেখুন <span aria-hidden="true">→</span></a>
          </div>

          <div className="news-grid">
            {news.map((item) => (
              <article className="news-card" key={item.title}>
                <a href="#news" className="card-image">
                  <img src={item.image} alt="" />
                  <span>{item.category}</span>
                </a>
                <div className="card-body">
                  <time>{item.date}</time>
                  <h3><a href="#news">{item.title}</a></h3>
                  <p>{item.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="activities" id="activities">
          <div className="container">
            <div className="section-heading light">
              <div>
                <span className="eyebrow">আমাদের প্রতিশ্রুতি</span>
                <h2>কর্মসূচি ও সেবামূলক কাজ</h2>
              </div>
            </div>
            <div className="activity-grid">
              <article>
                <span>০১</span>
                <h3>যুব উন্নয়ন</h3>
                <p>নেতৃত্ব, দক্ষতা ও কর্মসংস্থানের সুযোগ সৃষ্টি।</p>
              </article>
              <article>
                <span>০২</span>
                <h3>সমাজসেবা</h3>
                <p>দরিদ্র ও দুর্গত মানুষের পাশে মানবিক সহায়তা।</p>
              </article>
              <article>
                <span>০৩</span>
                <h3>পরিবেশ সংরক্ষণ</h3>
                <p>সবুজ ও পরিচ্ছন্ন কক্সবাজার গড়ার উদ্যোগ।</p>
              </article>
            </div>
          </div>
        </section>

        <section className="about container" id="about">
          <div className="about-mark" aria-hidden="true">বাং</div>
          <div>
            <span className="eyebrow">আমাদের পরিচয়</span>
            <h2>জনতার আশা ও সমৃদ্ধির পথে একটি আদর্শ সংগঠন</h2>
            <p>বঙ্গবন্ধু আদর্শ লীগ কক্সবাজার জেলা শাখা সামাজিক দায়বদ্ধতা, তরুণ নেতৃত্ব এবং সেবামূলক কার্যক্রমের মাধ্যমে গণমানুষের কল্যাণে কাজ করে।</p>
            <a className="primary-link" href="#contact">আরও জানুন</a>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="container footer-grid">
          <div>
            <div className="footer-brand">বঙ্গবন্ধু আদর্শ লীগ</div>
            <p>কক্সবাজার জেলা শাখা</p>
          </div>
          <div>
            <h3>যোগাযোগ</h3>
            <p>কক্সবাজার, বাংলাদেশ</p>
            <a href="tel:+8800000000000">+৮৮০ ০০০০-০০০০০০</a>
          </div>
          <div>
            <h3>দ্রুত লিংক</h3>
            <a href="#news">সংবাদ</a>
            <a href="#activities">কার্যক্রম</a>
            <a href="#about">আমাদের সম্পর্কে</a>
          </div>
        </div>
        <div className="copyright">
          <div className="container">© ২০২৬ বঙ্গবন্ধু আদর্শ লীগ, কক্সবাজার জেলা শাখা</div>
        </div>
      </footer>
    </div>
  )
}

export default App

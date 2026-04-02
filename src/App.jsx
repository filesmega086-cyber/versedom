import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronRight, Eye, Heart, Menu, Search, Tag } from 'lucide-react'
import './App.css'

const navLinks = [
  { label: 'Home', active: true },
  { label: 'Ranking' },
  { label: 'Become a Writer', highlight: true },
  { label: 'Writer Benefits' },
  { label: 'Download' },
]

const featuredBooks = [
  {
    title: 'True Luna',
    genre: 'Fantasy',
    description:
      'I wanted to run to him, but I stopped myself when I saw how cold his stare was. What was going on?',
    cover:
      'https://files.dreame.com/images/2023/03/12/1635059837492846592640e5fc146a99.png@208w_300h_2e_53287592837a',
  },
  {
    title: 'Her Triplet Alphas',
    genre: 'Paranormal',
    description: 'I had never even had one boyfriend, now I had 3 mates?!',
    cover:
      'https://files.dreame.com/images/2020/11/09/13256427573642977285fa8b8a5add51.png@208w_300h_2e_53287592837a',
  },
  {
    title: "The Rejected Luna's Prince",
    genre: 'Romance',
    description:
      'That day he made me his in every way possible...But I ended up with pregnant and rejected.',
    cover:
      'https://assets.dreame.com/cover/2024/07/01/180772480422979174466828689f1651.png',
  },
  {
    title: 'The Defiant Mate',
    genre: 'Fantasy',
    description:
      "I'm pregnant?! No, moon goddess, no! PREGNANCY TEST:POSITIVE RESULT: 3 WEEKS PREGNANT",
    cover:
      'https://assets.dreame.com/cover/2024/08/08/182147560613974835266b48cf860d3d.png',
  },
  {
    title: 'The Rejected Wolf',
    genre: 'Paranormal',
    description: 'Her mate rejected her when she fell pregnant with his child.',
    cover:
      'https://files.dreame.com/images/2022/07/05/154421336222391910462c3e062ed4c0.png@208w_300h_2e_53287592837a',
  },
]

const rankingColumns = [
  {
    title: 'Reputation Ranking',
    subtitle: 'Highly recommended by Dreame Readers',
    background:
      'https://assets.dreame.com/dreame/image/289da7d4d370266d0c0f7d143c53c7b9.png',
    items: [
      {
        title: 'Rejected Luna: Pregnant By The Ruthless Alpha CEO After One Night',
        description:
          'Remi Cole\'s life implodes when her boyfriend Flynn publicly rejects her at their engagement party, calling her "bland like oatmeal" in front of the entire pack.',
        cover:
          'https://assets.dreame.com/cover/2026/02/26/202694251924556185669a008f23b0cc.png@350w_500h.webp',
      },
      {
        title: 'Dad, Get a Divorce with Mom',
        description:
          'Michelle is a young woman who has spent the last decade of her life dedicated to taking care of her family, from whom she only receives scraps of affection.',
        cover:
          'https://files.dreame.com/0/icon/s-5d8c404dbb49ab474352c1e7a7be5af7/1745897177.jpg@350w_500h.webp',
      },
      {
        title: 'His Omega Luna',
        description:
          'Rose Charlotte. She is an Omega in her pack. Her parents were killed in a rogue attack when she was only ten. Since then, she has been a servant in the Alpha\'s house.',
        cover:
          'https://assets.dreame.com/cover/2025/06/26/1938288034240139264685d830595cb4.png@350w_500h.webp',
      },
      {
        title: "Alpha's Regret: Begging For My Luna Back",
        description:
          'Eighteen years of abuse under an adoptive mother\'s cruel hand left Faith broken and wolf-less. When a shocking truth about her bloodline is revealed, everything changes.',
        cover:
          'https://assets.dreame.com/cover/2025/09/11/196597777050032128068c23f19f33e2.png@350w_500h.webp',
      },
    ],
  },
  {
    title: 'Best Selling',
    subtitle: 'The Newest Best-Sellers On Dreame',
    background:
      'https://assets.dreame.com/dreame/image/b919548b3f596a62967bb946f8cf801e.png',
    items: [
      {
        title: 'Claimed by the Biker Giant',
        description:
          'Maxine, a twenty-year-old woman, was just kicked out of her home so her spoiled sister could have her room as a nursery. Maxine is in the final year of her apprenticeship.',
        cover:
          'https://assets.dreame.com/cover/2025/11/17/1990305497349517312691ac00f66d4c.png@350w_500h.webp',
      },
      {
        title: "He's an Alpha: She doesn't Care",
        description:
          "Wynta a wolf-less rogue has no interest in living within a pack after rejecting her first mate, an Alpha's heir, and now finds herself playing an odd game of survival.",
        cover:
          'https://assets.dreame.com/cover/2025/09/07/196461078928956620868bd45ff54627.png@350w_500h.webp',
      },
      {
        title: "A Warrior's Second Chance",
        description:
          'Faye, Silver Hollow Pack\'s fearless commander_Delta_ lived by duty, until duty shattered her heart. On the night she was meant to bind her soul, betrayal struck.',
        cover:
          'https://assets.dreame.com/cover/2025/08/02/1951444239490056192688d5fb124492.png@350w_500h.webp',
      },
      {
        title: 'Unscentable',
        description:
          'Piper rejected her Mate at 21, as he could not scent her, did not know who she was. Unable to handle the pains of betrayal anymore, she moves away to live as human.',
        cover:
          'https://assets.dreame.com/cover/2023/09/28/1707322593654898688651543b1c3baa.png@350w_500h.webp',
      },
    ],
  },
  {
    title: 'Moon Ticket Ranking',
    subtitle: 'Books Won the Most Moon Ticket Votes',
    background:
      'https://assets.dreame.com/dreame/image/e5a53914faed810ff14b10837f6fc5c8.png',
    items: [
      {
        title: 'Claimed by the Biker Giant',
        description:
          'Maxine, a twenty-year-old woman, was just kicked out of her home so her spoiled sister could have her room as a nursery. Maxine is in the final year of her apprenticeship.',
        cover:
          'https://assets.dreame.com/cover/2025/11/17/1990305497349517312691ac00f66d4c.png@350w_500h.webp',
      },
      {
        title: "He's an Alpha: She doesn't Care",
        description:
          "Wynta a wolf-less rogue has no interest in living within a pack after rejecting her first mate, an Alpha's heir, and now finds herself playing an odd game of survival.",
        cover:
          'https://assets.dreame.com/cover/2025/09/07/196461078928956620868bd45ff54627.png@350w_500h.webp',
      },
      {
        title: 'Unscentable',
        description:
          'Piper rejected her Mate at 21, as he could not scent her, did not know who she was. Unable to handle the pains of betrayal anymore, she moves away to live as human.',
        cover:
          'https://assets.dreame.com/cover/2023/09/28/1707322593654898688651543b1c3baa.png@350w_500h.webp',
      },
      {
        title: "Holiday Hockey Tale: The Icebreaker's Impasse",
        description:
          'Luci Forrester is a college senior. She has not had the best college experience and is counting down the days to leave the hell that is Kenton University.',
        cover:
          'https://assets.dreame.com/cover/2025/03/21/190312864397959577667dd9a49fe200.png@350w_500h.webp',
      },
    ],
  },
]

const sweetRomanceBooks = [
  {
    title: "The Lycan King's Runaway Human Bride",
    displayTitle: "[Lycan Kingdom 1] The Lycan King's Runaway Human Bride",
    views: '10.8K',
    cover: 'https://assets.dreame.com/cover/2022/12/29/160830554833082368063ad0ae2f88dd.png',
  },
  {
    title: 'OFF THE CUFF',
    displayTitle: 'OFF THE CUFF',
    views: '1.3K',
    cover:
      'https://files.dreame.com/images/2022/08/15/155899850667567104062f9aa1f371f5.png@104w_150h_2e_53287592837a',
  },
  {
    title: 'The Fab Life of Jay (True Love Series Book 2)',
    displayTitle: '[True Love Series] The Fab Life of Jay',
    views: '67.9K',
    cover: 'https://assets.dreame.com/cover/2025/07/15/19449571606611681286875c62199e49.png',
    accent: true,
  },
  {
    title: 'The Billionaire Escort',
    displayTitle: '[The Dovizioso Mafia] The Billionaire Escort',
    views: '95.8K',
    cover:
      'https://files.dreame.com/images/2021/04/14/13822320974645616646076979330725.png@104w_150h_2e_53287592837a',
  },
  {
    title: 'Betrayed',
    displayTitle: 'Betrayed',
    views: '188.2K',
    cover:
      'https://files.dreame.com/group1/M00/00/4C/rB84XVuNKUOAFLi-AAF5ovuSVVg448.jpg@104w_150h_2e_53287592837a',
  },
  {
    title: 'Finding Her True Alpha',
    displayTitle: '[Finding Her 1] Finding Her True Alpha',
    views: '1.3M',
    cover: 'https://assets.dreame.com/cover/2024/01/22/174956325712524902465aeef6039aa2.png',
  },
]

const topGenres = [
  {
    title: 'Romance',
    lines: ['Romance'],
    artwork: 'https://files.dreame.com/group1/2022/06/17/153762201501044326562abe5b65688c.png',
    overlay: '#f64c93',
    position: 'center center',
  },
  {
    title: 'Paranormal',
    lines: ['Paranormal'],
    artwork: 'https://files.dreame.com/group1/2022/06/17/153762201501044326462abe5b6f0279.png',
    overlay: '#bf60ff',
    position: 'center center',
  },
  {
    title: 'Steamy Stories',
    lines: ['Steamy', 'Stories'],
    artwork: 'https://files.dreame.com/group1/2022/06/17/153762201581575782462abe5b6c6397.png',
    overlay: '#8d69f4',
    position: 'center center',
  },
  {
    title: 'YA Teenfiction',
    lines: ['YA', 'Teenfiction'],
    artwork: 'https://files.dreame.com/group1/2022/06/17/153762201951932006462abe5b78d74b.png',
    overlay: '#70aef7',
    position: 'center center',
  },
  {
    title: 'NewAdult',
    lines: ['NewAdult'],
    artwork: 'https://files.dreame.com/group1/2022/06/17/153762202292090060862abe5b8eadf5.png',
    overlay: '#71aef6',
    position: 'center center',
  },
  {
    title: 'Fantasy',
    lines: ['Fantasy'],
    artwork: 'https://files.dreame.com/group1/2022/06/17/153762201603804774462abe5b64f8f6.png',
    overlay: '#f54a93',
    position: 'center center',
  },
]

const popularStories = {
  featured: {
    title: "Omega's Fury: The Tale of the Shadow Sister",
    author: 'Elle Vintea',
    views: '64.8K',
    cover: 'https://assets.dreame.com/cover/2024/03/25/17723749035057233926601ec6091247.png',
    description:
      "In the shadow of her older sister, Elora Black's life was a mere silhouette, unnoticed and uncelebrated. She was nobody, especially as she was an Omega in a family of Betas. Her sister, Alena, a revered white wolf,...",
  },
  side: [
    {
      title: "Alpha's Blind Mate",
      displayTitle: "Alpha's Blind Mate",
      views: '97.7K',
      cover: 'https://assets.dreame.com/cover/2024/07/04/180869091307041996866860a4c6f04b.png',
    },
    {
      title: 'Twin Moon Curse',
      displayTitle: 'Twin Moon Curse',
      views: '29.3K',
      cover: 'https://assets.dreame.com/cover/2023/11/27/17289587484224675846563f9eed7f2f.png',
    },
    {
      title: 'Lost Lycan Princess',
      displayTitle: '[Lycans of Lykos] Lost Lycan Princess',
      views: '80.0K',
      cover: 'https://assets.dreame.com/cover/2024/04/23/17828179739718942726627ea3ec9b88.png',
    },
  ],
}

const newReleases = {
  featured: {
    title: 'How come I got a playboy for a mate?',
    author: 'VJParker',
    status: 'Completed',
    views: '117.9K',
    cover: 'https://assets.dreame.com/cover/2023/07/14/167977787808363724864b10ead2439f.png',
    description:
      "Heather was a normal werewolf, she had turned 18 two months ago and had not found her mate, but she was okay with that. Mason was one of the king's six sons, and one of the five, who unmated and were playboys, loving women and leaving them wanting for more, none of them wanted a mate, they loved the easy life too much....",
  },
  side: [
    {
      title: "THE ALPHA KING'S GIFTED MATE",
      author: 'Ifeoma Abah',
      status: 'Completed',
      views: '18.3K',
      cover: 'https://assets.dreame.com/cover/2025/01/04/187549165558853632067790f569899b.png',
      description:
        "Everly Gray grew up, living with her father Johnson Gray, who made her life a living hell because of the hatred he had for Everly's late...",
    },
    {
      title: 'Alpha Damon',
      author: 'LS Barbosa',
      status: 'Completed',
      views: '134.4K',
      cover: 'https://assets.dreame.com/cover/2025/02/07/188779102117883904067a5ce03da72c.png',
      description:
        '“I, Alpha Damon Lockwood, reject you, Sienna De Luca as my mate and Luna.” He said, looking her in the eye as she stood in front of th...',
    },
  ],
}

function LaurelIcon() {
  return (
    <svg viewBox="0 0 16 32" aria-hidden="true">
      <path
        d="M13.4 2.4c-2.7 1.4-4.2 3.5-4.8 6.1 2.5-.3 4.2-1.8 5-4.8-.1-.5-.1-.9-.2-1.3ZM9.7 9.2c-2.6 1.1-4.4 3-5.2 5.6 2.4 0 4.4-1.1 5.8-3.8-.1-.6-.3-1.2-.6-1.8ZM7.3 15.8c-2.2 1.3-3.8 3.2-4.5 5.7 2.1-.1 3.9-1.2 5.2-3.4 0-.8-.2-1.5-.7-2.3ZM6.4 22.5c-1.8 1.1-3.1 2.8-3.8 5.1 1.8-.1 3.3-1 4.3-2.7.1-.8-.1-1.6-.5-2.4Z"
        fill="currentColor"
      />
    </svg>
  )
}

function App() {
  const carouselRef = useRef(null)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)

  useEffect(() => {
    const viewport = carouselRef.current

    if (!viewport) {
      return undefined
    }

    const updateScrollState = () => {
      const maxScrollLeft = viewport.scrollWidth - viewport.clientWidth
      setCanScrollPrev(viewport.scrollLeft > 4)
      setCanScrollNext(viewport.scrollLeft < maxScrollLeft - 4)
    }

    updateScrollState()

    viewport.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)

    return () => {
      viewport.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [])

  const scrollCarousel = (direction) => {
    const viewport = carouselRef.current

    if (!viewport) {
      return
    }

    const firstCard = viewport.querySelector('.featured-card')
    const track = viewport.querySelector('.featured-track')
    const gap = track ? Number.parseFloat(window.getComputedStyle(track).gap) || 0 : 0
    const step = firstCard
      ? firstCard.getBoundingClientRect().width + gap
      : viewport.clientWidth * 0.8

    viewport.scrollBy({
      left: direction * step,
      behavior: 'smooth',
    })
  }

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="site-header-desktop">
          <div className="site-header-left">
            <div className="brand-logo">Versedom</div>

            <nav aria-label="Primary navigation">
              <ul className="primary-nav">
                {navLinks.map((link) => (
                  <li
                    key={link.label}
                    className={`nav-item ${link.active ? 'is-active' : ''}`}
                  >
                    <span className="nav-link">
                      {link.highlight ? (
                        <span className="nav-highlight">
                          {link.label}
                          <svg
                            viewBox="0 0 136 10"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M135.963 1.97319C136.197 3.26858 135.296 4.50132 133.951 4.72661C111.13 8.54772 91.5989 10.0163 79.4165 9.03885C77.9132 8.91824 75.9934 8.73412 73.7336 8.51741C66.8814 7.86026 56.903 6.90332 45.9317 6.50789C31.3222 5.98134 15.3361 6.47464 3.16793 9.90353C1.85727 10.2729 0.483803 9.5493 0.1002 8.2874C-0.283403 7.02551 0.468122 5.70314 1.77878 5.33381C14.7504 1.67853 31.4041 1.21953 46.1167 1.7498C57.2653 2.15162 67.5197 3.13535 74.3655 3.79209C76.5661 4.00321 78.4145 4.18053 79.8272 4.29387C91.3828 5.22101 110.426 3.83273 133.103 0.0355978C134.449 -0.189686 135.729 0.677804 135.963 1.97319Z"
                              fill="#FFF738"
                              fillOpacity="0.6"
                            />
                          </svg>
                        </span>
                      ) : (
                        link.label
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="site-header-right">
            <button type="button" className="search-button" aria-label="Search">
              <Search />
            </button>

            <button type="button" className="language-button">
              English
              <ChevronDown />
            </button>

            <button type="button" className="login-button">
              Log in
            </button>
          </div>
        </div>

        <div className="site-header-mobile">
          <div className="mobile-brand">Versedom</div>

          <div className="mobile-actions">
            <button type="button" className="mobile-icon-button" aria-label="Search">
              <Search />
            </button>
            <button type="button" className="mobile-icon-button" aria-label="Open menu">
              <Menu />
            </button>
          </div>
        </div>

        <div className="mobile-links">
          <div className="mobile-links-wrap">
            {navLinks.map((link) => (
              <span
                key={link.label}
                className={`mobile-link ${link.active ? 'is-active' : ''}`}
              >
                <span className={link.highlight ? 'mobile-highlight' : undefined}>
                  {link.label}
                </span>
              </span>
            ))}
            <div className="mobile-right">
              <button type="button" className="mobile-language">
                English
                <ChevronDown />
              </button>
              <button type="button" className="mobile-login">
                Log in
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="page-content">
        <section className="featured-section" aria-label="Featured books">
          <div className="featured-carousel">
            <div ref={carouselRef} className="featured-viewport">
              <div className="featured-track">
                {featuredBooks.map((book) => (
                  <article key={book.title} className="featured-card">
                    <div
                      className="featured-card-blur"
                      style={{ backgroundImage: `url(${book.cover})` }}
                      aria-hidden="true"
                    />

                    <div className="featured-card-content">
                      <img
                        className="featured-card-cover"
                        src={book.cover}
                        alt={book.title}
                      />

                      <div className="featured-card-info">
                        <div className="featured-card-detail">
                          <div>
                            <h3>{book.title}</h3>
                            <div className="featured-card-meta">
                              <Tag />
                              <span>{book.genre}</span>
                            </div>
                          </div>
                        </div>

                        <div className="featured-card-description">
                          <p>{book.description}</p>
                        </div>

                        <button
                          type="button"
                          className="featured-card-like"
                          aria-label={`Save ${book.title}`}
                        >
                          <Heart />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <button
              type="button"
              className={`featured-arrow featured-arrow-left ${
                canScrollPrev ? 'is-visible' : ''
              }`}
              onClick={() => scrollCarousel(-1)}
              aria-label="Previous books"
            >
              <ChevronRight />
            </button>

            <button
              type="button"
              className={`featured-arrow featured-arrow-right ${
                canScrollNext ? 'is-visible' : ''
              }`}
              onClick={() => scrollCarousel(1)}
              aria-label="Next books"
            >
              <ChevronRight />
            </button>
          </div>
        </section>

        <section className="ranking-section" aria-labelledby="ranking-title">
          <div className="section-head">
            <h2 id="ranking-title" className="section-title">
              Ranking
            </h2>
            <button type="button" className="section-more section-more-button">
              <span>MORE</span>
              <ChevronRight />
            </button>
          </div>

          <div className="ranking-columns">
            {rankingColumns.map((column) => (
              <section key={column.title} className="ranking-column">
                <div
                  className="ranking-column-head"
                  style={{ backgroundImage: `url(${column.background})` }}
                >
                  <div className="ranking-column-title">
                    <LaurelIcon />
                    <span>{column.title}</span>
                    <LaurelIcon />
                  </div>
                  <p className="ranking-column-subtitle">{column.subtitle}</p>
                </div>

                <div className="ranking-list">
                  {column.items.map((item, index) => (
                    <article key={item.title} className="ranking-item">
                      <div className="ranking-item-link">
                        <div className="ranking-cover-wrap">
                          <img
                            className="ranking-cover"
                            src={item.cover}
                            alt={item.title}
                          />
                          <span
                            className={`ranking-badge ${
                              index < 3 ? `is-top-${index + 1}` : 'is-plain'
                            }`}
                          >
                            {index + 1}
                          </span>
                        </div>

                        <div className="ranking-item-info">
                          <h3>{item.title}</h3>
                          <p>{item.description}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section className="content-section sweet-romance-section" aria-labelledby="sweet-romance-title">
          <div className="section-head">
            <h2 id="sweet-romance-title" className="section-title">
              Sweet Romance
            </h2>
            <button type="button" className="section-more section-more-button">
              <span>MORE</span>
              <ChevronRight />
            </button>
          </div>

          <div className="sweet-romance-list">
            {sweetRomanceBooks.map((book) => (
              <article key={book.title} className="sweet-romance-card">
                <div className="sweet-romance-link">
                  <img className="sweet-romance-cover" src={book.cover} alt={book.title} />
                  <h3 className={`sweet-romance-title ${book.accent ? 'is-accent' : ''}`}>
                    {book.displayTitle}
                  </h3>
                  <div className="sweet-romance-meta">
                    <Eye />
                    <span>{book.views}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section top-genre-section" aria-labelledby="top-genre-title">
          <div className="section-head">
            <h2 id="top-genre-title" className="section-title">
              Top Genre
            </h2>
            <button type="button" className="section-more section-more-button">
              <span>MORE</span>
              <ChevronRight />
            </button>
          </div>

          <div className="top-genre-grid">
            {topGenres.map((genre) => (
              <article key={genre.title} className="top-genre-card">
                <div
                  className="top-genre-link"
                  style={{
                    '--genre-overlay': genre.overlay,
                    '--genre-artwork': `url(${genre.artwork})`,
                    '--genre-position': genre.position,
                  }}
                >
                  <span className="top-genre-label">
                    {genre.lines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section popular-stories-section" aria-labelledby="popular-stories-title">
          <div className="section-head">
            <h2 id="popular-stories-title" className="section-title">
              Popular Stories
            </h2>
            <button type="button" className="section-more section-more-button">
              <span>MORE</span>
              <ChevronRight />
            </button>
          </div>

          <div className="popular-stories-layout">
            <article className="popular-featured-card">
              <div className="popular-featured-link">
                <img
                  className="popular-featured-cover"
                  src={popularStories.featured.cover}
                  alt={popularStories.featured.title}
                />

                <div className="popular-featured-info">
                  <h3>{popularStories.featured.title}</h3>
                  <p className="popular-featured-author">{popularStories.featured.author}</p>
                  <div className="popular-featured-meta">
                    <Eye />
                    <span>{popularStories.featured.views}</span>
                  </div>
                  <p className="popular-featured-description">
                    {popularStories.featured.description}
                  </p>
                </div>
              </div>
            </article>

            <div className="popular-side-list">
              {popularStories.side.map((story) => (
                <article key={story.title} className="popular-side-card">
                  <div className="popular-side-link">
                    <img className="popular-side-cover" src={story.cover} alt={story.title} />
                    <h3>{story.displayTitle}</h3>
                    <div className="popular-side-meta">
                      <Eye />
                      <span>{story.views}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="new-releases-wrap" aria-labelledby="new-releases-title">
          <div className="content-section new-releases-section">
            <div className="section-head">
              <h2 id="new-releases-title" className="section-title">
                New Releases
              </h2>
              <button type="button" className="section-more section-more-button">
                <span>MORE</span>
                <ChevronRight />
              </button>
            </div>

            <div className="new-releases-layout">
              <article className="new-release-featured">
                <div className="new-release-featured-link">
                  <div
                    className="new-release-featured-visual"
                    style={{ '--featured-cover': `url(${newReleases.featured.cover})` }}
                  >
                    <div className="new-release-featured-backdrop" />
                    <img
                      className="new-release-featured-cover"
                      src={newReleases.featured.cover}
                      alt={newReleases.featured.title}
                    />
                  </div>

                  <div className="new-release-featured-info">
                    <h3>{newReleases.featured.title}</h3>
                    <p className="new-release-featured-meta-line">
                      <span>{newReleases.featured.author}</span>
                      <span className="new-release-dot">&middot;</span>
                      <span>{newReleases.featured.status}</span>
                    </p>
                    <div className="new-release-featured-reads">
                      <Eye />
                      <span>{newReleases.featured.views}</span>
                    </div>
                    <p className="new-release-featured-description">
                      {newReleases.featured.description}
                    </p>
                  </div>
                </div>
              </article>

              <div className="new-release-side-list">
                {newReleases.side.map((book) => (
                  <article key={book.title} className="new-release-side-card">
                    <div className="new-release-side-link">
                      <img className="new-release-side-cover" src={book.cover} alt={book.title} />
                      <div className="new-release-side-info">
                        <h3>{book.title}</h3>
                        <p className="new-release-side-meta-line">
                          <span>{book.author}</span>
                          <span className="new-release-dot">&middot;</span>
                          <span>{book.status}</span>
                        </p>
                        <p className="new-release-side-description">{book.description}</p>
                        <div className="new-release-side-reads">
                          <Eye />
                          <span>{book.views}</span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="community-footer-wrap">
          <div className="content-section community-footer-section">
            <div className="community-hero">
              <h2>Communicate with millions of Book Lovers</h2>
              <button type="button" className="community-fb-button">
                Go to FB
              </button>
            </div>

            <div className="footer-links-grid">
              <div className="footer-links-column">
                <h3>ABOUT</h3>
                <span className="footer-link-item">About us</span>
                <span className="footer-link-item">Contact us</span>
                <span className="footer-link-item">Resources</span>
              </div>

              <div className="footer-links-column">
                <h3>SUPPORT</h3>
                <span className="footer-link-item">Help</span>
                <span className="footer-link-item">Feedback</span>
                <span className="footer-link-item">Copyright Complaint</span>
                <span className="footer-link-item">Affiliate Program</span>
              </div>

              <div className="footer-links-column">
                <h3>LEGAL</h3>
                <span className="footer-link-item">Terms of use</span>
                <span className="footer-link-item">Privacy Policy</span>
                <span className="footer-link-item">Cookie Settings</span>
              </div>

              <div className="footer-links-column">
                <h3>STAY CONNECTED</h3>
                <span className="footer-link-item">Facebook</span>
                <span className="footer-link-item">Instagram</span>
              </div>
            </div>

            <p className="footer-copy">Copyright (c) Dreame. All Rights Reserved.</p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App

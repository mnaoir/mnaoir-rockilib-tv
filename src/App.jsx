import { useMemo, useState } from 'react'
import './App.css'

const channels = [
  { id: 101, name: 'التلفزيون العمومي', category: 'جزائري', color: '#5e8c68', live: 'مباشر الآن', time: '12:40', initials: 'ع1' },
  { id: 102, name: 'قناة الجزائر', category: 'جزائري', color: '#d49a40', live: 'مباشر الآن', time: '12:40', initials: 'ال' },
  { id: 103, name: 'الجزائرية الثالثة', category: 'جزائري', color: '#b94d4d', live: 'مباشر الآن', time: '12:40', initials: 'ع3' },
  { id: 104, name: 'قناة الرابعة', category: 'جزائري', color: '#3e8aa3', live: 'مباشر الآن', time: '12:40', initials: 'ع4' },
  { id: 105, name: 'قناة الخامسة', category: 'جزائري', color: '#725da8', live: 'مباشر الآن', time: '12:40', initials: 'ع5' },
  { id: 106, name: 'شروق نيوز', category: 'جزائري', color: '#b83d38', live: 'مباشر الآن', time: '12:40', initials: 'ش' },
  { id: 107, name: 'تلفزيون الشروق', category: 'جزائري', color: '#4b89c6', live: 'مباشر الآن', time: '12:40', initials: 'ش' },
  { id: 108, name: 'البلاد', category: 'جزائري', color: '#ba5a91', live: 'مباشر الآن', time: '12:40', initials: 'ال' },
  { id: 109, name: 'دزاير تي في', category: 'جزائري', color: '#378b82', live: 'مباشر الآن', time: '12:40', initials: 'د' },
  { id: 110, name: 'الجزائرية وان', category: 'جزائري', color: '#9a7b43', live: 'مباشر الآن', time: '12:40', initials: 'ون' },
  { id: 111, name: 'سميرة تي في', category: 'جزائري', color: '#c27b54', live: 'مباشر الآن', time: '12:40', initials: 'س' },
  { id: 112, name: 'البربرية تي في', category: 'جزائري', color: '#53764e', live: 'مباشر الآن', time: '12:40', initials: 'ب' },
  { id: 1, name: 'الجزيرة', category: 'أخبار', color: '#b6c5a8', live: 'مباشر الآن', time: '12:40', initials: 'الج' },
  { id: 2, name: 'سكاي نيوز عربية', category: 'أخبار', color: '#d46a42', live: 'مباشر الآن', time: '12:40', initials: 'سك' },
  { id: 3, name: 'العربية', category: 'أخبار', color: '#4d8fbd', live: 'مباشر الآن', time: '12:40', initials: 'الع' },
  { id: 4, name: 'دبي الرياضية', category: 'رياضة', color: '#bf3d32', live: 'مباشر الآن', time: '12:40', initials: 'دب' },
  { id: 5, name: 'بي إن سبورتس', category: 'رياضة', color: '#4a8a68', live: 'مباشر الآن', time: '12:40', initials: 'بي' },
  { id: 6, name: 'روتانا خليجية', category: 'ترفيه', color: '#7564a8', live: 'مباشر الآن', time: '12:40', initials: 'رت' },
  { id: 7, name: 'الشارقة', category: 'ثقافة', color: '#b49a57', live: 'مباشر الآن', time: '12:40', initials: 'الش' },
  { id: 8, name: 'أم بي سي 1', category: 'ترفيه', color: '#43a4a0', live: 'مباشر الآن', time: '12:40', initials: 'أم' },
]

const categories = ['الكل', 'جزائري', 'أخبار', 'رياضة', 'ترفيه', 'ثقافة']

function Icon({ name, size = 20 }) {
  const icons = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    play: <path d="m8 5 11 7-11 7Z"/>,
    volume: <><path d="M11 5 6 9H2v6h4l5 4Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></>,
    expand: <><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  }
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
}

function App() {
  const [category, setCategory] = useState('جزائري')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(channels.find((channel) => channel.category === 'جزائري') ?? channels[0])
  const [favorites, setFavorites] = useState(new Set([101, 106]))
  const [playing, setPlaying] = useState(false)

  const filtered = useMemo(() => channels.filter((channel) => {
    const categoryMatch = category === 'الكل' || channel.category === category
    const queryMatch = channel.name.includes(query.trim())
    return categoryMatch && queryMatch
  }), [category, query])

  function toggleFavorite(id) {
    setFavorites((current) => {
      const next = new Set(current)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" aria-label="الرئيسية">
          <span className="brand-mark"><span /></span>
          <span>ركilib</span>
        </button>

        <nav className="main-nav" aria-label="القائمة الرئيسية">
          <button className="nav-item active"><Icon name="grid" /><span>الرئيسية</span></button>
          <button className="nav-item"><Icon name="heart" /><span>المفضلة</span></button>
          <button className="nav-item"><Icon name="clock" /><span>شاهدت مؤخراً</span></button>
        </nav>

        <div className="sidebar-footer">
          <div className="status-dot" />
          <span>جميع القنوات متاحة</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="mobile-brand">ركilib</div>
          <label className="search">
            <Icon name="search" size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن قناة" />
          </label>
          <button className="avatar" aria-label="حساب المستخدم">م</button>
        </header>

        <section className="featured">
          <div className="featured-copy">
            <span className="live-badge"><i /> البث المباشر</span>
            <h1>{selected.name}</h1>
            <p>{selected.category === 'رياضة' ? 'بث رياضي مباشر وحصريات عالمية' : 'تابع الخبر والأحداث على مدار الساعة'}</p>
            <button className="watch-button" onClick={() => setPlaying(true)}>
              <Icon name="play" size={17} />
              شاهد الآن
            </button>
          </div>
          <div className={`featured-art art-${(selected.id % 4) + 1}`}>
            <div className="orb orb-one" />
            <div className="orb orb-two" />
            <div className="featured-logo">{selected.initials}</div>
          </div>
        </section>

        <section className="channels-section">
          <div className="section-heading">
            <h2>القنوات المباشرة</h2>
            <span>{filtered.length} قناة</span>
          </div>

          <div className="category-tabs" role="tablist">
            {categories.map((item) => (
              <button key={item} role="tab" aria-selected={category === item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>
                {item}
              </button>
            ))}
          </div>

          <div className="channel-grid">
            {filtered.map((channel) => (
              <article className={`channel-card ${selected.id === channel.id ? 'selected' : ''}`} key={channel.id} onClick={() => { setSelected(channel); setPlaying(false) }}>
                <div className="channel-preview" style={{ '--channel-color': channel.color }}>
                  <div className="preview-pattern" />
                  <div className="channel-logo">{channel.initials}</div>
                  {selected.id === channel.id && <button className="card-play" aria-label={`تشغيل ${channel.name}`} onClick={(event) => { event.stopPropagation(); setPlaying(true) }}><Icon name="play" size={18} /></button>}
                </div>
                <div className="channel-meta">
                  <div>
                    <h3>{channel.name}</h3>
                    <p><i /> {channel.live} <span>{channel.time}</span></p>
                  </div>
                  <button className={`favorite ${favorites.has(channel.id) ? 'active' : ''}`} aria-label="إضافة للمفضلة" onClick={(event) => { event.stopPropagation(); toggleFavorite(channel.id) }}>
                    <Icon name="heart" size={18} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {playing && (
        <div className="player-bar" role="region" aria-label="مشغل البث">
          <div className="player-channel">
            <span className="mini-logo" style={{ background: selected.color }}>{selected.initials}</span>
            <div><strong>{selected.name}</strong><span><i /> بث مباشر</span></div>
          </div>
          <button className="control-button" aria-label="تشغيل" onClick={() => setPlaying(false)}><Icon name="play" size={18} /></button>
          <Icon name="volume" size={19} />
          <Icon name="expand" size={19} />
        </div>
      )}
    </div>
  )
}

export default App

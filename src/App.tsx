









import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import Tanke3D from './components/Tanke3D'
import './App.css'

type Page = 'Home' | 'My Projects' | 'Image Studio' | 'Video Studio' | 'Audio Studio' | 'Story Studio' | 'Templates' | 'Settings'
type Mode = 'Image' | 'Video' | 'Audio' | 'Story'
type Category = 'All' | Mode

type Project = {
  id: number
  name: string
  category: string
  updated: string
  prompt?: string
  status?: string
}

type Studio = {
  name: string
  subtitle: string
  description: string
  icon: string
  page: Page
  className: string
  status: string
}

type Template = {
  id: number
  name: string
  category: Mode
  description: string
  prompt: string
  style: string
  aspectRatio: string
  className: string
  icon: string
}

const navigation: { label: Page; icon: string }[] = [
  { label: 'Home', icon: '⌂' },
  { label: 'My Projects', icon: '▤' },
  { label: 'Image Studio', icon: '▧' },
  { label: 'Video Studio', icon: '▶' },
  { label: 'Audio Studio', icon: '♫' },
  { label: 'Story Studio', icon: '✎' },
  { label: 'Templates', icon: '▦' },
  { label: 'Settings', icon: '⚙' },
]

const studios: Studio[] = [
  { name: 'Image Studio', subtitle: 'Create visuals', description: 'Create artwork, thumbnails, posters and visual concepts.', icon: '▧', page: 'Image Studio', className: 'image', status: 'Coming soon' },
  { name: 'Video Studio', subtitle: 'Make videos', description: 'Plan video projects and prepare content for editing.', icon: '▶', page: 'Video Studio', className: 'video', status: 'Coming soon' },
  { name: 'Audio Studio', subtitle: 'Work with sound', description: 'Organise music, voice recordings and audio projects.', icon: '♫', page: 'Audio Studio', className: 'audio', status: 'Coming soon' },
  { name: 'Story Studio', subtitle: 'Build stories', description: 'Develop ideas, characters and story concepts.', icon: '✎', page: 'Story Studio', className: 'story', status: 'Coming soon' },
]

const templates: Template[] = [
  {
    id: 1, name: 'Cinematic Portrait', category: 'Image',
    description: 'A dramatic, professional portrait with cinematic lighting.',
    prompt: 'Create a cinematic portrait of [subject]. Use dramatic studio lighting, detailed facial features, a rich atmospheric background and professional photography composition.',
    style: 'Cinematic', aspectRatio: '4:5', className: 'template-cinematic', icon: '◉',
  },
  {
    id: 2, name: 'Product Advertisement', category: 'Image',
    description: 'A premium product advertising concept.',
    prompt: 'Create a premium commercial product advertisement for [product]. Use elegant lighting, a clean composition, realistic materials and a sophisticated background.',
    style: 'Realistic', aspectRatio: '1:1', className: 'template-cover', icon: '◇',
  },
  {
    id: 3, name: 'Music Cover Artwork', category: 'Image',
    description: 'Artwork for a music release or single.',
    prompt: 'Design professional music cover artwork for a song called [song title]. Communicate the emotion and meaning of the song through colour, typography and visual atmosphere.',
    style: 'Artistic', aspectRatio: '1:1', className: 'template-cover', icon: '♫',
  },
  {
    id: 4, name: 'Movie Poster', category: 'Image',
    description: 'A dramatic poster concept for a film.',
    prompt: 'Design a cinematic movie poster for [movie title]. Include a strong central visual, dramatic lighting, atmospheric depth and space for a title and credits.',
    style: 'Cinematic', aspectRatio: '2:3', className: 'template-cinematic', icon: '▣',
  },
  {
    id: 5, name: 'Social Media Graphic', category: 'Image',
    description: 'A polished graphic for social media.',
    prompt: 'Create an engaging social media graphic about [topic]. Use clear visual hierarchy, bold readable typography, balanced composition and an attractive colour palette.',
    style: 'Minimal', aspectRatio: '4:5', className: 'template-social', icon: '▧',
  },

  {
    id: 6, name: 'YouTube Channel Intro', category: 'Video',
    description: 'A professional introduction for a YouTube channel.',
    prompt: 'Plan a short YouTube channel introduction for [channel name]. Include an opening visual, brand reveal, energetic transitions and a memorable closing.',
    style: 'Cinematic', aspectRatio: '16:9', className: 'template-youtube', icon: '▶',
  },
  {
    id: 7, name: 'Music Video Concept', category: 'Video',
    description: 'Build a visual direction for a music video.',
    prompt: 'Develop a music video concept for [song]. Describe the locations, scenes, camera movements, lighting, performers and visual mood.',
    style: 'Artistic', aspectRatio: '16:9', className: 'template-cinematic', icon: '♫',
  },
  {
    id: 8, name: 'Social Media Promo', category: 'Video',
    description: 'A short promotional video for social platforms.',
    prompt: 'Plan a short promotional video for [product or service]. Start with an attention-grabbing opening, show the main benefits and finish with a clear call to action.',
    style: 'Realistic', aspectRatio: '9:16', className: 'template-social', icon: '▣',
  },
  {
    id: 9, name: 'Cinematic Short Film', category: 'Video',
    description: 'A visual plan for a short cinematic film.',
    prompt: 'Develop a cinematic short film about [idea]. Break it into scenes with visual descriptions, character actions, camera direction and atmosphere.',
    style: 'Cinematic', aspectRatio: '16:9', className: 'template-cinematic', icon: '▰',
  },
  {
    id: 10, name: 'YouTube Documentary', category: 'Video',
    description: 'A structured documentary video concept.',
    prompt: 'Plan a documentary about [subject]. Include an opening hook, key sections, interview ideas, supporting visuals and a meaningful conclusion.',
    style: 'Documentary', aspectRatio: '16:9', className: 'template-youtube', icon: '▤',
  },

  {
    id: 11, name: 'Gospel Music Concept', category: 'Audio',
    description: 'Develop an uplifting gospel music idea.',
    prompt: 'Develop a gospel music concept about [theme]. Suggest the mood, instrumentation, vocal arrangement, song structure and emotional direction.',
    style: 'Artistic', aspectRatio: '1:1', className: 'template-cinematic', icon: '♫',
  },
  {
    id: 12, name: 'Amapiano Music Concept', category: 'Audio',
    description: 'A modern Amapiano music production brief.',
    prompt: 'Develop an Amapiano music concept with warm keys, rhythmic percussion, log drum ideas, bass, vocal direction and a memorable arrangement.',
    style: 'Artistic', aspectRatio: '1:1', className: 'template-cover', icon: '♪',
  },
  {
    id: 13, name: 'Podcast Intro', category: 'Audio',
    description: 'A recognisable opening for a podcast.',
    prompt: 'Create a podcast audio concept for [podcast name]. Describe the intro music, voice tone, sound effects, pacing and transition into the main episode.',
    style: 'Minimal', aspectRatio: '1:1', className: 'template-social', icon: '◖',
  },
  {
    id: 14, name: 'Background Soundtrack', category: 'Audio',
    description: 'Plan background music for a creative project.',
    prompt: 'Develop an instrumental soundtrack for [scene or project]. Describe the emotion, tempo, instruments, progression and how the music should build.',
    style: 'Cinematic', aspectRatio: '1:1', className: 'template-youtube', icon: '♫',
  },
  {
    id: 15, name: 'Inspirational Voiceover', category: 'Audio',
    description: 'A voiceover concept for an inspirational message.',
    prompt: 'Develop an inspirational voiceover about [topic]. Include a compelling opening, natural spoken delivery, emotional progression and a memorable closing.',
    style: 'Realistic', aspectRatio: '1:1', className: 'template-cinematic', icon: '◉',
  },

  {
    id: 16, name: 'Romance Story', category: 'Story',
    description: 'A story about love, relationships and emotion.',
    prompt: 'Write a romance story about [characters]. Establish their personalities, setting, emotional conflict, important moments and a satisfying conclusion.',
    style: 'Cinematic', aspectRatio: '16:9', className: 'template-cinematic', icon: '♡',
  },
  {
    id: 17, name: 'Action Adventure', category: 'Story',
    description: 'An adventurous story with suspense and discovery.',
    prompt: 'Develop an action-adventure story about [main character]. Include a compelling mission, challenges, unexpected discoveries and character development.',
    style: 'Cinematic', aspectRatio: '16:9', className: 'template-youtube', icon: '⚡',
  },
  {
    id: 18, name: 'Comedy Story', category: 'Story',
    description: 'A light-hearted story with memorable characters.',
    prompt: 'Create a comedy story about [idea]. Introduce entertaining characters, funny situations, unexpected twists and a satisfying ending.',
    style: 'Animated', aspectRatio: '16:9', className: 'template-social', icon: '☻',
  },
  {
    id: 19, name: 'Fantasy World', category: 'Story',
    description: 'Build an imaginative world with its own rules.',
    prompt: 'Create a fantasy story set in [world]. Describe its environment, history, characters, special elements, central conflict and major adventure.',
    style: 'Artistic', aspectRatio: '16:9', className: 'template-cover', icon: '✧',
  },
  {
    id: 20, name: 'Inspirational Story', category: 'Story',
    description: 'A meaningful story about hope and perseverance.',
    prompt: 'Write an inspirational story about [person or idea]. Show the challenges, important decisions, personal growth and message the audience should take away.',
    style: 'Realistic', aspectRatio: '16:9', className: 'template-cinematic', icon: '✦',
  },
]

const modeDetails: Record<Mode, { icon: string; description: string; placeholder: string }> = {
  Image: { icon: '▧', description: 'Describe the image you want to create.', placeholder: 'Describe your image idea. Include the subject, setting, lighting and mood...' },
  Video: { icon: '▶', description: 'Describe the video you want to plan.', placeholder: 'Describe your video idea, scenes, movement and visual direction...' },
  Audio: { icon: '♫', description: 'Describe the audio or music project.', placeholder: 'Describe the sound, music style, mood, instruments or voice...' },
  Story: { icon: '✎', description: 'Describe the story you want to develop.', placeholder: 'Describe your story idea, characters, setting and what happens...' },
}

function App() {
  const [activePage, setActivePage] = useState<Page>('Home')
  const [search, setSearch] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [projects, setProjects] = useState<Project[]>([
    { id: 1, name: 'The Beginning', category: 'Story', updated: 'Recently' },
    { id: 2, name: 'Music Cover Concept', category: 'Image', updated: 'Recently' },
    { id: 3, name: 'My First Video', category: 'Video', updated: 'Recently' },
  ])

  const [selectedMode, setSelectedMode] = useState<Mode>('Image')
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState('Cinematic')
  const [aspectRatio, setAspectRatio] = useState('16:9')
  const [referenceFile, setReferenceFile] = useState<File | null>(null)
  const [workspaceMessage, setWorkspaceMessage] = useState('')
  const [templateCategory, setTemplateCategory] = useState<Category>('All')
  const [templateSearch, setTemplateSearch] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const createProject = () => {
    const name = window.prompt('Enter a name for your new project:')
    if (!name?.trim()) return
    setProjects(current => [{ id: Date.now(), name: name.trim(), category: 'Untitled', updated: 'Just now' }, ...current])
    setActivePage('My Projects')
    setMobileMenuOpen(false)
  }

  const openTemplate = (template: Template) => {
    setSelectedMode(template.category)
    setPrompt(template.prompt)
    setStyle(template.style)
    setAspectRatio(template.aspectRatio)
    setWorkspaceMessage(`"${template.name}" loaded into your creative workspace. Personalise the prompt before using it.`)
    setActivePage('Home')
    setMobileMenuOpen(false)
    window.setTimeout(() => {
      document.getElementById('creative-workspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  const changeReferenceFile = (event: ChangeEvent<HTMLInputElement>) => {
    setReferenceFile(event.target.files?.[0] ?? null)
  }

  const generateProject = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!prompt.trim()) {
      setWorkspaceMessage('Please describe your idea before continuing.')
      return
    }

    const projectName = prompt.trim().split('\n')[0].slice(0, 42)
    setProjects(current => [{
      id: Date.now(),
      name: projectName || `${selectedMode} project`,
      category: selectedMode,
      updated: 'Just now',
      prompt: prompt.trim(),
      status: 'Creative brief saved',
    }, ...current])

    setWorkspaceMessage(`${selectedMode} brief saved to My Projects. AI generation will be connected in a later stage.`)
  }

  const navigate = (page: Page) => {
    setActivePage(page)
    setMobileMenuOpen(false)
    setWorkspaceMessage('')
  }

  const filteredProjects = projects.filter(project =>
    `${project.name} ${project.category}`.toLowerCase().includes(search.toLowerCase()),
  )

  const filteredTemplates = templates.filter(template => {
    const matchesCategory = templateCategory === 'All' || template.category === templateCategory
    const matchesSearch = `${template.name} ${template.description} ${template.category}`.toLowerCase().includes(templateSearch.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="app-shell">
      {mobileMenuOpen && <button className="mobile-overlay" aria-label="Close navigation" onClick={() => setMobileMenuOpen(false)} />}

      <aside className={`sidebar ${mobileMenuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-area">
          <div className="brand-symbol">T</div>
          <div className="brand-copy">
            <span className="brand-name">TANKE</span>
            <span className="brand-caption">Creative workspace</span>
          </div>
          <button className="mobile-menu-close" aria-label="Close menu" onClick={() => setMobileMenuOpen(false)}>×</button>
        </div>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-navigation">
          {navigation.map(item => (
            <button key={item.label} className={`nav-item ${activePage === item.label ? 'active' : ''}`} onClick={() => navigate(item.label)}>
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              {item.label === 'My Projects' && <span className="nav-count">{projects.length}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <div className="promo-orb">✦</div>
            <h3>Your ideas matter.</h3>
            <p>Bring your imagination into one creative space.</p>
            <button onClick={() => navigate('Templates')}>Explore templates</button>
          </div>
          <div className="sidebar-user">
            <div className="user-avatar">T</div>
            <div><strong>TANKE Creator</strong><span>Personal workspace</span></div>
            <span className="user-menu">•••</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu-button" aria-label="Open navigation" onClick={() => setMobileMenuOpen(true)}>☰</button>
            <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-divider">/</span><strong>{activePage}</strong></div>
          </div>
          <div className="topbar-actions">
            <label className="search-box">
              <span>⌕</span>
              <input type="search" placeholder="Search projects..." value={search} onChange={event => setSearch(event.target.value)} />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button notification-button" aria-label="Notifications">♧<span /></button>
            <button className="topbar-create" onClick={createProject}><span>＋</span> New project</button>
          </div>
        </header>

        <div className="page-content">
          {activePage === 'Home' && (
            <>
              <section className="welcome-row">
                <div>
                  <div className="eyebrow"><span /> YOUR CREATIVE SPACE</div>
                  <h1>Welcome to <span>TANKE.</span></h1>
                  <p>Turning Your Imagination Into a Story.</p>
                </div>
                <div className="welcome-date">IMAGINE IT. TANKE IT.</div>
              </section>

              <section className="hero-section">
                <div className="hero-copy">
                  <div className="hero-tag"><span>✦</span> YOUR IDEAS. YOUR WORLD.</div>
                  <h2>Everything starts<br />with an <span>idea.</span></h2>
                  <p>Create, organise and shape your next big idea. Your creative journey starts here.</p>
                  <div className="hero-buttons">
                    <button className="primary-button" onClick={() => document.getElementById('creative-workspace')?.scrollIntoView({ behavior: 'smooth' })}>Start creating <span>↗</span></button>
                    <button className="secondary-button" onClick={() => navigate('Templates')}>Explore templates</button>
                  </div>
                  <div className="hero-footnote"><span className="online-dot" /> ONE SPACE. MANY POSSIBILITIES.</div>
                </div>
                <div className="hero-art">
                  <div className="hero-art-glow" />
                  <Tanke3D />
                  <div className="hero-art-caption">IMAGINE IT. TANKE IT.</div>
                </div>
              </section>

              <section className="workspace-section" id="creative-workspace">
                <div className="section-heading workspace-heading">
                  <div>
                    <div className="eyebrow"><span /> CREATIVE GENERATION</div>
                    <h2>Your creative workspace</h2>
                    <p>Choose a format, describe your idea and prepare your next project.</p>
                  </div>
                  <div className="workspace-beta">WORKSPACE PREVIEW</div>
                </div>

                <div className="creative-workspace">
                  <div className="workspace-main">
                    <div className="workspace-step"><span className="step-number">01</span><div><h3>Choose your creative format</h3><p>What would you like to create today?</p></div></div>
                    <div className="mode-selector">
                      {(Object.keys(modeDetails) as Mode[]).map(mode => (
                        <button key={mode} className={`mode-option ${selectedMode === mode ? 'selected' : ''}`} onClick={() => { setSelectedMode(mode); setWorkspaceMessage('') }}>
                          <span className="mode-icon">{modeDetails[mode].icon}</span>
                          <span className="mode-name">{mode}</span>
                          <span className="mode-check">{selectedMode === mode ? '✓' : '+'}</span>
                        </button>
                      ))}
                    </div>

                    <form className="creation-form" onSubmit={generateProject}>
                      <div className="workspace-step"><span className="step-number">02</span><div><h3>Describe your idea</h3><p>{modeDetails[selectedMode].description}</p></div></div>
                      <label className="prompt-label" htmlFor="creative-prompt">YOUR CREATIVE PROMPT</label>
                      <textarea id="creative-prompt" className="prompt-input" placeholder={modeDetails[selectedMode].placeholder} value={prompt} onChange={event => setPrompt(event.target.value)} rows={5} />
                      <div className="prompt-footer"><span>Be as descriptive as you like.</span><span>{prompt.length} characters</span></div>

                      <div className="workspace-step settings-step"><span className="step-number">03</span><div><h3>Customise your project</h3><p>Set the creative direction for your brief.</p></div></div>
                      <div className="creation-settings">
                        <label className="setting-field"><span>STYLE</span><select value={style} onChange={event => setStyle(event.target.value)}><option>Cinematic</option><option>Realistic</option><option>Minimal</option><option>Artistic</option><option>Animated</option><option>Documentary</option></select></label>
                        <label className="setting-field"><span>FORMAT</span><select value={aspectRatio} onChange={event => setAspectRatio(event.target.value)}><option>16:9</option><option>9:16</option><option>1:1</option><option>4:5</option><option>2:3</option></select></label>
                      </div>

                      <div className="reference-upload">
                        <input ref={fileInputRef} type="file" accept="image/*,audio/*,video/*,.pdf,.txt" onChange={changeReferenceFile} hidden />
                        <div className="upload-copy"><span className="upload-icon">＋</span><div><strong>{referenceFile ? referenceFile.name : 'Add a reference file'}</strong><span>{referenceFile ? 'Reference selected for this project' : 'Optional image, audio, video or document'}</span></div></div>
                        <button type="button" className="upload-button" onClick={() => fileInputRef.current?.click()}>{referenceFile ? 'Change file' : 'Browse files'}</button>
                      </div>

                      <div className="workspace-submit-row">
                        <p>Generation is not connected yet. Your brief will be saved as a project.</p>
                        <button className="generate-button" type="submit">Save creative brief <span>↗</span></button>
                      </div>
                      {workspaceMessage && <div className="workspace-message" role="status"><span>✓</span> {workspaceMessage}</div>}
                    </form>
                  </div>

                  <aside className="workspace-side">
                    <div className="workspace-side-top"><span className="side-sparkle">✦</span><span>YOUR CREATIVE FLOW</span></div>
                    <h3>From imagination<br />to creation.</h3>
                    <p>Bring your ideas together and keep every project organised in one place.</p>
                    <div className="flow-list">
                      <div className="flow-item"><span>01</span><div><strong>Imagine</strong><small>Start with an idea</small></div></div>
                      <div className="flow-line" />
                      <div className="flow-item"><span>02</span><div><strong>Shape</strong><small>Build your creative brief</small></div></div>
                      <div className="flow-line" />
                      <div className="flow-item"><span>03</span><div><strong>Create</strong><small>Generation coming later</small></div></div>
                    </div>
                    <div className="workspace-side-note"><span>✧</span><p>Imagine it.<br /><strong>TANKE It.</strong></p></div>
                  </aside>
                </div>
              </section>

              <section className="studios-section">
                <div className="section-heading"><div><div className="eyebrow"><span /> EXPLORE TANKE</div><h2>Your creative studios</h2><p>Different tools for different kinds of imagination.</p></div><span className="section-count">04 STUDIOS</span></div>
                <div className="studio-grid">
                  {studios.map(studio => <button className={`studio-card ${studio.className}`} key={studio.name} onClick={() => navigate(studio.page)}><div className="studio-card-top"><span className="studio-icon">{studio.icon}</span><span className="studio-status">{studio.status}</span></div><div><span className="studio-subtitle">{studio.subtitle}</span><h3>{studio.name}</h3><p>{studio.description}</p></div><span className="studio-arrow">↗</span></button>)}
                </div>
              </section>

              <section className="bottom-dashboard-grid">
                <div className="dashboard-panel projects-panel">
                  <div className="panel-heading"><div><div className="eyebrow"><span /> YOUR WORK</div><h2>Recent projects</h2></div><button className="text-link" onClick={() => navigate('My Projects')}>View all ↗</button></div>
                  <ProjectsList projects={projects.slice(0, 3)} />
                </div>
                <div className="dashboard-panel templates-panel">
                  <div className="panel-heading"><div><div className="eyebrow"><span /> GET STARTED</div><h2>Explore templates</h2></div><button className="text-link" onClick={() => navigate('Templates')}>View all ↗</button></div>
                  <div className="mini-template-list">
                    {templates.slice(0, 3).map(template => <button className="mini-template" key={template.id} onClick={() => openTemplate(template)}><span className={`mini-template-art ${template.className}`}>{template.icon}</span><span><strong>{template.name}</strong><small>{template.category} template</small></span><span className="mini-template-arrow">↗</span></button>)}
                  </div>
                </div>
              </section>
            </>
          )}

          {activePage === 'My Projects' && <ProjectsPage projects={filteredProjects} onCreate={createProject} search={search} />}
          {activePage === 'Templates' && <TemplatesPage templates={filteredTemplates} category={templateCategory} setCategory={setTemplateCategory} search={templateSearch} setSearch={setTemplateSearch} onSelect={openTemplate} />}
          {studios.some(studio => studio.page === activePage) && <StudioPage page={activePage} onStart={() => navigate('Home')} onCreate={createProject} />}
          {activePage === 'Settings' && <SettingsPage />}
        </div>

        <footer className="app-footer"><span>© 2026 TANKE. Imagine it. TANKE It.</span><span>Turning Your Imagination Into a Story.</span></footer>
      </main>
    </div>
  )
}

function ProjectsList({ projects }: { projects: Project[] }) {
  if (!projects.length) return <div className="empty-state">No projects yet. Start with an idea.</div>
  return <div className="project-list">{projects.map(project => <div className="project-row" key={project.id}><div className={`project-file-icon ${project.category.toLowerCase()}`}>{project.category === 'Video' ? '▶' : project.category === 'Audio' ? '♫' : project.category === 'Story' ? '✎' : '▧'}</div><div className="project-info"><strong>{project.name}</strong><span>{project.category} · {project.updated}</span></div><span className="project-row-arrow">↗</span></div>)}</div>
}

function ProjectsPage({ projects, onCreate, search }: { projects: Project[]; onCreate: () => void; search: string }) {
  return (
    <section className="secondary-page">
      <div className="page-intro"><div className="eyebrow"><span /> YOUR CREATIVE LIBRARY</div><h1>My Projects</h1><p>All your creative ideas and project briefs, together in one place.</p></div>
      <div className="secondary-toolbar"><span>{projects.length} projects {search ? `matching “${search}”` : 'in your workspace'}</span><button className="primary-button" onClick={onCreate}>＋ New project</button></div>
      {projects.length ? <div className="project-page-grid">{projects.map(project => <article className="project-card" key={project.id}><div className={`project-card-art ${project.category.toLowerCase()}`}><span>{project.category === 'Video' ? '▶' : project.category === 'Audio' ? '♫' : project.category === 'Story' ? '✎' : '✦'}</span></div><div className="project-card-info"><span className="project-category">{project.category}</span><h3>{project.name}</h3><p>{project.status || 'Project workspace'} · {project.updated}</p></div></article>)}</div> : <div className="large-empty-state"><span>✧</span><h2>{search ? 'No matching projects' : 'Your workspace is waiting'}</h2><p>{search ? 'Try another search term.' : 'Start with an idea and your projects will appear here.'}</p><button className="primary-button" onClick={onCreate}>Create your first project</button></div>}
    </section>
  )
}

function TemplatesPage({ templates, category, setCategory, search, setSearch, onSelect }: {
  templates: Template[]
  category: Category
  setCategory: (category: Category) => void
  search: string
  setSearch: (search: string) => void
  onSelect: (template: Template) => void
}) {
  const categories: Category[] = ['All', 'Image', 'Video', 'Audio', 'Story']
  return (
    <section className="secondary-page">
      <div className="page-intro"><div className="eyebrow"><span /> CREATIVE STARTING POINTS</div><h1>Template Library</h1><p>Choose a starting point, customise it and make the idea your own.</p></div>
      <div className="template-toolbar">
        <div className="template-filters">{categories.map(item => <button key={item} className={`template-filter ${category === item ? 'active' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <input className="template-search" type="search" placeholder="Search templates..." value={search} onChange={event => setSearch(event.target.value)} />
      </div>
      <div className="template-results-count">Showing {templates.length} creative templates</div>
      {templates.length ? <div className="template-gallery">{templates.map(template => <article className="template-card" key={template.id}>
        <div className={`template-art ${template.className}`}><span>{template.icon}</span><small>TANKE · {template.category.toUpperCase()}</small></div>
        <div className="template-card-info"><span className="project-category">{template.category} TEMPLATE</span><h3>{template.name}</h3><p>{template.description}</p><div className="template-meta"><span>{template.style}</span><span>{template.aspectRatio}</span></div><button className="template-use-button" onClick={() => onSelect(template)}>Use template <span>↗</span></button></div>
      </article>)}</div> : <div className="large-empty-state"><span>⌕</span><h2>No templates found</h2><p>Try another search or category.</p><button className="secondary-button" onClick={() => { setSearch(''); setCategory('All') }}>Clear filters</button></div>}
    </section>
  )
}

function StudioPage({ page, onStart, onCreate }: { page: Page; onStart: () => void; onCreate: () => void }) {
  const studio = studios.find(item => item.page === page)
  return <section className="secondary-page"><div className="studio-coming-card"><div className="coming-icon">{studio?.icon || '✦'}</div><div className="eyebrow"><span /> TANKE CREATIVE STUDIO</div><h1>{page}</h1><p>{studio?.description}</p><span className="coming-soon-label">COMING IN A FUTURE UPDATE</span><div className="coming-actions"><button className="primary-button" onClick={onStart}>Open creative workspace</button><button className="secondary-button" onClick={onCreate}>Create a project</button></div></div></section>
}

function SettingsPage() {
  return <section className="secondary-page"><div className="page-intro"><div className="eyebrow"><span /> PERSONALISE YOUR SPACE</div><h1>Settings</h1><p>More workspace preferences will be available in a future update.</p></div><div className="settings-card"><div className="settings-row"><div><strong>Appearance</strong><span>Dark creative workspace</span></div><span className="settings-value">Dark</span></div><div className="settings-row"><div><strong>Workspace</strong><span>Your personal TANKE workspace</span></div><span className="settings-value">Personal</span></div><div className="settings-row"><div><strong>AI generation</strong><span>Connection will be added in a later stage</span></div><span className="settings-value pending">Not connected</span></div></div></section>
}

export default App

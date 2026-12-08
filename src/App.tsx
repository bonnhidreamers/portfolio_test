import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { AbrittiStage } from './components/AbrittiStage';
import { TravelGallery } from './components/TravelGallery';
import {
  HERO_METRICS,
  ORGANIZATION_INITIATIVES,
  TEACHING_TRACKS,
} from './data/portfolioData';
import heroPortraitImg from './assets/images/hero_portrait_1794301040804.jpg';
import codingWorkshopImg from './assets/images/coding_workshop_1794301042839.jpg';

export default function App() {
  const [activeTrackId, setActiveTrackId] = useState(TEACHING_TRACKS[0].id);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    topic: 'Coding Workshop',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const activeTrack =
    TEACHING_TRACKS.find((track) => track.id === activeTrackId) ||
    TEACHING_TRACKS[0];

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#111110]">
      <Navbar />

      <main>
        {/* Hero Split Section */}
        <section id="about" className="pt-14 pb-16 md:pt-20 md:pb-20">
          <div className="max-w-6xl mx-auto px-6 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Typographic Hierarchy */}
              <div className="lg:col-span-7 flex flex-col justify-between py-2 space-y-8">
                <div className="space-y-6">
                  <p className="text-xs font-medium tracking-wide text-stone-500">
                    Coding Instructor · Organization Lead · Abritti Artist · Traveler
                  </p>

                  <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#111110] text-balance">
                    Teaching code, leading communities, reciting verse, and mapping trails.
                  </h1>

                  <p className="text-base md:text-lg text-stone-600 leading-relaxed max-w-2xl">
                    I am Bonnhi—an educator and organizer who believes technology, community, and art belong in the same conversation. By day I mentor aspiring developers and build youth tech initiatives; by evening I step onto the stage for Bengali poetry recitation (<em className="font-serif italic text-[#111110]">abritti</em>), and whenever the calendar opens, I take to the mountains and coasts with a camera.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#teaching"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <span>Explore Teaching &amp; Work</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#abritti"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-stone-300 hover:border-[#111110] text-[#111110] text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <span>Listen to Recitations</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Editorial Portrait matching split height */}
              <div className="lg:col-span-5">
                <div className="h-full min-h-[380px] overflow-hidden rounded-2xl border border-stone-200 bg-[#F4F3EF]">
                  <ResilientImage
                    src={heroPortraitImg}
                    alt="Bonnhi in a sunlit workspace with books and laptop"
                    fallbackTitle="Bonnhi — Studio Portrait"
                    className="w-full h-full lg:h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column KPI Strip below the Hero Split */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-stone-200">
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <div className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#111110] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="text-sm font-semibold text-[#111110]">
                    {metric.label}
                  </div>
                  <div className="text-xs text-stone-500">{metric.context}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 1: Coding Instruction */}
        <section
          id="teaching"
          className="py-20 md:py-28 bg-[#F7F6F2] border-t border-stone-200"
        >
          <div className="max-w-6xl mx-auto px-6 space-y-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-wider uppercase text-stone-500">
                Coding Instruction
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#111110] text-balance">
                Making complex engineering concepts intuitive, practical, and human.
              </h2>
              <p className="text-base text-stone-600 leading-relaxed">
                Over the past four years, I have designed curricula and led live cohorts for university students, career switchers, and young makers—focusing on clean mental models over rote memorization.
              </p>
            </div>

            {/* Interactive Track Switcher */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Curriculum tracks">
              {TEACHING_TRACKS.map((track) => {
                const isSelected = track.id === activeTrack.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTrackId(track.id)}
                    className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                      isSelected
                        ? 'bg-[#111110] text-white'
                        : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    {track.title}
                  </button>
                );
              })}
            </div>

            {/* Selected Track Detail + Workshop Photo */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-6 md:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="text-xs text-stone-500 flex flex-wrap items-center gap-2 tabular-nums">
                    <span>{activeTrack.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeTrack.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeTrack.cohortSize}</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#111110]">
                    {activeTrack.title}
                  </h3>

                  <p className="text-base text-stone-600 leading-relaxed">
                    {activeTrack.summary}
                  </p>

                  <div className="pt-2 space-y-2.5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Key Learning Outcomes
                    </div>
                    <ul className="space-y-2">
                      {activeTrack.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="text-sm text-stone-700 flex items-start gap-2.5"
                        >
                          <span className="text-[#2563EB] font-semibold mt-0.5">—</span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 text-xs font-mono text-stone-500">
                  {activeTrack.tools}
                </div>
              </div>

              <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-stone-200 bg-white">
                <ResilientImage
                  src={codingWorkshopImg}
                  alt="Interactive coding workshop and mentorship session"
                  fallbackTitle="Coding Workshop Session"
                  className="w-full h-full min-h-[280px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Organization & Community Leadership */}
        <section
          id="organization"
          className="py-20 md:py-28 bg-white border-t border-stone-200"
        >
          <div className="max-w-6xl mx-auto px-6 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-medium tracking-wider uppercase text-stone-500">
                  Organization &amp; Leadership
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#111110] text-balance">
                  Building communities where learners become contributors.
                </h2>
              </div>
              <p className="text-sm text-stone-500 max-w-sm">
                Active across technical collectives, open-source chapters, and cultural forums.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {ORGANIZATION_INITIATIVES.map((item) => (
                <article
                  key={item.index}
                  className="pt-6 border-t border-stone-200 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-3">
                    <div className="text-xs text-stone-500 font-mono tabular-nums">
                      {item.index}. {item.period}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#111110]">
                      {item.role}
                    </h3>
                    <div className="text-sm font-medium text-[#2563EB]">
                      {item.organization}
                    </div>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-100 text-xs font-medium text-[#111110]">
                    {item.milestone}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Abritti Stage (Dark Editorial Section) */}
        <AbrittiStage />

        {/* Section 4: Travel Chronicles */}
        <TravelGallery />

        {/* Section 5: Contact & Footer */}
        <section
          id="contact"
          className="py-20 md:py-28 bg-[#F7F6F2] border-t border-stone-200"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium tracking-wider uppercase text-stone-500">
                    Connect
                  </p>
                  <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#111110] text-balance">
                    Let&apos;s collaborate on a workshop, stage event, or community project.
                  </h2>
                  <p className="text-base text-stone-600 leading-relaxed">
                    Whether you are looking for a coding instructor, an organizational partner, or an abritti artist for a cultural evening, I would love to hear from you.
                  </p>
                </div>

                <div className="space-y-3 pt-2 text-sm text-stone-700">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-stone-500 shrink-0" />
                    <a
                      href="mailto:bonnhi.dreamers@gmail.com"
                      className="hover:text-[#2563EB] transition-colors"
                    >
                      bonnhi.dreamers@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-stone-500 shrink-0" />
                    <span>Dhaka · Available for remote &amp; travel engagements</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-6 md:p-8">
                {submitted ? (
                  <div className="py-8 text-center space-y-4">
                    <CheckCircle2 className="w-10 h-10 text-[#2563EB] mx-auto" />
                    <h3 className="font-display text-2xl font-semibold text-[#111110]">
                      Message received, {formState.name}.
                    </h3>
                    <p className="text-sm text-stone-600 max-w-md mx-auto">
                      Thank you for reaching out regarding <strong>{formState.topic}</strong>. I will respond to {formState.email} shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({
                          name: '',
                          email: '',
                          topic: 'Coding Workshop',
                          message: '',
                        });
                      }}
                      className="px-4 py-2 text-sm font-medium text-[#111110] border border-stone-300 rounded-lg hover:border-[#111110] transition-colors"
                    >
                      Send Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-stone-700"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="e.g., Rafiqul Islam"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 bg-white text-[#111110] focus:outline-none focus:border-[#2563EB]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-stone-700"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 bg-white text-[#111110] focus:outline-none focus:border-[#2563EB]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-medium text-stone-700"
                      >
                        Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={formState.topic}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, topic: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 bg-white text-[#111110] focus:outline-none focus:border-[#2563EB]"
                      >
                        <option value="Coding Workshop">Coding Workshop or Mentorship</option>
                        <option value="Organization Collaboration">Organization &amp; Community Event</option>
                        <option value="Abritti Invitation">Abritti / Cultural Stage Invitation</option>
                        <option value="General">General Inquiry</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-stone-700"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="Share a brief note about your cohort, event, or idea..."
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 bg-white text-[#111110] focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-5 py-3 rounded-lg bg-[#111110] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-white border-t border-stone-200 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <span>&copy; {new Date().getFullYear()} Bonnhi. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-[#111110] transition-colors">
              About
            </a>
            <a href="#teaching" className="hover:text-[#111110] transition-colors">
              Teaching
            </a>
            <a href="#abritti" className="hover:text-[#111110] transition-colors">
              Abritti
            </a>
            <a href="#travel" className="hover:text-[#111110] transition-colors">
              Travel
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

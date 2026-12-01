import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Globe2,
  Mail,
  Menu,
  Moon,
  Phone,
  Quote,
  Sun,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import amarpreetPortrait from "@/assets/amarpreet-sidhu.jpg.asset.json";
import ankePortrait from "@/assets/anke-heyer.jpg.asset.json";
import buffaloMilkingImage from "@/assets/buffalo-milking-parlor.png.asset.json";
import consultancyLogo from "@/assets/dtlc-banner-logo.png.asset.json";
import hansPortrait from "@/assets/hans-gisel-ekdahl.jpg.asset.json";
import hassanPortrait from "@/assets/hassan-saleem.jpg.asset.json";
import hemantPortrait from "@/assets/hemant-ogale.jpg.asset.json";
import jaideepPortrait from "@/assets/jaideep-pawar.jpg.asset.json";
import { contactInquiryInputSchema } from "@/lib/contact-schema";
import { submitContactInquiry } from "@/lib/contact.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Dr. C. S. Thomas | Buffalo Milking & Dairy Consultancy",
      },
      {
        name: "description",
        content:
          "International dairy consultancy from Dr. C. S. Thomas, PhD — specialist in buffalo milking, dairy farm management, mechanization, and livestock genetics.",
      },
      {
        property: "og:title",
        content: "Dr. C. S. Thomas | Buffalo Milking & Dairy Consultancy",
      },
      {
        property: "og:description",
        content:
          "Scientific dairy expertise, buffalo milking systems, and humane livestock management from Dr. C. S. Thomas, PhD.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    kind: "success" | "error";
    message: string;
  } | null>(null);
  const submitInquiry = useServerFn(submitContactInquiry);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("dtlc-theme");
    const initialTheme = savedTheme === "dark" ? "dark" : "light";
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);

  const toggleTheme = () => {
    setTheme((currentTheme) => {
      const nextTheme = currentTheme === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("dark", nextTheme === "dark");
      window.localStorage.setItem("dtlc-theme", nextTheme);
      return nextTheme;
    });
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const validated = contactInquiryInputSchema.safeParse({
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      message: String(formData.get("message") ?? ""),
      website: String(formData.get("website") ?? ""),
    });

    if (!validated.success) {
      setFeedback({
        kind: "error",
        message: validated.error.issues[0]?.message ?? "Please check the form and try again.",
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
      const result = await submitInquiry({ data: validated.data });
      if (!result.ok) {
        setFeedback({ kind: "error", message: result.message });
        return;
      }
      form.reset();
      setFeedback({
        kind: "success",
        message: "Your inquiry has been submitted securely. Thank you for getting in touch.",
      });
    } catch {
      setFeedback({
        kind: "error",
        message: "We couldn't submit your inquiry just now. Please try again or call Dr. Thomas.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container site-header__inner">
          <a className="brand-link" href="#home" aria-label="Dr. Thomas Livestock Consultancy home">
            <img src={consultancyLogo.url} alt="Dr. Thomas Livestock Consultancy" />
          </a>
          <nav
            id="site-navigation"
            className={`site-nav${menuOpen ? " is-open" : ""}`}
            aria-label="Main navigation"
          >
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#expertise" onClick={() => setMenuOpen(false)}>Expertise</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
          <div className="site-header__actions">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
              title={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            >
              {theme === "light" ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
            </Button>
            <Button asChild className="header-contact">
              <a href="#contact">Discuss a project <ArrowUpRight aria-hidden="true" /></a>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="menu-toggle"
              onClick={() => setMenuOpen((isOpen) => !isOpen)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="site-navigation"
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero__media">
            <img
              className="hero__image"
              src={buffaloMilkingImage.url}
              alt="Water buffaloes in a clean milking parlor with modern milking equipment"
              fetchPriority="high"
            />
          </div>
          <div className="container hero__content">
            <div className="hero__copy">
              <p className="eyebrow"><span className="eyebrow__rule" /> Global dairy technologist · PhD</p>
              <h1 id="hero-title">Dr. C. S.<br /><span>Thomas</span></h1>
              <p className="hero__subtitle">Buffalo milking &amp; dairy consultancy</p>
              <p className="hero__description">
                Scientific dairy expertise, grounded in practical farm experience and a deep respect for animals.
              </p>
              <div className="hero__actions">
                <Button asChild size="lg">
                  <a href="#contact">Discuss a project <ArrowRight aria-hidden="true" /></a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="https://wa.link/93rm1z" target="_blank" rel="noreferrer">
                    WhatsApp <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
              <div className="hero__reach">
                <Globe2 aria-hidden="true" /> Working with professional dairy farmers in 26+ countries
              </div>
            </div>
            <a className="hero__scroll" href="#about" aria-label="Scroll to learn about Dr. Thomas">
              <ArrowDown aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="proof-strip" aria-label="Experience highlights">
          <div className="container proof-strip__inner">
            <div className="proof-item"><span className="proof-item__number">26+</span><span>countries worked across</span></div>
            <div className="proof-item"><span className="proof-item__number">PhD</span><span>Animal Science, Uppsala</span></div>
            <div className="proof-item"><span className="proof-item__number">IDF</span><span>Buffalo milking publication</span></div>
            <div className="proof-item"><span className="proof-item__number">Field-led</span><span>Advice built for real farms</span></div>
          </div>
        </section>

        <section className="section section--about" id="about">
          <div className="container">
            <div className="section-heading section-heading--wide">
              <p className="eyebrow"><span className="eyebrow__rule" /> About the consultancy</p>
              <h2>Wisdom wedded<br /><em>to compassion.</em></h2>
              <p className="section-heading__intro">
                Dr. Thomas Livestock Consultancy is a technology-driven practice with a heart for excellence, values, and relationships.
              </p>
            </div>
            <div className="purpose-grid">
              <article className="purpose-block">
                <span className="section-index">01 / Vision</span>
                <p>We envision a peaceful, just, and prosperous world for men, women, and children alongside the rest of creation.</p>
              </article>
              <article className="purpose-block">
                <span className="section-index">02 / Mission</span>
                <p>We equip livestock and pet owners to live in a mutually beneficial relationship with their animals, upholding ethical and moral values.</p>
              </article>
              <article className="purpose-block purpose-block--accent">
                <span className="section-index">03 / Approach</span>
                <p>Scientific enquiry meets local knowledge, practical implementation, and humane animal care.</p>
              </article>
            </div>
            <div className="values-block">
              <div className="values-block__heading">
                <p className="eyebrow"><span className="eyebrow__rule" /> Guiding values</p>
                <h3>Principled work.<br />Respect for all life.</h3>
              </div>
              <ul className="values-list">
                <li>Free enterprise in a liberal democracy and the spirit of scientific enquiry.</li>
                <li>The dignity and sanctity of labour, with just compensation for workers and just profits for entrepreneurs.</li>
                <li>Equal rights, opportunity, and worth for all people, regardless of language, colour, creed, ethnicity, or belief.</li>
                <li>Honesty and faithfulness in word and deed; respect for the sanctity of human and animal life.</li>
                <li>Human rights grounded in the creation of man in the image of God, and humane behaviour toward animals.</li>
                <li>Wise stewardship of natural resources, including bio-resources.</li>
                <li>Biodiversity and the value of resilient breeds, even when they are less economical.</li>
                <li>Local resources and technology where feasible, with continuous learning and skills development.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section section--expertise" id="expertise">
          <div className="container">
            <div className="section-heading section-heading--row">
              <div>
                <p className="eyebrow"><span className="eyebrow__rule" /> Areas of expertise</p>
                <h2>Deep knowledge.<br /><em>Practical outcomes.</em></h2>
              </div>
              <p className="section-heading__intro">
                From the milking routine to large-scale farm systems, each engagement is shaped around the animals, people, and place.
              </p>
            </div>
            <div className="expertise-grid">
              <article className="expertise-item">
                <span className="expertise-item__number">01</span>
                <h3>Buffalo milking management</h3>
                <p>Specialist guidance on milking systems tailored to buffalo physiology and behaviour.</p>
              </article>
              <article className="expertise-item">
                <span className="expertise-item__number">02</span>
                <h3>Large-scale dairy projects</h3>
                <p>Planning, design, and execution for dairy farm projects across multiple countries.</p>
              </article>
              <article className="expertise-item">
                <span className="expertise-item__number">03</span>
                <h3>Mechanization &amp; automation</h3>
                <p>Practical farm equipment and automation, designed around herd behaviour and workflow.</p>
              </article>
              <article className="expertise-item">
                <span className="expertise-item__number">04</span>
                <h3>Milkshed development &amp; audits</h3>
                <p>Productivity and milk-quality audits with focused improvement plans for feeding, breeding, and herd management.</p>
              </article>
              <article className="expertise-item">
                <span className="expertise-item__number">05</span>
                <h3>Training &amp; education</h3>
                <p>Training of Trainers, seminars, and technical courses for extension officers, dairy departments, and students.</p>
              </article>
              <article className="expertise-item">
                <span className="expertise-item__number">06</span>
                <h3>Genetics &amp; AI infrastructure</h3>
                <p>AI networks, training, semen station operations, distribution, and genetic improvement projects.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section--services" id="services">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow"><span className="eyebrow__rule" /> Consultancy services</p>
              <h2>Better systems<br /><em>for every herd.</em></h2>
              <p className="section-heading__intro">Support for the decisions that shape animal wellbeing, farm performance, and long-term resilience.</p>
            </div>
            <div className="service-list">
              <article className="service-row">
                <div className="service-row__title"><span className="section-index">01</span><h3>Farm planning<br />&amp; design</h3></div>
                <p>Localized designs that fit the farm, its resources, and the people who will run it.</p>
                <ul><li>Farm layout and planning</li><li>Interaction with architects and contractors</li></ul>
              </article>
              <article className="service-row">
                <div className="service-row__title"><span className="section-index">02</span><h3>Animal<br />management</h3></div>
                <p>Thoughtful herd management that supports healthy animals and dependable production.</p>
                <ul><li>Selection, purchase, and transportation</li><li>Nutrition, reproduction, heifers, and calves</li><li>Preventive healthcare</li></ul>
              </article>
              <article className="service-row">
                <div className="service-row__title"><span className="section-index">03</span><h3>Allied farm<br />factors</h3></div>
                <p>Stronger links between livestock, soil, crops, and the feed resources a farm depends on.</p>
                <ul><li>Soil management and crop production</li><li>Fodder production, planning, and conservation</li></ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section section--credentials" id="credentials">
          <div className="container credentials-grid">
            <div className="credentials-column">
              <p className="eyebrow"><span className="eyebrow__rule" /> Education &amp; recognition</p>
              <h2>Academic rigour.<br /><em>Recognized contribution.</em></h2>
              <div className="credential-entry">
                <span className="section-index">Education</span>
                <p><strong>Master’s in Dairy Science</strong><br />Marathwada University</p>
                <p><strong>PhD, Animal Science</strong><br />Swedish Agricultural University, Uppsala, Sweden</p>
              </div>
              <div className="credential-entry">
                <span className="section-index">Recognition</span>
                <ul className="compact-list">
                  <li>University Rank Holder, MSc, Marathwada University.</li>
                  <li>Best Paper Award, European Federation of Animal Science, 53rd EAAP Annual Meeting, Cairo, 2002.</li>
                  <li>PhD thesis selected as the core of International Dairy Federation Bulletin 426/2008 on buffalo production.</li>
                </ul>
              </div>
              <a className="publication-link" href="https://shop.fil-idf.org/products/milking-management-of-dairy-buffaloes" target="_blank" rel="noreferrer">
                <BookOpen aria-hidden="true" />
                <span><strong>Milking Management of Dairy Buffaloes</strong><small>International Dairy Federation Bulletin 426/2008</small></span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <div className="career-column">
              <p className="eyebrow"><span className="eyebrow__rule" /> Selected career path</p>
              <h2>Experience across<br /><em>the dairy sector.</em></h2>
              <ul className="career-list">
                <li><span>Director</span>Dr. Thomas Live Stock Consultants (OPC) Pvt. Ltd.</li>
                <li><span>Officer on Special Duty</span>NHEC, Pune</li>
                <li><span>Consultant · Vice President, Farm Equipment</span>IDMC Ltd., Anand</li>
                <li><span>Project Director, Farm Solutions</span>Stellapps Technologies Private Ltd.</li>
                <li><span>Acting Vice-President</span>Indian Dairy Machinery Company Ltd., Anand, Gujarat</li>
                <li><span>Practice Head, Farm Services</span>National Dairy Development Board, New Delhi</li>
                <li><span>Country Manager</span>Boumatic LLC, USA · India, Pakistan, Bangladesh, and Sri Lanka</li>
                <li><span>Country Manager, Technical</span>ABS India · Genus Breeding India Pvt. Ltd.</li>
                <li><span>System Manager, Buffaloes</span>DeLaval</li>
              </ul>
              <div className="career-note"><Award aria-hidden="true" /> Work with professional farmers in more than 26 countries.</div>
            </div>
          </div>
        </section>

        <section className="section section--testimonials" id="testimonials">
          <div className="container">
            <div className="section-heading section-heading--row">
              <div>
                <p className="eyebrow"><span className="eyebrow__rule" /> Colleague testimonials</p>
                <h2>Trusted in the field.<br /><em>Respected by peers.</em></h2>
              </div>
              <p className="section-heading__intro">A few words from colleagues who have worked alongside Dr. Thomas.</p>
            </div>
            <div className="testimonial-grid">
              <article className="testimonial-item">
                <Quote className="testimonial-item__quote" aria-hidden="true" />
                <p>“Thomas is scientifically sound and moves from science to practical implementation without hesitation. His drive, creativity, empathy, and tolerance make him a very good team member.”</p>
                <div className="testimonial-person"><img src={hansPortrait.url} alt="Hans Gisel-Ekdahl" /><div><strong>Hans Gisel-Ekdahl</strong><span>CEO, HGE Ekdahl AB</span></div></div>
              </article>
              <article className="testimonial-item">
                <Quote className="testimonial-item__quote" aria-hidden="true" />
                <p>“Thomas is hardworking and diligent. He keeps updating himself on new developments and innovations, and has proven experience building organizations from scratch.”</p>
                <div className="testimonial-person"><img src={hassanPortrait.url} alt="Hassan Saleem" /><div><strong>Hassan Saleem</strong><span>CEO, Dairy Automation Technologies</span></div></div>
              </article>
              <article className="testimonial-item">
                <Quote className="testimonial-item__quote" aria-hidden="true" />
                <p>“I experienced Thomas as a reliable and cooperative colleague. His deep scientific knowledge contributed to the progress and success of our shared projects.”</p>
                <div className="testimonial-person"><img src={ankePortrait.url} alt="Anke Heyer" /><div><strong>Anke Heyer</strong><span>Corporate Communicator, Erbacher</span></div></div>
              </article>
              <article className="testimonial-item">
                <Quote className="testimonial-item__quote" aria-hidden="true" />
                <p>“Dr. Thomas is highly specialized in dairy development and genetics, cooperative and humble. He is a master in his field.”</p>
                <div className="testimonial-person"><img src={jaideepPortrait.url} alt="Jaideep Pawar" /><div><strong>Jaideep Pawar</strong><span>National Manager, Semex Alliance</span></div></div>
              </article>
              <article className="testimonial-item">
                <Quote className="testimonial-item__quote" aria-hidden="true" />
                <p>“Thomas is extremely passionate about his work — sincere and dedicated as well. He is an acknowledged authority on buffaloes.”</p>
                <div className="testimonial-person"><img src={hemantPortrait.url} alt="Hemant Ogale" /><div><strong>Hemant Ogale</strong><span>MD, Nichrome India Ltd.</span></div></div>
              </article>
              <article className="testimonial-item">
                <Quote className="testimonial-item__quote" aria-hidden="true" />
                <p>“Dr. Thomas is knowledgeable and thorough in animal genetics and dairy farming. Working with him was a pleasure.”</p>
                <div className="testimonial-person"><img src={amarpreetPortrait.url} alt="Amarpreet Sidhu" /><div><strong>Amarpreet Sidhu</strong><span>CEO, Canaan Factories</span></div></div>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="eyebrow"><span className="eyebrow__rule" /> Contact</p>
              <h2>Let’s talk about<br /><em>your dairy project.</em></h2>
              <p>Share a little about your farm, herd, or consultancy needs. Dr. Thomas works with farmers, cooperatives, industry, and public-sector teams.</p>
              <div className="contact-links">
                <a href="tel:+919623442842"><Phone aria-hidden="true" /><span><small>Call directly</small><strong>+91 96234 42842</strong></span><ArrowUpRight aria-hidden="true" /></a>
                <a href="https://wa.link/93rm1z" target="_blank" rel="noreferrer"><Globe2 aria-hidden="true" /><span><small>Message on WhatsApp</small><strong>Start a conversation</strong></span><ArrowUpRight aria-hidden="true" /></a>
              </div>
              <p className="contact-note"><Mail aria-hidden="true" /> Your details are kept private and used only to respond to your inquiry.</p>
            </div>
            <form className="contact-form" onSubmit={handleContactSubmit} noValidate>
              <div className="contact-form__heading">
                <span className="section-index">Project enquiry</span>
                <p>Fields marked <span aria-hidden="true">*</span> are required.</p>
              </div>
              <div className="form-field">
                <label htmlFor="contact-name">Name <span aria-hidden="true">*</span></label>
                <Input id="contact-name" name="name" autoComplete="name" required maxLength={120} placeholder="Your name" />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email address <span aria-hidden="true">*</span></label>
                <Input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
              </div>
              <div className="form-field">
                <label htmlFor="contact-phone">Mobile phone <span className="field-optional">Optional</span></label>
                <Input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="Include country code if possible" />
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">How can Dr. Thomas help? <span aria-hidden="true">*</span></label>
                <Textarea id="contact-message" name="message" required maxLength={4000} rows={5} placeholder="Tell us about your farm or project" />
              </div>
              <div className="honeypot" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <Input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              {feedback ? (
                <p className={`form-feedback form-feedback--${feedback.kind}`} role="status">
                  {feedback.kind === "success" ? <Check aria-hidden="true" /> : null}
                  {feedback.message}
                </p>
              ) : null}
              <Button type="submit" size="lg" className="contact-submit" disabled={submitting}>
                {submitting ? "Sending…" : "Submit inquiry"}<ArrowRight aria-hidden="true" />
              </Button>
              <p className="form-privacy">Your name, email, and message are required. Mobile phone is optional.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <a className="brand-link brand-link--footer" href="#home" aria-label="Back to top">
            <img src={consultancyLogo.url} alt="Dr. Thomas Livestock Consultancy" />
          </a>
          <p>Scientific dairy expertise. Humane livestock practice.</p>
          <a className="back-to-top" href="#home">Back to top <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="container site-footer__bottom">
          <span>© 2026 Dr. Thomas Livestock Consultancy</span>
          <span>Buffalo milking · Dairy systems · Livestock genetics</span>
        </div>
      </footer>
    </div>
  );
}

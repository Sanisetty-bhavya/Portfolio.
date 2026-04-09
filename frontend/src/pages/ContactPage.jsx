import ContactForm from "../components/ContactForm.jsx";

function ContactPage({ apiBaseUrl }) {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="section-title text-2xl">Contact</h1>
        <p className="section-subtitle">
          Open to Machine Learning, GenAI, and AI Systems Engineering opportunities.
        </p>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          I am particularly interested in roles involving model optimization, time-series forecasting, NLP systems, and production ML deployment. If you're building intelligent systems at scale, I’d be glad to connect.
        </p>
      </header>
      <ContactForm apiBaseUrl={apiBaseUrl} showHeader={false} />
    </div>
  );
}

export default ContactPage;

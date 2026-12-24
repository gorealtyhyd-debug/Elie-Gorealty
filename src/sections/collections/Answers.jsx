/** Questions and answers that open on a tap. The text is in the page from the start, for readers and search engines. */
export default function Answers({ h2, items }) {
  return (
    <section className="qa" aria-label="Questions and answers">
      <h2 dangerouslySetInnerHTML={{ __html: h2 }} />
      <div>
        {items.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>
              <h3>{q}</h3>
              <i aria-hidden="true"></i>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

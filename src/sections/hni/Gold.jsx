/** The gold used inside drawings. `id` must be unique on the page; fill with `url(#id)`. */
export default function Gold({ id }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#f3e4c0" />
        <stop offset=".35" stopColor="#c6a26a" />
        <stop offset=".55" stopColor="#9c7a48" />
        <stop offset=".78" stopColor="#ead7ab" />
        <stop offset="1" stopColor="#8a6838" />
      </linearGradient>
    </defs>
  );
}

/**
 * Short trusted text with inline markup from our own data files ("Pick a floor, <em>step inside.</em>").
 * Renders `html` inside the given tag.
 */
export default function Raw({ as: Tag = 'span', html, ...rest }) {
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: html ?? '' }} />;
}

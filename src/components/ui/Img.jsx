import Picture from './Picture';
import { imageSize } from '@/lib/imageSizes';

/**
 * Picture for server components: also knows each picture's real width, so it can offer the 1440 px copy and label
 * the full size exactly. Use <Picture> inside client components, so the size list is not sent to the browser.
 */
export default function Img(props) {
  return <Picture fullWidth={imageSize(props.src)?.[0]} {...props} />;
}

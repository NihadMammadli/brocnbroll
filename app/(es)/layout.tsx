import { baseMetadata, viewport } from '@/components/Shell';
import '../globals.css';

export const metadata = baseMetadata;
export { viewport };

/* <html> is written by Shell, which knows the language and the page. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

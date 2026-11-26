import { NAME } from '@/lib/data';

export default function Footer() {
  return (
    <footer>
      Psst… tap the “For …” title 5 times for a secret.<br /><br />
      Made with love · For <span>{NAME}</span>
    </footer>
  );
}

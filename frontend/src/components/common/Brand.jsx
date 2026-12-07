import { Compass } from 'lucide-react'; import { Link } from 'react-router-dom';
export function Brand() { return <Link to="/" className="brand" aria-label="Cynbit Blueprint home"><span className="brand-mark"><Compass size={19}/></span><span>CYNBIT<span className="brand-muted"> / BLUEPRINT</span></span></Link>; }
export function Navbar() { return <header className="nav"><Brand/><nav aria-label="Primary"><a href="#how-it-works">How it works</a><a href="#prototype">Prototype</a><Link to="/admin/login">Admin</Link></nav><Link className="button button-small" to="/discover">Start discovery</Link></header>; }
export function Footer() { return <footer className="footer"><Brand/><p>Independent technical assessment prototype. Not an official Cynbit service.</p><span>© 2026 Blueprint 2.0</span></footer>; }


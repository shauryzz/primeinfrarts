import Link from 'next/link';
export default function NotFound(){return <div className="not-found wrap"><h1>This page doesn’t exist.</h1><p>Let’s get you back to something worth exploring.</p><Link href="/" className="action-wine">Return home <span>↗</span></Link></div>}

import { Link, useMatch, useResolvedPath } from "react-router-dom"
import type { ReactNode } from 'react';
import "../styles/menubar.css";
import { Logo } from '../assets/axylogo.tsx';

type CustomLinkProps = {
    to: string;
    children: ReactNode;
};

export function Menubar() {
    const path = window.location.pathname
    return <nav className="menubar">
        <div className="site-title">
          <Link className="site-link" to="/">
            <Logo className="site-logo"/>
          </Link>
        </div>
        <ul>
            <CustomLink to= '/projects'>Projects</CustomLink>
            <CustomLink to= '/about'>About</CustomLink>
            <CustomLink to= '/contact'>Contact</CustomLink>
        </ul>
    </nav>
}
    
function CustomLink({ to, children, ...props }: CustomLinkProps) {
  const resolvedPath = useResolvedPath(to)
  const isActive = useMatch({ path: resolvedPath.pathname, end: true })

  return (
    <li>
      <Link to={to} className={isActive ? "active" : ""} {...props}>
        {children}
      </Link>
    </li>
  ) 
}

export default Menubar;
import React from 'react';
import { Link } from 'react-router-dom';
import styles from './CopyrightLink.module.css';

const CopyrightLink: React.FC = () => (
  <nav className="DONTPrint" aria-label="Site information">
    <ul className={styles.list}>
      <li>
        <Link to="/copyright">Website Copyright</Link>
      </li>
    </ul>
  </nav>
);

export default CopyrightLink;

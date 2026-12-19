import { useResetAdsenseHeight } from '#hooks/index.mjs';
import { LazyAdsByGoogle, LazyCopyrightLink } from '#shared/lazyIndex.tsx';
import { addMetaTags } from '#utils/index.mjs';
import React, { Suspense, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './CopyrightView.module.css';

const CopyrightView: React.FC = () => {
  const title = 'Website Copyright and Usage';
  const mainRef = useResetAdsenseHeight();

  useEffect(() => {
    addMetaTags(title);
  }, []);

  return (
    <>
      <main ref={mainRef}>
        <div id="content">
          <h1 className={styles.visuallyHidden}>{title}</h1>
          <nav aria-label="Copyright page links">
            <ul className={styles.list}>
              <li>
                <Link to="/">Home</Link>
              </li>
            </ul>
          </nav>
          <div className={styles.content}>
            <p>Copyright © 2005 MattSarzSports.com</p>
            <h2>Credit</h2>
            <p>
              This document was created using a Contractology template available at{' '}
              <cite>
                <a href="http://www.freenetlaw.com">FreeNetLaw.com</a>
              </cite>
              .
            </p>
            <h2>Ownership of copyright</h2>
            <p>
              The copyright in this website and the material on this website (including without limitation the text,
              computer code, artwork, photographs, images, music, audio material, video material and audio-visual
              material on this website) is owned by MattSarzSports.com.
            </p>
            <h2>Copyright license</h2>
            <p>MattSarzSports.com grants to you a worldwide non-exclusive royalty-free revocable license to:</p>
            <ul>
              <li>
                view this website and the material on this website on a computer or mobile device via a web browser;
              </li>
              <li>
                copy and store this website and the material on this website in your web browser cache memory; and
              </li>
              <li>print pages from this website for your own personal and non-commercial use.</li>
            </ul>
            <p>
              MattSarzSports.com does not grant you any other rights in relation to this website or the material on this
              website. In other words, all other rights are reserved.
            </p>
            <p>
              For the avoidance of doubt, you must not adapt, edit, change, transform, publish, republish, distribute,
              redistribute, broadcast, rebroadcast or show or play in public this website or the material on this
              website (in any form or media) without MattSarzSports.com&apos;s prior written permission.
            </p>
            <h2>Data mining</h2>
            <p>The automated and/or systematic collection of data from this website is prohibited.</p>
            <h2>Permissions</h2>
            <p>You may request permission to use the copyright materials on this website by writing to:</p>
            <address className={styles.address}>
              <a href="mailto:footballsked@gmail.com">footballsked@gmail.com</a>
            </address>
            <h2>Enforcement of copyright</h2>
            <p>
              MattSarzSports.com takes the protection of its copyright very seriously. If MattSarzSports.com discovers
              that you have used its copyright materials in contravention of the license above, MattSarzSports.com may
              bring legal proceedings against you seeking monetary damages and an injunction to stop you using those
              materials. You could also be ordered to pay legal costs. If you become aware of any use of
              MattSarzSports.com&apos;s copyright materials that contravenes or may contravene the license above,
              please report this by email:
            </p>
            <address className={styles.address}>
              <a href="mailto:footballsked@gmail.com">footballsked@gmail.com</a>
            </address>
            <h2>Infringing material</h2>
            <p>
              If you become aware of any material on the website that you believe infringes your or any other
              person&apos;s copyright, please report this by email:
            </p>
            <address className={styles.address}>
              <a href="mailto:footballsked@gmail.com">footballsked@gmail.com</a>
            </address>
          </div>
        </div>

        <Suspense fallback={null}>
          <LazyAdsByGoogle />
          <LazyCopyrightLink />
        </Suspense>
      </main>
    </>
  );
};

export default CopyrightView;

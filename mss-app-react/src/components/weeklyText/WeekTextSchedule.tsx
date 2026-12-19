import { useResetAdsenseHeight, useWeekScheduleNav, useWeekTextSchedule } from '#hooks/index.mjs';
import { LazyAdsByGoogle, LazyBackToTop, LazyCopyrightLink } from '#shared/lazyIndex.tsx';
import { WeekTextBase, type WeekTextTableHandle } from '#text/index.tsx';
import React, { Suspense, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './WeekTextSchedule.module.css';

interface WeekTextScheduleProps {
  week: string;
  sport: string;
  paramYear: string;
}

const WeekTextSchedule: React.FC<WeekTextScheduleProps> = ({ week, sport, paramYear }) => {
  const mainRef = useResetAdsenseHeight();

  const tableRef = useRef<WeekTextTableHandle | null>(null);

  const year = useMemo(() => {
    return sport === 'football' ? paramYear : `${paramYear.slice(0, 4)}${paramYear.slice(5)}`;
  }, [sport, paramYear]);

  const weekInt = useMemo(() => parseInt(week), [week]);

  const {
    seasonContentsResult,
    seasonContentsLoading,
    seasonContentsError,
    nextWeek,
    previousWeek,
    isBowlWeek,
    isMbkPostseason,
    isWeekOne,
    isNextWeekMbkPostseason,
    isNextWeekBowlWeek
  } = useWeekScheduleNav(sport, year, weekInt);

  const { tvGameResult, tvGameLoading, tvGameError } = useWeekTextSchedule(sport, year, weekInt);

  const isLoading = seasonContentsLoading || tvGameLoading;
  const isError = seasonContentsError || tvGameError;
  const navbarClass = isMbkPostseason ? styles.mbkHeight : isBowlWeek ? styles.bowlHeight : styles.navbarHeight;

  if (isError) {
    return (
      <div className={styles.errorContainer}>
        <p>Sorry. Got a bit of a problem. Let Matt know.</p>
      </div>
    );
  }

  if (isLoading || !seasonContentsResult || !tvGameResult) {
    return (
      <div className={styles.loadingContainer}>
        <p className={styles.loadingText}>
          Loading Week {week} for {paramYear}
        </p>
      </div>
    );
  }

  return (
    <main ref={mainRef as React.RefObject<HTMLMapElement | null>}>
      <nav aria-label="Weekly text schedule navigation" className={`${styles.navbar} ${navbarClass} DONTPrint`}>
        <div className={styles.container}>
          <ul className={`${styles.flexContainer} ${styles.primaryNavList} ${styles.navList}`}>
            <li className={styles.flexRow}>
              <Link to="/">Home</Link>
            </li>
            <li className={styles.flexRow}>
              <Link to={`/season/${sport}/${paramYear}`}>Season Home</Link>
            </li>
            <li className={styles.flexRow}>
              <Link className="DONTPrint" to={`/schedule/${sport}/${paramYear}/${week}`}>
                Weekly Schedule
              </Link>
            </li>
          </ul>

          {!isMbkPostseason && !isBowlWeek && (
            <ul className={`${styles.flexContainerRow} ${styles.pad} ${styles.weekNavRow} ${styles.navList}`}>
              {isWeekOne ? (
                <li className={styles.flexRowLeft}>
                  <Link to={`/schedule/${sport}/${paramYear}/${nextWeek}/text`}>Next Week</Link>
                </li>
              ) : (
                <>
                  <li className={styles.flexRowLeft}>
                    <Link to={`/schedule/${sport}/${paramYear}/${previousWeek}/text`}>Previous Week</Link>
                  </li>
                  {!isNextWeekMbkPostseason && !isNextWeekBowlWeek && (
                    <li className={styles.flexRowRight}>
                      <Link to={`/schedule/${sport}/${paramYear}/${nextWeek}/text`}>Next Week</Link>
                    </li>
                  )}
                </>
              )}
            </ul>
          )}

          <p id="TextNav" className={`${styles.TextNav} DONTPrint`}>
            <button
              id="ClearAll"
              type="button"
              className={`${styles.inputpad} ${styles.buttonfont}`}
              onClick={() => tableRef.current?.clearAll()}>
              Clear All Games
            </button>

            <button
              id="CheckAll"
              type="button"
              className={`${styles.inputpad} ${styles.buttonfont}`}
              onClick={() => tableRef.current?.checkAll()}>
              Check All Games
            </button>
          </p>
        </div>
      </nav>

      <WeekTextBase
        ref={tableRef}
        season={year}
        tvGames={tvGameResult.tvGames!.tvGames}
        isBowlWeek={isBowlWeek}
        isMbkPostseason={isMbkPostseason}
        showPpvColumn={tvGameResult.tvGames!.showPPVColumn}
      />

      <Suspense fallback={null}>
        <LazyBackToTop />
        <LazyAdsByGoogle />
        <LazyCopyrightLink />
      </Suspense>
    </main>
  );
};

export default WeekTextSchedule;

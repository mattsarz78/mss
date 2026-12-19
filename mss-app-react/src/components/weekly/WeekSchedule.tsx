import { useCurrentTimeET, useWebExclusivesContext, useWeekSchedule, useWeekScheduleNav } from '#hooks/index.mjs';
import NoTvGames from '#noTv/NoTvGames.tsx';
import { LazyAdsByGoogle, LazyBackToTop, LazyCopyrightLink } from '#shared/lazyIndex.tsx';
import { WeeklyBase } from '#weekly/index.tsx';
import { DateTime } from 'luxon';
import React, { Suspense, useMemo } from 'react';
import { Link } from 'react-router-dom';
import styles from './WeekSchedule.module.css';
interface WeekScheduleProps {
  week: string;
  sport: string;
  paramYear: string;
}

const WeekSchedule: React.FC<WeekScheduleProps> = ({ week, sport, paramYear }) => {
  // Replicating computed year string formatting logic
  const year = useMemo(() => {
    return sport === 'football' ? paramYear : `${paramYear.slice(0, 4)}${paramYear.slice(5)}`;
  }, [sport, paramYear]);

  const { toggleWebExclusives, buttonText } = useWebExclusivesContext();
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

  const { currentTimeISO } = useCurrentTimeET();

  // Replicating computed logic checking if games run today
  const gamesToday = useMemo(() => {
    const nowIso = currentTimeISO;
    if (!nowIso || !seasonContentsResult?.seasonContents?.seasonContents) return false;

    return seasonContentsResult.seasonContents.seasonContents.some(
      (content: { week: number; startDate: string; endDate: string }) => {
        if (content.week !== weekInt) return false;
        const startIso = DateTime.fromISO(content.startDate).toUTC().toISO();
        const endIso = DateTime.fromISO(content.endDate).toUTC().toISO();
        if (!startIso || !endIso) return false;
        return startIso <= nowIso && endIso >= nowIso;
      }
    );
  }, [currentTimeISO, seasonContentsResult, weekInt]);

  // Replicating computed navbar dynamic class lookup
  const navbarClass = useMemo(() => {
    if (isMbkPostseason) return styles.mbkHeight;
    if (isBowlWeek) return styles.bowlHeight;
    if (gamesToday) return styles.navbarPadHeight;
    return styles.navbarHeight;
  }, [isMbkPostseason, isBowlWeek, gamesToday]);

  const { tvGameResult, tvGameLoading, tvGameError } = useWeekSchedule(sport, year, weekInt);

  // --- Unified Status Templates ---

  if (seasonContentsLoading || tvGameLoading) {
    return (
      <div className={styles.loadingContainer}>
        <p className={styles.loadingText}>
          Loading Week {week} for {paramYear}
        </p>
      </div>
    );
  }

  if (seasonContentsError || tvGameError) {
    return (
      <div className={styles.errorContainer}>
        <p>Sorry. Got a bit of a problem. Let Matt know.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Navigation Layout - Displays when data payloads resolve successfully */}
      {seasonContentsResult && tvGameResult && (
        <nav aria-label="Weekly schedule navigation" className={`${styles.navbar} DONTPrint ${navbarClass}`}>
          <div className={styles.container}>
            <ul className={`${styles.flexContainer} ${styles.navList}`}>
              <li className={styles.flexRow}>
                <Link to="/">Home</Link>
              </li>
              <li className={styles.flexRow}>
                <Link to={`/season/${sport}/${paramYear}`}>Season Home</Link>
              </li>
              {gamesToday && (
                <li className={styles.flexRow}>
                  <Link to={`/schedule/${sport}/daily`}>Today&apos;s Schedule</Link>
                </li>
              )}
            </ul>

            <ul className={`${styles.flexContainer} ${styles.navList} ${styles.secondaryNavList}`}>
              {seasonContentsResult.seasonContents?.flexScheduleLink && (
                <li className={styles.flexRow}>
                  <Link to={`/tv-windows/${paramYear}`} target="_blank" rel="noopener">
                    Available TV Windows
                  </Link>
                </li>
              )}
              <li className={styles.flexRow}>
                <Link to={`/schedule/${sport}/${paramYear}/${week}/text`}>Customizable Text-Only Page</Link>
              </li>
            </ul>

            {!isMbkPostseason && !isBowlWeek && (
              <ul className={`${styles.flexContainerRow} ${styles.pad} ${styles.weekNavRow} ${styles.navList}`}>
                {isWeekOne ? (
                  <li className={styles.flexRowLeft}>
                    <Link to={`/schedule/${sport}/${paramYear}/${nextWeek}`}>Next Week</Link>
                  </li>
                ) : (
                  <>
                    <li className={styles.flexRowLeft}>
                      <Link to={`/schedule/${sport}/${paramYear}/${previousWeek}`}>Previous Week</Link>
                    </li>
                    {!isNextWeekMbkPostseason && !isNextWeekBowlWeek && (
                      <li className={styles.flexRowRight}>
                        <Link to={`/schedule/${sport}/${paramYear}/${nextWeek}`}>Next Week </Link>
                      </li>
                    )}
                  </>
                )}
              </ul>
            )}

            {tvGameResult && (
              <div className={styles.filters}>
                {!isBowlWeek && !isMbkPostseason && (
                  <button
                    id="btnWebGames"
                    type="button"
                    className={`${styles.show_hideWeb} ${styles.buttonFont}`}
                    onClick={toggleWebExclusives}>
                    {buttonText}
                  </button>
                )}
              </div>
            )}
          </div>
        </nav>
      )}

      {/* Main Schedule Content Output Trees */}
      {tvGameResult && (
        <>
          <WeeklyBase
            tvGames={tvGameResult.tvGames!.tvGames}
            isBowlWeek={isBowlWeek}
            isMbkPostseason={isMbkPostseason}
            isDaily={false}
            showPpvColumn={tvGameResult.tvGames!.showPPVColumn}
          />

          {!isBowlWeek && tvGameResult.tvGames!.hasNoTVGames && <NoTvGames year={year} week={week} />}
          <Suspense fallback={null}>
            <LazyBackToTop />
            <LazyAdsByGoogle />
            <LazyCopyrightLink />
          </Suspense>
        </>
      )}
    </div>
  );
};

export default WeekSchedule;

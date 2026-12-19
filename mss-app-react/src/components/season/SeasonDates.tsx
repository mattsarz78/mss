import type { WeekInfo } from '#/graphQl.mjs';
import { WeekLink } from '#season/index.tsx';
import { DateTime } from 'luxon';
import React, { useMemo } from 'react';
import styles from './SeasonDates.module.css';

interface SeasonDatesProps {
  contents: WeekInfo[];
  sport: string;
  paramYear: string;
  hasBasketballPostseason: boolean;
}

const SeasonDates: React.FC<SeasonDatesProps> = ({ contents, sport, paramYear, hasBasketballPostseason }) => {
  // 1. HOOKS FIRST: Initialize memos right away so they always run in the same order
  const filteredContents = useMemo(() => {
    if (!contents) return [];
    return contents.filter((x) => !x.postseasonInd);
  }, [contents]);

  const postseasonContents = useMemo(() => {
    if (!contents) return [];
    return contents.filter((x) => x.postseasonInd);
  }, [contents]);

  // 2. GUARD CLAUSE: Safe to return early now that all hooks have registered
  if (!contents || contents.length === 0) return null;

  // 3. DATA DERIVATION: Safe to read properties now that contents is guaranteed to exist
  const lastContent = contents[contents.length - 1];

  // Reusable helper to format date ranges cleanly across templates
  const formatDateRangeText = (content: WeekInfo) => {
    const startDate = DateTime.fromISO(content.startDate, { zone: 'utc' });
    const endDate = DateTime.fromISO(content.endDate, { zone: 'utc' });
    const startText = startDate.toFormat('MMMM dd');
    const endText = endDate.toFormat('MMMM dd');
    const startIsoDate = startDate.toISODate() ?? content.startDate;
    const endIsoDate = endDate.toISODate() ?? content.endDate;

    return (
      <>
        Week {content.week.toString()} - <time dateTime={startIsoDate}>{startText}</time> to{' '}
        <time dateTime={endIsoDate}>{endText}</time>
      </>
    );
  };

  const getLinkText = (content: WeekInfo) => {
    if (lastContent.week !== content.week) {
      return formatDateRangeText(content);
    }
    return 'Bowl Games';
  };

  const getPostseasonLinkText = (content: WeekInfo) => {
    if (content.postseasonInd === 'N') {
      return 'NCAA Tournament';
    } else if (content.postseasonInd === 'I') {
      return 'NIT';
    }
    return 'Other Postseason Tournaments';
  };

  if (sport === 'football') {
    return (
      <nav aria-label="Football schedule weeks">
        <ul className={styles.list}>
          {contents.map((content) => (
            <WeekLink
              key={`${content.week}-${content.startDate}`}
              year={paramYear}
              sport={sport}
              content={content}
              linkText={getLinkText(content)}
            />
          ))}
        </ul>
      </nav>
    );
  }

  if (sport === 'basketball' && hasBasketballPostseason) {
    return (
      <nav aria-label="Basketball schedule weeks">
        <ul className={styles.list}>
          {filteredContents.map((content) => (
            <WeekLink
              key={`${content.week}-${content.startDate}`}
              sport={sport}
              content={content}
              year={paramYear}
              linkText={formatDateRangeText(content)}
            />
          ))}

          {postseasonContents.length > 0 &&
            postseasonContents.map((content, index) => (
              <WeekLink
                key={`${content.week}-${content.startDate}`}
                sport={sport}
                year={paramYear}
                content={content}
                linkText={getPostseasonLinkText(content)}
                className={[
                  index === 0 ? styles.postseasonStart : '',
                  index === postseasonContents.length - 1 ? styles.postseasonEnd : ''
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            ))}
        </ul>
      </nav>
    );
  }

  return (
    <nav aria-label="Basketball schedule weeks">
      <ul className={styles.list}>
        {contents.map((content) => (
          <WeekLink
            key={`${content.week}-${content.startDate}`}
            sport={sport}
            year={paramYear}
            content={content}
            linkText={formatDateRangeText(content)}
          />
        ))}
      </ul>
    </nav>
  );
};

export default SeasonDates;

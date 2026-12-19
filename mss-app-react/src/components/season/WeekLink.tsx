import type { WeekInfo } from '#/graphQl.mjs';
import React from 'react';
import { Link } from 'react-router-dom';

interface WeekLinkProps {
  content: WeekInfo;
  sport: string;
  linkText: React.ReactNode;
  year: string;
  className?: string;
}

const WeekLink: React.FC<WeekLinkProps> = ({ content, sport, linkText, year, className }) => {
  return (
    <li className={className}>
      <Link to={`/schedule/${sport}/${year}/${content.week}`}>{linkText}</Link>
    </li>
  );
};

export default WeekLink;

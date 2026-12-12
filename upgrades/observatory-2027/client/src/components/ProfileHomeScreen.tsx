import { useEffect, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  UserRound,
  Orbit,
  UsersRound,
  History,
  Compass,
} from "lucide-react";
import type { UserProfileData } from "./NatalProfileBuilder";
import type { ChartResult } from "../../../server/astronomy";

const READING_VISITED_KEY = "fg:reading-visited";

type Props = {
  profile: UserProfileData | null;
  chart: ChartResult | null;
  calculating: boolean;
  onEditProfile: () => void;
  onCreateProfile?: () => void;
  onSwitchProfile?: () => void;
  onRefreshTransits?: () => void;
  savedProfiles?: UserProfileData[];
  onLoadProfile?: (profile: UserProfileData) => void;
};

export function ProfileHomeScreen({
  profile,
  calculating,
  onEditProfile,
  onCreateProfile,
}: Props) {
  const [hasVisitedReading, setHasVisitedReading] = useState(false);

  useEffect(() => {
    try {
      setHasVisitedReading(
        window.localStorage.getItem(READING_VISITED_KEY) === "1",
      );
    } catch {
      setHasVisitedReading(false);
    }
  }, []);

  function startProfile() {
    window.scrollTo({ top: 0 });
    onCreateProfile?.();
  }

  const cards = [
    ["Birth Chart", "Planets, houses and fixed stars at birth.", "/chart"],
    ["Current Energy", "Today’s sky against your birth chart.", "/energy"],
    ["Reading", "Your life story and the patterns behind it.", "/reading"],
    ["Horary", "Cast a chart for one specific question.", "/horary"],
  ] as const;

  return (
    <section className="atlas">
      <header className="atlas-hero">
        <div className="atlas-copy">
          <div className="atlas-kicker">
            <span aria-hidden="true">✦</span> The Absolute Observatory
          </div>
          <h1>
            {profile ? (
              <>
                Welcome back,
                <br />
                <em>{profile.name}</em>
              </>
            ) : (
              <>
                Your personal
                <br />
                <em>observatory</em>
              </>
            )}
          </h1>
          {profile ? (
            <p>
              {profile.date} ·{" "}
              {profile.birthTimeUnknown ? "Time unknown" : profile.time} ·{" "}
              {profile.location}
              {calculating && <span role="status"> · Updating chart…</span>}
            </p>
          ) : (
            <p>
              Map the sky at your birth and explore how today’s planets connect
              to your chart.
            </p>
          )}
          <div className="atlas-actions">
            {profile ? (
              <>
                <Link className="atlas-primary" href="/reading">
                  {hasVisitedReading
                    ? "Continue your reading"
                    : "View your reading"}{" "}
                  <ArrowRight size={17} />
                </Link>
                <button onClick={onEditProfile}>
                  <UserRound size={16} /> Edit profile
                </button>
              </>
            ) : (
              <>
                <button className="atlas-primary" onClick={startProfile}>
                  Create your birth profile <ArrowRight size={17} />
                </button>
                <Link href="/sky">
                  <Orbit size={17} /> Sky map
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
      <div className="atlas-heading">
        <h2>Explore the sky</h2>
        <span />
        <Link href="/explore">
          All tools <ArrowRight size={16} />
        </Link>
      </div>
      <div className="atlas-grid">
        {cards.map(([title, description, href], i) => {
          const setup = !profile && href !== "/horary";
          const body = (
            <>
              <img
                src={`/observatory/lens-${i}.webp`}
                alt=""
                width="540"
                height="304"
              />
              <span className="atlas-label">
                {title}
                <ArrowUpRight size={18} />
              </span>
              <span className="atlas-description">{description}</span>
            </>
          );
          return setup ? (
            <button
              key={href}
              aria-label={`Create profile for ${title}`}
              onClick={startProfile}
            >
              {body}
            </button>
          ) : (
            <Link key={href} href={href}>
              {body}
            </Link>
          );
        })}
      </div>
      <nav className="atlas-links" aria-label="Quick access">
        <Link href="/profiles">
          <UsersRound />
          Saved profiles
        </Link>
        <Link href="/history">
          <History />
          History
        </Link>
        <Link href="/synastry">
          <Orbit />
          Synastry
        </Link>
        <Link href="/transit-sky">
          <Compass />
          Transit sky
        </Link>
      </nav>
    </section>
  );
}

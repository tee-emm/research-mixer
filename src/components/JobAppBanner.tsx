import { ME } from "../data/hireMe";

interface JobAppBannerProps {
  onWhyHireMe: () => void;
}

/** A small, obvious banner: this app is a job application for Learners. */
export function JobAppBanner({ onWhyHireMe }: JobAppBannerProps) {
  return (
    <div className="jobapp" role="note">
      <span className="jobapp__chip">Job application</span>
      <span className="jobapp__text">
        A vibe-coded audition for{" "}
        <a href={ME.learners} target="_blank" rel="noopener noreferrer">
          Learners
        </a>{" "}
        — by{" "}
        <a href={ME.site} target="_blank" rel="noopener noreferrer">
          {ME.name}
        </a>
        .
      </span>
      <button type="button" className="jobapp__link" onClick={onWhyHireMe}>
        psst — why hire me? →
      </button>
    </div>
  );
}

import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Review.css";

export type ReviewType = "review" | "scale";

export interface Rating {
  label: string;
  score: number;
}

export interface ReviewProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Review type */
  type?: ReviewType;
  /** Avatar (review variant) */
  avatar?: ReactNode;
  /** Reviewer name (review variant) */
  name?: string;
  /** Review date (review variant) */
  date?: string;
  /** Review comment (review variant) */
  comment?: string;
  /** Ratings list (scale variant) */
  ratings?: Rating[];
  children?: ReactNode;
}

export const Review = forwardRef<HTMLDivElement, ReviewProps>(function Review(
  { type = "review", avatar, name, date, comment, ratings = [], className, children, ...rest },
  ref,
) {
  const classes = ["ds-review", `ds-review--${type}`, className].filter(Boolean).join(" ");

  if (type === "scale") {
    return (
      <div ref={ref} className={classes} data-testid="ds-review" {...rest}>
        {ratings.map((rating, index) => (
          <div key={index} className="ds-review__rating">
            <span className="ds-review__rating-label">{rating.label}</span>
            <div className="ds-review__rating-bar">
              <div className="ds-review__rating-track">
                <div
                  className="ds-review__rating-fill"
                  style={{ width: `${(rating.score / 5) * 100}%` }}
                />
              </div>
              <span className="ds-review__rating-score">{rating.score.toFixed(1)}</span>
            </div>
          </div>
        ))}
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={classes} data-testid="ds-review" {...rest}>
      {avatar && <div className="ds-review__avatar">{avatar}</div>}
      <div className="ds-review__content">
        <div className="ds-review__header">
          {name && <span className="ds-review__name">{name}</span>}
          {date && <span className="ds-review__date">{date}</span>}
        </div>
        {comment && <p className="ds-review__comment">{comment}</p>}
      </div>
      {children}
    </div>
  );
});

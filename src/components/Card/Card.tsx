import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export type CardType = "default" | "sleep" | "reservation" | "confirmation" | "discount" | "map";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Card type */
  type?: CardType;
  /** Image URL */
  image?: string;
  /** Location title */
  title?: string;
  /** Subtitle (e.g., park name) */
  subtitle?: string;
  /** Date range */
  dates?: string;
  /** Price text (e.g., "$289") */
  price?: string;
  /** Original price for strikethrough (e.g., "$500") */
  originalPrice?: string;
  /** Total price text (e.g., "$120 total") */
  totalPrice?: string;
  /** Price unit (e.g., "night") */
  priceUnit?: string;
  /** Star rating */
  rating?: number;
  /** Review count (e.g., "337 reviews") */
  reviews?: string;
  /** Bed info (e.g., "2 single beds") */
  beds?: string;
  /** Host name */
  host?: string;
  /** Favorite state */
  favorite?: boolean;
  /** Favorite click callback */
  onFavorite?: () => void;
  children?: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { type = "default", className, image, title, subtitle, dates, price, originalPrice, totalPrice, priceUnit, rating, reviews, beds, host, favorite = false, onFavorite, children, ...rest },
  ref,
) {
  const classes = ["ds-card", `ds-card--${type}`, className].filter(Boolean).join(" ");

  const renderHeart = () => (
    <button
      type="button"
      className="ds-card__favorite"
      onClick={onFavorite}
      aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={favorite}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z"
          fill={favorite ? "currentColor" : "rgba(0,0,0,0.3)"}
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );

  const renderStar = () => (
    <svg className="ds-card__star" viewBox="0 0 13.9913 13.3556" aria-hidden>
      <path
        d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z"
        fill="currentColor"
      />
    </svg>
  );

  const renderEllipses = () => (
    <div className="ds-card__ellipses">
      <svg width="49" height="6" viewBox="0 0 49 6" fill="none" aria-hidden>
        <circle cx="3" cy="3" r="3" fill="white" />
        <circle cx="24.5" cy="3" r="3" fill="white" fillOpacity="0.5" />
        <circle cx="46" cy="3" r="3" fill="white" fillOpacity="0.5" />
      </svg>
    </div>
  );

  if (type === "sleep") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__image">
          {image && <img src={image} alt="" />}
        </div>
        {renderHeart()}
        <div className="ds-card__content">
          <div className="ds-card__info">
            {title && <p className="ds-card__title">{title}</p>}
            {beds && <p className="ds-card__subtitle">{beds}</p>}
            {dates && <p className="ds-card__dates">{dates}</p>}
          </div>
          {price && (
            <div className="ds-card__price">
              <strong>{price}</strong>
              {priceUnit && ` ${priceUnit}`}
            </div>
          )}
        </div>
        {rating !== undefined && (
          <div className="ds-card__rating">
            {renderStar()}
            <span>{rating}</span>
          </div>
        )}
        {renderEllipses()}
        {children}
      </div>
    );
  }

  if (type === "reservation") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__image ds-card__image--gradient">
          {image && <img src={image} alt="" />}
        </div>
        {renderHeart()}
        <div className="ds-card__content">
          <div className="ds-card__info">
            {title && <p className="ds-card__title">{title}</p>}
            {dates && <p className="ds-card__dates">{dates}</p>}
          </div>
          <div className="ds-card__price-breakdown">
            {originalPrice && (
              <div className="ds-card__price-row">
                <span className="ds-card__price-original">{originalPrice}</span>
                <span className="ds-card__price-label">× 5 nights</span>
                <span className="ds-card__price-value">{price}</span>
              </div>
            )}
            {totalPrice && (
              <div className="ds-card__price-row ds-card__price-row--total">
                <span className="ds-card__price-label">Total</span>
                <span className="ds-card__price-value">{totalPrice}</span>
              </div>
            )}
          </div>
          {rating !== undefined && (
            <div className="ds-card__rating-row">
              {renderStar()}
              <span>{rating}</span>
              {reviews && <span className="ds-card__reviews">{reviews}</span>}
            </div>
          )}
        </div>
        {children}
      </div>
    );
  }

  if (type === "confirmation") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__image">
          {image && <img src={image} alt="" />}
        </div>
        {renderHeart()}
        <div className="ds-card__content">
          <div className="ds-card__info">
            {title && <p className="ds-card__title">{title}</p>}
            {host && <p className="ds-card__host">Hosted by {host}</p>}
            {dates && <p className="ds-card__dates">{dates}</p>}
          </div>
          {price && (
            <div className="ds-card__price">
              <strong>{price}</strong>
              {priceUnit && ` ${priceUnit}`}
            </div>
          )}
        </div>
        {rating !== undefined && (
          <div className="ds-card__rating">
            {renderStar()}
            <span>{rating}</span>
            {reviews && <span className="ds-card__reviews">{reviews}</span>}
          </div>
        )}
        {children}
      </div>
    );
  }

  if (type === "discount") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__image">
          {image && <img src={image} alt="" />}
        </div>
        {renderHeart()}
        <div className="ds-card__badge">Discount</div>
        <div className="ds-card__content">
          <div className="ds-card__info">
            {title && <p className="ds-card__title">{title}</p>}
            {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}
            {dates && <p className="ds-card__dates">{dates}</p>}
          </div>
          <div className="ds-card__price">
            {originalPrice && <span className="ds-card__price-original">{originalPrice}</span>}
            {price && <strong>{price}</strong>}
            {totalPrice && <span className="ds-card__price-total">{totalPrice}</span>}
          </div>
        </div>
        {rating !== undefined && (
          <div className="ds-card__rating">
            {renderStar()}
            <span>{rating}</span>
            {reviews && <span className="ds-card__reviews">{reviews}</span>}
          </div>
        )}
        {renderEllipses()}
        {children}
      </div>
    );
  }

  if (type === "map") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__image ds-card__image--map">
          {image && <img src={image} alt="" />}
        </div>
        {renderHeart()}
        <div className="ds-card__content">
          <div className="ds-card__info">
            {title && <p className="ds-card__title">{title}</p>}
            {dates && <p className="ds-card__dates">{dates}</p>}
          </div>
          {price && (
            <div className="ds-card__price">
              <strong>{price}</strong>
              {priceUnit && ` ${priceUnit}`}
            </div>
          )}
        </div>
        {rating !== undefined && (
          <div className="ds-card__rating">
            {renderStar()}
            <span>{rating}</span>
          </div>
        )}
        {children}
      </div>
    );
  }

  // Default card (original implementation)
  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      <div className="ds-card__image">
        {image && <img src={image} alt="" />}
      </div>
      {renderHeart()}
      <div className="ds-card__content">
        <div className="ds-card__info">
          {title && <p className="ds-card__title">{title}</p>}
          {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}
          {dates && <p className="ds-card__dates">{dates}</p>}
        </div>
        {price && (
          <div className="ds-card__price">
            <strong>{price}</strong>
            {priceUnit && ` ${priceUnit}`}
          </div>
        )}
      </div>
      {rating !== undefined && (
        <div className="ds-card__rating">
          {renderStar()}
          <span>{rating}</span>
        </div>
      )}
      {renderEllipses()}
      {children}
    </div>
  );
});

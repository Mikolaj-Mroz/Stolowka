"use client";

import type { CSSProperties } from "react";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@bruceblay/materia-ui";
import { Rope } from "@/components/ranking/Rope";
import { Review } from "@/types";

const MAX_STARS = 5;

/** materia-ui defaults to 32px inside a Window; keep rows compact but readable. */
const rowStyle = {
  "--mako-font-size": "18px",
  "--mako-line-height": "1.25",
} as CSSProperties;

interface Props {
  review: Review;
  position?: number;
}

export function RankingRow({ review, position }: Props) {
  const stars = Math.min(MAX_STARS, Math.max(0, Math.round(review.stars)));
  const comment = review.comment?.trim();
  const rope = position === 1 ? "long" : "short";

  return (
    <div className="tavern-ranking-item flex flex-col">
      <div className="flex justify-between px-10" aria-hidden="true">
        <Rope variant={rope} />
        <Rope variant={rope} />
      </div>

      <Card compact className="tavern-ranking-row" style={rowStyle}>
        <CardHeader>
          <div className="flex items-center gap-2">
            {position !== undefined && (
              <Badge variant="yellow">{position}</Badge>
            )}
            <CardTitle>{review.author}</CardTitle>
          </div>

          <span
            className="mako-stars"
            role="img"
            aria-label={`${stars} out of ${MAX_STARS} stars`}
          >
            {Array.from({ length: MAX_STARS }, (_, i) => (
              <span
                key={i}
                aria-hidden="true"
                className={i < stars ? undefined : "mako-star--empty"}
              >
                ★
              </span>
            ))}
          </span>
        </CardHeader>

        <CardContent>
          <p className="mako-card-description">{comment ? comment : "No comment."}</p>

          {review.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {review.tags.map((tag) => (
                <Badge key={tag} variant="cyan">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

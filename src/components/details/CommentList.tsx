import { Review } from "@/types";

interface Props {
  reviews: Review[];
}

export function CommentList({ reviews }: Props) {
  // TODO: review list — nickname, stars, tags, comment
  return <div className="tavern-reviews-list" />;
}

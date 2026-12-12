import { Ocena } from "@/types";

interface Props {
  opinie: Ocena[];
}

export function CommentList({ opinie }: Props) {
  // TODO: lista opinii — nick, gwiazdki, tagi, komentarz
  return <div className="tawerna-opinie-lista" />;
}

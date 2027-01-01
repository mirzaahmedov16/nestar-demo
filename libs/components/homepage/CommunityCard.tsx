import Link from "next/link";
import { Box } from "@mui/material";

export interface CommunityArticle {
  id: number;
  title: string;
  image: string;
  date: string;
}

interface CommunityCardProps {
  vertical: boolean;
  article: CommunityArticle;
  index: number;
}

const CommunityCard = ({ vertical, article, index }: CommunityCardProps) => {
  if (vertical) {
    return (
      <Link href={"/community"}>
        <Box component={"div"} className={"vertical-card"}>
          <div
            className={"community-img"}
            style={{ backgroundImage: `url(${article.image})` }}
          >
            <div>{index + 1}</div>
          </div>
          <strong>{article.title}</strong>
          <span>Free Board</span>
        </Box>
      </Link>
    );
  }

  return (
    <Link href={"/community"}>
      <Box component={"div"} className={"horizontal-card"}>
        <img src={article.image} alt="" />
        <div>
          <strong>{article.title}</strong>
          <span>{article.date}</span>
        </div>
      </Box>
    </Link>
  );
};

export default CommunityCard;

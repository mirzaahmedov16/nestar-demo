import { useState } from "react";
import Link from "next/link";
import { Stack, Typography } from "@mui/material";
import CommunityCard, { CommunityArticle } from "./CommunityCard";

const CommunityBoards = () => {
  const [newsArticles, setNewsArticles] = useState<CommunityArticle[]>([
    { id: 1, title: "City Living", image: "/img/banner/cities/SEOUL.webp", date: "01.12.26" },
    { id: 2, title: "Sea View", image: "/img/banner/cities/BUSAN.webp", date: "05.12.26" },
    { id: 3, title: "New Homes", image: "/img/banner/types/house.webp", date: "09.12.26" },
    { id: 4, title: "Market News", image: "/img/event.svg", date: "14.12.26" },
    { id: 5, title: "Villa Trends", image: "/img/banner/types/villa.webp", date: "20.12.26" },
    { id: 6, title: "Island Life", image: "/img/banner/cities/JEJU.webp", date: "27.12.26" },
  ]);
  const [freeArticles, setFreeArticles] = useState<CommunityArticle[]>([
    { id: 1, title: "My first apartment", image: "/img/banner/types/apartment.webp", date: "03.12.26" },
    { id: 2, title: "Moving to Incheon", image: "/img/banner/cities/INCHEON.webp", date: "15.12.26" },
    { id: 3, title: "Weekend in Daegu", image: "/img/banner/cities/DAEGU.webp", date: "28.12.26" },
  ]);

  return (
    <Stack className={"community-board"}>
      <Stack className={"container"}>
        <Stack>
          <Typography variant={"h1"}>COMMUNITY BOARD HIGHLIGHTS</Typography>
        </Stack>
        <Stack className={"community-main"}>
          <Stack className={"community-left"}>
            <Stack className={"content-top"}>
              <Link href={"/community"}>
                <span>News</span>
              </Link>
              <img src="/img/icons/arrowBig.svg" alt="" />
            </Stack>
            <Stack className={"card-wrap"}>
              {newsArticles.map((article, index) => (
                <CommunityCard vertical={true} article={article} index={index} key={article.id} />
              ))}
            </Stack>
          </Stack>
          <Stack className={"community-right"}>
            <Stack className={"content-top"}>
              <Link href={"/community"}>
                <span>Free</span>
              </Link>
              <img src="/img/icons/arrowBig.svg" alt="" />
            </Stack>
            <Stack className={"card-wrap vertical"}>
              {freeArticles.map((article, index) => (
                <CommunityCard vertical={false} article={article} index={index} key={article.id} />
              ))}
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default CommunityBoards;

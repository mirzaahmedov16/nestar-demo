import withLayoutMain from "@/libs/components/layout/LayoutHome";
import TrendProperties from "@/libs/components/homepage/TrendProperties";
import PopularProperties from "@/libs/components/homepage/PopularProperties";
import Advertisement from "@/libs/components/homepage/Advertisement";
import TopProperties from "@/libs/components/homepage/TopProperties";
import TopAgents from "@/libs/components/homepage/TopAgents";
import Events from "@/libs/components/homepage/Events";
import CommunityBoards from "@/libs/components/homepage/CommunityBoards";
import { Stack } from "@mui/material";
import { NextPage } from "next";

const Home: NextPage = () => {
  return (
    <Stack className={"home-page"}>
      <TrendProperties />
      <PopularProperties />
      <Advertisement />
      <TopProperties />
      <TopAgents />
      <Events />
      <CommunityBoards />
    </Stack>
  );
};

export default withLayoutMain(Home);

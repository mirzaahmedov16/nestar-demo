import Events from "@/libs/components/homepage/Events";
import withLayoutMain from "@/libs/components/layout/LayoutHome";
import { Box, Stack } from "@mui/material";
import { NextPage } from "next";

const Home: NextPage = () => {
  return (
    <Stack className={"home-page"}>
      <Stack className={"trend-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <Box component={"div"} className={"left"}>
              <span>Trend Properties</span>
              <p>Trend is based on likes</p>
            </Box>
          </Stack>
        </Stack>
      </Stack>
      <Stack className={"popular-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <Box component={"div"} className={"left"}>
              <span>Popular Properties</span>
              <p>Popularity is based on views</p>
            </Box>
          </Stack>
        </Stack>
      </Stack>
      <Stack className={"top-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <Box component={"div"} className={"left"}>
              <span>Top Properties</span>
              <p>Check out our Top Properties</p>
            </Box>
          </Stack>
        </Stack>
      </Stack>
      <Stack className={"top-agents"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <Box component={"div"} className={"left"}>
              <span>Top Agents</span>
              <p>Our Top Agents always ready to serve you</p>
            </Box>
          </Stack>
        </Stack>
      </Stack>
      <Events />
    </Stack>
  );
};

export default withLayoutMain(Home);

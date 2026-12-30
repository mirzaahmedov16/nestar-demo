import withLayoutMain from "@/libs/components/layout/LayoutHome";
import { Box, Container, Stack } from "@mui/material";
import { NextPage } from "next";

const Home: NextPage = () => {
  return (
    <>
      <Container>
        <Stack flexDirection={"column"}>
          <Box>P Properties</Box>
          <Box>T Agents</Box>
          <Box>T Properties</Box>
          <Box>Events</Box>
        </Stack>
      </Container>
    </>
  );
}

export default withLayoutMain(Home);
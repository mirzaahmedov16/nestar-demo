import type { NextPage } from "next";
import Head from "next/head";
import { Box, Stack } from "@mui/material";
import Top from "../Top";
import Footer from "../Footer";
import HeaderFilter from "../homepage/HeaderFilter";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function withLayoutHome<P extends object>(Page: NextPage<P>): NextPage<P> {
  const PageWithLayout: NextPage<P> = (props) => (
    <>
      <Head>
        <title>Nestar</title>
      </Head>
      <Stack id="pc-wrap">
        <Stack id={"top"}>
          <Top />
        </Stack>

        <Stack className={"header-main"}>
          {/* Reserved for FiberContainer (3D banner) */}
          <Box component={"div"} sx={{ mt: "100px", width: "100%", height: "512px" }} />
          <Stack className={"container"}>
            <HeaderFilter />
          </Stack>
        </Stack>

        <Stack id={"main"}>
          <Page {...props} />
        </Stack>

        <Stack id={"footer"}>
          <Footer />
        </Stack>
      </Stack>
    </>
  );

  return PageWithLayout;
}

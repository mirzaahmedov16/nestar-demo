import { useMemo } from "react";
import type { NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import { Stack } from "@mui/material";
import Top from "../Top";
import Footer from "../Footer";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

export default function withLayoutBasic<P extends object>(Page: NextPage<P>): NextPage<P> {
  const PageWithLayout: NextPage<P> = (props) => {
    const router = useRouter();
    const device = useDeviceDetect();

    const memoizedValues = useMemo(() => {
      let title = "",
        desc = "",
        bgImage = "",
        authHeader = false;

      switch (router.pathname) {
        case "/property":
          title = "Property Search";
          desc = "We are glad to see you again!";
          bgImage = "/img/banner/properties.png";
          break;
        case "/property/detail":
          title = "Property Detail";
          desc = "Home / For Rent";
          bgImage = "/img/banner/properties.png";
          break;
        case "/agent":
          title = "Agents";
          desc = "Home / For Rent";
          bgImage = "/img/banner/agents.webp";
          break;
        case "/agent/detail":
          title = "Agent Page";
          desc = "Home / For Rent";
          bgImage = "/img/banner/header2.svg";
          break;
        case "/mypage":
          title = "My Page";
          desc = "Home / For Rent";
          bgImage = "/img/banner/header1.svg";
          break;
        case "/community":
          title = "Community";
          desc = "Home / For Rent";
          bgImage = "/img/banner/header2.svg";
          break;
        case "/community/detail":
          title = "Community Detail";
          desc = "Home / For Rent";
          bgImage = "/img/banner/header2.svg";
          break;
        case "/cs":
          title = "CS";
          desc = "We are glad to see you again!";
          bgImage = "/img/banner/header2.svg";
          break;
        case "/account/join":
          title = "Login/Signup";
          desc = "Authentication Process";
          bgImage = "/img/banner/header2.svg";
          authHeader = true;
          break;
        case "/member":
          title = "Member Page";
          desc = "Home / For Rent";
          bgImage = "/img/banner/header1.svg";
          break;
        default:
          break;
      }

      return { title, desc, bgImage, authHeader };
    }, [router.pathname]);

    if (device === "mobile") {
      return (
        <>
          <Head>
            <title>Nestar</title>
          </Head>
          <Stack id="mobile-wrap">
            <Stack id={"top"}>
              <Top />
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
    }

    return (
      <>
        <Head>
          <title>Nestar</title>
        </Head>
        <Stack id="pc-wrap">
          <Stack id={"top"}>
            <Top />
          </Stack>

          <Stack
            className={`header-basic ${memoizedValues.authHeader ? "auth" : ""}`}
            style={{
              backgroundImage: memoizedValues.bgImage
                ? `url(${memoizedValues.bgImage})`
                : undefined,
              backgroundSize: "cover",
              boxShadow: "inset 10px 40px 150px 40px rgb(24 22 36)",
            }}
          >
            <Stack className={"container"}>
              <strong>{memoizedValues.title}</strong>
              <span>{memoizedValues.desc}</span>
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
  };

  return PageWithLayout;
}

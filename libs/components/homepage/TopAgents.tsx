import { useState } from "react";
import Link from "next/link";
import { Stack, Box } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper";
import TopAgentCard from "./TopAgentCard";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const TopAgents = () => {
  const device = useDeviceDetect();
  const [topAgents, setTopAgents] = useState<number[]>([1, 2, 3, 4, 5, 6, 7]);

  if (device === "mobile") {
    return (
      <Stack className={"top-agents"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <span>Top Agents</span>
          </Stack>
          <Stack className={"wrapper"}>
            <Swiper
              className={"top-agents-swiper"}
              slidesPerView={"auto"}
              centeredSlides={true}
              spaceBetween={29}
            >
              {topAgents.map((agent) => (
                <SwiperSlide key={agent} className={"top-agents-slide"}>
                  <TopAgentCard />
                </SwiperSlide>
              ))}
            </Swiper>
          </Stack>
        </Stack>
      </Stack>
    );
  }

  return (
    <Stack className={"top-agents"}>
      <Stack className={"container"}>
        <Stack className={"info-box"}>
          <Box component={"div"} className={"left"}>
            <span>Top Agents</span>
            <p>Our Top Agents always ready to serve you</p>
          </Box>
          <Box component={"div"} className={"right"}>
            <div className={"more-box"}>
              <Link href={"/agent"}>
                <span>See All Agents</span>
              </Link>
              <img src="/img/icons/rightup.svg" alt="" />
            </div>
          </Box>
        </Stack>
        <Stack className={"wrapper"}>
          <Box component={"div"} className={"switch-btn swiper-agents-prev"}>
            <ArrowBackIosNewIcon />
          </Box>
          <Box component={"div"} className={"card-wrapper"}>
            <Swiper
              className={"top-agents-swiper"}
              slidesPerView={"auto"}
              spaceBetween={29}
              modules={[Navigation]}
              navigation={{
                nextEl: ".swiper-agents-next",
                prevEl: ".swiper-agents-prev",
              }}
            >
              {topAgents.map((agent) => (
                <SwiperSlide key={agent} className={"top-agents-slide"}>
                  <TopAgentCard />
                </SwiperSlide>
              ))}
            </Swiper>
          </Box>
          <Box component={"div"} className={"switch-btn swiper-agents-next"}>
            <ArrowBackIosNewIcon />
          </Box>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default TopAgents;

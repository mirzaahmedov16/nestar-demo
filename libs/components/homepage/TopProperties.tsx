import { useState } from "react";
import { Stack, Box } from "@mui/material";
import WestIcon from "@mui/icons-material/West";
import EastIcon from "@mui/icons-material/East";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper";
import TopPropertyCard from "./TopPropertyCard";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const TopProperties = () => {
  const device = useDeviceDetect();
  const [topProperties, setTopProperties] = useState<number[]>([1, 2, 3, 4, 5, 6, 7]);

  if (device === "mobile") {
    return (
      <Stack className={"top-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <span>Top Properties</span>
          </Stack>
          <Stack className={"card-box"}>
            <Swiper
              className={"top-property-swiper"}
              slidesPerView={"auto"}
              centeredSlides={true}
              spaceBetween={15}
            >
              {topProperties.map((property) => (
                <SwiperSlide key={property} className={"top-property-slide"}>
                  <TopPropertyCard />
                </SwiperSlide>
              ))}
            </Swiper>
          </Stack>
        </Stack>
      </Stack>
    );
  }

  return (
    <Stack className={"top-properties"}>
      <Stack className={"container"}>
        <Stack className={"info-box"}>
          <Box component={"div"} className={"left"}>
            <span>Top Properties</span>
            <p>Check out our Top Properties</p>
          </Box>
          <Box component={"div"} className={"right"}>
            <div className={"pagination-box"}>
              <WestIcon className={"swiper-top-prev"} />
              <div className={"swiper-top-pagination"}></div>
              <EastIcon className={"swiper-top-next"} />
            </div>
          </Box>
        </Stack>
        <Stack className={"card-box"}>
          <Swiper
            className={"top-property-swiper"}
            slidesPerView={"auto"}
            spaceBetween={15}
            modules={[Navigation, Pagination]}
            navigation={{
              nextEl: ".swiper-top-next",
              prevEl: ".swiper-top-prev",
            }}
            pagination={{
              el: ".swiper-top-pagination",
            }}
          >
            {topProperties.map((property) => (
              <SwiperSlide key={property} className={"top-property-slide"}>
                <TopPropertyCard />
              </SwiperSlide>
            ))}
          </Swiper>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default TopProperties;

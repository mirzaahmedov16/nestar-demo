import { useState } from "react";
import { Stack, Box } from "@mui/material";
import WestIcon from "@mui/icons-material/West";
import EastIcon from "@mui/icons-material/East";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper";
import TrendPropertyCard from "./TrendPropertyCard";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const TrendProperties = () => {
  const device = useDeviceDetect();
  const [trendProperties, setTrendProperties] = useState<number[]>([1, 2, 3, 4, 5, 6, 7]);

  if (device === "mobile") {
    return (
      <Stack className={"trend-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <span>Trend Properties</span>
          </Stack>
          <Stack className={"card-box"}>
            <Swiper
              className={"trend-property-swiper"}
              slidesPerView={"auto"}
              centeredSlides={true}
              spaceBetween={15}
            >
              {trendProperties.map((property) => (
                <SwiperSlide key={property} className={"trend-property-slide"}>
                  <TrendPropertyCard />
                </SwiperSlide>
              ))}
            </Swiper>
          </Stack>
        </Stack>
      </Stack>
    );
  }

  return (
    <Stack className={"trend-properties"}>
      <Stack className={"container"}>
        <Stack className={"info-box"}>
          <Box component={"div"} className={"left"}>
            <span>Trend Properties</span>
            <p>Trend is based on likes</p>
          </Box>
          <Box component={"div"} className={"right"}>
            <div className={"pagination-box"}>
              <WestIcon className={"swiper-trend-prev"} />
              <div className={"swiper-trend-pagination"}></div>
              <EastIcon className={"swiper-trend-next"} />
            </div>
          </Box>
        </Stack>
        <Stack className={"card-box"}>
          {trendProperties.length === 0 ? (
            <Box component={"div"} className={"empty-list"}>
              Trends Empty
            </Box>
          ) : (
            <Swiper
              className={"trend-property-swiper"}
              slidesPerView={"auto"}
              spaceBetween={15}
              modules={[Navigation, Pagination]}
              navigation={{
                nextEl: ".swiper-trend-next",
                prevEl: ".swiper-trend-prev",
              }}
              pagination={{
                el: ".swiper-trend-pagination",
              }}
            >
              {trendProperties.map((property) => (
                <SwiperSlide key={property} className={"trend-property-slide"}>
                  <TrendPropertyCard />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </Stack>
      </Stack>
    </Stack>
  );
};

export default TrendProperties;

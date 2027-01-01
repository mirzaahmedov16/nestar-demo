import { useEffect, useRef, useState } from "react";
import { Box, Stack } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const propertyLocations = [
  "SEOUL",
  "BUSAN",
  "INCHEON",
  "DAEGU",
  "GYEONGJU",
  "GWANGJU",
  "CHONJU",
  "DAEJON",
  "JEJU",
];
const propertyTypes = ["APARTMENT", "VILLA", "HOUSE"];
const propertyRooms = [1, 2, 3, 4, 5];

type FilterMenu = "location" | "type" | "rooms";

const HeaderFilter = () => {
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const [openMenu, setOpenMenu] = useState<FilterMenu | null>(null);
  const [location, setLocation] = useState<string | null>(null);
  const [type, setType] = useState<string | null>(null);
  const [rooms, setRooms] = useState<number | null>(null);

  /** LIFECYCLES **/
  useEffect(() => {
    const clickHandler = (event: MouseEvent) => {
      if (!searchBoxRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", clickHandler);
    return () => document.removeEventListener("mousedown", clickHandler);
  }, []);

  /** HANDLERS **/
  const toggleMenuHandler = (menu: FilterMenu) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const locationSelectHandler = (value: string) => {
    setLocation(value);
    setOpenMenu("type");
  };

  const typeSelectHandler = (value: string) => {
    setType(value);
    setOpenMenu("rooms");
  };

  const roomsSelectHandler = (value: number) => {
    setRooms(value);
    setOpenMenu(null);
  };

  return (
    <Stack className={"search-box"} ref={searchBoxRef}>
      <Stack className={"select-box"}>
        <Box
          component={"div"}
          className={`box ${openMenu === "location" ? "on" : ""}`}
          onClick={() => toggleMenuHandler("location")}
        >
          <span>{location ?? "Location"}</span>
          <ExpandMoreIcon />
        </Box>
        <Box
          component={"div"}
          className={`box ${openMenu === "type" ? "on" : ""}`}
          onClick={() => toggleMenuHandler("type")}
        >
          <span>{type ?? "Property type"}</span>
          <ExpandMoreIcon />
        </Box>
        <Box
          component={"div"}
          className={`box ${openMenu === "rooms" ? "on" : ""}`}
          onClick={() => toggleMenuHandler("rooms")}
        >
          <span>{rooms ? `${rooms} room${rooms > 1 ? "s" : ""}` : "Rooms"}</span>
          <ExpandMoreIcon />
        </Box>
      </Stack>
      <Stack className={"search-box-other"}>
        <Box component={"div"} className={"advanced-filter"}>
          <img src="/img/icons/tune.svg" alt="" />
          <span>Advanced</span>
        </Box>
        <Box component={"div"} className={"search-btn"}>
          <img src="/img/icons/search_white.svg" alt="" />
        </Box>
      </Stack>

      {/* MENU */}
      <div className={`filter-location ${openMenu === "location" ? "on" : ""}`}>
        {propertyLocations.map((value) => (
          <div onClick={() => locationSelectHandler(value)} key={value}>
            <img src={`/img/banner/cities/${value}.webp`} alt="" />
            <span>{value}</span>
          </div>
        ))}
      </div>

      <div className={`filter-type ${openMenu === "type" ? "on" : ""}`}>
        {propertyTypes.map((value) => (
          <div
            style={{
              backgroundImage: `url(/img/banner/types/${value.toLowerCase()}.webp)`,
            }}
            onClick={() => typeSelectHandler(value)}
            key={value}
          >
            <span>{value}</span>
          </div>
        ))}
      </div>

      <div className={`filter-rooms ${openMenu === "rooms" ? "on" : ""}`}>
        {propertyRooms.map((value) => (
          <span onClick={() => roomsSelectHandler(value)} key={value}>
            {value} room{value > 1 ? "s" : ""}
          </span>
        ))}
      </div>
    </Stack>
  );
};

export default HeaderFilter;

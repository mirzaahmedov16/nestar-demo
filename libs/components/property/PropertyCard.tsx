import Link from "next/link";
import { Box, IconButton, Stack, Typography } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";

const PropertyCard = () => {
  return (
    <Stack className={"card-config"}>
      <Stack className={"top"}>
        <Link href={"/property/detail"}>
          <img src="/img/banner/header1.svg" alt="" />
        </Link>
        <Box component={"div"} className={"top-badge"}>
          <img src="/img/icons/electricity.svg" alt="" />
          <Typography>TOP</Typography>
        </Box>
        <Box component={"div"} className={"price-box"}>
          <Typography>$250000</Typography>
        </Box>
      </Stack>
      <Stack className={"bottom"}>
        <Stack className={"name-address"}>
          <Stack className={"name"}>
            <Link href={"/property/detail"}>
              <Typography>Kingstone Apartments</Typography>
            </Link>
          </Stack>
          <Stack className={"address"}>
            <Typography>Busan, City Center 200 - 5</Typography>
          </Stack>
        </Stack>
        <Stack className={"options"}>
          <Stack className={"option"}>
            <img src="/img/icons/bed.svg" alt="" />
            <Typography>2 bed</Typography>
          </Stack>
          <Stack className={"option"}>
            <img src="/img/icons/room.svg" alt="" />
            <Typography>7 room</Typography>
          </Stack>
          <Stack className={"option"}>
            <img src="/img/icons/expand.svg" alt="" />
            <Typography>170 m2</Typography>
          </Stack>
        </Stack>
        <Stack className={"divider"}></Stack>
        <Stack className={"type-buttons"}>
          <Stack className={"type"}>
            <Typography sx={{ fontWeight: 500, fontSize: "13px" }}>Rent</Typography>
            <Typography sx={{ fontWeight: 500, fontSize: "13px" }} className={"disabled-type"}>
              Barter
            </Typography>
          </Stack>
          <Stack className={"buttons"}>
            <IconButton color={"default"}>
              <RemoveRedEyeIcon />
            </IconButton>
            <Typography className={"view-cnt"}>45</Typography>
            <IconButton color={"default"}>
              <FavoriteBorderIcon />
            </IconButton>
            <Typography className={"view-cnt"}>12</Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PropertyCard;

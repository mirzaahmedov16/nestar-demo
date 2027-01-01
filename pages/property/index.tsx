import { MouseEvent, useState } from "react";
import { NextPage } from "next";
import { Box, Button, Menu, MenuItem, Pagination, Stack, Typography } from "@mui/material";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import Filter from "@/libs/components/property/Filter";
import PropertyCard from "@/libs/components/property/PropertyCard";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const sortOptions = ["New", "Lowest Price", "Highest Price"];

const PropertyList: NextPage = () => {
  const device = useDeviceDetect();
  const [properties, setProperties] = useState<number[]>([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const [currentPage, setCurrentPage] = useState(1);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [filterSortName, setFilterSortName] = useState(sortOptions[0]);

  /** HANDLERS **/
  const sortingHandler = (name: string) => {
    setFilterSortName(name);
    setAnchorEl(null);
  };

  if (device === "mobile") {
    return <Stack>PROPERTIES MOBILE</Stack>;
  }

  return (
    <div id="property-list-page" style={{ position: "relative" }}>
      <div className={"container"}>
        <Box component={"div"} className={"right"}>
          <span>Sort by</span>
          <div>
            <Button
              onClick={(e: MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget)}
              endIcon={<KeyboardArrowDownRoundedIcon />}
            >
              {filterSortName}
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              sx={{ paddingTop: "5px" }}
            >
              {sortOptions.map((name) => (
                <MenuItem
                  key={name}
                  onClick={() => sortingHandler(name)}
                  disableRipple
                  sx={{ boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px" }}
                >
                  {name}
                </MenuItem>
              ))}
            </Menu>
          </div>
        </Box>
        <Stack className={"property-page"}>
          <Stack className={"filter-config"}>
            <Filter />
          </Stack>
          <Stack className={"main-config"} mb={"76px"}>
            <Stack className={"list-config"}>
              {properties.map((property) => (
                <PropertyCard key={property} />
              ))}
            </Stack>
            <Stack className={"pagination-config"}>
              <Stack className={"pagination-box"}>
                <Pagination
                  page={currentPage}
                  count={3}
                  onChange={(_, value) => setCurrentPage(value)}
                  shape="circular"
                  color="primary"
                />
              </Stack>
              <Stack className={"total-result"}>
                <Typography>Total 27 properties available</Typography>
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </div>
    </div>
  );
};

export default withLayoutBasic(PropertyList);

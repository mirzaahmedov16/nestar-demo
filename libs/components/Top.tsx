import { useEffect, useState } from "react";
import { Logout } from "@mui/icons-material";
import { Box, Stack } from "@mui/material";
import Link from "next/link";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const Top = () => {
  const device = useDeviceDetect();
  const [colorChange, setColorChange] = useState(false);

  /** LIFECYCLES **/
  useEffect(() => {
    const changeNavbarColor = () => setColorChange(window.scrollY >= 50);

    changeNavbarColor();
    window.addEventListener("scroll", changeNavbarColor);
    return () => window.removeEventListener("scroll", changeNavbarColor);
  }, []);

  if (device === "mobile") {
    return (
      <Stack className={"top"}>
        <Link href={"/"}>
          <div>Home</div>
        </Link>
        <Link href={"/property"}>
          <div>Properties</div>
        </Link>
        <Link href={"/agent"}>
          <div>Agents</div>
        </Link>
        <Link href={"/community"}>
          <div>Community</div>
        </Link>
        <Link href={"/cs"}>
          <div>CS</div>
        </Link>
      </Stack>
    );
  }

  return (
    <Stack className={"navbar"}>
      <Stack className={`navbar-main ${colorChange ? "transparent" : ""}`}>
        <Stack className={"container"}>
          <Box component={"div"} className={"logo-box"}>
            <Link href={"/"}>
              <img src="/img/logo/logoWhite.svg" alt="" />
            </Link>
          </Box>
          <Box component={"div"} className={"router-box"}>
            <Link href={"/"}>
              <div>Home</div>
            </Link>
            <Link href={"/property"}>
              <div>Properties</div>
            </Link>
            <Link href={"/agent"}>
              <div>Agents</div>
            </Link>
            <Link href={"/community"}>
              <div>Community</div>
            </Link>
            <Link href={"/cs"}>
              <div>CS</div>
            </Link>
          </Box>
          <Box component={"div"} className={"user-box"}>
            <>
              <div className={"login-user"}>
                <img src={"/img/profile/defaultUser.svg"} alt="" />
              </div>

              <Menu id="basic-menu" sx={{ mt: "5px" }} open={false}>
                <MenuItem>
                  <Logout
                    fontSize="small"
                    style={{ color: "blue", marginRight: "10px" }}
                  />
                  Logout
                </MenuItem>
              </Menu>
            </>
          </Box>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Top;

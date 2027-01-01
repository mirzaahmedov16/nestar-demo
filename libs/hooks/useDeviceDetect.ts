import { useEffect, useState } from "react";

const useDeviceDetect = (): string => {
  const [device, setDevice] = useState("desktop");

  useEffect(() => {
    const isMobile =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
    setDevice(isMobile ? "mobile" : "desktop");
  }, []);

  return device;
};

export default useDeviceDetect;

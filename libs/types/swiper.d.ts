// swiper 8 does not expose the typings of its modules through package.json
// "exports", which "moduleResolution": "bundler" relies on.
declare module "swiper" {
  import type { SwiperModule } from "swiper/types";

  export * from "swiper/types";
  export const Autoplay: SwiperModule;
  export const Navigation: SwiperModule;
  export const Pagination: SwiperModule;
}

import { Stack } from "@mui/material";
import type { NextPage } from "next";
import type { ReactNode } from "react";

export function BasicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Stack component="header" sx={{ background: "#81c784" }}>Header</Stack>
      {children}
      <Stack component="footer" sx={{ background: "#a1887f" }}>Footer</Stack>
    </>
  );
}

export default function withLayoutBasic<P extends object>(Page: NextPage<P>): NextPage<P> {
  const PageWithLayout: NextPage<P> = (props) => (
    <BasicLayout>
      <Page {...props} />
    </BasicLayout>
  );

  return PageWithLayout;
}

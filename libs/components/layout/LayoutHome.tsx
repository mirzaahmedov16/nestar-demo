import type { NextPage } from "next";
import { BasicLayout } from "./LayoutBasic";

export default function withLayoutHome<P extends object>(Page: NextPage<P>): NextPage<P> {
  const PageWithLayout: NextPage<P> = (props) => (
    <BasicLayout>
      <Page {...props} />
    </BasicLayout>
  );

  return PageWithLayout;
}

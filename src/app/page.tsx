import { EventMap } from "mapn";
import config from "../../event.config";

export default function Home() {
  return <EventMap config={config} accessToken={process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN!} />;
}

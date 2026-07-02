import { createApp } from "./http/app";

/** Server entry point (COMP-HTTPAPI shell). */
const port = Number(process.env.PORT ?? 3000);
createApp().listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`SpecPilot server listening on port ${port}`);
});

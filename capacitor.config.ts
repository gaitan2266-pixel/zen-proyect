import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "quasar.project",
  appName: "ZenDrop",
  webDir: "dist/spa",
  /* server: {
    url: "http://10.0.2.2:8100", // Cambia la IP para que el emulador pueda acceder al servidor
    cleartext: true,
  }, */
};

export default config;

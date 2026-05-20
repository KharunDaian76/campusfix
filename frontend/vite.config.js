import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite configuration for the CampusFix frontend.
//
// - port: 5173 is Vite's default port. We also expose this port in Docker.
// - host: true ("0.0.0.0") tells Vite to listen on all network interfaces.
//   This is what makes the dev server reachable from outside the Docker
//   container. Running locally without Docker still works the same way.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
});

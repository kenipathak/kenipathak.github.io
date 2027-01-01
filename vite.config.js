import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative asset paths let the build run from a domain root or a subfolder.
export default defineConfig({ base: "./", plugins: [react()] });

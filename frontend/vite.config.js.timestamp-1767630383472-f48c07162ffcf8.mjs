// vite.config.js
import { defineConfig } from "file:///C:/Users/shash/Music/HRMS-OpenSource/hrms/frontend/node_modules/vite/dist/node/index.js";
import vue from "file:///C:/Users/shash/Music/HRMS-OpenSource/hrms/frontend/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import { VitePWA } from "file:///C:/Users/shash/Music/HRMS-OpenSource/hrms/frontend/node_modules/vite-plugin-pwa/dist/index.js";
import frappeui from "file:///C:/Users/shash/Music/HRMS-OpenSource/hrms/frontend/node_modules/frappe-ui/vite.js";
import path from "path";
import fs from "fs";
var __vite_injected_original_dirname = "C:\\Users\\shash\\Music\\HRMS-OpenSource\\hrms\\frontend";
var vite_config_default = defineConfig({
  server: {
    port: 8080,
    proxy: getProxyOptions()
  },
  plugins: [
    vue(),
    frappeui(),
    VitePWA({
      registerType: "autoUpdate",
      strategies: "injectManifest",
      injectRegister: null,
      devOptions: {
        enabled: true
      },
      manifest: {
        display: "standalone",
        name: "CandyToy Corporate",
        short_name: "CandyToy",
        start_url: "/hrms",
        description: "CandyToy Corporate HRMS Portal",
        theme_color: "#ffffff",
        icons: [
          {
            src: "/assets/hrms/manifest/manifest-icon-192.maskable.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/assets/hrms/manifest/manifest-icon-192.maskable.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "maskable"
          },
          {
            src: "/assets/hrms/manifest/manifest-icon-512.maskable.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/assets/hrms/manifest/manifest-icon-512.maskable.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__vite_injected_original_dirname, "src")
    }
  },
  build: {
    outDir: "../hrms/public/frontend",
    emptyOutDir: true,
    target: "es2015",
    commonjsOptions: {
      include: [/tailwind.config.js/, /node_modules/]
    },
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          "frappe-ui": ["frappe-ui"]
        }
      }
    }
  },
  optimizeDeps: {
    include: [
      "frappe-ui > feather-icons",
      "showdown",
      "tailwind.config.js",
      "engine.io-client"
    ]
  }
});
function getProxyOptions() {
  const config = getCommonSiteConfig();
  const webserver_port = config ? config.webserver_port : 8e3;
  if (!config) {
    console.log("No common_site_config.json found, using default port 8000");
  }
  return {
    "^/(app|login|api|assets|files|private)": {
      target: `http://127.0.0.1:${webserver_port}`,
      ws: true,
      router: function(req) {
        const site_name = req.headers.host.split(":")[0];
        console.log(`Proxying ${req.url} to ${site_name}:${webserver_port}`);
        return `http://${site_name}:${webserver_port}`;
      }
    }
  };
}
function getCommonSiteConfig() {
  let currentDir = path.resolve(".");
  while (currentDir !== "/") {
    if (fs.existsSync(path.join(currentDir, "sites")) && fs.existsSync(path.join(currentDir, "apps"))) {
      let configPath = path.join(currentDir, "sites", "common_site_config.json");
      if (fs.existsSync(configPath)) {
        return JSON.parse(fs.readFileSync(configPath));
      }
      return null;
    }
    currentDir = path.resolve(currentDir, "..");
  }
  return null;
}
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxzaGFzaFxcXFxNdXNpY1xcXFxIUk1TLU9wZW5Tb3VyY2VcXFxcaHJtc1xcXFxmcm9udGVuZFwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcc2hhc2hcXFxcTXVzaWNcXFxcSFJNUy1PcGVuU291cmNlXFxcXGhybXNcXFxcZnJvbnRlbmRcXFxcdml0ZS5jb25maWcuanNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0M6L1VzZXJzL3NoYXNoL011c2ljL0hSTVMtT3BlblNvdXJjZS9ocm1zL2Zyb250ZW5kL3ZpdGUuY29uZmlnLmpzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSBcInZpdGVcIlxyXG5pbXBvcnQgdnVlIGZyb20gXCJAdml0ZWpzL3BsdWdpbi12dWVcIlxyXG5pbXBvcnQgeyBWaXRlUFdBIH0gZnJvbSBcInZpdGUtcGx1Z2luLXB3YVwiXHJcbmltcG9ydCBmcmFwcGV1aSBmcm9tIFwiZnJhcHBlLXVpL3ZpdGVcIlxyXG5cclxuaW1wb3J0IHBhdGggZnJvbSBcInBhdGhcIlxyXG5pbXBvcnQgZnMgZnJvbSBcImZzXCJcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7XHJcblx0c2VydmVyOiB7XHJcblx0XHRwb3J0OiA4MDgwLFxyXG5cdFx0cHJveHk6IGdldFByb3h5T3B0aW9ucygpLFxyXG5cdH0sXHJcblx0cGx1Z2luczogW1xyXG5cdFx0dnVlKCksXHJcblx0XHRmcmFwcGV1aSgpLFxyXG5cdFx0Vml0ZVBXQSh7XHJcblx0XHRcdHJlZ2lzdGVyVHlwZTogXCJhdXRvVXBkYXRlXCIsXHJcblx0XHRcdHN0cmF0ZWdpZXM6IFwiaW5qZWN0TWFuaWZlc3RcIixcclxuXHRcdFx0aW5qZWN0UmVnaXN0ZXI6IG51bGwsXHJcblx0XHRcdGRldk9wdGlvbnM6IHtcclxuXHRcdFx0XHRlbmFibGVkOiB0cnVlLFxyXG5cdFx0XHR9LFxyXG5cdFx0XHRtYW5pZmVzdDoge1xyXG5cdFx0XHRcdGRpc3BsYXk6IFwic3RhbmRhbG9uZVwiLFxyXG5cdFx0XHRcdG5hbWU6IFwiQ2FuZHlUb3kgQ29ycG9yYXRlXCIsXHJcblx0XHRcdFx0c2hvcnRfbmFtZTogXCJDYW5keVRveVwiLFxyXG5cdFx0XHRcdHN0YXJ0X3VybDogXCIvaHJtc1wiLFxyXG5cdFx0XHRcdGRlc2NyaXB0aW9uOiBcIkNhbmR5VG95IENvcnBvcmF0ZSBIUk1TIFBvcnRhbFwiLFxyXG5cdFx0XHRcdHRoZW1lX2NvbG9yOiBcIiNmZmZmZmZcIixcclxuXHRcdFx0XHRpY29uczogW1xyXG5cdFx0XHRcdFx0e1xyXG5cdFx0XHRcdFx0XHRzcmM6IFwiL2Fzc2V0cy9ocm1zL21hbmlmZXN0L21hbmlmZXN0LWljb24tMTkyLm1hc2thYmxlLnBuZ1wiLFxyXG5cdFx0XHRcdFx0XHRzaXplczogXCIxOTJ4MTkyXCIsXHJcblx0XHRcdFx0XHRcdHR5cGU6IFwiaW1hZ2UvcG5nXCIsXHJcblx0XHRcdFx0XHRcdHB1cnBvc2U6IFwiYW55XCIsXHJcblx0XHRcdFx0XHR9LFxyXG5cdFx0XHRcdFx0e1xyXG5cdFx0XHRcdFx0XHRzcmM6IFwiL2Fzc2V0cy9ocm1zL21hbmlmZXN0L21hbmlmZXN0LWljb24tMTkyLm1hc2thYmxlLnBuZ1wiLFxyXG5cdFx0XHRcdFx0XHRzaXplczogXCIxOTJ4MTkyXCIsXHJcblx0XHRcdFx0XHRcdHR5cGU6IFwiaW1hZ2UvcG5nXCIsXHJcblx0XHRcdFx0XHRcdHB1cnBvc2U6IFwibWFza2FibGVcIixcclxuXHRcdFx0XHRcdH0sXHJcblx0XHRcdFx0XHR7XHJcblx0XHRcdFx0XHRcdHNyYzogXCIvYXNzZXRzL2hybXMvbWFuaWZlc3QvbWFuaWZlc3QtaWNvbi01MTIubWFza2FibGUucG5nXCIsXHJcblx0XHRcdFx0XHRcdHNpemVzOiBcIjUxMng1MTJcIixcclxuXHRcdFx0XHRcdFx0dHlwZTogXCJpbWFnZS9wbmdcIixcclxuXHRcdFx0XHRcdFx0cHVycG9zZTogXCJhbnlcIixcclxuXHRcdFx0XHRcdH0sXHJcblx0XHRcdFx0XHR7XHJcblx0XHRcdFx0XHRcdHNyYzogXCIvYXNzZXRzL2hybXMvbWFuaWZlc3QvbWFuaWZlc3QtaWNvbi01MTIubWFza2FibGUucG5nXCIsXHJcblx0XHRcdFx0XHRcdHNpemVzOiBcIjUxMng1MTJcIixcclxuXHRcdFx0XHRcdFx0dHlwZTogXCJpbWFnZS9wbmdcIixcclxuXHRcdFx0XHRcdFx0cHVycG9zZTogXCJtYXNrYWJsZVwiLFxyXG5cdFx0XHRcdFx0fSxcclxuXHRcdFx0XHRdLFxyXG5cdFx0XHR9LFxyXG5cdFx0fSksXHJcblx0XSxcclxuXHRyZXNvbHZlOiB7XHJcblx0XHRhbGlhczoge1xyXG5cdFx0XHRcIkBcIjogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgXCJzcmNcIiksXHJcblx0XHR9LFxyXG5cdH0sXHJcblx0YnVpbGQ6IHtcclxuXHRcdG91dERpcjogXCIuLi9ocm1zL3B1YmxpYy9mcm9udGVuZFwiLFxyXG5cdFx0ZW1wdHlPdXREaXI6IHRydWUsXHJcblx0XHR0YXJnZXQ6IFwiZXMyMDE1XCIsXHJcblx0XHRjb21tb25qc09wdGlvbnM6IHtcclxuXHRcdFx0aW5jbHVkZTogWy90YWlsd2luZC5jb25maWcuanMvLCAvbm9kZV9tb2R1bGVzL10sXHJcblx0XHR9LFxyXG5cdFx0c291cmNlbWFwOiB0cnVlLFxyXG5cdFx0cm9sbHVwT3B0aW9uczoge1xyXG5cdFx0XHRvdXRwdXQ6IHtcclxuXHRcdFx0XHRtYW51YWxDaHVua3M6IHtcclxuXHRcdFx0XHRcdFwiZnJhcHBlLXVpXCI6IFtcImZyYXBwZS11aVwiXSxcclxuXHRcdFx0XHR9LFxyXG5cdFx0XHR9LFxyXG5cdFx0fSxcclxuXHR9LFxyXG5cdG9wdGltaXplRGVwczoge1xyXG5cdFx0aW5jbHVkZTogW1xyXG5cdFx0XHRcImZyYXBwZS11aSA+IGZlYXRoZXItaWNvbnNcIixcclxuXHRcdFx0XCJzaG93ZG93blwiLFxyXG5cdFx0XHRcInRhaWx3aW5kLmNvbmZpZy5qc1wiLFxyXG5cdFx0XHRcImVuZ2luZS5pby1jbGllbnRcIixcclxuXHRcdF0sXHJcblx0fSxcclxufSlcclxuXHJcbmZ1bmN0aW9uIGdldFByb3h5T3B0aW9ucygpIHtcclxuXHRjb25zdCBjb25maWcgPSBnZXRDb21tb25TaXRlQ29uZmlnKClcclxuXHRjb25zdCB3ZWJzZXJ2ZXJfcG9ydCA9IGNvbmZpZyA/IGNvbmZpZy53ZWJzZXJ2ZXJfcG9ydCA6IDgwMDBcclxuXHRpZiAoIWNvbmZpZykge1xyXG5cdFx0Y29uc29sZS5sb2coXCJObyBjb21tb25fc2l0ZV9jb25maWcuanNvbiBmb3VuZCwgdXNpbmcgZGVmYXVsdCBwb3J0IDgwMDBcIilcclxuXHR9XHJcblx0cmV0dXJuIHtcclxuXHRcdFwiXi8oYXBwfGxvZ2lufGFwaXxhc3NldHN8ZmlsZXN8cHJpdmF0ZSlcIjoge1xyXG5cdFx0XHR0YXJnZXQ6IGBodHRwOi8vMTI3LjAuMC4xOiR7d2Vic2VydmVyX3BvcnR9YCxcclxuXHRcdFx0d3M6IHRydWUsXHJcblx0XHRcdHJvdXRlcjogZnVuY3Rpb24gKHJlcSkge1xyXG5cdFx0XHRcdGNvbnN0IHNpdGVfbmFtZSA9IHJlcS5oZWFkZXJzLmhvc3Quc3BsaXQoXCI6XCIpWzBdXHJcblx0XHRcdFx0Y29uc29sZS5sb2coYFByb3h5aW5nICR7cmVxLnVybH0gdG8gJHtzaXRlX25hbWV9OiR7d2Vic2VydmVyX3BvcnR9YClcclxuXHRcdFx0XHRyZXR1cm4gYGh0dHA6Ly8ke3NpdGVfbmFtZX06JHt3ZWJzZXJ2ZXJfcG9ydH1gXHJcblx0XHRcdH0sXHJcblx0XHR9LFxyXG5cdH1cclxufVxyXG5cclxuZnVuY3Rpb24gZ2V0Q29tbW9uU2l0ZUNvbmZpZygpIHtcclxuXHRsZXQgY3VycmVudERpciA9IHBhdGgucmVzb2x2ZShcIi5cIilcclxuXHQvLyB0cmF2ZXJzZSB1cCB0aWxsIHdlIGZpbmQgZnJhcHBlLWJlbmNoIHdpdGggc2l0ZXMgZGlyZWN0b3J5XHJcblx0d2hpbGUgKGN1cnJlbnREaXIgIT09IFwiL1wiKSB7XHJcblx0XHRpZiAoXHJcblx0XHRcdGZzLmV4aXN0c1N5bmMocGF0aC5qb2luKGN1cnJlbnREaXIsIFwic2l0ZXNcIikpICYmXHJcblx0XHRcdGZzLmV4aXN0c1N5bmMocGF0aC5qb2luKGN1cnJlbnREaXIsIFwiYXBwc1wiKSlcclxuXHRcdCkge1xyXG5cdFx0XHRsZXQgY29uZmlnUGF0aCA9IHBhdGguam9pbihjdXJyZW50RGlyLCBcInNpdGVzXCIsIFwiY29tbW9uX3NpdGVfY29uZmlnLmpzb25cIilcclxuXHRcdFx0aWYgKGZzLmV4aXN0c1N5bmMoY29uZmlnUGF0aCkpIHtcclxuXHRcdFx0XHRyZXR1cm4gSlNPTi5wYXJzZShmcy5yZWFkRmlsZVN5bmMoY29uZmlnUGF0aCkpXHJcblx0XHRcdH1cclxuXHRcdFx0cmV0dXJuIG51bGxcclxuXHRcdH1cclxuXHRcdGN1cnJlbnREaXIgPSBwYXRoLnJlc29sdmUoY3VycmVudERpciwgXCIuLlwiKVxyXG5cdH1cclxuXHRyZXR1cm4gbnVsbFxyXG59XHJcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBc1YsU0FBUyxvQkFBb0I7QUFDblgsT0FBTyxTQUFTO0FBQ2hCLFNBQVMsZUFBZTtBQUN4QixPQUFPLGNBQWM7QUFFckIsT0FBTyxVQUFVO0FBQ2pCLE9BQU8sUUFBUTtBQU5mLElBQU0sbUNBQW1DO0FBUXpDLElBQU8sc0JBQVEsYUFBYTtBQUFBLEVBQzNCLFFBQVE7QUFBQSxJQUNQLE1BQU07QUFBQSxJQUNOLE9BQU8sZ0JBQWdCO0FBQUEsRUFDeEI7QUFBQSxFQUNBLFNBQVM7QUFBQSxJQUNSLElBQUk7QUFBQSxJQUNKLFNBQVM7QUFBQSxJQUNULFFBQVE7QUFBQSxNQUNQLGNBQWM7QUFBQSxNQUNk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

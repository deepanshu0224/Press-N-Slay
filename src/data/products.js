/* ============================================================
   PRODUCT CATALOG
   Add, remove, or edit shades here — the Catalog page and
   home page shade strip both read from this file.
   ============================================================ */

export const PRODUCTS = [
  { id: 1, name: "Chrome Fantasy", shade: "No. 04", price: 499, c1: "#C6B4F0", c2: "#8F7FE0", finish: "Chrome", image: "/images/products/1.jpg" },
  { id: 2, name: "Cherry Glaze", shade: "No. 09", price: 449, c1: "#E5483D", c2: "#8F231B", finish: "Glossy", image: "/images/products/2.jpg" },
  { id: 3, name: "Milk Bath", shade: "No. 01", price: 399, c1: "#FFF7F1", c2: "#E7C9AC", finish: "Matte", image: "/images/products/3.jpg" },
  { id: 4, name: "Rose Static", shade: "No. 12", price: 479, c1: "#F7DCE3", c2: "#E79AB0", finish: "Glossy", image: "/images/products/4.jpg" },
  { id: 5, name: "Terracotta Sun", shade: "No. 07", price: 459, c1: "#E7C9AC", c2: "#C97B4A", finish: "Matte", image: "/images/products/5.jpg" },
  { id: 6, name: "Onyx Slick", shade: "No. 13", price: 519, c1: "#4A2436", c2: "#241019", finish: "Glossy", image: "/images/products/6.jpg" },
  { id: 7, name: "Lilac Static", shade: "No. 05", price: 469, c1: "#C6B4F0", c2: "#9A82E6", finish: "Shimmer", image: "/images/products/7.jpg" },
  { id: 8, name: "Coral Reef", shade: "No. 10", price: 439, c1: "#F2907E", c2: "#E5483D", finish: "Glossy", image: "/images/products/8.jpg" },
];

export const FINISHES = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.finish)))];

export const WHY_ITEMS = [
  {
    tag: "Fit",
    title: "10 sizes per set",
    copy: "Every set ships with a full size run, so there's a snug fit for each nail without filing.",
  },
  {
    tag: "Wear",
    title: "Up to two weeks",
    copy: "Press, glue or gel-tab — your call. Either way the finish holds through washing dishes and everything after.",
  },
  {
    tag: "Order",
    title: "Straight to WhatsApp",
    copy: "No account, no forms. Tap a shade and we pick up the conversation from there.",
  },
];

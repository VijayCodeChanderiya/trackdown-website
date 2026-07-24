import bcrypt from "bcryptjs";
import { posts } from "../src/lib/posts";
import { db } from "../src/lib/db";

function postBodyToMarkdown(post: (typeof posts)[number]) {
  return post.body
    .map((block) => {
      const heading = block.heading ? `## ${block.heading}\n\n` : "";
      return heading + block.paragraphs.join("\n\n");
    })
    .join("\n\n");
}

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.warn(
      "[seed] ADMIN_EMAIL / ADMIN_PASSWORD not set — skipping admin user creation. " +
        "Set them in .env and re-run `npx prisma db seed` to create the first login."
    );
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await db.adminUser.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash },
  });
  console.log(`[seed] Admin user ready: ${email}`);
}

async function seedBlogPosts() {
  for (const post of posts.filter((p) => p.body.length > 0)) {
    await db.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: {
        slug: post.slug,
        title: post.title,
        description: post.description,
        tag: post.tag,
        readTime: post.readTime,
        body: postBodyToMarkdown(post),
        published: true,
      },
    });
  }
  console.log(`[seed] Blog posts ready (${posts.filter((p) => p.body.length > 0).length})`);
}

const trackerProducts = [
  {
    slug: "ais-140-vltd",
    name: "AIS-140 VLTD",
    tagline: "Commercial & mandated vehicles",
    description:
      "Certified Vehicle Location Tracking Device for trucks, buses, cabs and goods carriers required to comply with AIS-140.",
    specs: [
      { label: "AIS-140 certified", value: "Yes" },
      { label: "Install type", value: "Wired, professional" },
      { label: "Best for", value: "Trucks, buses, cabs" },
      { label: "Engine immobilise", value: "Yes" },
    ],
  },
  {
    slug: "obd-plugin-tracker",
    name: "OBD Plug-in Tracker",
    tagline: "Cars, quick self-install",
    description:
      "Plugs into the OBD-II port — no wiring, install in minutes. Ideal for personal cars and light commercial vehicles.",
    specs: [
      { label: "AIS-140 certified", value: "No" },
      { label: "Install type", value: "Plug-in, self-install" },
      { label: "Best for", value: "Cars, light vehicles" },
      { label: "Engine immobilise", value: "No" },
    ],
  },
  {
    slug: "hardwired-tracker",
    name: "Hardwired Tracker",
    tagline: "Bikes, tamper-resistant needs",
    description:
      "Wired directly to the vehicle's power line for a discreet, tamper-resistant install with engine immobilisation support.",
    specs: [
      { label: "AIS-140 certified", value: "No" },
      { label: "Install type", value: "Wired, professional" },
      { label: "Best for", value: "Bikes, high-theft risk" },
      { label: "Engine immobilise", value: "Yes" },
    ],
  },
  {
    slug: "asset-bike-tracker",
    name: "Asset / Bike Tracker",
    tagline: "Two-wheelers & equipment",
    description:
      "Compact, battery-backed tracker for bikes, trailers, containers and equipment that need occasional or covert tracking.",
    specs: [
      { label: "AIS-140 certified", value: "No" },
      { label: "Install type", value: "Compact, adhesive/bolt-on" },
      { label: "Best for", value: "Assets, trailers, equipment" },
      { label: "Battery backup", value: "Internal, 15–45 days standby" },
    ],
  },
];

const dashcamProducts = [
  {
    slug: "single-channel-dashcam",
    name: "Single-Channel",
    tagline: "Personal vehicles & light fleets",
    description: "Forward-facing HD recording — the essential black-box for personal vehicles and light fleets.",
    specs: [
      { label: "Channels", value: "1 (forward)" },
      { label: "Night vision", value: "Yes" },
    ],
  },
  {
    slug: "dual-channel-dashcam",
    name: "Dual-Channel Front + Cabin",
    tagline: "Buses, cabs & passenger fleets",
    description: "Road-facing and driver-facing footage together — built for buses, cabs and passenger fleets.",
    specs: [
      { label: "Channels", value: "2 (forward + cabin)" },
      { label: "Night vision", value: "Yes" },
    ],
  },
  {
    slug: "ai-driver-monitoring-dashcam",
    name: "AI Driver-Monitoring",
    tagline: "Highest-risk fleets",
    description: "Detects drowsiness, distraction and unsafe following distance, and alerts the driver in real time.",
    specs: [
      { label: "Channels", value: "2 (forward + cabin)" },
      { label: "AI alerts", value: "Drowsiness, distraction, following distance" },
    ],
  },
];

async function seedProducts() {
  let created = 0;
  for (const [i, p] of trackerProducts.entries()) {
    await db.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        category: "TRACKER",
        name: p.name,
        tagline: p.tagline,
        description: p.description,
        priceLabel: "Request pricing",
        specs: JSON.stringify(p.specs),
        images: "[]",
        faqs: "[]",
        published: true,
        sortOrder: i,
      },
    });
    created++;
  }
  for (const [i, p] of dashcamProducts.entries()) {
    await db.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        category: "DASHCAM",
        name: p.name,
        tagline: p.tagline,
        description: p.description,
        priceLabel: "Request pricing",
        specs: JSON.stringify(p.specs),
        images: "[]",
        faqs: "[]",
        published: true,
        sortOrder: i,
      },
    });
    created++;
  }
  console.log(`[seed] Products ready (${created})`);
}

async function main() {
  await seedAdmin();
  await seedBlogPosts();
  await seedProducts();
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });

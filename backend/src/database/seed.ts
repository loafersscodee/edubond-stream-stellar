import prisma from "./prisma.js";

async function main() {
  await prisma.item.deleteMany();
  await prisma.item.createMany({
    data: [
      {
        title: "Target score progress baseline",
        amount: 7250,
        status: "verified",
        wallet: "system",
      },
      {
        title: "Back school outcome bond pilot queue",
        amount: 3045,
        status: "pending",
        wallet: "system",
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

import { prisma } from "@/lib/prisma";

export default async function Test() {
  const publications = await prisma.utilisateur.findMany();
  return <pre>{JSON.stringify(publications, null, 2)}</pre>;
}


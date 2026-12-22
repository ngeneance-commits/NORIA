import { prisma } from "@/lib/prisma";

export default async function Test() {
  const publications = await prisma.publication.findMany();
  return <pre>{JSON.stringify(publications, null, 2)}</pre>;
}


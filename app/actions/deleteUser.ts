"use server";

import { redirect } from "next/navigation";
import { prisma } from "../db/prismaconnection";
import { revalidatePath } from "next/cache";

async function deleteUser(id: number) {
  await prisma.user.delete({ where: { UserID: id } });
  revalidatePath("/users");
  redirect("/users");
}

export { deleteUser };

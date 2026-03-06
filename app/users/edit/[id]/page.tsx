import { prisma } from "@/app/db/prismaconnection";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import React from "react";

async function EditUserPage({ params }: { params: Promise<{ id: number }> }) {
  const { id } = await params;

  const data = await prisma.user.findFirstOrThrow({
    where: { UserID: Number(id) },
  });

  async function submitForm(formData: FormData) {
    "use server";
    const data = {
      UserName: formData.get("UserName")?.toString() || "",
      Password: formData.get("Password")?.toString() || "",
    };
    await prisma.user.update({ where: { UserID: Number(id) }, data });
    revalidatePath("/users");
    redirect("/users");
  }

  return (
    <div>
      <form action={submitForm}>
        <input type="text" name="UserName" defaultValue={data.UserName} />
        <input type="text" name="Password" defaultValue={data.Password} />
        <input type="submit" />
      </form>
    </div>
  );
}

export default EditUserPage;

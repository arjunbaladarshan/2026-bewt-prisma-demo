import { prisma } from "@/app/db/prismaconnection";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import React from "react";

function AddUserPage() {
  async function submitForm(formData: FormData) {
    "use server";
    const data = {
      UserName: formData.get("UserName")?.toString() || "",
      Password: formData.get("Password")?.toString() || "",
    };
    await prisma.user.create({ data });
    revalidatePath("/users");
    redirect("/users");
  }

  return (
    <div>
      <form action={submitForm}>
        <input type="text" name="UserName" />
        <input type="text" name="Password" />
        <input type="submit" />
      </form>
    </div>
  );
}

export default AddUserPage;

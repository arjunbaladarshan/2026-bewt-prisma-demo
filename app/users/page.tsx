import React from "react";
import { prisma } from "../db/prismaconnection";
import { user } from "../generated/prisma/browser";
import Link from "next/link";
import DeleteButton from "../ui/DeleteButton";
import { deleteUser } from "../actions/deleteUser";

async function UserPage() {
  const data = await prisma.user.findMany();

  return (
    <>
      <Link href={"/users/add"}>Add New User</Link>
      <ul>
        {data.map((u: user) => (
          <li key={u.UserID}>
            {u.UserName} -{" "}
            <DeleteButton
              deleteMethod={deleteUser}
              deleteId={u.UserID}
            ></DeleteButton>
            -<Link href={"/users/edit/" + u.UserID}>Edit</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default UserPage;

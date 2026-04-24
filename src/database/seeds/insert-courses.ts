import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    await knex("course").insert([
        { name: "CSS" },
        { name: "Javascript" },
        { name: "React" },
        { name: "Node.js" },
        { name: "Git" },
        { name: "Github" },
        { name: "Typescript" },
        { name: "Banco de dados" },
       
    ]);
};

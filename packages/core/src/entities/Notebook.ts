import { randomUUID } from "crypto";

export class Notebook {
    readonly id: string;
    title: string;
    description?: string;
    createdAt: Date;
    updatedAt: Date;
    constructor(title: string, description?: string) {
        if (!title.trim()) {
            throw new Error("Notebook title is required");
        }
        this.id = randomUUID();
        this.title = title;
        this.description = description;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    rename(title: string) {
        if (!title.trim()) {
            throw new Error("Invalid title");
        }
        this.title = title;
        this.updatedAt = new Date();
    }
}
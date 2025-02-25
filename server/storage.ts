import { type Redirect, type InsertRedirect } from "@shared/schema";

export interface IStorage {
  logRedirect(redirect: InsertRedirect): Promise<Redirect>;
}

export class MemStorage implements IStorage {
  private redirects: Map<number, Redirect>;
  private currentId: number;

  constructor() {
    this.redirects = new Map();
    this.currentId = 1;
  }

  async logRedirect(insertRedirect: InsertRedirect): Promise<Redirect> {
    const id = this.currentId++;
    const redirect: Redirect = { ...insertRedirect, id };
    this.redirects.set(id, redirect);
    return redirect;
  }
}

export const storage = new MemStorage();

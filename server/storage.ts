import { type User, type InsertUser, type QuizScore, type InsertQuizScore } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createQuizScore(score: InsertQuizScore): Promise<QuizScore>;
  getQuizScoresByUserId(userId: string): Promise<QuizScore[]>;
  getLatestQuizScoreByUserAndSutra(userId: string, sutraId: string): Promise<QuizScore | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private quizScores: Map<string, QuizScore>;

  constructor() {
    this.users = new Map();
    this.quizScores = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async createQuizScore(insertScore: InsertQuizScore): Promise<QuizScore> {
    const id = randomUUID();
    const score: QuizScore = {
      ...insertScore,
      id,
      completedAt: new Date()
    };
    this.quizScores.set(id, score);
    return score;
  }

  async getQuizScoresByUserId(userId: string): Promise<QuizScore[]> {
    return Array.from(this.quizScores.values()).filter(
      (score) => score.userId === userId
    );
  }

  async getLatestQuizScoreByUserAndSutra(userId: string, sutraId: string): Promise<QuizScore | undefined> {
    const userScores = Array.from(this.quizScores.values())
      .filter(score => score.userId === userId && score.sutraId === sutraId)
      .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime());
    
    return userScores[0];
  }
}

export const storage = new MemStorage();

/* eslint-disable @typescript-eslint/require-await */
import { Injectable, NotFoundException } from "@nestjs/common";

// TODO: Convert these to Entities once some db is used

export interface Comment {
  commentId: `${string}-${string}-${string}-${string}-${string}`;
  articleId: `${string}-${string}-${string}-${string}-${string}`;
  author: string;
  content: string;
  postedAt: Date;
  score: number;
}

export interface Article {
  id: `${string}-${string}-${string}-${string}-${string}`;
  title: string;
  perex: string;
  imageId: `${string}-${string}-${string}-${string}-${string}`; // TODO: create relation between image and Article
  content: string;
  comments: Comment[];
  createdAt: Date;
  lastUpdatedAt: Date;
}

export interface ArticleView {
  id: `${string}-${string}-${string}-${string}-${string}`;
  title: string;
  perex: string;
  imageId: `${string}-${string}-${string}-${string}-${string}`; // TODO: create relation between image and Article
  createdAt: Date;
  lastUpdatedAt: Date;
}

export interface ArticleReqBody {
  title: string;
  perex: string;
  imageId: `${string}-${string}-${string}-${string}-${string}`; // TODO: create relation between image and Article
  content: string;
}

// TODO: Retrieve blogs from db instead of array array
const articles: Article[] = [];

@Injectable()
export class BlogService {
  async getArticles(offset = 0, limit?: number): Promise<ArticleView[]> {
    let endIndex = articles.length;
    if (limit) {
      endIndex = offset + limit;
    }
    console.log(articles);
    return articles.slice(offset, endIndex);
  }

  async createArticle(req: ArticleReqBody): Promise<Article> {
    const { title, perex, imageId, content } = req;
    const article: Article = {
      id: crypto.randomUUID(),
      title,
      perex,
      imageId,
      comments: [],
      content,
      createdAt: new Date(),
      lastUpdatedAt: new Date(),
    };

    articles.push(article);

    return article;
  }

  async getArticle(
    id: `${string}-${string}-${string}-${string}-${string}`
  ): Promise<Article> {
    const article = articles.find((item) => item.id === id);

    if (!article) {
      throw new NotFoundException();
    }

    return article;
  }

  async updateArticle(
    id: `${string}-${string}-${string}-${string}-${string}`,
    req: Partial<ArticleReqBody>
  ): Promise<Article> {
    const article = articles.find((item) => item.id === id);

    if (!article) {
      throw new NotFoundException();
    }

    Object.keys(req).forEach((key) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      article[key] = req[key];
    });

    return article;
  }

  async deleteArticle(
    id: `${string}-${string}-${string}-${string}-${string}`
  ): Promise<void> {
    const index = articles.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException();
    }

    articles.splice(index, 1);
  }
}

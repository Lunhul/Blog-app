import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Query,
  Body,
  UseGuards,
  HttpCode,
} from "@nestjs/common";
import {
  type ArticleView,
  type ArticleReqBody,
  type Article,
  BlogService,
} from "src/services/blog.service";
import { AuthGuard } from "../guards/auth.guard";

@UseGuards(AuthGuard)
@Controller("articles")
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Get()
  @HttpCode(200)
  async getArticles(
    @Query("offset")
    offset?: number,
    @Query("limit") limit?: number
  ): Promise<ArticleView[]> {
    return this.blogService.getArticles(offset, limit);
  }

  @Get(":articleId")
  @HttpCode(200)
  async getArticle(
    @Param("articleId")
    articleId: `${string}-${string}-${string}-${string}-${string}`
  ): Promise<Article> {
    return this.blogService.getArticle(articleId);
  }

  @Post()
  @HttpCode(200)
  async createArticle(@Body() body: ArticleReqBody): Promise<Article> {
    return this.blogService.createArticle(body);
  }

  @Patch(":articleId")
  @HttpCode(200)
  async updateArticle(
    @Param("articleId")
    articleId: `${string}-${string}-${string}-${string}-${string}`,
    @Body() body: Partial<ArticleReqBody>
  ): Promise<Article> {
    return this.blogService.updateArticle(articleId, body);
  }

  @Delete(":articleId")
  @HttpCode(204)
  async deleteArticle(
    @Param("articleId")
    articleId: `${string}-${string}-${string}-${string}-${string}`
  ): Promise<void> {
    await this.blogService.deleteArticle(articleId);
  }
}

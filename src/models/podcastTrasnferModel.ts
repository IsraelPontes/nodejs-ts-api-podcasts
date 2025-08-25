import { podcastModels } from "./podcastModels";

export interface PodcastTrasnferModel {
  statusCode: number;
  body: podcastModels[];
}

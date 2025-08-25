import { PodcastTrasnferModel } from "../models/podcastTrasnferModel";
import { repositoryPodcast } from "../repositories/podcasts-repository";
import { StatusCode } from "../utils/status-code";

export const serviceListEpisoders = async (): Promise<PodcastTrasnferModel> => {
  let responseFormat: PodcastTrasnferModel = {
    statusCode: 0,
    body: [],
  };

  const data = await repositoryPodcast();

  responseFormat = {
    statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NoContent,
    body: data,
  };

  responseFormat.body = data;
  return responseFormat;
};

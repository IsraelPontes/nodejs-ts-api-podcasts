import { IncomingMessage } from "http";
import { repositoryPodcast } from "../repositories/podcasts-repository";
import { PodcastTrasnferModel } from "../models/podcastTrasnferModel";
import { StatusCode } from "../utils/status-code";

export const serviceFilterEpisoders = async (
  podcastName: string | undefined
): Promise<PodcastTrasnferModel> => {
  let responseFormat: PodcastTrasnferModel = {
    statusCode: 0,
    body: [],
  };

  const queryString = podcastName?.split("?p=")[1] || "";
  const data = await repositoryPodcast(queryString);

  responseFormat = {
    statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NoContent,
    body: data,
  };

  responseFormat.body = data;
  return responseFormat;
};

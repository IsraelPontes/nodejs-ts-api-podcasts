import { IncomingMessage, ServerResponse } from "http";
import { serviceListEpisoders } from "../services/list_episoderes-services";
import { serviceFilterEpisoders } from "../services/filter-episoders-service";
import { ContentType } from "../utils/content-type";
import { PodcastTrasnferModel } from "../models/podcastTrasnferModel";

const DEFAUT_CONTENT = { "content-type": ContentType.JSON }

export const getListEpisodes = async (
  req: IncomingMessage,
  res: ServerResponse
) => {
  const content: PodcastTrasnferModel = await serviceListEpisoders();

  res.writeHead(content.statusCode, DEFAUT_CONTENT);
  res.write(JSON.stringify(content.body));
  res.end();
};

export const getFilterEpisodes = async (
  req: IncomingMessage,
  res: ServerResponse
) => {
  const content: PodcastTrasnferModel = await serviceFilterEpisoders(req.url);

  res.writeHead(content.statusCode, DEFAUT_CONTENT);
  res.write(JSON.stringify(content.body));
  res.end();
};

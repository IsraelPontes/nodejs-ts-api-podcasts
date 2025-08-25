import fs from "fs";
import path from "path";
import { podcastModels } from "../models/podcastModels";

const pathData = path.join(__dirname, "../repositories/podcastes.json");

export const repositoryPodcast = async (
  podcastName?: string
): Promise<podcastModels[]> => {
  const language = "utf-8";
  const rawdata = fs.readFileSync(pathData, language);
  let jsonFile = JSON.parse(rawdata);

  if (podcastName) {
    jsonFile = jsonFile.filter(
      (podcast: podcastModels) => podcast.podcastName === podcastName
    );
  }

  return jsonFile;
};

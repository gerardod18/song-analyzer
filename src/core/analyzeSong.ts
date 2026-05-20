import path from "node:path";
import { parseFile } from "music-metadata";

export type SongMetadata = {
  fileName: string;
  absolutePath: string;
  title?: string;
  artist?: string;
  album?: string;
  year?: number;
  genre?: string;
  durationSeconds?: number;
  bitrate?: number;
  sampleRate?: number;
  numberOfChannels?: number;
  codec?: string;
  container?: string;
};

export async function analyzeSong(filePath: string): Promise<SongMetadata> {
  const absolutePath = path.resolve(filePath);
  const metadata = await parseFile(absolutePath);

  return {
    fileName: path.basename(absolutePath),
    absolutePath,
    title: metadata.common.title,
    artist: metadata.common.artist,
    album: metadata.common.album,
    year: metadata.common.year,
    genre: metadata.common.genre?.join(", "),
    durationSeconds: metadata.format.duration,
    bitrate: metadata.format.bitrate,
    sampleRate: metadata.format.sampleRate,
    numberOfChannels: metadata.format.numberOfChannels,
    codec: metadata.format.codec,
    container: metadata.format.container
  };
}

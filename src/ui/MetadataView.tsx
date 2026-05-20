import React from "react";
import { Box, Text } from "ink";
import type { SongMetadata } from "../core/analyzeSong";

type MetadataViewProps = {
  metadata: SongMetadata;
};

function formatDuration(durationSeconds?: number): string {
  if (!durationSeconds) return "N/A";
  const minutes = Math.floor(durationSeconds / 60);
  const seconds = Math.round(durationSeconds % 60);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function row(label: string, value?: string | number): React.JSX.Element {
  const normalized = value === undefined || value === null || value === "" ? "N/A" : String(value);
  return (
    <Text>
      <Text color="cyan">{label.padEnd(16, " ")}</Text>
      <Text>{normalized}</Text>
    </Text>
  );
}

export function MetadataView({ metadata }: MetadataViewProps): React.JSX.Element {
  return (
    <Box flexDirection="column" borderStyle="round" borderColor="green" padding={1}>
      <Text bold color="green">song-analyzer result</Text>
      {row("File", metadata.fileName)}
      {row("Path", metadata.absolutePath)}
      {row("Title", metadata.title)}
      {row("Artist", metadata.artist)}
      {row("Album", metadata.album)}
      {row("Year", metadata.year)}
      {row("Genre", metadata.genre)}
      {row("Duration", formatDuration(metadata.durationSeconds))}
      {row("Bitrate", metadata.bitrate ? `${Math.round(metadata.bitrate / 1000)} kbps` : undefined)}
      {row("Sample rate", metadata.sampleRate ? `${metadata.sampleRate} Hz` : undefined)}
      {row("Channels", metadata.numberOfChannels)}
      {row("Codec", metadata.codec)}
      {row("Container", metadata.container)}
    </Box>
  );
}

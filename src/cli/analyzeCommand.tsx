import { existsSync } from "node:fs";
import React from "react";
import { render, Text } from "ink";
import { analyzeSong } from "../core/analyzeSong";
import { MetadataView } from "../ui/MetadataView";

export async function runAnalyzeCommand(filePath: string): Promise<void> {
  if (!existsSync(filePath)) {
    render(<Text color="red">Error: file not found: {filePath}</Text>);
    process.exitCode = 1;
    return;
  }

  try {
    const metadata = await analyzeSong(filePath);
    render(<MetadataView metadata={metadata} />);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    render(<Text color="red">Error analyzing audio file: {message}</Text>);
    process.exitCode = 1;
  }
}

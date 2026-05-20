#!/usr/bin/env bun
import { Command } from "commander";
import { runAnalyzeCommand } from "./cli/analyzeCommand";

const program = new Command();

program
  .name("song-analyzer")
  .description("Analyze audio files and print music metadata in terminal")
  .version("0.1.0");

program
  .command("analyze")
  .description("Analyze a song file and show metadata")
  .argument("<file>", "Path to audio file (mp3, flac, m4a, wav, etc.)")
  .action(async (file) => {
    await runAnalyzeCommand(file);
  });

program.parseAsync(process.argv);

#!/usr/bin/env bun

import { Command } from "commander";
import { log } from "node:console";
import { runWakeup } from "./tui/wakeup";

const program = new Command();

program
    .name("JARVIS-V1")
    .description("weak one")
    .version("0.0.1");

program
    .command("arise")
    .description("Show the banner and pick cli or telegram mode")
    .action(async () => {
        await runWakeup()
    });

await program.parseAsync(process.argv);
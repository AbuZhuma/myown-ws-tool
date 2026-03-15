#!/usr/bin/env node

import { readFile } from "./helpers/readFile.js";
import { allOpts } from "./modules/allOpts.js";
import { bytesCount } from "./modules/bytesCount.js";
import { linesCount } from "./modules/linesCount.js";
import { symbolsCount } from "./modules/symbolsCount.js";
import { wordsCount } from "./modules/wordsCount.js";

const params = process.argv.slice(2)
let type = "file"
let opt = params[0]
let file = params[1]

if(opt && opt[0] !== "-"){
    type = "file"
    file = opt
    opt = "all"
}

if(!opt){
    type = "stdin"
    opt = "all"
}

if(opt && opt[0] == "-" && !file){
    type = "stdin"
    opt = "all"
}

const optCommands = {
    "-c": bytesCount,
    "-l": linesCount,
    "-w": wordsCount,
    "-m": symbolsCount,
    "all": allOpts
}

if (!optCommands[opt]) {
    console.log(`
        Please write options
        -c
        -l
        -w
        -m
        `);
    process.exit()
}

if (type === "file") {
    const fileInner = await readFile(file)
    const result = optCommands[opt](fileInner)
    console.log(result);
} else if(type === "stdin") {
    process.stdin.on("data", chunk => {
        const result = optCommands[opt](chunk.toString())
        console.log(result);
    })
}

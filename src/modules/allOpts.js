import { bytesCount } from "./bytesCount.js"
import { linesCount } from "./linesCount.js"
import { symbolsCount } from "./symbolsCount.js"
import { wordsCount } from "./wordsCount.js"

export const allOpts = (text) => {
    const result = `${bytesCount(text)} ${linesCount(text)} ${wordsCount(text)} ${symbolsCount(text)}`
    return result
}
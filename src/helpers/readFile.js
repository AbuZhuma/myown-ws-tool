import fs from "fs/promises"

export const readFile = async(path) => {
    const result = await fs.readFile(path, "utf-8")
    return result
}
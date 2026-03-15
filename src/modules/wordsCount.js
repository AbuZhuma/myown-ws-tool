export const wordsCount = (text) => {
    const result = text.match(/\S+/g)
    return result.length
}
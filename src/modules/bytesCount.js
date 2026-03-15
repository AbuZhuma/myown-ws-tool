export const bytesCount = (text) => {
    const blob = new Blob([text])
    return blob.size
}
// Saves a Blob as a file in the browser
export function saveBlob(blob: Blob, filename: string): void {
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    // Free the memory after a short delay so the download can start
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

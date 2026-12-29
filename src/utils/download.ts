// ინახავს Blob-ს ფაილად ბრაუზერში
export function saveBlob(blob, filename) {
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    // მეხსიერებას ვათავისუფლებთ მცირე დაყოვნებით, რომ გადმოწერა დაიწყოს
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

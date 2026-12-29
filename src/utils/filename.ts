import { DEFAULT_FILENAME } from "../config/constants";

// Gets the filename from the Content-Disposition header
export function extractFilename(header: string | null): string {
    if (!header) return DEFAULT_FILENAME;

    // UTF-8 format (Georgian and other characters)
    const utf8 = header.match(/filename\*=UTF-8''([^;]+)/i)?.[1]?.trim();
    if (utf8) {
        try {
            return decodeURIComponent(utf8);
        } catch {
            return utf8;
        }
    }

    // Standard filename="..." (quotes may contain a semicolon)
    const plain = header.match(/filename=(?:"([^"]+)"|([^;]+))/i);
    return (plain?.[1] ?? plain?.[2])?.trim() || DEFAULT_FILENAME;
}

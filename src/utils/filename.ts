import { DEFAULT_FILENAME } from "../config/constants";

// იღებს ფაილის სახელს Content-Disposition ჰედერიდან
export function extractFilename(header) {
    if (!header) return DEFAULT_FILENAME;

    // UTF-8 ფორმატი (ქართული და სხვა სიმბოლოები)
    const utf8 = header.match(/filename\*=UTF-8''([^;]+)/i)?.[1]?.trim();
    if (utf8) {
        try {
            return decodeURIComponent(utf8);
        } catch {
            return utf8;
        }
    }

    // ჩვეულებრივი filename="..." (ბრჭყალებში შეიძლება ; იყოს)
    const plain = header.match(/filename=(?:"([^"]+)"|([^;]+))/i);
    return (plain?.[1] ?? plain?.[2])?.trim() || DEFAULT_FILENAME;
}

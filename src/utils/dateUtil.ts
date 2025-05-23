import { format, parseISO, isValid, subHours } from "date-fns";

type outputFormatType = "dd/MM/yyyy" | "yyyy-MM-dd HH:mm:ss" | "MMM dd, yyyy";

export const formatDate = (
    input: string | Date | undefined | null,
    outputFormat: outputFormatType
): string => {
    if (!input) {
        console.warn("Invalid date:", input);
        return "-";
    }

    const dateObj: Date = typeof input === "string" ? parseISO(input) : input;

    if (!isValid(dateObj)) {
        console.warn("Invalid date:", input);
        return "-";
    }

    try {
        // ลบ 7 ชั่วโมงจากเวลาเดิม
        const adjustedDate = subHours(dateObj, 7);
        return format(adjustedDate, outputFormat);
    } catch (error) {
        console.error("Date format error:", error);
        return "-";
    }
};

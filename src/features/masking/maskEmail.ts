export function maskEmail(value: string): string {
    const atIndex = value.indexOf('@')

    if (atIndex <= 0) {
        return value
    }

    return `${value[0]}${value.slice(atIndex)}`
}
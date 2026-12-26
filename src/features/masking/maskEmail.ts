export function maskEmail(value: string): string {
    const atIndex = value.indexOf('@')

    if (atIndex <= 0) return value

    const id = value.slice(0, atIndex)
    const domain = value.slice(atIndex)

    if (id.length === 1) {
        return `*${domain}`
    }

    if (id.length === 2) {
        return `${id[0]}*${domain}`
    }

    const maskedLength = id.length - 2
    return `${id[0]}${'*'.repeat(maskedLength)}${id[id.length - 1]}${domain}`
}
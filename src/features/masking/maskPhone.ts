export function maskPhone(value: string): string {
    const match = value.match(/^(\d{2,3})-?(\d{3,4})-?(\d{4})$/)

    if (!match) {
        return value
    }

    const [, prefix, , suffix] = match

    return `${prefix}-****-${suffix}`
}
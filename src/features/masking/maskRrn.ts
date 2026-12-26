export function maskRrn(value: string): string {
    return value.replace(
        /^(\d{6}-[1-8])\d{6}$/,
        '$1******'
    )
}
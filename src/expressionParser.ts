const operate = {
    '+': function (lhs: number, rhs: number) { return lhs + rhs },
    '-': function (lhs: number, rhs: number) { return lhs - rhs },
}

function isDigit(char: string): boolean {
    return !isNaN(Number(char))
}

export function evaluate(expression: string): number | string {
    expression = expression.replaceAll(' ', '')

    let idx = expression.indexOf('+')
    while (idx != -1) {
        let start = idx - 1
        let end = idx + 1

        while (start > 0 && isDigit(expression.charAt(start))) {
            start -= 1
        }

        while (end < expression.length && isDigit(expression.charAt(end))) {
            end += 1
        }

        const lhs = Number(expression.substring(start, idx))
        const rhs = Number(expression.substring(idx + 1, end))
        const result = operate[expression.charAt(idx)](lhs, rhs)

        idx = expression.indexOf('+')
    }

    return 0
}

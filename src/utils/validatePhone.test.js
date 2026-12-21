import { describe, expect, test } from "vitest"
import { validatePhone } from "./validatePhone"

describe('validatePhone', () => {
    test('rejects empty input', () => {
        expect(validatePhone('')).toBe('Phone number is required')
    })

    test('rejects a wrong country code', () => {
        expect(validatePhone('+62812')).toBe('Phone number must start with +254')
    })

    test('accepts a valid number', () => {
        expect(validatePhone('+254712345678')).toBe('')
    })
})
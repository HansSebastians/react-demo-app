import { describe, expect, test } from "vitest"
import { validatePhone } from "./validatePhone"

describe('validatePhone', () => {
    test('menolak input kosong', () => {
        expect(validatePhone('')).toBe('Phone number is required')
    })

    test('menolak kode negara yang salah', () => {
        expect(validatePhone('+62812')).toBe('Phone number must start with +254')
    })

    test('menerima nomor yang valid', () => {
        expect(validatePhone('+254712345678')).toBe('')
    })
})
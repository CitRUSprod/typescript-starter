import { log } from "./utils"

describe("log", () => {
    it("logs the message with the current time", () => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date("2026-01-02T03:04:05"))

        const spy = vi.spyOn(console, "log").mockImplementation(() => {})

        log("test message")

        expect(spy).toHaveBeenCalledWith("[03:04:05] test message")
    })
})

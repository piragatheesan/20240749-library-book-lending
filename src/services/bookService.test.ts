import { getBooks } from './bookService'

test('throws an error when the request fails', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))

  await expect(getBooks()).rejects.toThrow('Could not load books')

  vi.unstubAllGlobals()
})
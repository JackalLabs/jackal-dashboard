import { describe, it, expect } from 'vitest'
import {
  standardizeName,
  truncate,
  sortStandard,
  sortReversed,
  formatFileSize,
  formatBytes,
  formatBytesUnits,
  bytesString,
  condenseStorageNumbers,
  condenseLargeNumbers,
  storageAsRawUsd,
  storageAsUsd,
  storageAsJkl,
  isFileMetaData,
  isFolderMetaData,
  isShareMetaData,
  getMetaName,
} from '../util'

describe('standardizeName', () => {
  it('returns short names unchanged', () => {
    expect(standardizeName('hello')).toBe('hello')
  })

  it('returns names at 20 chars unchanged', () => {
    const name = '12345678901234567890'
    expect(standardizeName(name)).toBe(name)
  })

  it('truncates names longer than 20 chars', () => {
    const name = 'abcdefghijklmnopqrstuvwxyz'
    const result = standardizeName(name)
    expect(result).toContain('...')
    expect(result.startsWith('abcdefghijkl')).toBe(true)
  })

  it('preserves start and end of long names', () => {
    const name = 'abcdefghijklmnopqrstuvwxyz'
    const result = standardizeName(name)
    expect(result.startsWith('abcdefghijkl')).toBe(true)
  })
})

describe('truncate', () => {
  it('returns short strings unchanged', () => {
    expect(truncate('hello')).toBe('hello')
  })

  it('truncates long strings with default limit', () => {
    const long = 'a'.repeat(30)
    const result = truncate(long)
    expect(result).toContain('...')
    expect(result.length).toBeLessThan(long.length)
  })

  it('respects custom char limit', () => {
    expect(truncate('hello world', 5)).toBe('hello ...')
  })
})

describe('sortStandard', () => {
  it('sorts alphabetically case-insensitive', () => {
    expect(sortStandard('apple', 'banana')).toBe(-1)
    expect(sortStandard('banana', 'apple')).toBe(1)
    expect(sortStandard('apple', 'apple')).toBe(0)
  })

  it('is case-insensitive', () => {
    expect(sortStandard('Apple', 'banana')).toBe(-1)
    expect(sortStandard('BANANA', 'apple')).toBe(1)
    expect(sortStandard('Apple', 'apple')).toBe(0)
  })
})

describe('sortReversed', () => {
  it('sorts in reverse alphabetical order', () => {
    expect(sortReversed('apple', 'banana')).toBe(1)
    expect(sortReversed('banana', 'apple')).toBe(-1)
    expect(sortReversed('apple', 'apple')).toBe(0)
  })
})

describe('formatFileSize', () => {
  it('formats bytes', () => {
    expect(formatFileSize(500)).toBe('500.00 B')
  })

  it('formats kilobytes', () => {
    expect(formatFileSize(1500)).toBe('1.50 KB')
  })

  it('formats megabytes', () => {
    expect(formatFileSize(1500000)).toBe('1.50 MB')
  })

  it('formats gigabytes', () => {
    expect(formatFileSize(1500000000)).toBe('1.50 GB')
  })

  it('formats terabytes', () => {
    expect(formatFileSize(1500000000000)).toBe('1.50 TB')
  })

  it('handles zero', () => {
    expect(formatFileSize(0)).toBe('0.00 B')
  })
})

describe('formatBytes', () => {
  it('formats zero', () => {
    expect(formatBytes(0)).toBe('0.0')
  })

  it('formats normal values', () => {
    expect(formatBytes(512)).toBe('512.0')
  })

  it('formats values that need division', () => {
    expect(formatBytes(2048)).toBe('2.0')
  })

  it('handles Infinity without infinite loop', () => {
    expect(formatBytes(Infinity)).toBe('0')
  })

  it('handles negative numbers', () => {
    expect(formatBytes(-100)).toBe('0')
  })

  it('handles NaN', () => {
    expect(formatBytes(NaN)).toBe('0')
  })
})

describe('formatBytesUnits', () => {
  it('returns bytes for small values', () => {
    expect(formatBytesUnits(100)).toBe('bytes')
  })

  it('returns kb for kilobyte range', () => {
    expect(formatBytesUnits(2048)).toBe('kb')
  })

  it('returns mb for megabyte range', () => {
    expect(formatBytesUnits(2 * 1024 * 1024)).toBe('mb')
  })

  it('returns gb for gigabyte range', () => {
    expect(formatBytesUnits(2 * 1024 * 1024 * 1024)).toBe('gb')
  })

  it('returns tb for terabyte range', () => {
    expect(formatBytesUnits(2 * 1024 * 1024 * 1024 * 1024)).toBe('tb')
  })
})

describe('bytesString', () => {
  it('combines formatBytes and formatBytesUnits', () => {
    expect(bytesString(2048)).toBe('2.0 kb')
  })
})

describe('condenseStorageNumbers', () => {
  it('handles zero', () => {
    expect(condenseStorageNumbers(0)).toContain('b')
  })

  it('handles bytes range', () => {
    expect(condenseStorageNumbers(500)).toBe('500b')
  })

  it('handles kilobytes', () => {
    const result = condenseStorageNumbers(1500)
    expect(result).toContain('kb')
  })

  it('handles megabytes', () => {
    const result = condenseStorageNumbers(1500000)
    expect(result).toContain('mb')
  })

  it('handles gigabytes', () => {
    const result = condenseStorageNumbers(1500000000)
    expect(result).toContain('gb')
  })

  it('handles terabytes', () => {
    const result = condenseStorageNumbers(1500000000000)
    expect(result).toContain('tb')
  })

  it('handles petabytes', () => {
    const result = condenseStorageNumbers(1500000000000000)
    expect(result).toContain('pb')
  })

  it('handles string input', () => {
    const result = condenseStorageNumbers('1500')
    expect(result).toContain('kb')
  })

  it('handles invalid string input', () => {
    const result = condenseStorageNumbers('invalid')
    expect(result).toBe('0b')
  })
})

describe('condenseLargeNumbers', () => {
  it('handles zero', () => {
    expect(condenseLargeNumbers(0)).toBe('0')
  })

  it('handles values with default base (ujkl)', () => {
    const result = condenseLargeNumbers(5000000)
    expect(result).toBe('5')
  })

  it('handles thousands', () => {
    const result = condenseLargeNumbers(5000000000)
    expect(result).toContain('k')
  })

  it('handles millions', () => {
    const result = condenseLargeNumbers(5000000000000)
    expect(result).toContain('m')
  })

  it('handles custom base', () => {
    const result = condenseLargeNumbers(5000, 1)
    expect(result).toContain('k')
  })
})

describe('storageAsRawUsd', () => {
  it('calculates short-term storage (< 1 year) without referral', () => {
    expect(storageAsRawUsd(0.5, 1, false)).toBe(0.5 * 1 * 180)
  })

  it('calculates short-term storage with referral discount', () => {
    expect(storageAsRawUsd(0.5, 1, true)).toBe(0.5 * 1 * 180 * 0.90)
  })

  it('applies medium tier pricing (5-20 TB) short-term', () => {
    expect(storageAsRawUsd(0.5, 10, false)).toBe(0.5 * 10 * 168)
  })

  it('applies large tier pricing (20+ TB) short-term', () => {
    expect(storageAsRawUsd(0.5, 25, false)).toBe(0.5 * 25 * 150)
  })

  it('calculates long-term storage (>= 1 year) without referral', () => {
    expect(storageAsRawUsd(2, 1, false)).toBe(2 * 1 * 150)
  })

  it('calculates long-term storage with referral discount', () => {
    expect(storageAsRawUsd(2, 1, true)).toBe(2 * 1 * 150 * 0.95)
  })

  it('applies medium tier pricing long-term', () => {
    expect(storageAsRawUsd(2, 10, false)).toBe(2 * 10 * 140)
  })

  it('applies large tier pricing long-term', () => {
    expect(storageAsRawUsd(2, 25, false)).toBe(2 * 25 * 125)
  })

  it('handles boundary at exactly 1 year', () => {
    expect(storageAsRawUsd(1, 1, false)).toBe(1 * 1 * 150)
  })
})

describe('storageAsUsd', () => {
  it('returns formatted USD string', () => {
    const result = storageAsUsd(1, 1, false)
    expect(result).toBe('150')
  })
})

describe('storageAsJkl', () => {
  it('returns formatted JKL string', () => {
    const result = storageAsJkl(1, 1, 0.5, false)
    expect(result).toContain('JKL')
    expect(result.startsWith('~')).toBe(true)
  })
})

describe('type guards', () => {
  describe('isFileMetaData', () => {
    it('returns true for file metadata', () => {
      const item = { fileMeta: { name: 'test.txt', size: 100, type: 'text/plain' } }
      expect(isFileMetaData(item as any)).toBe(true)
    })

    it('returns false for non-file metadata', () => {
      const item = { whoAmI: 'folder' }
      expect(isFileMetaData(item as any)).toBe(false)
    })
  })

  describe('isFolderMetaData', () => {
    it('returns true for folder metadata', () => {
      const item = { whoAmI: 'MyFolder' }
      expect(isFolderMetaData(item as any)).toBe(true)
    })

    it('returns false for non-folder metadata', () => {
      const item = { fileMeta: { name: 'test.txt' } }
      expect(isFolderMetaData(item as any)).toBe(false)
    })
  })

  describe('isShareMetaData', () => {
    it('returns true for share metadata', () => {
      const item = { isFile: true, name: 'shared.txt' }
      expect(isShareMetaData(item as any)).toBe(true)
    })

    it('returns false for non-share metadata', () => {
      const item = { whoAmI: 'folder' }
      expect(isShareMetaData(item as any)).toBe(false)
    })
  })
})

describe('getMetaName', () => {
  it('returns fileMeta.name for file metadata', () => {
    const item = { fileMeta: { name: 'test.txt', size: 100, type: 'text/plain' } }
    expect(getMetaName(item as any)).toBe('test.txt')
  })

  it('returns whoAmI for folder metadata', () => {
    const item = { whoAmI: 'MyFolder' }
    expect(getMetaName(item as any)).toBe('MyFolder')
  })

  it('returns name for share metadata', () => {
    const item = { isFile: true, name: 'shared.txt' }
    expect(getMetaName(item as any)).toBe('shared.txt')
  })

  it('returns empty string for unknown metadata', () => {
    const item = { unknown: true }
    expect(getMetaName(item as any)).toBe('')
  })
})

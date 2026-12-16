const BN254 = '30644e72e131a029b85045b68181585d97816a916871ca8d3c208c16d87cfd47'

function modexp(
  name: string,
  expected: boolean,
  modulus: string,
  length = modulus.length / 2,
) {
  const word = (n: number) => n.toString(16).padStart(64, '0')
  const input = `0x${word(1)}${word(1)}${word(length)}0203${modulus}`
  return { name, expected, input }
}

export const MODEXP_CASES = [
  modexp('counts a known curve field', true, BN254),
  modexp(
    'ignores leading zeros beyond 64 bytes',
    true,
    BN254.padStart(130, '0'),
  ),
  modexp('right-pads a truncated modulus', false, BN254, 33),
  modexp(
    'treats an explicit trailing zero identically',
    false,
    BN254 + '00',
    33,
  ),
  modexp('ignores excess input', true, BN254 + 'ff', 32),
  modexp(
    'excludes small numbers padded to RSA size',
    false,
    '03'.padStart(256, '0'),
  ),
  modexp('excludes an absent modulus', false, '', 128),
  modexp(
    'counts 128 significant bytes, including a partial high byte',
    true,
    '01',
    128,
  ),
  modexp('excludes 127 significant bytes', false, '01', 127),
  modexp('counts an RSA-size modulus', true, 'ab'.repeat(256)),
  modexp('excludes an unknown field', false, 'ab'.repeat(32)),
]

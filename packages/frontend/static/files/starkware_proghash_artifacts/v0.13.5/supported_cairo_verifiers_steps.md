# Supported recursive Cairo verifiers commitment, cairo-lang v0.13.5

This value is not a hash of a single program. It is a Pedersen hash chain committing to an ordered list of 14 program hashes, which are the Cairo verifier programs that the SHARP bootloader accepts for recursive proof verification. We did not find the list published, but it can be rebuilt from [cairo-lang v0.13.5](https://github.com/starkware-libs/cairo-lang/tree/v0.13.5): it has the Stone Cairo verifiers of 7 layouts (`dex`, `recursive`, `small`, `starknet`, `starknet_with_keccak`, `dynamic`, `recursive_with_poseidon`), first hashed with pedersen (entries 1-7) and then with poseidon (entries 8-14).

1. Install python 3.9 and pip.
2. Checkout the correct tag in [cairo-lang](https://github.com/starkware-libs/cairo-lang) repo: `git checkout v0.13.5`. Commit hash should be `69c32f74fb6a4bdb88a264f72d68a326ae169459`.
3. Install the python dependencies from `scripts/requirements.txt` of the repo, with `lru-dict==1.3.0` on macOS. Do not install the `cairo-lang` package itself in this environment, because python would use it instead of the checkout.
4. The repo has a verifier only for the `all_cairo` layout. Its source differs between layouts in two import lines, so add the other 7 and compile them:

```
export PYTHONPATH=src
V=src/starkware/cairo/cairo_verifier/layouts
for L in dex recursive small starknet starknet_with_keccak dynamic recursive_with_poseidon; do
  mkdir -p $V/$L
  sed "s/air\.layouts\.all_cairo/air.layouts.$L/" $V/all_cairo/cairo_verifier.cairo > $V/$L/cairo_verifier.cairo
  python -m starkware.cairo.lang.compiler.cairo_compile $V/$L/cairo_verifier.cairo \
    --cairo_path=src --no_debug_info --proof_mode --output $L.json
done
```

5. Hash the programs and compute the commitment to the list:

```
python -c "
import json
from starkware.cairo.bootloaders.hash_program import compute_program_hash_chain
from starkware.cairo.common.hash_state import compute_hash_on_elements
from starkware.cairo.lang.compiler.program import Program
layouts = ['dex', 'recursive', 'small', 'starknet',
    'starknet_with_keccak', 'dynamic', 'recursive_with_poseidon']
programs = [Program.Schema().load(json.load(open(l + '.json'))) for l in layouts]
print(compute_hash_on_elements([
    compute_program_hash_chain(program=p, use_poseidon=u)
    for u in (False, True) for p in programs]))
"
```

The output should be the program hash.
